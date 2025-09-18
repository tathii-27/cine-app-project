const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.use('/generos', require('./routes/genero.js'));
app.use('/directores', require('./routes/director.js'));
app.use('/productoras', require('./routes/productora.js'));
app.use('/tipos', require('./routes/tipo.js'));
app.use('/medias', require('./routes/media.js'));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});