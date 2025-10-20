// evaluacion.service.js
import Evaluacion from '../models/Evaluacion.js';
import Actividad from '../models/Actividad.js';

export const createEvaluacion = async (evaluacionData) => {
  try {
    const nuevaEvaluacion = new Evaluacion(evaluacionData);
    const evaluacionGuardada = await nuevaEvaluacion.save();
    return evaluacionGuardada;
  } catch (error) {
    throw error;
  }
};

export const getEvaluaciones = async () => {
  try {
    const evaluaciones = await Evaluacion.find();
    return evaluaciones;
  } catch (error) {
    throw error;
  }
};

export const getEvaluacion = async (evaluacionId) => {
  try {
    const evaluacion = await Evaluacion.findById(evaluacionId);
    return evaluacion;
  } catch (error) {
    throw error;
  }
};

export const updateEvaluacion = async (evaluacionId, newData) => {
  try {
    const evaluacionActualizada = await Evaluacion.findByIdAndUpdate(
      evaluacionId,
      newData,
      { new: true }
    );
    return evaluacionActualizada;
  } catch (error) {
    throw error;
  }
};

export const deleteEvaluacion = async (evaluacionId) => {
  try {
    const resultado = await Evaluacion.findByIdAndDelete(evaluacionId);
    return resultado;
  } catch (error) {
    throw error;
  }
};

//
export const gradeActividad = async (evaluacionId, actividadId, calificacion, feedback) => {
  try {
    const evaluacion = await Evaluacion.findById(evaluacionId);
    if (!evaluacion) {
      throw new Error("Evaluación no encontrada");
    }
    // Verificar que la actividad esté asociada a la evaluación
    if (!evaluacion.actividad.includes(actividadId)) {
      throw new Error("La actividad no está asociada a esta evaluación");
    }
    // Verificar que la actividad esté en estado pendiente
    const actividad = await Actividad.findById(actividadId);
    if (!actividad || actividad.estado !== "pendiente") {
      throw new Error("La actividad no está en estado pendiente");
    }
    // Actualizar la evaluación con la calificación y feedback
    evaluacion.calificacion = calificacion;
    evaluacion.feedback = feedback;
    evaluacion.fecha_calificacion = new Date();
    evaluacion.actividad = evaluacion.actividad.filter(id => id.toString() !== actividadId.toString());
    // Actualizar la actividad a estado calificada
    actividad.estado = "calificada";
    actividad.evaluacion = evaluacionId;
    // Guardar los cambios en la base de datos
    const updatedEvaluacion = await evaluacion.save();
    const updatedActividad = await actividad.save();
    return { evaluacion: updatedEvaluacion, actividad: updatedActividad };
  } catch (error) {
    throw error;
  }
};

