import { pool } from "../db.js";

// SELECT alle bookinger
export async function getAllBookinger() {
  const result = await pool.query("SELECT * FROM bookinger");
  return result.rows;
}

// SELECT booking via id + tilknyttede helte
export async function getBookingById(id) {
  const result = await pool.query("SELECT * FROM bookinger WHERE id = $1", [id]);
  if (result.rowCount === 0) {
    return null;
  }

  const helte = await pool.query(
    "SELECT helte.id, helte.heltenavn " +
      "FROM booking_helte JOIN helte ON booking_helte.helt_id = helte.id " +
      "WHERE booking_helte.booking_id = $1",
    [id],
  );

  const booking = result.rows[0];
  booking.helte = helte.rows;
  return booking;
}

// SELECT findes booking
export async function bookingExists(id) {
  const result = await pool.query("SELECT id FROM bookinger WHERE id = $1", [id]);
  return result.rowCount > 0;
}

// INSERT booking
export async function createBooking(booking) {
  const result = await pool.query(
    "INSERT INTO bookinger (bookingnummer, kunde_id, missionstype_id, by_id, start_tid, slut_tid, pris, note) " +
      "VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *",
    [
      booking.bookingnummer,
      booking.kunde_id,
      booking.missionstype_id,
      booking.by_id,
      booking.start_tid,
      booking.slut_tid,
      booking.pris,
      booking.note,
    ],
  );
  return result.rows[0];
}

// UPDATE booking
export async function updateBooking(id, booking) {
  const result = await pool.query(
    "UPDATE bookinger SET kunde_id = $1, missionstype_id = $2, by_id = $3, start_tid = $4, slut_tid = $5, pris = $6, note = $7 " +
      "WHERE id = $8 RETURNING *",
    [
      booking.kunde_id,
      booking.missionstype_id,
      booking.by_id,
      booking.start_tid,
      booking.slut_tid,
      booking.pris,
      booking.note,
      id,
    ],
  );
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

// DELETE booking
export async function deleteBooking(id) {
  const result = await pool.query("DELETE FROM bookinger WHERE id = $1", [id]);
  return result.rowCount > 0;
}

// INSERT helt på booking
export async function addHeltToBooking(bookingId, heltId) {
  try {
    const result = await pool.query(
      "INSERT INTO booking_helte (booking_id, helt_id) VALUES ($1, $2) RETURNING *",
      [bookingId, heltId],
    );
    return result.rows[0];
  } catch (error) {
    if (error.code === "23505") {
      return null;
    }
    throw error;
  }
}

// DELETE helt fra booking
export async function removeHeltFromBooking(bookingId, heltId) {
  const result = await pool.query(
    "DELETE FROM booking_helte WHERE booking_id = $1 AND helt_id = $2",
    [bookingId, heltId],
  );
  return result.rowCount > 0;
}
