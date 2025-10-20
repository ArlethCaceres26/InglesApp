// tema.routes.js
import express from "express";
import {
  createTema,
  deleteTema,
  getTema,
  getTemas,
  updateTema,
  createActividadInTema,
  createActividadEnTemaParaCurso // Asegúrate de importar el nuevo controlador aquí
} from "../controllers/tema.controller.js";

const router = express.Router();

router.get("/", getTemas);
router.get("/:id", getTema);
router.post("/", createTema);
router.put("/:id", updateTema);
router.delete("/:id", deleteTema);

// Ruta para crear una actividad dentro de un tema, incluyendo el ID del profesor
router.post("/:tIDa/:profesorId/actividad", createActividadInTema);
// Ruta para crear una actividad en un tema para un curso específico y un profesor
router.post("/:cursoId/:profesorId/:temaId/actividad", createActividadEnTemaParaCurso);

export default router;
