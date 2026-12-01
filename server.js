// Cargamos las variables del archivo .env (debe ir primero)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const conectarDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');

// Creamos la aplicación de Express
const app = express();

// Middlewares
app.use(cors());          // Permite peticiones desde otros orígenes
app.use(express.json());  // Permite leer el cuerpo de las peticiones en JSON

// Ruta de prueba para saber que la API está activa
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de registro e inicio de sesión funcionando' });
});

// Todas las rutas de autenticación quedan bajo /api/auth
app.use('/api/auth', authRoutes);

// Conectamos a la base de datos y luego levantamos el servidor
const PORT = process.env.PORT || 3000;
conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});