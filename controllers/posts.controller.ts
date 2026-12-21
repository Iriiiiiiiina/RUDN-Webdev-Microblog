import type { RequestHandler } from "express";
import * as service from "../services/posts.service.ts";
import { positive } from "./params.ts";
import { InvalidInput } from "../types/errors.ts";

export const list: RequestHandler = async (req, res) => {
  const { authorId, q, sort = "new", limit = "10", page = "1" } = req.query;
  if (sort !== "new" && sort !== "old" && sort !== "title")
    throw new InvalidInput("Неизвестная сортировка");
  const size = positive(limit, "limit");
  if (size > 50) throw new InvalidInput("limit не может превышать 50");
  if (q !== undefined && (typeof q !== "string" || q.includes("\0")))
    throw new InvalidInput("Некорректный поиск");
  res.json(
    await service.list({
      authorId:
        authorId === undefined ? undefined : positive(authorId, "authorId"),
      q: q?.trim(),
      sort,
      limit: size,
      page: positive(page, "page"),
    }),
  );
};

export const get: RequestHandler = async (req, res) => {
  res.json(await service.get(res.locals.id));
};
export const create: RequestHandler = async (req, res) => {
  res.status(201).json(await service.create(req.body));
};

export const update: RequestHandler = async (req, res) => {
  res.json(await service.update(res.locals.id, req.body));
};

export const remove: RequestHandler = async (req, res) => {
  await service.remove(res.locals.id);
  res.status(204).end();
};
