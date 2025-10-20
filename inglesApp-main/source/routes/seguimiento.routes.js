// seguimiento.routes.js
import express from "express";
import {
  createSeguimiento,
  deleteSeguimiento,
  getSeguimiento,
  getSeguimientos,
  updateSeguimiento,
} from "../controllers/seguimiento.controller.js";

const router = express.Router();

router.get("/", getSeguimientos);
router.get("/:id", getSeguimiento);
router.post("/", createSeguimiento);
router.put("/:id", updateSeguimiento);
router.delete("/:id", deleteSeguimiento);

export default router;
