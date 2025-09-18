const db = require('../db');

const Productora = {
  getAll: (callback) => {
    db.query('SELECT * FROM productora', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM productora WHERE id_productora = ?', [id], callback);
  }
};

module.exports = Productora;