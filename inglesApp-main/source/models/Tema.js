// Tema.js
import mongoose from "mongoose";

const TemaSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      maxlength: 100,
      index: true,
    },
    descripcion: {
      type: String,
      required: true,
      maxlength: 3000,
    },
    modulo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Modulo",
      index: true,
    },
    actividad: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Actividad",
        index: true,
      },
    ],
  },
  { timestamps: {createdAt: "fecha_creacion", updatedAt: "fecha_modificacion" }}
);

export default mongoose.model("Tema", TemaSchema);
