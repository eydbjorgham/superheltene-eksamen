import * as bookingerRepository from "../repositories/bookinger.repositories.js";
import * as helteRepository from "../repositories/helte.repositories.js";
import * as bookingService from "../service/bookinger.service.js"

// GET /bookinger
export async function getAllBookinger(req, res) {
  const booking = await bookingService.opretBooking(req.body);
  res.status(201).json({ message: "Booking oprettet", booking })
}

// GET /bookinger/:id
export async function getBookingById(req, res) {
  try {
    const booking = await bookingerRepository.getBookingById(req.params.id);
    if (booking) {
      res.status(200).json(booking);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// POST /bookinger
export async function createBooking(req, res) {
  try {
    const b = req.body;
    if (!b.bookingnummer || !b.kunde_id || !b.missionstype_id || !b.by_id || !b.start_tid || !b.slut_tid || b.pris === undefined) {
      return res.sendStatus(400);
    }
    const booking = await bookingerRepository.createBooking(req.body);
    res.status(201).json(booking);
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// PUT /bookinger/:id
export async function updateBooking(req, res) {
  try {
    const b = req.body;
    if (!b.kunde_id || !b.missionstype_id || !b.by_id || !b.start_tid || !b.slut_tid || b.pris === undefined) {
      return res.sendStatus(400);
    }
    const booking = await bookingerRepository.updateBooking(req.params.id, req.body);
    if (booking) {
      res.status(200).json(booking);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// DELETE /bookinger/:id
export async function deleteBooking(req, res) {
  try {
    const deleted = await bookingerRepository.deleteBooking(req.params.id);
    if (deleted) {
      res.status(200).send({ message: "Booking deleted" });
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// POST /bookinger/:id/helte
export async function addHeltToBooking(req, res) {
  try {
    if (!req.body.helt_id) {
      return res.sendStatus(400);
    }
    const bookingFound = await bookingerRepository.bookingExists(req.params.id);
    if (!bookingFound) {
      return res.sendStatus(404);
    }
    const helt = await helteRepository.getHelteById(req.body.helt_id);
    if (!helt) {
      return res.sendStatus(404);
    }
    const row = await bookingerRepository.addHeltToBooking(req.params.id, req.body.helt_id);
    if (row) {
      res.status(201).json(row);
    } else {
      res.sendStatus(409);
    }
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// DELETE /bookinger/:id/helte/:heltId
export async function removeHeltFromBooking(req, res) {
  try {
    const removed = await bookingerRepository.removeHeltFromBooking(req.params.id, req.params.heltId);
    if (removed) {
      res.status(200).send({ message: "Helt removed from booking" });
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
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