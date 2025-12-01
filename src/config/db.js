const mysql = require('mysql2/promise'); // Usamos la API de 'promise' para Async/Await
require('dotenv').config(); // Carga las variables del archivo .env

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  dateStrings: true, // Evita desfase horario
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = db;
