import type { ErrorRequestHandler, RequestHandler } from "express";
import { Conflict, InvalidInput, NotFound } from "../types/errors.ts";

export const unknownRoute: RequestHandler = (req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
};

export const handleError: ErrorRequestHandler = (
  err: unknown,
  req,
  res,
  next,
) => {
  if (res.headersSent) return next(err);
  if (
    err instanceof InvalidInput ||
    err instanceof NotFound ||
    err instanceof Conflict
  ) {
    const status =
      err instanceof InvalidInput ? 400 : err instanceof NotFound ? 404 : 409;
    res.status(status).json({ error: err.message });
  } else if (
    err instanceof Error &&
    "status" in err &&
    typeof err.status === "number" &&
    err.status >= 400 &&
    err.status < 500
  ) {
    res.status(400).json({ error: "Некорректный запрос" });
  } else {
    console.error(err);
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
};
