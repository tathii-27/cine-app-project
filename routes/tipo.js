const express = require('express');
const router = express.Router();
const Tipo = require('../models/tipo');

// Obtener todos los tipos
router.get('/', (req, res) => {
  Tipo.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Obtener tipo por ID
router.get('/:id', (req, res) => {
  Tipo.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
});

module.exports = router;