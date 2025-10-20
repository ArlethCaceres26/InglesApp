// usuario.service.js
import Usuario from '../models/Usuario.js';

export const createUsuario = async (usuarioData) => {
  try {
    const newUsuario = new Usuario(usuarioData);
    const savedUsuario = await newUsuario.save();
    return savedUsuario;
  } catch (error) {
    throw error;
  }
};

export const getUsuarios = async () => {
  try {
    const usuarios = await Usuario.find().populate('curso'); 
    return usuarios;
  } catch (error) {
    throw error;
  }
};

export const getUsuario = async (usuarioId) => {
  try {
    const usuario = await Usuario.findById(usuarioId);
    return usuario;
  } catch (error) {
    throw error;
  }
};

export const updateUsuario = async (usuarioId, newData) => {
  try {
    const updatedUsuario = await Usuario.findByIdAndUpdate(usuarioId, newData, {
      new: true,
    });
    return updatedUsuario;
  } catch (error) {
    throw error;
  }
};

export const deleteUsuario = async (usuarioId) => {
  try {
    const result = await Usuario.findByIdAndDelete(usuarioId);
    return result;
  } catch (error) {
    throw error;
  }
};
