import express from "express";
import * as bookingerController from "../controllers/bookinger.controllers.js";

const router = express.Router();

router.get("/", bookingerController.getAllBookinger);
router.get("/:id", bookingerController.getBookingById);
router.post("/", bookingerController.createBooking);
router.put("/:id", bookingerController.updateBooking);
router.delete("/:id", bookingerController.deleteBooking);

router.post("/:id/helte", bookingerController.addHeltToBooking);
router.delete("/:id/helte/:heltId", bookingerController.removeHeltFromBooking);

export default router;
