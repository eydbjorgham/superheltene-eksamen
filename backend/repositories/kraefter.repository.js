import { pool } from "../db.js";

export async function getAllKraefter() {
  const result = await pool.query("SELECT * FROM kraefter");
  return result.rows;
}

export async function getKraefterById(id) {
  const result = await pool.query("SELECT * FROM kraefter WHERE id = $1", [id]);
  return result.rows[0];
}

