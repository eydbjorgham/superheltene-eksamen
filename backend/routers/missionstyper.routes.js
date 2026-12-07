import express from "express";
import * as missionstyperController from "../controllers/missionstyper.controllers.js";

const router = express.Router();

router.get("/", missionstyperController.getAllMissionstyper);
router.get("/:id", missionstyperController.getMissionstyperById);

export default router;
