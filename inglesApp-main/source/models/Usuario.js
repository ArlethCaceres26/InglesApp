//Usuario.js
import mongoose from "mongoose";
import mongooseBcrypt from "mongoose-bcrypt";

const validateCedula = (value) => {
  if (value.length !== 10) {
    return false;
  }
  
  let provincia = parseInt(value.substr(0, 2));
  if (provincia < 1 || provincia > 24) {
    return false;
  }

  let tercerDigito = parseInt(value[2]);
  if (tercerDigito < 0 || tercerDigito > 6) {
    return false;
  }

  let total = 0;
  let coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let digitos = value.split("").map(Number);

  for (let i = 0; i < coeficientes.length; i++) {
    let valor = digitos[i] * coeficientes[i];
    total += valor > 9 ? valor - 9 : valor;
  }

  let ultimoDigito = total % 10 === 0 ? 0 : 10 - (total % 10);

  return ultimoDigito === digitos[9];
};

const UsuarioSchema = new mongoose.Schema(
  {
    cedula: { // boolean, JWT
      unique: true,
      type: String,
      required: true,
      index: true,
      validate: {
        validator: validateCedula,
        message: "Cédula no válida",
      },
    },
    nombres: {
      type: String,
      required: true,
      maxlength: 100,
    },
    apellidos: {
      type: String,
      required: true,
      maxlength: 100,
    },
    correo: {
      type: String,
      required: true,
      maxlength: 100,
      unique: true,
      validate: {
        validator: function (value) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        },
        message: "Formato de correo electrónico no válido",
      },
    },
    contrasena: {
      type: String,
      required: true,
      maxlength: 100,
      bcrypt: true, // Indica a mongoose-bcrypt que aplique hashing a este campo
    },
    tipo_rol: {
      type: String,
      required: true,
      enum: ["Admin", "Profesor", "Alumno"],
      index: true,
    },
    maximo_ingreso: {
      type: Number,
      min: 5,
      max: 5,
      default: 5,
    },
    intentos_usuario: {
      type: Number,
      min: 0,
      max: 5,
      default:0
    },
    evaluacion: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Evaluacion",
        index: true,
      },
    ],
    seguimiento: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seguimiento",
        index: true,
      },
    ],
    actividad: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Actividad",
        index: true,
      },
    ],
    curso: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Curso",
      index: true,
    },
  },
  { timestamps: {createdAt: "fecha_creacion", updatedAt: "fecha_modificacion" }}
);

UsuarioSchema.plugin(mongooseBcrypt);

export default mongoose.model("Usuario", UsuarioSchema);

