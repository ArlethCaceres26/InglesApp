// modulo.routes.js
import express from "express";
import {
  createModulo,
  deleteModulo,
  getModulo,
  getModulos,
  updateModulo,
  createCursoInModulo,
  createTemaInModulo,
  getCursosInModulo,
  getTemasInModulo,

} from "../controllers/modulo.controller.js";

const router = express.Router();

router.get("/", getModulos);
router.get("/:id", getModulo);
router.post("/", createModulo);
router.put("/:id", updateModulo);
router.delete("/:id", deleteModulo);
router.post('/:mIDc/curso', createCursoInModulo);
router.post('/:mIDt/tema', createTemaInModulo);
router.get('/:id/cursos', getCursosInModulo);

router.get('/:id/temas', getTemasInModulo);

export default router;
