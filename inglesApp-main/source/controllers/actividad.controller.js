// actividad.controller.js
import * as actividadService from '../services/actividad.service.js';

export const createActividad = async (req, res) => {
  try {
    const { profesorId } = req.params;
    const actividadData = req.body;
    const newActividad = await actividadService.createActividad(actividadData, profesorId);
    res.status(201).json(newActividad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getActividades = async (req, res) => {
  try {
    const actividades = await actividadService.getActividades();
    res.status(200).json(actividades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getActividad = async (req, res) => {
  const { id } = req.params;
  try {
    const actividad = await actividadService.getActividad(id);
    if (!actividad) {
      res.status(404).json({ mensaje: 'Actividad no encontrada' });
      return;
    }
    res.status(200).json(actividad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateActividad = async (req, res) => {
  try {
    const { id } = req.params; // ID de la actividad
    const { profesorId } = req.body; // Asume que el ID del profesor viene en el cuerpo de la solicitud
    const updatedActividad = await actividadService.updateActividad(id, req.body, profesorId);
    res.status(200).json(updatedActividad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteActividad = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await actividadService.deleteActividad(id);
    if (!result) {
      res.status(404).json({ mensaje: 'Actividad no encontrada' });
      return;
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const assignTema = async (req, res) => {
  const { actividadId, temaId } = req.params;
  try {
    const result = await actividadService.assignTema(actividadId, temaId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
//
export const subirArchivo = async (req, res) => {
  try {
    const { profesorId, actividadId } = req.params; // IDs de profesor y actividad
    const { file } = req; // Archivo cargado desde el frontend

    // Nombre del archivo en Google Drive (puedes personalizarlo)
    const fileName = 'nombre_del_archivo_en_google_drive.pdf';

    // Opcional: Si tienes una carpeta específica en Google Drive donde guardar el archivo
    const folderId = 'ID_DE_LA_CARPETA_EN_GOOGLE_DRIVE';

    // Subir el archivo a Google Drive y obtener el ID del archivo
    const fileId = await uploadFileToDrive(file, fileName, folderId);

    // Guardar la URL del archivo en la base de datos utilizando tu servicio
    const url = `https://drive.google.com/uc?id=${fileId}`;
    await actividadService.guardarUrlArchivo(actividadId, url);

    res.status(201).json({ mensaje: 'Archivo subido exitosamente' });
  } catch (error) {
    console.error('Error al subir el archivo y guardar la URL:', error);
    res.status(500).json({ error: 'Error al subir el archivo' });
  }
};

export const uploadFile = async (req, res) => {
  const { actividadId, alumnoId } = req.params;
  const { file } = req;

  try {
    // Subir el archivo a Google Drive y obtener el ID del archivo
    const fileId = await uploadFileToDrive(file, file.originalname);

    // Actualizar la actividad en la base de datos con la URL del archivo
    const url = `https://drive.google.com/uc?id=${fileId}`;
    await actividadService.updateActividadWithFileUrl(actividadId, alumnoId, url);

    res.status(200).json({ mensaje: 'Archivo subido exitosamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};