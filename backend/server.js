import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'seguros.json');

const app = express();
app.use(cors());
app.use(express.json());

async function leerPolizas() {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
}

async function guardarPolizas(polizas) {
  await fs.writeFile(DATA_FILE, JSON.stringify(polizas, null, 2));
}

app.get('/polizas', async (req, res) => {
  const polizas = await leerPolizas();
  res.json(polizas);
});

app.get('/estadisticas', async (req, res) => {
  const { transmision, comb_electrico, siniestro } = req.query;
  let polizas = await leerPolizas();
  if (transmision) polizas = polizas.filter(p => p.transmision === transmision);
  if (comb_electrico) polizas = polizas.filter(p => p.comb_electrico === comb_electrico);
  if (siniestro !== undefined && siniestro !== '') {
    polizas = polizas.filter(p => p.siniestro === Number(siniestro));
  }

  const total = polizas.length;
  const conSiniestro = polizas.filter(p => p.siniestro === 1).length;
  const sinSiniestro = total - conSiniestro;
  const porcentajeSiniestro = total > 0 ? (conSiniestro / total) * 100 : 0;
  const porcentajeSinSiniestro = total > 0 ? (sinSiniestro / total) * 100 : 0;
  const mediaEdadCoche = total > 0
    ? polizas.reduce((s, p) => s + p.edad_coche, 0) / total
    : 0;
  const mediaEdadTomador = total > 0
    ? polizas.reduce((s, p) => s + p.edad_tomador, 0) / total
    : 0;

  res.json({
    total,
    conSiniestro,
    sinSiniestro,
    porcentajeSiniestro,
    porcentajeSinSiniestro,
    mediaEdadCoche,
    mediaEdadTomador,
  });
});

app.get('/polizas/:id_poliza', async (req, res) => {
  const polizas = await leerPolizas();
  const poliza = polizas.find(p => p.id_poliza === req.params.id_poliza);
  if (!poliza) return res.status(404).json({ error: 'No encontrada' });
  res.json(poliza);
});

app.post('/polizas', async (req, res) => {
  const polizas = await leerPolizas();
  if (polizas.some(p => p.id_poliza === req.body.id_poliza)) {
    return res.status(400).json({ error: 'El id_poliza ya existe' });
  }
  polizas.push(req.body);
  await guardarPolizas(polizas);
  res.status(201).json(req.body);
});

app.put('/polizas', async (req, res) => {
  const polizas = await leerPolizas();
  const idx = polizas.findIndex(p => p.id_poliza === req.body.id_poliza);
  if (idx === -1) return res.status(404).json({ error: 'No encontrada' });
  polizas[idx] = {
    ...polizas[idx],
    ...req.body,
    id_poliza: polizas[idx].id_poliza,
    matricula: polizas[idx].matricula,
  };
  await guardarPolizas(polizas);
  res.json(polizas[idx]);
});

app.delete('/polizas/:id_poliza', async (req, res) => {
  const polizas = await leerPolizas();
  const idx = polizas.findIndex(p => p.id_poliza === req.params.id_poliza);
  if (idx === -1) return res.status(404).json({ error: 'No encontrada' });
  const eliminada = polizas.splice(idx, 1)[0];
  await guardarPolizas(polizas);
  res.json(eliminada);
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Backend escuchando en http://localhost:${PORT}`));
