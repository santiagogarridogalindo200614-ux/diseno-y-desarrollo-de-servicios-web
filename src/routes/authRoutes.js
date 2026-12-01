// Importamos Express para crear el enrutador
const express = require('express');
const router = express.Router();

// Importamos las funciones del controlador
const { registrar, iniciarSesion } = require('../controllers/authController');

// Ruta para registrar un usuario nuevo
router.post('/registro', registrar);

// Ruta para iniciar sesión
router.post('/login', iniciarSesion);

// Exportamos el enrutador para usarlo en server.js
module.exports = router;