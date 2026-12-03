import express from "express";

import { getAllByer, getSingleByer } from "../controllers/byer.controllers.js";

const router = express.Router();

router.get("/", getAllByer);
router.get("/:id", getSingleByer)

export default router;
