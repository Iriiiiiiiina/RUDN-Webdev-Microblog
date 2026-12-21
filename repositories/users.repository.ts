import { pool } from "../db/pool.ts";
import type { User, UserInput } from "../types/models.ts";

interface UserRow {
  id: number;
  email: string;
  display_name: string;
  created_at: Date;
}

function mapUser(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    createdAt: row.created_at.toISOString(),
  };
}

export async function list() {
  const result = await pool.query<UserRow>("SELECT * FROM users ORDER BY id");
  return result.rows.map(mapUser);
}

export async function find(id: number) {
  const result = await pool.query<UserRow>(
    "SELECT * FROM users WHERE id = $1::bigint",
    [id],
  );
  return result.rows[0] && mapUser(result.rows[0]);
}

export async function create(input: UserInput) {
  const result = await pool.query<UserRow>(
    "INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING *",
    [input.email, input.displayName],
  );
  return mapUser(result.rows[0]);
}

export async function update(id: number, patch: Partial<UserInput>) {
  const result = await pool.query<UserRow>(
    `UPDATE users SET email = COALESCE($2, email), display_name = COALESCE($3, display_name)
     WHERE id = $1::bigint RETURNING *`,
    [id, patch.email, patch.displayName],
  );
  return result.rows[0] && mapUser(result.rows[0]);
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM users WHERE id = $1::bigint", [
    id,
  ]);
  return result.rowCount === 1;
}
