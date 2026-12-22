import { pool } from "../db.js";

// SELECT alle bookinger
export async function getAllBookinger() {
  const result = await pool.query(
    `SELECT id, bookingnummer, kunde_id, missionstype_id, by_id, start_tid, slut_tid,
            CASE WHEN status = 'bekraeftet' AND slut_tid < now() THEN 'afsluttet'
                 ELSE status END AS status,
            pris, gebyr, note, oprettet, afbestilt_tid
     FROM bookinger
     ORDER BY start_tid DESC`,
  );
  return result.rows;
}

// SELECT booking via id + tilknyttede helte
export async function getBookingById(id) {
  const result = await pool.query(
    `SELECT b.id, b.bookingnummer, b.start_tid, b.slut_tid,
            CASE WHEN b.status = 'bekraeftet' AND b.slut_tid < now() THEN 'afsluttet'
                 ELSE b.status END AS status,
            b.pris, b.gebyr, b.note,
            m.navn AS mission, y.navn AS by, k.navn AS kundenavn
     FROM bookinger b
     JOIN missionstyper m ON m.id = b.missionstype_id
     JOIN byer y ON y.id = b.by_id
     JOIN kunder k ON k.id = b.kunde_id
     WHERE b.id = $1`,
    [id],
  );
  if (result.rowCount === 0) {
    return null;
  }
  const helte = await pool.query(
    `SELECT helte.id, helte.heltenavn, helte.billede
     FROM booking_helte JOIN helte ON booking_helte.helt_id = helte.id
     WHERE booking_helte.booking_id = $1`,
    [id],
  );

  const booking = result.rows[0];
  booking.helte = helte.rows;
  return booking;
}

export async function afbestilBooking(id, gebyr) {
  const result = await pool.query(
    `UPDATE bookinger
     SET status = 'afbestilt', afbestilt_tid = now(), gebyr = $2
     WHERE id = $1 AND status = 'bekraeftet'
     RETURNING *`, //AND status = ... sikrer mod to frontends så kun den ene oprettes hvis 2 frontends bestiller på samme tid
    [id, gebyr],
  );
  return result.rows[0] ?? null;
}

//Hent missionstypen, min_antal_helte og farlighed skal bruges
export async function getMissionstype(client, id) {
  const result = await client.query("SELECT * FROM missionstyper WHERE id = $1", [id]);
  return result.rows[0] ?? null;
}

//Hent heltene og lås dem
export async function laasHelte(client, heltIds) {
  const result = await client.query(
    `SELECT id, heltenavn, timepris
    FROM helte
    WHERE id = ANY($1)
    ORDER BY id
    FOR UPDATE`,
    [heltIds],
  );
  return result.rows;
}

//Hvis helt er i en booking, der overlapper
export async function findOverlap(client, heltId, start, slut) {
  const result = await client.query(
    `SELECT b.bookingnummer
    FROM bookinger b
    JOIN booking_helte bh ON bh.booking_id = b.id
    WHERE bh.helt_id = $1
    AND b.status <> 'afbestilt'
    AND b.start_tid < $3::timestamptz + INTERVAL '12 hours'
    AND b.slut_tid > $2::timestamptz - INTERVAL '12 hours'`,
    [heltId, start, slut],
  );
  return result.rows[0] ?? null;
}

export async function naesteBookingId(client) {
  const result = await client.query("SELECT nextval(pg_get_serial_sequence('bookinger', 'id')) AS id");

  return Number(result.rows[0].id);
}

export async function indsaetBooking(client, booking) {
  const result = await client.query(
    `INSERT INTO bookinger (id, bookingnummer, kunde_id, missionstype_id, by_id,
                        start_tid, slut_tid, pris, note)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
    [booking.id, booking.bookingnummer, booking.kunde_id, booking.missionstype_id, booking.by_id, booking.start_tid, booking.slut_tid, booking.pris, booking.note],
  );
  return result.rows[0];
}

export async function indsaetBookingHelt(client, bookingId, heltId) {
  await client.query("INSERT INTO booking_helte (booking_id, helt_id) VALUES ($1, $2)", [bookingId, heltId]);
}

// SELECT alle bookinger for en kunde (Så kunden kan se bookingen i frontenden)
export async function getBookingForKunde(kundeId) {
  const result = await pool.query(
    `SELECT b.id, b.bookingnummer, m.navn AS mission, y.navn AS by,
            b.start_tid, b.slut_tid, b.pris, b.gebyr, b.note,
            CASE WHEN b.status = 'bekraeftet' AND b.slut_tid < now() THEN 'afsluttet'
                 ELSE b.status END AS status,
            STRING_AGG(h.heltenavn, ', ' ORDER BY h.heltenavn) AS helte
     FROM bookinger b
     JOIN missionstyper m ON m.id = b.missionstype_id
     JOIN byer y ON y.id = b.by_id
     JOIN booking_helte bh ON bh.booking_id = b.id
     JOIN helte h ON h.id = bh.helt_id
     WHERE b.kunde_id = $1
     GROUP BY b.id, m.navn, y.navn
     ORDER BY b.start_tid DESC`,
    [kundeId],
  );
  return result.rows;
}
