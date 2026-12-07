import { pool } from "../db.js";

// --- Repository: SQL ---
export async function getAllMissionstyper() {
  const result = await pool.query("SELECT * FROM missionstyper");
  return result.rows;
}

// SELECT missionstyper via id
export async function getMissionstyperById(id) {
  const result = await pool.query("SELECT * FROM missionstyper WHERE id = $1", [id]);
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}