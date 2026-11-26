const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Database
const db = new Database(path.join(__dirname, 'morthai.db'));

// Auto-create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS patients (
    id TEXT PRIMARY KEY,
    hn TEXT UNIQUE,
    title TEXT,
    first_name TEXT,
    last_name TEXT,
    dob TEXT,
    gender TEXT,
    phone TEXT,
    address TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS visits (
    id TEXT PRIMARY KEY,
    patient_id TEXT,
    visit_date TEXT,
    chief_complaint TEXT,
    diagnosis TEXT,
    treatment TEXT,
    practitioner TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// Patients API
app.get('/api/patients', (req, res) => {
  const patients = db.prepare('SELECT * FROM patients ORDER BY created_at DESC LIMIT 100').all();
  res.json(patients);
});

app.post('/api/patients', (req, res) => {
  const { hn, title, first_name, last_name, dob, gender, phone, address } = req.body;
  const id = 'p_' + Date.now();
  db.prepare(`INSERT INTO patients (id, hn, title, first_name, last_name, dob, gender, phone, address) VALUES (?,?,?,?,?,?,?,?,?)`).run(id, hn, title, first_name, last_name, dob, gender, phone, address);
  res.json({ id, hn, title, first_name, last_name });
});

app.get('/api/patients/:id', (req, res) => {
  const patient = db.prepare('SELECT * FROM patients WHERE id = ?').get(req.params.id);
  res.json(patient || {});
});

// Visits API
app.get('/api/visits', (req, res) => {
  const visits = db.prepare('SELECT * FROM visits ORDER BY created_at DESC LIMIT 100').all();
  res.json(visits);
});

app.post('/api/visits', (req, res) => {
  const { patient_id, visit_date, chief_complaint, diagnosis, treatment, practitioner } = req.body;
  const id = 'v_' + Date.now();
  db.prepare(`INSERT INTO visits (id, patient_id, visit_date, chief_complaint, diagnosis, treatment, practitioner) VALUES (?,?,?,?,?,?,?)`).run(id, patient_id, visit_date, chief_complaint, diagnosis, treatment, practitioner);
  res.json({ id });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`MorThai Web Backend running on port ${PORT}`);
});