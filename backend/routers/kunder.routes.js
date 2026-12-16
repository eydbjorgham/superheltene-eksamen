import express from "express";
import { getAllKunderController, getKunderByIdController, createKunderController, updateKunderController, deleteKunderController} from "../controllers/kunder.controller.js";
import { getBookingForKunde } from "../controllers/bookinger.controllers.js";

const router = express.Router();

router.get("/", getAllKunderController);
router.get("/:id", getKunderByIdController);
router.post("/", createKunderController);
router.put("/:id", updateKunderController);
router.delete("/:id", deleteKunderController);
router.get("/:id/bookinger", getBookingForKunde);

export default router;