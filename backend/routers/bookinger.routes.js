import express from "express";
import * as bookingerController from "../controllers/bookinger.controllers.js";

const router = express.Router();

router.get("/", bookingerController.getAllBookinger);
router.get("/:id", bookingerController.getBookingById);
router.post("/", bookingerController.createBooking);
router.patch("/:id/afbestil", bookingerController.afbestilBooking);


export default router;
