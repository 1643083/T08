require('dotenv').config();
const express = require('express');
const pool = require('./db');
const path = require('path');

const app = express();

app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());
app.use('/api/trabajadores', require('./routes/trabajadores'));
app.use('/api/procesos', require('./routes/procesos'));
app.use('/api/votos', require('./routes/votos'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});