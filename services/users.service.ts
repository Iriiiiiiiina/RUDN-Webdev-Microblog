import * as users from "../repositories/users.repository.ts";
import { Conflict, NotFound } from "../types/errors.ts";
import type { UserInput } from "../types/models.ts";

function checkEmail(error: unknown): never {
  if (error instanceof Error && "code" in error && error.code === "23505") {
    throw new Conflict("Email уже занят");
  }
  throw error;
}

export const list = users.list;

export async function get(id: number) {
  const user = await users.find(id);
  if (!user) throw new NotFound("Пользователь не найден");
  return user;
}

export function create(input: UserInput) {
  return users.create(input).catch(checkEmail);
}

export async function update(id: number, patch: Partial<UserInput>) {
  const user = await users.update(id, patch).catch(checkEmail);
  if (!user) throw new NotFound("Пользователь не найден");
  return user;
}

export async function remove(id: number) {
  if (!(await users.remove(id))) throw new NotFound("Пользователь не найден");
}
