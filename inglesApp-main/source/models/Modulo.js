// Modulo.js
import mongoose from "mongoose";

const ModuloSchema = new mongoose.Schema(
  {
    nombres: {
      type: String,
      required: true,
      enum: ["A1", "A2", "B1", "B2", "C1"],
      unique: true,
      index: true,
    },
    dificultad: {
      type: String,
      required: true,
      enum: ["Principiante", "Intermedio", "Avanzado"],
      index: true,
    },
    curso: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Curso",
        index: true,
      },
    ],
    tema: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tema",
        index: true,
      },
    ],
  },
  { timestamps: {createdAt: "fecha_creacion", updatedAt: "fecha_modificacion" }}
);

ModuloSchema.pre("validate", async function (next) {
  try {
    const maxModulesPerDifficulty = 2; // Puedes ajustar este valor según tus necesidades
    const existingCount = await mongoose
      .model("Modulo")
      .countDocuments({ dificultad: this.dificultad });

    if (existingCount >= maxModulesPerDifficulty) {
      throw new Error(
        `No se pueden tener más de ${maxModulesPerDifficulty} módulos con la misma dificultad`
      );
    }

    next();
  } catch (error) {
    next(error);
  }
});

export default mongoose.model("Modulo", ModuloSchema);
