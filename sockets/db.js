// db.js
import mysql from "mysql2/promise";

export const db = await mysql.createConnection({
  host: "localhost",     // Servidor local (XAMPP)
  user: "root",          // Usuario por defecto
  password: "",          // Deja vacío si no tienes contraseña en phpMyAdmin
  database: "proyecto_chat",  // 👈 Nombre exacto de tu base de datos
  port: 3306,            // Puerto por defecto de MySQL en XAMPP
  charset: "utf8mb4"     // Soporte para caracteres especiales y emojis
});

console.log("✅ Conectado a la base de datos proyecto_chat en el puerto 3306");
