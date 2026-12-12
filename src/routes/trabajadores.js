const express = require('express');
const pool = require('../db');

const router = express.Router();

function validar({ dni, apellidos, nombres, genero, fechanac, tipocontrato }) {
  if (!dni || !apellidos || !nombres || !genero || !fechanac || !tipocontrato) {
    return 'Todos los campos son obligatorios';
  }
  if (!/^\d{8}$/.test(dni)) return 'El DNI debe tener 8 dígitos';
  if (!['M', 'F'].includes(genero)) return 'Género inválido (M o F)';
  if (!['DIRECTO', 'TERCERO'].includes(tipocontrato)) return 'Tipo de contrato inválido';
  return null;
}

// LISTAR todos
router.get('/', async (req, res) => {
  try {
    const [filas] = await pool.query('SELECT * FROM TRABAJADORES ORDER BY apellidos, nombres');
    res.json(filas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al listar trabajadores' });
  }
});

// VER uno por id
router.get('/:id', async (req, res) => {
  try {
    const [filas] = await pool.query('SELECT * FROM TRABAJADORES WHERE idtrabajador = ?', [req.params.id]);
    if (filas.length === 0) return res.status(404).json({ error: 'Trabajador no encontrado' });
    res.json(filas[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al buscar el trabajador' });
  }
});

// CREAR
router.post('/', async (req, res) => {
  const mensaje = validar(req.body);
  if (mensaje) return res.status(400).json({ error: mensaje });

  const { dni, apellidos, nombres, genero, fechanac, tipocontrato } = req.body;
  try {
    const [resultado] = await pool.query(
      'INSERT INTO TRABAJADORES (dni, apellidos, nombres, genero, fechanac, tipocontrato) VALUES (?, ?, ?, ?, ?, ?)',
      [dni, apellidos, nombres, genero, fechanac, tipocontrato]
    );
    res.status(201).json({ idtrabajador: resultado.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe un trabajador con ese DNI' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error al crear el trabajador' });
  }
});

// EDITAR
router.put('/:id', async (req, res) => {
  const mensaje = validar(req.body);
  if (mensaje) return res.status(400).json({ error: mensaje });

  const { dni, apellidos, nombres, genero, fechanac, tipocontrato } = req.body;
  try {
    const [resultado] = await pool.query(
      `UPDATE TRABAJADORES
       SET dni = ?, apellidos = ?, nombres = ?, genero = ?, fechanac = ?, tipocontrato = ?
       WHERE idtrabajador = ?`,
      [dni, apellidos, nombres, genero, fechanac, tipocontrato, req.params.id]
    );
    if (resultado.affectedRows === 0) return res.status(404).json({ error: 'Trabajador no encontrado' });
    res.json({ mensaje: 'Trabajador actualizado' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe otro trabajador con ese DNI' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar el trabajador' });
  }
});

// ELIMINAR
router.delete('/:id', async (req, res) => {
  try {
    const [resultado] = await pool.query('DELETE FROM TRABAJADORES WHERE idtrabajador = ?', [req.params.id]);
    if (resultado.affectedRows === 0) return res.status(404).json({ error: 'Trabajador no encontrado' });
    res.json({ mensaje: 'Trabajador eliminado' });
  } catch (error) {
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({ error: 'No se puede eliminar: es candidato o ya votó' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar el trabajador' });
  }
});

module.exports = router;