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

export async function getPopulaereHelte() {
  const result = await pool.query(
    `SELECT h.*, COUNT(bh.booking_id) AS antal_bookinger
    FROM helte h
    LEFT JOIN booking_helte bh ON h.id = bh.helt_id
    GROUP BY h.id
    ORDER BY antal_bookinger DESC, h.heltenavn ASC
    LIMIT 6`
  );
  return result.rows;
}