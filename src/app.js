// src/app.js
const express = require('express');
const bodyParser = require('body-parser');
const dataRoutes = require('./routes/dataRoutes');

const app = express();
const PORT = process.env.PORT || 3001; //OJO: Antes 3001

// Middleware
app.use(bodyParser.json());

// Rutas
app.use('/api/data', dataRoutes);

// Inicio del servidor
app.listen(PORT, () => {
    //console.log(`Servidor corriendo en http://localhost:${PORT}/api/data`);
    console.log(`Servidor corriendo en https://tesisbackfv1-2.onrender.com:${PORT}/api/data`);
    //console.log(`Servidor corriendo en https://aHR0cHM6Ly90ZXNpc2JhY2tmdjEtMi5vbnJlbmRlcjMuY29t.onrender.com:${PORT}/api/data`);
});
