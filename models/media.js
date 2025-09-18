const db = require('../db');

const Media = {
  getAll: (callback) => {
    db.query('SELECT * FROM media', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM media WHERE id_media = ?', [id], callback);
  }
};

module.exports = Media;