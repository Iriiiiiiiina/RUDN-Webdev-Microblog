import { pool } from "../db/pool.ts";
import type { Comment, CommentInput } from "../types/models.ts";

interface CommentRow {
  id: number;
  post_id: number;
  body: string;
  author_id: number;
  display_name: string;
  created_at: Date;
}

function mapComment(row: CommentRow): Comment {
  return {
    id: row.id,
    postId: row.post_id,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    createdAt: row.created_at.toISOString(),
  };
}

export async function list(postId: number) {
  const result = await pool.query<CommentRow>(
    `SELECT c.*, u.display_name FROM comments c JOIN users u ON u.id = c.author_id
     WHERE c.post_id = $1::bigint ORDER BY c.created_at, c.id`,
    [postId],
  );
  return result.rows.map(mapComment);
}

const withAuthor =
  "SELECT c.*, u.display_name FROM changed c JOIN users u ON u.id = c.author_id";

export async function create(postId: number, input: CommentInput) {
  const result = await pool.query<CommentRow>(
    `WITH changed AS (
       INSERT INTO comments (post_id, body, author_id)
       SELECT $1, $2, id FROM users WHERE id = $3::bigint RETURNING *
     ) ${withAuthor}`,
    [postId, input.body, input.authorId],
  );
  return result.rows[0] && mapComment(result.rows[0]);
}

export async function update(id: number, body: string) {
  const result = await pool.query<CommentRow>(
    `WITH changed AS (
       UPDATE comments SET body = $2 WHERE id = $1::bigint RETURNING *
     ) ${withAuthor}`,
    [id, body],
  );
  return result.rows[0] && mapComment(result.rows[0]);
}

export async function remove(id: number) {
  const result = await pool.query(
    "DELETE FROM comments WHERE id = $1::bigint",
    [id],
  );
  return result.rowCount === 1;
}
