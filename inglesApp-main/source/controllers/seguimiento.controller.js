// seguimiento.controller.js
import * as seguimientoService from '../services/seguimiento.service.js';

export const createSeguimiento = async (req, res) => {
  try {
    const newSeguimiento = await seguimientoService.createSeguimiento(req.body);
    res.status(201).json(newSeguimiento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSeguimientos = async (req, res) => {
  try {
    const seguimientos = await seguimientoService.getSeguimientos();
    res.status(200).json(seguimientos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSeguimiento = async (req, res) => {
  const { id } = req.params;
  try {
    const seguimiento = await seguimientoService.getSeguimiento(id);
    if (!seguimiento) {
      res.status(404).json({ mensaje: 'Seguimiento no encontrado' });
      return;
    }
    res.status(200).json(seguimiento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateSeguimiento = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedSeguimiento = await seguimientoService.updateSeguimiento(id, req.body);
    if (!updatedSeguimiento) {
      res.status(404).json({ mensaje: 'Seguimiento no encontrado' });
      return;
    }
    res.status(200).json(updatedSeguimiento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteSeguimiento = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await seguimientoService.deleteSeguimiento(id);
    if (!result) {
      res.status(404).json({ mensaje: 'Seguimiento no encontrado' });
      return;
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
