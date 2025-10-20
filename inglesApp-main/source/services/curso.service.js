//curso.service.js
import Curso from "../models/Curso.js";
import Usuario from "../models/Usuario.js";
import Modulo from "../models/Modulo.js";

export const createCurso = async (cursoData) => {
  try {
    console.log("createCurso - Datos del curso:", cursoData); // Verificar los datos del curso

    // Validar diferencia de fechas
    const { fecha_inicio, fecha_fin } = cursoData;
    const fechaInicio = new Date(fecha_inicio);
    const fechaFin = new Date(fecha_fin);
    // Calcular la diferencia en meses
    const mesesDiferencia = (fechaFin.getMonth() - fechaInicio.getMonth()) + 12 * (fechaFin.getFullYear() - fechaInicio.getFullYear());
    // Validar que la diferencia sea de al menos 2 meses y no más de 4 meses
    if (mesesDiferencia < 2 || mesesDiferencia > 4) {
      throw new Error("La diferencia entre la fecha de inicio y la fecha de fin debe ser de al menos 2 meses y no más de 4 meses.");
    }
    const newCurso = new Curso(cursoData);
    const savedCurso = await newCurso.save();
    return savedCurso;
  } catch (error) {
    console.error("Error al crear curso:", error.message);
    throw error;
  }
};

export const getCursos = async () => {
  try {
    const cursos = await Curso.find().populate("usuario").populate("modulo");
    return cursos;
  } catch (error) {
    console.error("Error al obtener cursos:", error.message);
    throw error;
  }
};

export const getCurso = async (cursoId) => {
  try {
    const curso = await Curso.findById(cursoId);
    return curso;
  } catch (error) {
    console.error("Error al obtener curso por ID:", error.message);
    throw error;
  }
};

export const updateCurso = async (cursoId, newData) => {
  try {
    const updatedCurso = await Curso.findByIdAndUpdate(cursoId, newData, {
      new: true,
    });
    return updatedCurso;
  } catch (error) {
    console.error("Error al actualizar curso:", error.message);
    throw error;
  }
};

export const deleteCurso = async (cursoId) => {
  try {
    // Obtener información del curso antes de eliminarlo
    const cursoToDelete = await Curso.findById(cursoId);

    if (!cursoToDelete) {
      throw new Error("Curso no encontrado");
    }

    // Eliminar el curso de los módulos asociados
    await Modulo.updateMany({ _id: { $in: cursoToDelete.modulo } }, { $pull: { curso: cursoId } });

    // Eliminar el curso de los usuarios asociados
    await Usuario.updateMany({ _id: { $in: cursoToDelete.usuario } }, { curso: null });

    // Eliminar el curso
    const result = await Curso.findByIdAndDelete(cursoId);

    if (!result) {
      throw new Error("Error al eliminar curso");
    }

    return result;
  } catch (error) {
    console.error("Error al eliminar curso:", error.message);
    throw error;
  }
};

export const assignUsuario = async (cursoId, usuarioId) => {
  try {
    // Obtener el curso
    const curso = await Curso.findById(cursoId);

    // Validar el tipo de rol del usuario
    const usuario = await Usuario.findById(usuarioId);
    if (!usuario) {
      throw new Error("Usuario no encontrado");
    }

    if (
      usuario.tipo_rol === "Profesor" &&
      curso.usuario.some((u) => u.tipo_rol === "Profesor")
    ) {
      throw new Error("Ya hay un profesor asignado a este curso");
    }

    if (
      usuario.tipo_rol === "Alumno" &&
      curso.usuario.filter((u) => u.tipo_rol === "Alumno").length >= 20
    ) {
      throw new Error("Ya se alcanzó el límite de alumnos para este curso");
    }

    // Actualizar el curso y el usuario
    const updatedCurso = await Curso.findOneAndUpdate(
      { _id: cursoId, usuario: { $ne: usuarioId } },
      { $addToSet: { usuario: usuarioId } },
      { new: true }
    );

    if (!updatedCurso) {
      throw new Error("Curso no encontrado o usuario ya asignado");
    }

    const updatedUsuario = await Usuario.findByIdAndUpdate(
      usuarioId,
      { curso: cursoId },
      { new: true }
    );

    if (!updatedUsuario) {
      throw new Error("Usuario no encontrado");
    }

    return { curso: updatedCurso, usuario: updatedUsuario };
  } catch (error) {
    console.error("Error al asignar usuario al curso:", error.message);
    throw error;
  }
};

export const getUsuariosInCurso = async (cursoId) => {
  try {
    const curso = await Curso.findById(cursoId).populate("usuario");
    if (!curso) {
      throw new Error("Curso no encontrado");
    }

    if(!curso.usuario || curso.usuario.length === 0) {
      return { mensaje: "No hay usuarios asignados a este curso" };
    }

    return curso.usuario;
  } catch (error) {
    console.error("Error al obtener usuarios del curso:", error.message);
    throw error;
  }
}


export const getIdCursoIdModulo = async (usuarioId) => {
  try {
    // Buscar el usuario y obtener el curso en el que está inscrito
    const usuario = await Usuario.findById(usuarioId).populate('curso');
    if (!usuario || !usuario.curso) {
      throw new Error("Usuario no inscrito en ningún curso");
    }
    // Obtener el ID del curso
    const cursoId = usuario.curso._id;
    // Buscar el curso para obtener el módulo asociado
    const curso = await Curso.findById(cursoId).populate('modulo');
    if (!curso || !curso.modulo) {
      throw new Error("Curso no tiene un módulo asociado");
    }
    // Obtener el ID del módulo
    const moduloId = curso.modulo._id;
    return { cursoId, moduloId };
  } catch (error) {
    console.error("Error en getIdCursoIdModulo:", error.message);
    throw error;
  }
};


// Esta función obtendrá todos los usuarios con el rol de "Alumno" inscritos en un curso específico.
export const getEstudiantesInCurso = async (cursoId) => {
  try {
    const curso = await Curso.findById(cursoId).populate({
      path: 'usuario',
      match: { tipo_rol: 'Alumno' },
      options: { sort: { 'nombres': 1 } } // Ordena por nombre en orden ascendente
    });

    if (!curso) {
      throw new Error("Curso no encontrado");
    }

    return curso.usuario; // Retorna solo los estudiantes en el curso
  } catch (error) {
    console.error("Error al obtener estudiantes del curso:", error.message);
    throw error;
  }
};

//Esta función obtendrá el profesor asignado a un curso específico.

export const getProfesorInCurso = async (cursoId) => {
  try {
    const curso = await Curso.findById(cursoId).populate({
      path: 'usuario',
      match: { tipo_rol: 'Profesor' }
    });

    if (!curso) {
      throw new Error("Curso no encontrado");
    }

    // Asumiendo que solo hay un profesor por curso
    return curso.usuario[0]; // Retorna el profesor del curso
  } catch (error) {
    console.error("Error al obtener profesor del curso:", error.message);
    throw error;
  }
};








