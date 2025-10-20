//app.js
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import actividad from "./routes/actividad.routes.js";
import curso from "./routes/curso.routes.js";
import evaluacion from "./routes/evaluacion.routes.js";
import modulo from "./routes/modulo.routes.js";
import seguimiento from "./routes/seguimiento.routes.js";
import tema from "./routes/tema.routes.js";
import usuario from "./routes/usuario.routes.js";


const app = express();

dotenv.config();

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO);

    console.log("🚀 Conectado a MongoDB!");
  } catch (error) {
    console.error("Error al conectar a MongoDB:", error);
    throw createError(500, "Error al conectar a MongoDB");
  }
};

app.use((err, req, res, next) => {
  const errorStatus = err.status || 500;
  const errorMessage = err.message || "Algo salió mal.";
  return res.status(errorStatus).json({
    success: false,
    status: errorStatus,
    message: errorMessage,
    stack: err.stack,
  });
});

mongoose.connection.on("connected", () => {
  console.log("🍃 ¡MongoDB conectado!\n");
});

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('<h1>Hola mundo</h1>');
});

app.use("/api/actividad", actividad);
app.use("/api/curso", curso);
app.use("/api/evaluacion", evaluacion);
app.use("/api/modulo", modulo);
app.use("/api/seguimiento", seguimiento);
app.use("/api/tema", tema);
app.use("/api/usuario", usuario);

app.use("/api/auth", usuario);

connect();

app.listen(8800, () => {
  console.log("⚡ Conectado al backend!");
});
