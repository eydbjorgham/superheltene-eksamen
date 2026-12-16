import express from "express";
import { getAllKunder, getKunderById, createKunder, updateKunder, deleteKunder} from "../controllers/kunder.controller.js";
import { getBookingForKunde } from "../controllers/bookinger.controllers.js";
import { createKunderSchema } from "../dtos/createKunder.dto.js";
import { validateBody } from "../errorhandling/validateBody.js";

const router = express.Router();

router.get("/", getAllKunder);
router.get("/:id", getKunderById);
router.post("/", validateBody(createKunderSchema),createKunder);
router.put("/:id", updateKunder);
router.delete("/:id", deleteKunder);
router.get("/:id/bookinger", getBookingForKunde);

export default router;