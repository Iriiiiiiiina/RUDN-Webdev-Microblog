import * as posts from "../repositories/posts.repository.ts";
import { InvalidInput, NotFound } from "../types/errors.ts";
import type { PostInput, PostPatch } from "../types/models.ts";

export const list = posts.list;

export async function get(id: number) {
  const post = await posts.find(id);
  if (!post) throw new NotFound("Пост не найден");
  return post;
}

export async function create(input: PostInput) {
  const post = await posts.create(input);
  if (!post) throw new InvalidInput("Автор не найден");
  return post;
}

export async function update(id: number, patch: PostPatch) {
  const post = await posts.update(id, patch);
  if (!post) throw new NotFound("Пост не найден");
  return post;
}

export async function remove(id: number) {
  if (!(await posts.remove(id))) throw new NotFound("Пост не найден");
}
