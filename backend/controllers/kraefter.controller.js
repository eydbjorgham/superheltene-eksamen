import { pool } from "../db.js";

export async function getAllKraefterController() {
  const result = await pool.query("SELECT * FROM kraefter");
  return result.rows;
}

export async function getKraefterByIdController(id) {
  const result = await pool.query("SELECT * FROM kraefter WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createKraefterController({ navn, kategori, beskrivelse }) {
  const result = await pool.query(
    `INSTER INTO kraefter (navn, kategori, beskrivelse) VALUES ($1, $2, $3) RETURNING *`,
    [navn, kategori, beskrivelse]
  );
  return result.rows[0];
}

export async function updateKraefterController(id, { navn, kategori, beskrivelse }) {
  const result = await pool.query(
    `UPDATE kraefter SET navn = $2, kategori = $3, beskrivelse = $4 WHERE id = $1 RETURNING *`,
    [id, navn, kategori, beskrivelse]
  );
  return result.rows[0];
}

export async function deleteKraefterController(id) {
  const result = await pool.query(
    "DELETE FROM kraefter WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}
