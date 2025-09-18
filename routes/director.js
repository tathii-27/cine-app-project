const express = require('express');
const router = express.Router();
const Director = require('../models/director');

// Obtener todos los directores
router.get('/', (req, res) => {
  Director.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Obtener director por ID
router.get('/:id', (req, res) => {
  Director.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
});

module.exports = router;