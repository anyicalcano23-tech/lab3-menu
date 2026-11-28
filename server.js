const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const app = express();
const db = new DatabaseSync(process.env.DB_PATH || path.join(__dirname, 'data', 'app.db'));

db.exec(`
CREATE TABLE IF NOT EXISTS usuarios(id INTEGER PRIMARY KEY AUTOINCREMENT, usuario TEXT UNIQUE NOT NULL, clave TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS registros(id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL, correo TEXT, telefono TEXT);
CREATE TABLE IF NOT EXISTS solicitudes(id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, cedula TEXT, correo TEXT, carrera TEXT, semestre TEXT, comentario TEXT, creado TEXT DEFAULT CURRENT_TIMESTAMP);
`);

// Usuario inicial (cambiar con variables de entorno ADMIN_USER / ADMIN_PASS)
const u = process.env.ADMIN_USER || 'profesora';
const p = process.env.ADMIN_PASS || 'uasd2026';
if (!db.prepare('SELECT 1 FROM usuarios WHERE usuario=?').get(u)) {
  db.prepare('INSERT INTO usuarios(usuario,clave) VALUES(?,?)').run(u, bcrypt.hashSync(p, 10));
}

app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'cambia-esto-en-produccion',
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 4 }
}));

const auth = (req, res, next) => req.session.u ? next() : (req.path.startsWith('/api') ? res.status(401).json({ error: 'No autorizado' }) : res.redirect('/login.html'));

// ---- Login ----
app.post('/api/login', (req, res) => {
  const { usuario, clave } = req.body || {};
  const row = db.prepare('SELECT * FROM usuarios WHERE usuario=?').get(String(usuario || ''));
  if (!row || !bcrypt.compareSync(String(clave || ''), row.clave)) return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
  req.session.u = row.usuario;
  res.json({ ok: true });
});
app.post('/api/logout', (req, res) => req.session.destroy(() => res.json({ ok: true })));
app.get('/api/me', auth, (req, res) => res.json({ usuario: req.session.u }));

// ---- Menú dinámico (lee menu.json) ----
app.get('/api/menu', auth, (req, res) => {
  res.json(JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'menu.json'), 'utf8')));
});

// ---- CRUD de registros ----
app.get('/api/registros', auth, (req, res) => res.json(db.prepare('SELECT * FROM registros ORDER BY id DESC').all()));
app.post('/api/registros', auth, (req, res) => {
  const { nombre, correo, telefono } = req.body || {};
  if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });
  const r = db.prepare('INSERT INTO registros(nombre,correo,telefono) VALUES(?,?,?)').run(nombre, correo || '', telefono || '');
  res.json({ id: Number(r.lastInsertRowid) });
});
app.put('/api/registros/:id', auth, (req, res) => {
  const { nombre, correo, telefono } = req.body || {};
  if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });
  db.prepare('UPDATE registros SET nombre=?,correo=?,telefono=? WHERE id=?').run(nombre, correo || '', telefono || '', req.params.id);
  res.json({ ok: true });
});
app.delete('/api/registros/:id', auth, (req, res) => { db.prepare('DELETE FROM registros WHERE id=?').run(req.params.id); res.json({ ok: true }); });

// ---- Formulario de varias páginas ----
app.get('/api/solicitudes', auth, (req, res) => res.json(db.prepare('SELECT * FROM solicitudes ORDER BY id DESC').all()));
app.post('/api/solicitudes', auth, (req, res) => {
  const { nombre, cedula, correo, carrera, semestre, comentario } = req.body || {};
  if (!nombre || !cedula || !correo || !carrera) return res.status(400).json({ error: 'Faltan datos obligatorios' });
  db.prepare('INSERT INTO solicitudes(nombre,cedula,correo,carrera,semestre,comentario) VALUES(?,?,?,?,?,?)').run(nombre, cedula, correo, carrera, semestre || '', comentario || '');
  res.json({ ok: true });
});

// ---- Validador de cédula (módulo 10) ----
function validarCedula(c) {
  c = String(c).replace(/\D/g, '');
  if (c.length !== 11) return false;
  let suma = 0;
  for (let i = 0; i < 10; i++) {
    let v = Number(c[i]) * (i % 2 === 0 ? 1 : 2);
    if (v >= 10) v = Math.floor(v / 10) + (v % 10);
    suma += v;
  }
  return (10 - (suma % 10)) % 10 === Number(c[10]);
}
app.get('/api/cedula/:num', auth, (req, res) => {
  const ok = validarCedula(req.params.num);
  res.json({ cedula: req.params.num, valida: ok, mensaje: ok ? 'Cédula válida' : 'Cédula inválida' });
});

// ---- Páginas ----
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', auth, (req, res) => res.sendFile(path.join(__dirname, 'private', 'app.html')));
app.use('/m', auth, express.static(path.join(__dirname, 'private', 'modules')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor en http://localhost:' + PORT));