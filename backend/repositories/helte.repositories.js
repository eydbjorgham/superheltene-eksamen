import { pool } from "../db.js";

// --- Repository: SQL ---
export async function getAllHelte() {
  const result = await pool.query("SELECT * FROM helte");
  return result.rows;
}

// SELECT helte via id
export async function getHelteById(id) {
  const result = await pool.query("SELECT * FROM helte WHERE id = $1", [id]);
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}