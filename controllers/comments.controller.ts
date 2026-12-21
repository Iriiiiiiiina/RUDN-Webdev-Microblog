import type { RequestHandler } from "express";
import * as service from "../services/comments.service.ts";

export const list: RequestHandler = async (req, res) => {
  res.json(await service.list(res.locals.id));
};

export const create: RequestHandler = async (req, res) => {
  res.status(201).json(await service.create(res.locals.id, req.body));
};

export const update: RequestHandler = async (req, res) => {
  res.json(await service.update(res.locals.id, req.body.body));
};

export const remove: RequestHandler = async (req, res) => {
  await service.remove(res.locals.id);
  res.status(204).end();
};
