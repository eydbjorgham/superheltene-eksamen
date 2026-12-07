import express from "express";
import { getAllKraefterController, getKraefterByIdController, createKraefterController, updateKraefterController, deleteKraefterController } from "../controllers/kraefter.controller.js";

const router = express.Router();

router.get("/", getAllKraefterController);
router.get("/:id", getKraefterByIdController);
router.post("/", createKraefterController);
router.put("/:id", updateKraefterController);
router.delete("/:id", deleteKraefterController);

export default router;