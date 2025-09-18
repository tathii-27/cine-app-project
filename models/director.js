const db = require('../db');

const Director = {
  getAll: (callback) => {
    db.query('SELECT * FROM director', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM director WHERE id_director = ?', [id], callback);
  }
};

module.exports = Director;