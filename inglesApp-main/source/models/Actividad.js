// Actividad.js
import mongoose from "mongoose";
import moment from "moment";

const ActividadSchema = new mongoose.Schema(
  {
    tipo_actividad: {
      type: String,
      required: true,
      enum: ["writing", "reading", "speaking", "listening", "lesson", "exam"],
      index: true,
    },
    instruccion: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    fecha_creacion: {
      type: Date,
      default: Date.now,
    },
    fecha_limite: {
      type: Date,
      required: true,
      validate: {
        validator: function (fechaLimite) {
          // Obtener la fecha de creación actualizada
          const fechaCreacion = this.fecha_creacion || Date.now();
          // Calcular la diferencia en minutos
          const diferenciaMinutos = moment(fechaLimite).diff(
            moment(fechaCreacion),
            "minutes"
          );
          // Verificar si la diferencia es mayor o igual a 5 minutos
          return diferenciaMinutos >= 5;
        },
        message:
          "La fecha límite debe tener al menos 5 minutos de diferencia con la fecha de creación.",
      },
    },
    estado: {
      type: String,
      required: true,
      enum: ["pendiente", "completada", "calificada"],
      default: "pendiente",
    },
    tipo_recurso: {
      type: String,
      required: true,
      enum: [
        "foro",
        "pdf",
        "audio",
        "video",
        "quizz",
        "imagen",
        "texto",
        "prueba",
      ],
      index: true,
    },

    entregas: [
      new mongoose.Schema({
        fecha: {
          type: Date,
          default: Date.now,
        },
        contenido_recurso: {
          type: String,
          maxlength: 1000,
          required: true,
        },
      },
      {
        validate: {
          validator: function (v) {
            // Aquí 'this' se refiere a la instancia individual de 'entregas'
            // Puedes realizar validaciones sobre 'v', que sería el valor de 'entregas'
            return v.length <= 3;
          },
          message: "No se pueden hacer más de 3 entregas.",
        }
      })
    ],

    tema: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tema",
      index: true,
    },

    evaluacion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Evaluacion",
      index: true,
    },
    estudiante: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        index: true,
      },
    ],
    profesor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      index: true,
    },
    seguimiento: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seguimiento",
      index: true,
    },
  },
  {
    timestamps: {
      createdAt: "fecha_establece",
      updatedAt: "fecha_actualizacion",
    },
  }
);
// Formatear fechas al toJSON
ActividadSchema.set("toJSON", {
  transform: function (doc, ret) {
    ret.fecha_creacion = moment(ret.fecha_creacion).format(
      "YYYY-MM-DD HH:mm:ss"
    );
    ret.fecha_limite = moment(ret.fecha_limite).format("YYYY-MM-DD HH:mm:ss");

    if (ret.entregas && ret.entregas.length > 0) {
      ret.entregas.forEach((entrega) => {
        if (entrega.fecha) {
          entrega.fecha = moment(entrega.fecha).format("YYYY-MM-DD HH:mm:ss");
        }
      });
    }
    ///
    return ret;
  },
});

export default mongoose.model("Actividad", ActividadSchema);
