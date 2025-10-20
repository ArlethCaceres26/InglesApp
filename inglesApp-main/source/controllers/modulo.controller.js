// modulo.controller.js
import * as moduloService from "../services/modulo.service.js";

export const createModulo = async (req, res) => {
  try {
    const newModulo = await moduloService.createModulo(req.body);
    res.status(201).json(newModulo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getModulos = async (req, res) => {
  try {
    const modulos = await moduloService.getModulos();
    res.status(200).json(modulos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getModulo = async (req, res) => {
  const { id } = req.params;
  try {
    const modulo = await moduloService.getModulo(id);
    if (!modulo) {
      res.status(404).json({ mensaje: "Módulo no encontrado" });
      return;
    }
    res.status(200).json(modulo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateModulo = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedModulo = await moduloService.updateModulo(id, req.body);
    if (!updatedModulo) {
      res.status(404).json({ mensaje: "Módulo no encontrado" });
      return;
    }
    res.status(200).json(updatedModulo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteModulo = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await moduloService.deleteModulo(id);
    if (!result) {
      res.status(404).json({ mensaje: "Módulo no encontrado" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createCursoInModulo = async (req, res) => {
  try {
    const { mIDc } = req.params;
    const cursoData = req.body;
    const newCurso = await moduloService.createCursoInModulo(
      mIDc,
      cursoData
    );
    res.status(201).json(newCurso);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTemaInModulo = async (req, res) => {
  try {
    const { mIDt } = req.params;
    const temaData = req.body;
    const newTema = await moduloService.createTemaInModulo(mIDt, temaData);
    res.status(201).json(newTema);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const getCursosInModulo = async (req, res) => {
  const { id } = req.params; // ID del módulo

  try {
    const cursos = await moduloService.getCursosInModulo(id);
    res.status(200).json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTemasInModulo = async (req, res) => {
  const { id } = req.params; // ID del módulo

  try {
    const temas = await moduloService.getTemasInModulo(id);
    res.status(200).json(temas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
