// Evaluacion.js
import mongoose from "mongoose";
import moment from "moment";

const validateCalificacion = function (value) {
  return /^(\d{1,2}(\.\d{1,2})?|10)$/.test(value.toString());
};

const EvaluacionSchema = new mongoose.Schema(
  {
    calificacion: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
      validate: {
        validator: validateCalificacion,
        message: "La calificación debe estar entre 0 y 10",
      },
      default: 0,
    },
    dificultad: {
      type: String,
      required: true,
      enum: ["Muy Fácil", "Fácil", "Moderado", "Difícil", "Muy Difícil"],
      index: true,
    },
    intentos_max: {
      type: Number,
      min: 5,
      max: 5,
      default: 5,
    },
    maxima_calificacion: {
      type: Number,
      min: 10,
      max: 10,
      default: 10,
    },
    contar_intentos: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    fecha_calificacion: {
      type: Date,
      default: Date.now,
      get: (date) => moment(date).format("YYYY-MM-DD HH:mm:ss"),
    },
    numero_parcial: {
      type: Number,
      min: 1,
      max: 2,
    },
    nota_total: {
      type: Number,
      validate: {
        validator: Number.isInteger,
        message: "La nota total debe ser un número entero",
      },
      min: 0,
      default: null,
    },
    feedback: {
      type: String,
      required: false,
      default: "",
    },
    seguimiento: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seguimiento",
        index: true,
      },
    ],
    actividad: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Actividad",
      index: true,
    },
    usuario: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        index: true,
      },
    ],
  },
  {
    timestamps: {
      createdAt: "fecha_creacion",
      updatedAt: "fecha_modificacion",
    },
  }
);

EvaluacionSchema.set('toJSON', {
  transform: function (doc, ret) {
    ret.fecha_calificacion = moment(ret.fecha_calificacion).format('YYYY-MM-DD HH:mm:ss');
    return ret;
  }
});

export default mongoose.model("Evaluacion", EvaluacionSchema);
