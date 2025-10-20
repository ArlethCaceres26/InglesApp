// seguimiento.service.js
import Seguimiento from '../models/Seguimiento.js';

export const createSeguimiento = async (seguimientoData) => {
  try {
    const nuevoSeguimiento = new Seguimiento(seguimientoData);
    const seguimientoGuardado = await nuevoSeguimiento.save();
    return seguimientoGuardado;
  } catch (error) {
    throw error;
  }
};

export const getSeguimientos = async () => {
  try {
    const seguimientos = await Seguimiento.find();
    return seguimientos;
  } catch (error) {
    throw error;
  }
};

export const getSeguimiento = async (seguimientoId) => {
  try {
    const seguimiento = await Seguimiento.findById(seguimientoId);
    return seguimiento;
  } catch (error) {
    throw error;
  }
};

export const updateSeguimiento = async (seguimientoId, newData) => {
  try {
    const seguimientoActualizado = await Seguimiento.findByIdAndUpdate(
      seguimientoId,
      newData,
      { new: true }
    );
    return seguimientoActualizado;
  } catch (error) {
    throw error;
  }
};

export const deleteSeguimiento = async (seguimientoId) => {
  try {
    const resultado = await Seguimiento.findByIdAndDelete(seguimientoId);
    return resultado;
  } catch (error) {
    throw error;
  }
};
