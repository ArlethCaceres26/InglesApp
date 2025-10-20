// Seguimiento.js
import mongoose from "mongoose";

const SeguimientoSchema = new mongoose.Schema(
  {
    rendimiento: {
      type: String,
      required: true,
      enum: ["Malo", "Regular", "Bueno", "Excelente"],
      index: true,
    },
    porcentaje_completitud: {
      type: Number,
      validate: {
        validator: Number.isInteger,
      },
      min: 0,
      max: 100,
      default: 0,
    },
    tiempo_uso_minutos: {//date minutos horas seg
      type: Number,
      validate: {
        validator: Number.isInteger,
      },
      min: 0,
      default: 0,
    },
    actividad: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Actividad",
        index: true,
      },
    ],
    evaluacion: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Evaluacion",
        index: true,
      },
    ],
    usuario: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        index: true,
      },
    ],
    curso: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Curso",
        index: true,
      },
    ],
  },
  { timestamps: {createdAt: "fecha_creacion", updatedAt: "fecha_modificacion" }}
);

export default mongoose.model("Seguimiento", SeguimientoSchema);
