//Curso.js
import mongoose from "mongoose";

const CursoSchema = new mongoose.Schema(
  {
    nombre: {
      unique: true,
      type: String,
      required: true,
      maxlength: 100,
      index: true,
      
    },
    nivel: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    paralelo: {
      type: String,
      required: true,
      enum: ["A", "B"],
      index: true,
    },
    fecha_inicio: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          const isValidDate = value instanceof Date && !isNaN(value);
          const isSameDay =
            isValidDate &&
            value.toISOString().slice(0, 10) ===
              value.toISOString().slice(0, 10);
          return isValidDate && isSameDay;
        },
      },
      index: true,
      toJSON: {
        transform: function (doc, ret) {
          ret.fecha_inicio = ret.fecha_inicio.toISOString().slice(0, 10);
          return ret;
        },
      },
    },

    fecha_fin: {
      type: Date,
      required: true,
      validate: [
        {
          validator: function (value) {
            const isValidDate = value instanceof Date && !isNaN(value);
            const isSameDay =
              isValidDate &&
              value.toISOString().slice(0, 10) ===
                value.toISOString().slice(0, 10);
            return isValidDate && isSameDay;
          },
          message:
            "La fecha de fin debe ser una fecha válida y no puede ser igual a la fecha de inicio.",
        },
        {
          validator: function (value) {
            return this.fecha_inicio < value;
          },
          message: "La fecha de fin debe ser posterior a la fecha de inicio.",
        },
      ],
      index: true,
      toJSON: {
        transform: function (doc, ret) {
          ret.fecha_fin = ret.fecha_fin.toISOString().slice(0, 10);
          return ret;
        },
      },
    },
    usuario: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        index: true,
      },
    ],
    modulo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Modulo",
      index: true,
    },
    seguimiento: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seguimiento",
      index: true,
    }
  },
  {
    timestamps: {
      createdAt: "fecha_creacion",
      updatedAt: "fecha_modificacion",
    },
    toJSON: {
      transform: function (doc, ret) {
        // Eliminar la parte de hora, minutos y segundos de las fechas
        ret.fecha_inicio = ret.fecha_inicio.toISOString().slice(0, 10);
        ret.fecha_fin = ret.fecha_fin.toISOString().slice(0, 10);
        return ret;
      },
    },
  }

);

CursoSchema.pre("validate", async function (next) {
  try {
    const existingCount = await mongoose.model("Curso").countDocuments({
      nivel: this.nivel,
      paralelo: this.paralelo,
    });

    if (existingCount >= 1) {
      throw new Error(
        "No se puede tener más de un curso con el mismo paralelo y nivel"
      );
    }

    const existingNivelCount = await mongoose
      .model("Curso")
      .countDocuments({ nivel: this.nivel });
    if (existingNivelCount >= 2) {
      throw new Error(
        "No se pueden tener más de dos cursos con el mismo nivel"
      );
    }

    next();
  } catch (error) {
    next(error);
  }
});

export default mongoose.model("Curso", CursoSchema);
