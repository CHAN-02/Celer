// Importamos las dependencias
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const validateJson = require('./middlewares/validateJson'); // Importamos la regla aquí arriba

const app = express();

// Middlewares
app.use(morgan('dev'));
app.use(cors());
app.use(express.json()); // Solo una vez es suficiente
app.use(validateJson);   // Aquí activas la regla globalmente

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: "Servidor de Celer activo y estructurado" });
});

// Configuración del puerto
const PORT = process.env.PORT || 3000; // Usamos la variable del .env o 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});