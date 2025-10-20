// usuario.controller.js
import * as usuarioService from '../services/usuario.service.js';

export const createUsuario = async (req, res) => {
  try {
    const newUsuario = await usuarioService.createUsuario(req.body);
    res.status(201).json(newUsuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUsuarios = async (req, res) => {
  try {
    const usuarios = await usuarioService.getUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUsuario= async (req, res) => {
  const { id } = req.params;
  try {
    const usuario = await usuarioService.getUsuario(id);
    if (!usuario) {
      res.status(404).json({ mensaje: 'Usuario no encontrado' });
      return;
    }
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateUsuario = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedUsuario = await usuarioService.updateUsuario(id, req.body);
    if (!updatedUsuario) {
      res.status(404).json({ mensaje: 'Usuario no encontrado' });
      return;
    }
    res.status(200).json(updatedUsuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteUsuario = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await usuarioService.deleteUsuario(id);
    if (!result) {
      res.status(404).json({ mensaje: 'Usuario no encontrado' });
      return;
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
