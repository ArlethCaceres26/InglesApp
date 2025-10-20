//curso.routes.js
import express from "express";
import {
  createCurso,
  deleteCurso,
  getCurso,
  getCursos,
  updateCurso,
  getUsuariosInCurso,
  getIdCursoIdModulo, // Importa la función del controlador
  getEstudiantesInCurso,
  getProfesorInCurso,
} from "../controllers/curso.controller.js";

const router = express.Router();

router.get("/", getCursos);
router.get("/:id", getCurso);
router.post("/", createCurso);
router.put("/:id", updateCurso);
router.delete("/:id", deleteCurso);
// Nueva ruta para obtener el ID del curso y del módulo basado en el ID del usuario
router.get("/:uId/curso-modulo", getIdCursoIdModulo);
router.get("/:cid/usuarios", getUsuariosInCurso);
// Ruta para obtener estudiantes de un curso específico
router.get("/:cId/estudiantes", getEstudiantesInCurso);
// Ruta para obtener el profesor de un curso específico
router.get("/:cId/profesor", getProfesorInCurso);

export default router;
