require('dotenv').config();
const crypto = require('crypto');
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

// Sirve el frontend estático (index.html / indice.html, CSS, JS, imágenes) desde la carpeta raíz del proyecto
app.use(express.static(path.join(__dirname, '..')));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
  connectionTimeoutMillis: 10000,
});

// Reintenta consultas si el compute de Neon estaba suspendido y está despertando
async function queryWithRetry(sql, params = [], retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await pool.query(sql, params);
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
  }
}

// Sube imagen a Cloudinary si existen credenciales en entorno; si es URL http(s), la conserva
async function resolverImagenJoya(imagenEntrada) {
  const valor = String(imagenEntrada || '').trim();
  if (!valor) return '';

  if (/^https?:\/\//i.test(valor)) {
    return valor;
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return valor;
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'sc_joyas';
  const signatureBase = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash('sha1').update(signatureBase).digest('hex');

  const formData = new URLSearchParams();
  formData.append('file', valor);
  formData.append('api_key', apiKey);
  formData.append('timestamp', String(timestamp));
  formData.append('folder', folder);
  formData.append('signature', signature);

  const resp = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Error al subir imagen a Cloudinary: ${errText}`);
  }

  const data = await resp.json();
  return data.secure_url || data.url || valor;
}

const INTERVALO_TASA_DIARIA_MS = 24 * 60 * 60 * 1000;

let cacheTasaBcv = {
  rate: null,
  actualizadoEn: 0,
};

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function formatUserRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.nombre || 'Cliente',
    email: normalizeEmail(row.correo),
    role: row.rol || 'user',
    cart: Array.isArray(row.carrito) ? row.carrito : [],
    creado_en: row.creado_en,
  };
}

async function obtenerTasaBcvDiaria(forzar = false) {
  const ahora = Date.now();

  if (
    !forzar &&
    cacheTasaBcv.rate &&
    ahora - cacheTasaBcv.actualizadoEn < INTERVALO_TASA_DIARIA_MS
  ) {
    return {
      rate: cacheTasaBcv.rate,
      source: 'cache-24h',
      updatedAt: new Date(cacheTasaBcv.actualizadoEn).toISOString(),
    };
  }

  const urlApi = process.env.BCV_API_URL || 'https://ve.dolarapi.com/v1/dolares/oficial';
  const respuesta = await fetch(urlApi);
  if (!respuesta.ok) {
    throw new Error(`Fallo al consultar tasa externa: ${respuesta.status}`);
  }

  const datos = await respuesta.json();
  const tasa = Number(datos.promedio ?? datos.rate ?? datos.valor);
  if (!Number.isFinite(tasa) || tasa <= 0) {
    throw new Error('La respuesta de la API externa devolvió una tasa no válida');
  }

  cacheTasaBcv = { rate: tasa, actualizadoEn: ahora };
  return {
    rate: tasa,
    source: 'api-diaria',
    updatedAt: new Date(ahora).toISOString(),
  };
}

// Crea o actualiza las tablas joyas y usuarios en PostgreSQL (Neon)
async function inicializarBaseDeDatos() {
  try {
    await queryWithRetry(`
      CREATE TABLE IF NOT EXISTS joyas (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        categoria VARCHAR(120) DEFAULT 'JOYERÍA',
        precio NUMERIC(12, 2) NOT NULL CHECK (precio >= 0),
        precio_costo NUMERIC(12, 2) DEFAULT 0 CHECK (precio_costo >= 0),
        descripcion TEXT DEFAULT '',
        imagen_url TEXT DEFAULT '',
        creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await queryWithRetry(`
      ALTER TABLE joyas
      ADD COLUMN IF NOT EXISTS categoria VARCHAR(120) DEFAULT 'JOYERÍA',
      ADD COLUMN IF NOT EXISTS precio_costo NUMERIC(12, 2) DEFAULT 0 CHECK (precio_costo >= 0),
      ADD COLUMN IF NOT EXISTS descripcion TEXT DEFAULT '',
      ADD COLUMN IF NOT EXISTS imagen_url TEXT DEFAULT '';
    `);

    await queryWithRetry(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        correo VARCHAR(255) UNIQUE NOT NULL,
        contrasena TEXT NOT NULL,
        rol VARCHAR(30) NOT NULL DEFAULT 'user',
        carrito JSONB NOT NULL DEFAULT '[]'::jsonb,
        creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await queryWithRetry(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_usuarios_correo_lower
      ON usuarios (LOWER(TRIM(correo)));
    `);

    console.log('Tablas "joyas" y "usuarios" verificadas/listas en PostgreSQL');
  } catch (err) {
    console.error('Error al inicializar la base de datos:', err.message);
  }
}

// Ruta ligera de pulso para mantener activo Render (ping cada 10-12 min)
app.get('/health', (req, res) => {
  res.status(200).json({
    ok: true,
    status: 'awake',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Ruta de verificación de estado del backend
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API de SC Joyas activa' });
});

// Ruta de verificación de conexión a PostgreSQL
app.get('/api/health/db', async (req, res) => {
  try {
    const result = await queryWithRetry('SELECT NOW() AS hora_servidor');
    res.json({ connected: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ connected: false, error: err.message });
  }
});

// Obtener tasa del día actualizada con refresco diario y caché de 24h
app.get('/api/tasa-bcv', async (req, res) => {
  const forzar = req.query.force === '1';
  try {
    const info = await obtenerTasaBcvDiaria(forzar);
    res.json(info);
  } catch (err) {
    if (cacheTasaBcv.rate) {
      return res.json({
        rate: cacheTasaBcv.rate,
        source: 'respaldo-cache',
        updatedAt: new Date(cacheTasaBcv.actualizadoEn).toISOString(),
        warning: err.message,
      });
    }
    res.status(502).json({
      error: 'No se pudo obtener la tasa del día',
      detalle: err.message,
    });
  }
});

// Registro de cliente con correo único en PostgreSQL
app.post('/api/auth/register', async (req, res) => {
  try {
    const cleanName = String(req.body.name || req.body.nombre || 'Cliente').trim() || 'Cliente';
    const cleanEmail = normalizeEmail(req.body.email || req.body.correo);
    const password = String(req.body.password || req.body.contrasena || '');

    if (!cleanEmail || !cleanEmail.includes('@')) {
      return res.status(400).json({ message: 'Debes indicar un correo electrónico válido.' });
    }
    if (!password || password.length < 4) {
      return res.status(400).json({ message: 'Debes indicar una contraseña válida.' });
    }

    const existing = await pool.query(
      'SELECT id FROM usuarios WHERE LOWER(TRIM(correo)) = $1 LIMIT 1',
      [cleanEmail]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'Ese correo ya está registrado.' });
    }

    const result = await pool.query(
      `INSERT INTO usuarios (nombre, correo, contrasena, rol, carrito)
       VALUES ($1, $2, $3, 'user', '[]'::jsonb)
       RETURNING id, nombre, correo, rol, carrito, creado_en`,
      [cleanName, cleanEmail, password]
    );

    return res.status(201).json({
      message: 'Cuenta creada satisfactoriamente',
      user: formatUserRow(result.rows[0]),
    });
  } catch (err) {
    if (err && err.code === '23505') {
      return res.status(409).json({ message: 'Ese correo ya está registrado.' });
    }
    console.error('Error en /api/auth/register:', err);
    return res.status(500).json({ message: 'Error al registrar el usuario en la base de datos.' });
  }
});

// Inicio de sesión de cliente desde PostgreSQL
app.post('/api/auth/login', async (req, res) => {
  try {
    const cleanEmail = normalizeEmail(req.body.email || req.body.correo);
    const password = String(req.body.password || req.body.contrasena || '');

    if (!cleanEmail || !password) {
      return res.status(400).json({ message: 'Ingresa tu correo y contraseña.' });
    }

    const result = await pool.query(
      'SELECT id, nombre, correo, contrasena, rol, carrito, creado_en FROM usuarios WHERE LOWER(TRIM(correo)) = $1 LIMIT 1',
      [cleanEmail]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
    }

    const row = result.rows[0];
    if (row.contrasena !== password) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
    }

    return res.json({
      message: 'Sesión iniciada',
      user: formatUserRow(row),
    });
  } catch (err) {
    console.error('Error en /api/auth/login:', err);
    return res.status(500).json({ message: 'Error al iniciar sesión.' });
  }
});

// Listar usuarios/clientes registrados para el panel de administración
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, nombre, correo, rol, carrito, creado_en FROM usuarios ORDER BY id DESC'
    );
    const users = result.rows.map(formatUserRow);
    return res.json({ users });
  } catch (err) {
    console.error('Error en GET /api/users:', err);
    return res.status(500).json({ message: 'Error al consultar los usuarios.' });
  }
});

// Guardar/sincronizar el carrito persistente de un usuario en PostgreSQL
app.put('/api/users/:email/cart', async (req, res) => {
  try {
    const cleanEmail = normalizeEmail(req.params.email || req.body.email);
    const cartItems = Array.isArray(req.body.cart) ? req.body.cart : [];

    if (!cleanEmail) {
      return res.status(400).json({ message: 'Correo inválido.' });
    }

    const result = await pool.query(
      `UPDATE usuarios
       SET carrito = $1::jsonb
       WHERE LOWER(TRIM(correo)) = $2
       RETURNING id, nombre, correo, rol, carrito, creado_en`,
      [JSON.stringify(cartItems), cleanEmail]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado.' });
    }

    return res.json({ user: formatUserRow(result.rows[0]) });
  } catch (err) {
    console.error('Error en PUT /api/users/:email/cart:', err);
    return res.status(500).json({ message: 'Error al guardar el carrito.' });
  }
});

// Obtener todas las joyas ordenadas por ID descendente
app.get('/api/joyas', async (req, res) => {
  try {
    const result = await queryWithRetry('SELECT * FROM joyas ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener las joyas' });
  }
});

// Insertar una nueva joya en PostgreSQL (con imagen persistente en Cloudinary o URL)
app.post('/api/joyas', async (req, res) => {
  try {
    const nombre = String(req.body.nombre || req.body.title || '').trim();
    const categoria = String(req.body.categoria || req.body.category || 'JOYERÍA').trim();
    const descripcion = String(req.body.descripcion || req.body.desc || '').trim();
    const precioNum = Number(req.body.precio ?? req.body.priceUsd);
    const costoNum = Number(req.body.precio_costo ?? req.body.costUsd ?? 0);
    const imagenBruta = req.body.imagen_url || req.body.img || '';

    if (!nombre || Number.isNaN(precioNum) || precioNum < 0) {
      return res.status(400).json({
        error: 'Debes indicar un nombre válido y un precio numérico mayor o igual a 0',
      });
    }

    const imagenFinal = await resolverImagenJoya(imagenBruta);

    const result = await queryWithRetry(
      `INSERT INTO joyas (nombre, categoria, precio, precio_costo, descripcion, imagen_url)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        nombre,
        categoria,
        precioNum,
        Number.isFinite(costoNum) && costoNum >= 0 ? costoNum : 0,
        descripcion,
        imagenFinal,
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al insertar la joya', detalle: err.message });
  }
});

// Asegura que la raíz cargue index.html o indice.html si existe
app.get('/', (req, res) => {
  const indexHtml = path.join(__dirname, '..', 'index.html');
  const indiceHtml = path.join(__dirname, '..', 'indice.html');
  if (fs.existsSync(indexHtml)) {
    return res.sendFile(indexHtml);
  }
  if (fs.existsSync(indiceHtml)) {
    return res.sendFile(indiceHtml);
  }
  return res.status(404).send('No se encontró index.html ni indice.html en la raíz del proyecto.');
});

app.listen(port, async () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
  await inicializarBaseDeDatos();
});