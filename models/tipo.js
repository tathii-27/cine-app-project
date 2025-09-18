const db = require('../db');

const Tipo = {
  getAll: (callback) => {
    db.query('SELECT * FROM tipo', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM tipo WHERE id_tipo = ?', [id], callback);
  }
};

module.exports = Tipo;