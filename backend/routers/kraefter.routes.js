import express from "express";
import { getAllKraefter, getKraefterById } from "../controllers/kraefter.controller.js";

const router = express.Router();

router.get("/", getAllKraefter);
router.get("/:id", getKraefterById);


export default router;