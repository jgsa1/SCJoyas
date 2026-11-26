require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Sirve el frontend estático (index.html, CSS, JS, imágenes) desde la carpeta raíz del proyecto
app.use(express.static(path.join(__dirname, '..')));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
});

// Crea la tabla joyas si aún no existe en PostgreSQL
async function inicializarBaseDeDatos() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS joyas (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        precio NUMERIC(12, 2) NOT NULL CHECK (precio >= 0),
        creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Tabla "joyas" verificada/lista en PostgreSQL');
  } catch (err) {
    console.error('Error al inicializar la base de datos:', err.message);
  }
}

// Ruta de verificación de estado del backend
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API de SC Joyas activa' });
});

// Ruta de verificación de conexión a PostgreSQL
app.get('/api/health/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS hora_servidor');
    res.json({ connected: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ connected: false, error: err.message });
  }
});

// Obtener todas las joyas ordenadas por ID descendente
app.get('/api/joyas', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM joyas ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener las joyas' });
  }
});

// Insertar una nueva joya en PostgreSQL
app.post('/api/joyas', async (req, res) => {
  try {
    const { nombre, precio } = req.body;
    const precioNum = Number(precio);

    if (!nombre || !nombre.trim() || Number.isNaN(precioNum) || precioNum < 0) {
      return res.status(400).json({
        error: 'Debes indicar un nombre válido y un precio numérico mayor o igual a 0',
      });
    }

    const result = await pool.query(
      'INSERT INTO joyas (nombre, precio) VALUES ($1, $2) RETURNING *',
      [nombre.trim(), precioNum]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al insertar la joya' });
  }
});

// Asegura que la raíz cargue index.html si existe
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.listen(port, async () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
  await inicializarBaseDeDatos();
});