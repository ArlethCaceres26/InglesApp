// tema.service.js
import Tema from "../models/Tema.js";
import Modulo from "../models/Modulo.js";
import Usuario from "../models/Usuario.js";
import Actividad from "../models/Actividad.js";
import Curso from "../models/Curso.js";
import * as actividadService from "./actividad.service.js";

export const createTema = async (temaData) => {
  try {
    const nuevoTema = new Tema(temaData);
    const temaGuardado = await nuevoTema.save();
    return temaGuardado;
  } catch (error) {
    throw error;
  }
};

export const getTemas = async () => {
  try {
    const temas = await Tema.find();
    return temas;
  } catch (error) {
    throw error;
  }
};

export const getTema = async (temaId) => {
  try {
    const tema = await Tema.findById(temaId);
    return tema;
  } catch (error) {
    throw error;
  }
};

export const updateTema = async (temaId, newData) => {
  try {
    const temaActualizado = await Tema.findByIdAndUpdate(temaId, newData, {
      new: true,
    });
    return temaActualizado;
  } catch (error) {
    throw error;
  }
};

export const deleteTema = async (temaId) => {
  try {
    // Obtener información del tema antes de eliminarlo
    const temaToDelete = await Tema.findById(temaId);
    if (!temaToDelete) {
      throw new Error("Tema no encontrado");
    }
    // Eliminar el tema de los módulos asociados
    await Modulo.updateMany(
      { _id: { $in: temaToDelete.modulo } },
      { $pull: { tema: temaId } }
    );
    // Eliminar el tema de los documentos de actividad asociados
    await Actividad.updateMany(
      { _id: { $in: temaToDelete.actividad } },
      { $pull: { tema: temaId } }
    );
    // Eliminar el tema
    const result = await Tema.findByIdAndDelete(temaId);
    if (!result) {
      throw new Error("Error al eliminar tema");
    }
    return result;
  } catch (error) {
    console.error("Error al eliminar tema:", error.message);
    throw error;
  }
};

export const createActividadEnTemaParaCurso = async (cursoId, profesorId, temaId, actividadData) => {
  try {
    // Validar que el curso exista y que tenga el tema asociado
    const curso = await Curso.findById(cursoId).populate('modulo');
    if (!curso) throw new Error("Curso no encontrado");

    // Validar que el profesor exista y esté asociado con el curso
    const profesor = await Usuario.findById(profesorId);
    if (!profesor) throw new Error("Profesor no encontrado");
    // Verificar que el usuario no sea un alumno
    if (profesor.tipo_rol === "Alumno") {
      throw new Error("Acceso denegado. Los alumnos no pueden crear actividades.");
    }
    
    if (!curso.usuario.some(u => u.equals(profesor._id))) {
      throw new Error("El profesor no está asociado con este curso");
    }

    // Validar que el tema exista y esté asociado con el módulo del curso
    const tema = await Tema.findById(temaId);
    if (!tema) throw new Error("Tema no encontrado");
    if (!curso.modulo.tema.some(t => t.equals(tema._id))) {
      throw new Error("El tema no está asociado con el módulo del curso");
    }

    // Agregar el profesorId al actividadData antes de crear la actividad
    const actividadCompletaData = { ...actividadData, profesor: profesorId };

    // Crear la actividad utilizando el servicio de actividad
    const nuevaActividad = await actividadService.createActividad(actividadCompletaData);

    // Asociar la actividad con el tema
    await Tema.findByIdAndUpdate(temaId, {
      $addToSet: { actividad: nuevaActividad._id }
    });

    return nuevaActividad;
  } catch (error) {
    throw error;
  }
};
