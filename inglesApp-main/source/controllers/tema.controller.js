// tema.controller.js
import * as temaService from "../services/tema.service.js";

export const createTema = async (req, res) => {
  try {
    const newTema = await temaService.createTema(req.body);
    res.status(201).json(newTema);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTemas = async (req, res) => {
  try {
    const temas = await temaService.getTemas();
    res.status(200).json(temas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTema = async (req, res) => {
  const { id } = req.params;
  try {
    const tema = await temaService.getTema(id);
    if (!tema) {
      res.status(404).json({ mensaje: "Tema no encontrado" });
      return;
    }
    res.status(200).json(tema);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTema = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedTema = await temaService.updateTema(id, req.body);
    if (!updatedTema) {
      res.status(404).json({ mensaje: "Tema no encontrado" });
      return;
    }
    res.status(200).json(updatedTema);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTema = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await temaService.deleteTema(id);
    if (!result) {
      res.status(404).json({ mensaje: "Tema no encontrado" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createActividadInTema = async (req, res) => {
  try {
    const { tIDa, profesorId } = req.params; // Obtener el ID del tema y del profesor de los parámetros
    const actividadData = req.body;
    const newActividad = await temaService.createActividadInTema(
      tIDa,
      actividadData,
      profesorId // Pasando el ID del profesor
    );
    res.status(201).json(newActividad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createActividadEnTemaParaCurso = async (req, res) => {
  try {
    const { cursoId, profesorId, temaId } = req.params; // Asegúrate de que estos parámetros se envíen en la ruta
    const actividadData = req.body;

    const nuevaActividad = await temaService.createActividadEnTemaParaCurso(
      cursoId, 
      profesorId, 
      temaId, 
      actividadData
    );

    res.status(201).json(nuevaActividad);
  } catch (error) {
    res.status(500).json({ error: "error.message" });
  }
};
