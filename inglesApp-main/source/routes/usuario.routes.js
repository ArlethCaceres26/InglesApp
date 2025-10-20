// usuario.routes.js
import express from "express";
import { login } from "../controllers/authController.js";
import {
  createUsuario,
  deleteUsuario,
  getUsuario,
  getUsuarios,
  updateUsuario,
} from "../controllers/usuario.controller.js";
const router = express.Router();

router.get("/", getUsuarios);
router.get("/:id", getUsuario);
router.post("/", createUsuario);
router.put("/:id", updateUsuario);
router.delete("/:id", deleteUsuario);
//
router.post("/auth", login);

export default router;
