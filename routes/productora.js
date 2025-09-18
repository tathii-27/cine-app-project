const express = require('express');
const router = express.Router();
const Productora = require('../models/productora');

// Obtener todas las productoras
router.get('/', (req, res) => {
  Productora.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Obtener productora por ID
router.get('/:id', (req, res) => {
  Productora.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
});

module.exports = router;