const express = require('express');
const pool = require('../db');

const router = express.Router();

// ---------- Funciones de ayuda (se usan en varias rutas) ----------

async function procesoActivo() {
  const [filas] = await pool.query(
    `SELECT * FROM PROCESOS
     WHERE NOW() BETWEEN diahorainicio AND diahorafin
     LIMIT 1`
  );
  return filas[0] || null;
}

async function trabajadorPorDni(dni) {
  const [filas] = await pool.query(
    'SELECT idtrabajador, apellidos, nombres FROM TRABAJADORES WHERE dni = ?',
    [dni]
  );
  return filas[0] || null;
}

// ---------- 1. VERIFICAR el DNI (botón "Buscar") ----------

router.post('/verificar', async (req, res) => {
  const dni = String(req.body.dni ?? '').trim();
  if (!/^\d{8}$/.test(dni)) {
    return res.status(400).json({ error: 'El DNI debe tener 8 dígitos' });
  }

  try {
    const trabajador = await trabajadorPorDni(dni);
    if (!trabajador) return res.status(404).json({ error: 'DNI no registrado' });

    const proceso = await procesoActivo();
    if (!proceso) {
      return res.json({ trabajador, proceso: null, yaVoto: false, candidatos: [] });
    }

    const [votos] = await pool.query(
      'SELECT 1 FROM VOTOS WHERE idtrabajador = ? AND idproceso = ?',
      [trabajador.idtrabajador, proceso.idproceso]
    );
    if (votos.length > 0) {
      return res.json({ trabajador, proceso, yaVoto: true, candidatos: [] });
    }

    const [candidatos] = await pool.query(
      `SELECT c.idcandidato, c.slogan, t.apellidos, t.nombres
       FROM CANDIDATOS c
       JOIN TRABAJADORES t ON t.idtrabajador = c.idtrabajador
       WHERE c.idproceso = ?
       ORDER BY c.idcandidato`,
      [proceso.idproceso]
    );
    res.json({ trabajador, proceso, yaVoto: false, candidatos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al verificar el DNI' });
  }
});

// ---------- 2. VOTAR ----------

router.post('/', async (req, res) => {
  const dni = String(req.body.dni ?? '').trim();
  const idcandidato = Number(req.body.idcandidato);
  if (!/^\d{8}$/.test(dni) || !Number.isInteger(idcandidato)) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  try {
    const trabajador = await trabajadorPorDni(dni);
    if (!trabajador) return res.status(404).json({ error: 'DNI no registrado' });

    const proceso = await procesoActivo();
    if (!proceso) {
      return res.status(409).json({ error: 'No existen comicios activos en este momento' });
    }

    // El candidato elegido debe pertenecer al proceso activo
    const [candidato] = await pool.query(
      'SELECT idcandidato FROM CANDIDATOS WHERE idcandidato = ? AND idproceso = ?',
      [idcandidato, proceso.idproceso]
    );
    if (candidato.length === 0) {
      return res.status(400).json({ error: 'El candidato no pertenece al proceso activo' });
    }

    await pool.query(
      'INSERT INTO VOTOS (idtrabajador, idproceso, idcandidato) VALUES (?, ?, ?)',
      [trabajador.idtrabajador, proceso.idproceso, idcandidato]
    );
    res.status(201).json({ mensaje: 'Voto registrado correctamente' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya registraste tu voto en este proceso' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error al registrar el voto' });
  }
});

// ---------- 3. RESULTADOS de un proceso (para el Home) ----------

router.get('/resultados/:idproceso', async (req, res) => {
  try {
    const [proceso] = await pool.query(
      'SELECT * FROM PROCESOS WHERE idproceso = ?',
      [req.params.idproceso]
    );
    if (proceso.length === 0) return res.status(404).json({ error: 'Proceso no encontrado' });

    const [filas] = await pool.query(
      `SELECT c.idcandidato, c.slogan, t.apellidos, t.nombres,
              COUNT(v.idvoto) AS puntos
       FROM CANDIDATOS c
       JOIN TRABAJADORES t ON t.idtrabajador = c.idtrabajador
       LEFT JOIN VOTOS v ON v.idcandidato = c.idcandidato
       WHERE c.idproceso = ?
       GROUP BY c.idcandidato, c.slogan, t.apellidos, t.nombres
       ORDER BY puntos DESC, t.apellidos`,
      [req.params.idproceso]
    );

    const total = filas.reduce((suma, f) => suma + f.puntos, 0);
    const resultados = filas.map(f => ({
      ...f,
      porcentaje: total > 0 ? Math.round((f.puntos * 10000) / total) / 100 : 0
    }));

    res.json({ proceso: proceso[0], total, resultados });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los resultados' });
  }
});

module.exports = router;