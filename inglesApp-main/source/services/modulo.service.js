// modulo.service.js
import Modulo from '../models/Modulo.js';
import * as cursoService from './curso.service.js';
import * as temaService from './tema.service.js';


export const createModulo = async (moduloData) => {
  try {
    const nuevoModulo = new Modulo(moduloData);
    const moduloGuardado = await nuevoModulo.save();
    return moduloGuardado;
  } catch (error) {
    throw error;
  }
};

export const getModulos = async () => {
  try {
    const modulos = await Modulo.find().populate('curso').populate('tema');
    return modulos;
  } catch (error) {
    throw error;
  }
};

export const getModulo = async (moduloId) => {
  try {
    const modulo = await Modulo.findById(moduloId)
    return modulo;
  } catch (error) {
    throw error;
  }
};

export const updateModulo = async (moduloId, newData) => {
  try {
    const moduloActualizado = await Modulo.findByIdAndUpdate(moduloId, newData, {
      new: true,
    });
    return moduloActualizado;
  } catch (error) {
    throw error;
  }
};


// export const deleteModulo = async (moduloId) => {
//   try {
//     const resultado = await Modulo.findByIdAndDelete(moduloId);
//     return resultado;
//   } catch (error) {
//     throw error;
//   }
// };

export const deleteModulo = async (moduloId) => {
  try {
    // Obtener información del módulo antes de eliminarlo
    const moduloToDelete = await Modulo.findById(moduloId);
    if (!moduloToDelete) {
      throw new Error("Módulo no encontrado");
    }
    // Eliminar la referencia del módulo en los cursos asociados
    await Curso.updateMany({ _id: { $in: moduloToDelete.curso } }, { curso: null });
    // Eliminar la referencia del módulo en los temas asociados
    await Tema.updateMany({ _id: { $in: moduloToDelete.tema } }, {curso: null});
    // Eliminar el módulo
    const result = await Modulo.findByIdAndDelete(moduloId);
    if (!result) {
      throw new Error("Error al eliminar módulo");
    }
    return result;
  } catch (error) {
    console.error("Error al eliminar módulo:", error.message);
    throw error;
  }
};


 
// export const assignCurso = async (cursoId, moduloId) => {
//   try {
//     const curso = await Curso.findById(cursoId);
//     if (!curso) {
//       throw new Error("Curso no encontrado");
//     }

//     const modulo = await Modulo.findById(moduloId);
//     if (!modulo) {
//       throw new Error("Módulo no encontrado");
//     }

//     const nivelToModuloMap = {
//       1: "A1",
//       2: "A2",
//       3: "B1",
//       4: "B2",
//       5: "C1",
//     };

//     const expectedModulo = nivelToModuloMap[curso.nivel];

//     if (modulo.nombres !== expectedModulo) {
//       throw new Error(
//         `El módulo ${modulo.nombres} no es compatible con el nivel ${curso.nivel} del curso`
//       );
//     }

//     // Actualizar el módulo con la asignación del curso
//     const updatedModulo = await Modulo.findByIdAndUpdate(
//       moduloId,
//       { curso: cursoId },
//       { new: true }
//     );

//     // Actualizar el curso con la asignación del módulo
//     const updatedCurso = await Curso.findByIdAndUpdate(
//       cursoId,
//       { modulo: moduloId },
//       { new: true }
//     );

//     return { curso: updatedCurso, modulo: updatedModulo };
//   } catch (error) {
//     console.error("Error al asignar curso al módulo:", error.message);
//     throw error;
//   }
// };

export const createCursoInModulo = async (moduloId, cursoData) => {
  try {
    const modulo = await Modulo.findById(moduloId);
    if (!modulo) {
      throw new Error("Módulo no encontrado");
    }
    // Verificar el número de cursos y los paralelos
    if (modulo.curso.length >= 2) {
      throw new Error("El módulo ya tiene el máximo de cursos permitidos");
    }
    if (modulo.curso.some(curso => curso.paralelo === cursoData.paralelo)) {
      throw new Error("Ya existe un curso en este módulo con el mismo paralelo");
    }
    // Mapeo de módulo a nivel
    const moduloToNivelMap = {
      "A1": 1,
      "A2": 2,
      "B1": 3,
      "B2": 4,
      "C1": 5
    };

    // Comprobar si el nivel del curso coincide con el módulo
    if (cursoData.nivel !== moduloToNivelMap[modulo.nombres]) {
      throw new Error("El nivel del curso no coincide con el módulo");
    }

    // Luego, usar la función de curso.service para crear el curso
    const newCurso = await cursoService.createCurso({ ...cursoData, modulo: moduloId });

    // Ahora utilizar la función updateModulo para actualizar el módulo con el nuevo curso
    const updatedModulo = await updateModulo(moduloId, { $push: { curso: newCurso._id } });


    return newCurso;
  } catch (error) {
    throw error;
  }
};

//Crea un funcion para crear un tema en el modulo, se llamará "createTemaInModulo"
export const createTemaInModulo = async (moduloId, temaData) => {
  try {
    //Primero, busca el modulo por su id
    const modulo = await Modulo.findById(moduloId);
    //Si no existe, lanza un error
    if (!modulo) {
      throw new Error("Módulo no encontrado");
    }
    //Si existe, crea un tema con los datos recibidos
    const newTema = await temaService.createTema({ ...temaData, modulo: moduloId });
    //Actualiza el modulo con el nuevo tema
    const updatedModulo = await updateModulo(moduloId, { $push: { tema: newTema._id } });
    //Retorna el tema creado
    return newTema;
  } catch (error) {
    throw error;
  }
};


export const getCursosInModulo = async (moduloId) => {
  try {
    // Buscar el módulo por su ID y popular los cursos asociados
    const modulo = await Modulo.findById(moduloId).populate('curso');
    
    if (!modulo) {
      throw new Error("Módulo no encontrado");
    }

    // Si el módulo no tiene cursos asociados, se puede devolver una lista vacía o un mensaje
    if (!modulo.curso || modulo.curso.length === 0) {
      return { mensaje: "No hay cursos asociados a este módulo" };
    }

    return modulo.curso; // Retorna los cursos asociados al módulo
  } catch (error) {
    throw error;
  }
};

export const getTemasInModulo = async (moduloId) => {
  try {
    // Buscar el módulo por su ID y popular los temas asociados
    const modulo = await Modulo.findById(moduloId).populate('tema');
    
    if (!modulo) {
      throw new Error("Módulo no encontrado");
    }

    // Si el módulo no tiene temas asociados, se puede devolver una lista vacía o un mensaje
    if (!modulo.tema || modulo.tema.length === 0) {
      return { mensaje: "No hay temas asociados a este módulo" };
    }

    return modulo.tema; // Retorna los temas asociados al módulo
  } catch (error) {
    throw error;
  }
}