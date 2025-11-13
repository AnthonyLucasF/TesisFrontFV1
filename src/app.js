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
    console.log(`Servidor corriendo en http://localhost:${PORT}/api/data`);
});
