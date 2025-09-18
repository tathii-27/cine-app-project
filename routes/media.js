const express = require('express');
const router = express.Router();
const Media = require('../models/media');

// Obtener todas las medias
router.get('/', (req, res) => {
  Media.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Obtener media por ID
router.get('/:id', (req, res) => {
  Media.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
});

module.exports = router;