//curso.controller.js
import * as cursoService from "../services/curso.service.js";

export const createCurso = async (req, res) => {
  try {
    const newCurso = await cursoService.createCurso(req.body);
    res.status(201).json(newCurso);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCursos = async (req, res) => {
  try {
    const cursos = await cursoService.getCursos();
    res.status(200).json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCurso = async (req, res) => {
  const { id } = req.params;
  try {
    const curso = await cursoService.getCurso(id);
    if (!curso) {
      res.status(404).json({ mensaje: "Curso no encontrado" });
      return;
    }
    res.status(200).json(curso);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCurso = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedCurso = await cursoService.updateCurso(id, req.body);
    if (!updatedCurso) {
      res.status(404).json({ mensaje: "Curso no encontrado" });
      return;
    }
    res.status(200).json(updatedCurso);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteCurso = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await cursoService.deleteCurso(id);
    if (!result) {
      res.status(404).json({ mensaje: "Curso no encontrado" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUsuariosInCurso = async (req, res) => {
  const { cId } = req.params;
  try {
    const usuarios = await cursoService.getUsuariosInCurso(cId);
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getIdCursoIdModulo = async (req, res) => {
  try {
    const { uId } = req.params; // Asumiendo que recibirás el ID del usuario como parámetro en la ruta
    const result = await cursoService.getIdCursoIdModulo(uId);
    if (!result) {
      res.status(404).json({ mensaje: "Información no encontrada para el usuario proporcionado" });
      return;
    }
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Controlador para obtener todos los estudiantes de un curso
export const getEstudiantesInCurso = async (req, res) => {
  const { cId } = req.params;
  try {
    const estudiantes = await cursoService.getEstudiantesInCurso(cId);
    res.status(200).json(estudiantes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Controlador para obtener el profesor de un curso
export const getProfesorInCurso = async (req, res) => {
  const { cId } = req.params;
  try {
    const profesor = await cursoService.getProfesorInCurso(cId);
    if (!profesor) {
      res.status(404).json({ mensaje: "Profesor no encontrado en el curso" });
      return;
    }
    res.status(200).json(profesor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

