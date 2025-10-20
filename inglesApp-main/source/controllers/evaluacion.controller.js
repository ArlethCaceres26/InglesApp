// evaluacion.controller.js
import * as evaluacionService from '../services/evaluacion.service.js';

export const createEvaluacion = async (req, res) => {
  try {
    const newEvaluacion = await evaluacionService.createEvaluacion(req.body);
    res.status(201).json(newEvaluacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getEvaluaciones = async (req, res) => {
  try {
    const evaluaciones = await evaluacionService.getEvaluaciones();
    res.status(200).json(evaluaciones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getEvaluacion = async (req, res) => {
  const { id } = req.params;
  try {
    const evaluacion = await evaluacionService.getEvaluacion(id);
    if (!evaluacion) {
      res.status(404).json({ mensaje: 'Evaluación no encontrada' });
      return;
    }
    res.status(200).json(evaluacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateEvaluacion = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedEvaluacion = await evaluacionService.updateEvaluacion(id, req.body);
    if (!updatedEvaluacion) {
      res.status(404).json({ mensaje: 'Evaluación no encontrada' });
      return;
    }
    res.status(200).json(updatedEvaluacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteEvaluacion = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await evaluacionService.deleteEvaluacion(id);
    if (!result) {
      res.status(404).json({ mensaje: 'Evaluación no encontrada' });
      return;
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const gradeActividad = async (req, res) => {
  const { aid } = req.params;
  try {
    const evaluacionActualizada = await evaluacionService.gradeActividad(aid, req.body);
    res.status(200).json(evaluacionActualizada);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};