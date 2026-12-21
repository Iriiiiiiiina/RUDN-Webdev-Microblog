import type { RequestHandler } from "express";
import { InvalidInput } from "../types/errors.ts";

export function positive(value: unknown, name: string) {
  const number =
    typeof value === "string" && /^\d+$/.test(value.trim())
      ? Number(value)
      : NaN;
  if (!Number.isSafeInteger(number) || number < 1) {
    throw new InvalidInput(`${name} должно быть целым положительным числом`);
  }
  return number;
}

export const readId: RequestHandler = (req, res, next) => {
  res.locals.id = positive(req.params.id ?? req.params.postId, "ID");
  next();
};
