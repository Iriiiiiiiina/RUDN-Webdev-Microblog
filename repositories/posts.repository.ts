import { pool } from "../db/pool.ts";
import type { Feed, Post, PostInput, PostPatch } from "../types/models.ts";

interface PostRow {
  id: number;
  title: string;
  body: string;
  author_id: number;
  display_name: string;
  comments_count: string;
  created_at: Date;
}

function mapPost(row: PostRow): Post {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    commentsCount: Number(row.comments_count),
    createdAt: row.created_at.toISOString(),
  };
}

function selectPosts(source: "posts" | "changed") {
  return `SELECT p.*, u.display_name, COUNT(c.id) AS comments_count
          FROM ${source} p
          JOIN users u ON u.id = p.author_id
          LEFT JOIN comments c ON c.post_id = p.id`;
}

const group =
  "GROUP BY p.id, p.title, p.body, p.created_at, p.author_id, u.display_name";
const orders = {
  new: "p.created_at DESC, p.id DESC",
  old: "p.created_at ASC, p.id ASC",
  title: "p.title ASC, p.id ASC",
};

export async function list(feed: Feed) {
  const values: (string | number)[] = [
    feed.limit,
    (feed.page - 1) * feed.limit,
  ];
  const conditions: string[] = [];
  if (feed.authorId) {
    values.push(feed.authorId);
    conditions.push(`p.author_id = $${values.length}::bigint`);
  }
  if (feed.q) {
    values.push(feed.q);
    conditions.push(`strpos(lower(p.title), lower($${values.length})) > 0`);
  }
  const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
  const result = await pool.query<PostRow>(
    `${selectPosts("posts")} ${where} ${group}
     ORDER BY ${orders[feed.sort]} LIMIT $1 OFFSET $2`,
    values,
  );
  return result.rows.map(mapPost);
}

export async function find(id: number) {
  const result = await pool.query<PostRow>(
    `${selectPosts("posts")} WHERE p.id = $1::bigint ${group}`,
    [id],
  );
  return result.rows[0] && mapPost(result.rows[0]);
}

export async function exists(id: number) {
  const result = await pool.query<{ id: number }>(
    "SELECT id FROM posts WHERE id = $1::bigint",
    [id],
  );
  return result.rowCount === 1;
}

export async function create(input: PostInput) {
  const result = await pool.query<PostRow>(
    `WITH changed AS (
       INSERT INTO posts (title, body, author_id)
       SELECT $1, $2, id FROM users WHERE id = $3::bigint RETURNING *
     ) ${selectPosts("changed")} ${group}`,
    [input.title, input.body, input.authorId],
  );
  return result.rows[0] && mapPost(result.rows[0]);
}

export async function update(id: number, patch: PostPatch) {
  const result = await pool.query<PostRow>(
    `WITH changed AS (
       UPDATE posts SET title = COALESCE($2, title), body = COALESCE($3, body)
       WHERE id = $1::bigint RETURNING *
     ) ${selectPosts("changed")} ${group}`,
    [id, patch.title, patch.body],
  );
  return result.rows[0] && mapPost(result.rows[0]);
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM posts WHERE id = $1::bigint", [
    id,
  ]);
  return result.rowCount === 1;
}
