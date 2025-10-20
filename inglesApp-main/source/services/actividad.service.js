// actividad.service.js
import Actividad from "../models/Actividad.js";
import Tema from "../models/Tema.js";
import Usuario from "../models/Usuario.js";
// import mongoose from "mongoose";

export const createActividad = async (actividadData) => {
  try {
    const nuevaActividad = new Actividad(actividadData);
    const actividadGuardada = await nuevaActividad.save();
    return actividadGuardada;
  } catch (error) {
    throw error;
  }
};

export const getActividades = async () => {
  try {
    const actividades = await Actividad.find();
    return actividades;
  } catch (error) {
    throw error;
  }
};

export const getActividad = async (actividadId) => {
  try {
    const actividad = await Actividad.findById(actividadId);
    return actividad;
  } catch (error) {
    throw error;
  }
};

export const updateActividad = async (actividadId, newData, profesorId) => {
  try {
    // Actualizar la actividad
    const actividadActualizada = await Actividad.findByIdAndUpdate(
      actividadId,
      newData,
      { new: true }
    );
    // Actualizar el documento del usuario profesor
    await Usuario.findByIdAndUpdate(profesorId, {
      $addToSet: { actividad: actividadActualizada._id },
    });
    // Establecer la relación en el documento de la actividad
    actividadActualizada.usuario = profesorId;
    await actividadActualizada.save();
    return actividadActualizada;
  } catch (error) {
    throw error;
  }
};

export const deleteActividad = async (actividadId) => {
  try {
    const resultado = await Actividad.findByIdAndDelete(actividadId);
    return resultado;
  } catch (error) {
    throw error;
  }
};


/*
Para restringir la creación de actividades solo a usuarios con un tipo_rol de profesor o admin, necesitarás implementar una lógica de autorización en tu API. 

Autenticación: Verificar quién está haciendo la solicitud. Esto generalmente se hace mediante un token de autenticación (como JWT) que el usuario envía con la solicitud.

Autorización: Una vez que sabes quién está haciendo la solicitud, debes verificar si tienen permiso para realizar la acción. Esto significa comprobar su tipo_rol y decidir si se permite continuar.

export const createActividad = async (actividadData, profesorId, usuarioRol) => {
  try {
    // Comprobar si el usuario tiene rol de profesor o admin
    if (usuarioRol !== 'profesor' && usuarioRol !== 'admin') {
      throw new Error("No autorizado para crear actividades");
    }

    // Crear la actividad con el profesor asignado desde el inicio
    const nuevaActividad = new Actividad({ ...actividadData, profesor: profesorId });
    const actividadGuardada = await nuevaActividad.save();

    // Actualizar el documento del usuario profesor
    await Usuario.findByIdAndUpdate(profesorId, {
      $addToSet: { actividades: actividadGuardada._id },
    });

    return actividadGuardada;
  } catch (error) {
    throw error;
  }
};

controller
export const createActividadController = async (req, res) => {
  try {
    // Suponiendo que tienes una función que obtiene los detalles del usuario a partir del token JWT
    const userDetails = getTokenDetails(req);
    
    const actividadData = req.body;
    const profesorId = userDetails._id; // o req.params.profesorId si lo pasas por la URL
    const usuarioRol = userDetails.tipo_rol;

    const newActividad = await actividadService.createActividad(actividadData, profesorId, usuarioRol);
    res.status(201).json(newActividad);
  } catch (error) {
    if(error.message === "No autorizado para crear actividades") {
      res.status(403).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
};
*/

















//
export const assignTema = async (actividadId, temaId) => {
  try {
    const actividad = await Actividad.findById(actividadId);
    if (!actividad) {
      throw new Error("Actividad no encontrada");
    }

    const tema = await Tema.findById(temaId);
    if (!tema) {
      throw new Error("Tema no encontrado");
    }

    const updatedActividad = await Actividad.findByIdAndUpdate(
      actividadId,
      { $addToSet: { tema: temaId } },
      { new: true }
    );

    const updatedTema = await Tema.findByIdAndUpdate(
      temaId,
      { $addToSet: { actividad: actividadId } },
      { new: true }
    );

    return { actividad: updatedActividad, tema: updatedTema };
  } catch (error) {
    console.error("Error al asignar tema a la actividad:", error.message);
    throw error;
  }
};

// Función para guardar la URL del archivo en la base de datos
export const guardarUrlArchivo = async (actividadId, url) => {
  try {
    // Verificar si la actividad existe
    const actividad = await Actividad.findById(actividadId);
    if (!actividad) {
      throw new Error("Actividad no encontrada");
    }

    // Actualizar la URL del archivo en el documento de la actividad
    actividad.urlArchivo = url;

    // Guardar los cambios en la base de datos
    await actividad.save();

    return { mensaje: "URL del archivo guardada exitosamente" };
  } catch (error) {
    throw error;
  }
};
