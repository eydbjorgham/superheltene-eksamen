import * as bookingerRepository from "../repositories/bookinger.repositories.js";
import * as bookingService from "../service/bookinger.service.js"
import * as kunderRepository from "../repositories/kunder.repository.js"
import HTTPError from "../errorhandling/HTTPError.js";


// GET /bookinger
export async function getAllBookinger(req, res) {
  const bookinger = await bookingerRepository.getAllBookinger();
  res.status(200).json(bookinger);
}

// GET /bookinger/:id
export async function getBookingById(req, res) {
 const booking = await bookingerRepository.getBookingById(req.params.id);
 if (!booking) {
  throw new HTTPError("Booking ikke fundet", 404);
 }
 res.status(200).json(booking);
}

// POST /bookinger
export async function createBooking(req, res) {
  const booking = await bookingService.opretBooking(req.body);
  res.status(201).json({ message: "Booking oprettet", booking });
}

//PATCH /bookinger/:id/afbestil
export async function afbestilBooking(req, res) {
  const booking = await bookingService.afbestilBooking(req.params.id);

  res.status(200).json({
    message: Number(booking.gebyr) > 0
    ? `Booking afbestilt. Der er pålagt et gebyr på ${booking.gebyr} kr.`
    : "Booking afbestilt uden gebyr",
    booking,
  });
}

// GET /kunder/:id/bookinger - så kunde kan se sin booking
export async function getBookingForKunde(req, res) {
  const kunde = await kunderRepository.getKunderById(req.params.id);
  if (!kunde) {
    throw new HTTPError("Kunde ikke fundet", 404);
  }
  const bookinger = await bookingerRepository.getBookingForKunde(req.params.id);
  res.status(200).json({
    kunde: kunde.navn, // For at få kundens navn i søgefeltet
    bookinger: bookinger, 
  });
}