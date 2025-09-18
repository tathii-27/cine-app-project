const db = require('../db');

const Genero = {
  getAll: (callback) => {
    db.query('SELECT * FROM genero', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM genero WHERE id_genero = ?', [id], callback);
  }
};

module.exports = Genero;