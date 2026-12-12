const express = require('express');
const pool = require('../db');

const router = express.Router();

// El estado se calcula en SQL comparando NOW() (la hora actual) con el horario del proceso
const SQL_ESTADO = `
  CASE
    WHEN NOW() < diahorainicio THEN 'PROXIMO'
    WHEN NOW() > diahorafin    THEN 'FINALIZADO'
    ELSE 'ACTIVO'
  END AS estado`;

// LISTAR todos los procesos, con su estado (para los selectores del Home y de Equipos)
router.get('/', async (req, res) => {
  try {
    const [filas] = await pool.query(
      `SELECT *, ${SQL_ESTADO} FROM PROCESOS ORDER BY diahorainicio DESC`
    );
    res.json(filas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al listar los procesos' });
  }
});

// PROCESO ACTIVO ahora mismo (o null si no hay ninguno). Va ANTES de '/:id/...'
router.get('/activo', async (req, res) => {
  try {
    const [filas] = await pool.query(
      `SELECT *, ${SQL_ESTADO} FROM PROCESOS
       WHERE NOW() BETWEEN diahorainicio AND diahorafin
       LIMIT 1`
    );
    res.json(filas[0] || null);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al buscar el proceso activo' });
  }
});

// CANDIDATOS de un proceso, cada uno con su lista de propuestas
router.get('/:id/candidatos', async (req, res) => {
  try {
    const [proceso] = await pool.query(
      `SELECT *, ${SQL_ESTADO} FROM PROCESOS WHERE idproceso = ?`,
      [req.params.id]
    );
    if (proceso.length === 0) return res.status(404).json({ error: 'Proceso no encontrado' });

    const [candidatos] = await pool.query(
      `SELECT c.idcandidato, c.slogan, t.apellidos, t.nombres
       FROM CANDIDATOS c
       JOIN TRABAJADORES t ON t.idtrabajador = c.idtrabajador
       WHERE c.idproceso = ?
       ORDER BY c.idcandidato`,
      [req.params.id]
    );

    const [propuestas] = await pool.query(
      `SELECT p.idcandidato, p.propuesta
       FROM PROPUESTAS p
       JOIN CANDIDATOS c ON c.idcandidato = p.idcandidato
       WHERE c.idproceso = ?
       ORDER BY p.idpropuesta`,
      [req.params.id]
    );

    // Une cada candidato con sus propuestas
    const resultado = candidatos.map(c => ({
      ...c,
      propuestas: propuestas
        .filter(p => p.idcandidato === c.idcandidato)
        .map(p => p.propuesta)
    }));

    res.json({ proceso: proceso[0], candidatos: resultado });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los candidatos' });
  }
});

module.exports = router;