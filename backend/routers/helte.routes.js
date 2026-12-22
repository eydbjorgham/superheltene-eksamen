import express from "express";
import * as helteController from "../controllers/helte.controllers.js";

const router = express.Router();

router.get("/", helteController.getAllHelte);
router.get("/populaere", helteController.getPopulaereHelte);
router.get("/:id", helteController.getHelteById);

export default router;
