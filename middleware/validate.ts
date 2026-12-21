import type { RequestHandler } from "express";
import { InvalidInput } from "../types/errors.ts";

const lengths = { displayName: 50, title: 100, body: 5000 };
type Field = keyof typeof lengths | "email" | "authorId";

function validate(
  fields: Field[],
  partial = false,
  comment = false,
): RequestHandler {
  return (req, res, next) => {
    const input: unknown = req.body;
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new InvalidInput("Ожидается объект JSON");
    }
    const clean: Record<string, string | number> = {};
    for (const field of fields) {
      if (partial && !Object.hasOwn(input, field)) continue;
      const value = (input as Record<string, unknown>)[field];
      if (field === "authorId") {
        if (
          typeof value !== "number" ||
          !Number.isSafeInteger(value) ||
          value < 1
        ) {
          throw new InvalidInput(
            "authorId должен быть целым положительным числом",
          );
        }
        clean[field] = value;
        continue;
      }
      const text = typeof value === "string" ? value.trim() : "";
      if (!text || text.includes("\0"))
        throw new InvalidInput(`Некорректное поле ${field}`);
      if (field === "email") {
        if (!/^[^@\s]+@[^@\s]+$/.test(text))
          throw new InvalidInput("Некорректный email");
      } else {
        const max = comment && field === "body" ? 1000 : lengths[field];
        if (Array.from(text).length > max)
          throw new InvalidInput(`Поле ${field} длиннее ${max} символов`);
      }
      clean[field] = text;
    }
    if (!Object.keys(clean).length)
      throw new InvalidInput("Нет полей для изменения");
    req.body = clean;
    next();
  };
}

export const newUser = validate(["email", "displayName"]);
export const editUser = validate(["email", "displayName"], true);
export const newPost = validate(["title", "body", "authorId"]);
export const editPost = validate(["title", "body"], true);
export const newComment = validate(["body", "authorId"], false, true);
export const editComment = validate(["body"], false, true);
