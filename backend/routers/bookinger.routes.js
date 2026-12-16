import express from "express";
import * as bookingerController from "../controllers/bookinger.controllers.js";
import { createBookingerSchema } from "../dtos/createBookinger.dto.js";
import { validateBody } from "../errorhandling/validateBody.js";

const router = express.Router();

router.get("/", bookingerController.getAllBookinger);
router.get("/:id", bookingerController.getBookingById);
router.post("/", validateBody(createBookingerSchema) ,bookingerController.createBooking);
router.patch("/:id/afbestil", bookingerController.afbestilBooking);


export default router;
