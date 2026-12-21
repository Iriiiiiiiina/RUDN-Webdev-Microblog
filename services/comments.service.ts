import * as comments from "../repositories/comments.repository.ts";
import * as posts from "../repositories/posts.repository.ts";
import { InvalidInput, NotFound } from "../types/errors.ts";
import type { CommentInput } from "../types/models.ts";

async function requirePost(postId: number) {
  if (!(await posts.exists(postId))) throw new NotFound("Пост не найден");
}

export async function list(postId: number) {
  await requirePost(postId);
  return comments.list(postId);
}

export async function create(postId: number, input: CommentInput) {
  await requirePost(postId);
  const comment = await comments.create(postId, input);
  if (!comment) throw new InvalidInput("Автор не найден");
  return comment;
}

export async function update(id: number, body: string) {
  const comment = await comments.update(id, body);
  if (!comment) throw new NotFound("Комментарий не найден");
  return comment;
}

export async function remove(id: number) {
  if (!(await comments.remove(id))) throw new NotFound("Комментарий не найден");
}
