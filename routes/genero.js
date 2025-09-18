const express = require('express');
const router = express.Router();
const Genero = require('../models/genero');

// Obtener todos los géneros
router.get('/', (req, res) => {
  Genero.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Obtener género por ID
router.get('/:id', (req, res) => {
  Genero.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
});

module.exports = router;
