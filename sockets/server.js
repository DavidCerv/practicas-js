// server.js
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { db } from "./db.js"; // conexión a MySQL

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static("public"));

// Al conectarse un cliente
io.on("connection", async (socket) => {
  console.log(`🟢 Usuario conectado: ${socket.id}`);

  // 1️⃣ Al conectarse, carga mensajes previos
  const [mensajes] = await db.query("SELECT * FROM users ORDER BY Usuario ASC");
  mensajes.forEach((m) => {
    socket.emit("mensaje", { id: m.usuario_id || "🗃️BD", msg: m.mensaje });
  });

  // 2️⃣ Cuando alguien envía un mensaje nuevo
  socket.on("mensaje", async (msg) => {
    console.log(`💬 Mensaje de ${socket.id}: ${msg}`);

    // Guardar en MySQL
    await db.query("INSERT INTO users (usuario, mensaje) VALUES (?, ?)", [
      socket.id,
      msg
    ]);

    // Enviar a todos los conectados
    io.emit("mensaje", { id: socket.id, msg });
  });

  // 3️⃣ Cuando alguien se desconecta
  socket.on("disconnect", () => {
    console.log(`🔴 Usuario desconectado: ${socket.id}`);
  });
});

server.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});
