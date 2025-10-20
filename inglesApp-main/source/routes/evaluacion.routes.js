// evaluacion.routes.js
import express from "express";
import {
  createEvaluacion,
  deleteEvaluacion,
  getEvaluacion,
  getEvaluaciones,
  updateEvaluacion,
  gradeActividad,
} from "../controllers/evaluacion.controller.js";

const router = express.Router();

router.get("/", getEvaluaciones);
router.get("/:id", getEvaluacion);
router.post("/", createEvaluacion);
router.put("/:id", updateEvaluacion);
router.delete("/:id", deleteEvaluacion);
//
router.put("/gradeActividad/:aid", gradeActividad);
export default router;
