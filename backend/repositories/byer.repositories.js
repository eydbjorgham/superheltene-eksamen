import { pool } from "../db.js";

export async function getAllByer() {
  const result = await pool.query("SELECT * FROM byer");
  return result.rows;
}

export async function getSingleByer(id) {
  const one = await pool.query("SELECT * FROM byer WHERE id = $1", [id])

  if (one.rowCount === 0) {
    return null
  } else {
    return one.rows[0];
  }
}
