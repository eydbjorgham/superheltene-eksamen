import { pool } from "../db.js";

export async function getAllKunder() {
  const result = await pool.query("SELECT * FROM kunder");
  return result.rows;
}

export async function getKunderById(id) {
  const result = await pool.query("SELECT * FROM kunder WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createKunder({ navn, kundetype, email, telefon, adresse, by_id }) {
  const result = await pool.query(
    `INSERT INTO kunder (navn, kundetype, email, telefon, adresse, by_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [navn, kundetype, email, telefon, adresse, by_id]
  );
  return result.rows[0];
}

export async function updateKunder(id, { navn, kundetype, email, telefon, adresse, by_id }) {
  const result = await pool.query(
    `UPDATE kunder
     SET navn = $2, kundetype = $3, email = $4, telefon = $5, adresse = $6, by_id = $7
     WHERE id = $1
     RETURNING *`,
    [id, navn, kundetype, email, telefon, adresse, by_id]
  );
  return result.rows[0];
}

export async function deleteKunder(id) {
  const result = await pool.query(
    "DELETE FROM kunder WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}

// import { pool } from "../db.js";

// export async function getAllKunder() {
//     const result = await pool.query("SELECT * FROM kunder");
//     return result.rows;
// }

// export async function getKunderById(id) {
//     const result = await pool.query("SELECT * FROM kunder WHERE id = $1", [id]);
//     return result.rows[0];
// }

// export async function createKunder(navn, kundetype, email, telefon, adresse, by_id) {
//     const result = await pool.query("INSERT INTO kunder (navn, kundetype, email, telefon, adresse, by_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *", [navn, kundetype, email, telefon, adresse, by_id]);
//     return result.rows[0];
// }

// export async function updateKunder(navn, kundetype, email, telefon, adresse, by_id) {
//     const result = await pool.query("UPDATE kunder SET navn = $2, kundetype = $3, email = $4, telefon = $5, adresse = $6 by_id = $7 WHERE id = $1 RETURNING *", [navn, kundetype, email, telefon, adresse, by_id]);
//     return result.rows[0];
// }

// export async function deleteKunder(id) {
//     const result = await pool.query("DELETE FROM kunder WHERE id = $1 RETURNING *", [id]);
//     return result.rows[0];
// }