// actividad.routes.js
import express from "express";
import {
  createActividad,
  deleteActividad,
  getActividad,
  getActividades,
  updateActividad,
  assignTema
} from "../controllers/actividad.controller.js";

const router = express.Router();

router.get("/", getActividades);
router.get("/:id", getActividad);
router.post('/:profesorId', createActividad);
router.put("/:id", updateActividad);
router.delete("/:id", deleteActividad);
//
router.put('/assignTema/:actividadId/:temaId', assignTema); // Nueva ruta para assignTema
export default router;
