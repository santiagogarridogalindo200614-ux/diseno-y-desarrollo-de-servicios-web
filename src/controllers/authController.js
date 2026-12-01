// bcryptjs: para cifrar y comparar contraseñas
const bcrypt = require('bcryptjs');
// Modelo de usuario
const Usuario = require('../models/Usuario');

// ---------------------------------------------------------
// REGISTRO: POST /api/auth/registro
// Recibe { usuario, contrasena } y crea el usuario en la BD
// ---------------------------------------------------------
const registrar = async (req, res) => {
  try {
    const { usuario, contrasena } = req.body;

    // 1. Validar que lleguen los dos campos
    if (!usuario || !contrasena) {
      return res
        .status(400)
        .json({ mensaje: 'Usuario y contraseña son obligatorios' });
    }

    // 2. Verificar que el usuario no exista ya
    const existe = await Usuario.findOne({ usuario });
    if (existe) {
      return res.status(409).json({ mensaje: 'El usuario ya existe' });
    }

    // 3. Cifrar la contraseña (10 = rondas de cifrado)
    const contrasenaCifrada = await bcrypt.hash(contrasena, 10);

    // 4. Guardar el nuevo usuario en MongoDB
    await Usuario.create({ usuario, contrasena: contrasenaCifrada });

    // 5. Respuesta exitosa
    return res.status(201).json({ mensaje: 'Usuario registrado correctamente' });
  } catch (error) {
    return res
      .status(500)
      .json({ mensaje: 'Error en el servidor', detalle: error.message });
  }
};

// ---------------------------------------------------------
// LOGIN: POST /api/auth/login
// Recibe { usuario, contrasena } y verifica las credenciales
// ---------------------------------------------------------
const iniciarSesion = async (req, res) => {
  try {
    const { usuario, contrasena } = req.body;

    // 1. Validar que lleguen los dos campos
    if (!usuario || !contrasena) {
      return res
        .status(400)
        .json({ mensaje: 'Usuario y contraseña son obligatorios' });
    }

    // 2. Buscar el usuario en la base de datos
    const usuarioEncontrado = await Usuario.findOne({ usuario });

    // 3. Si no existe, devolvemos error de autenticación
    if (!usuarioEncontrado) {
      return res.status(401).json({ mensaje: 'Error en la autenticación' });
    }

    // 4. Comparar la contraseña recibida con la cifrada guardada
    const coincide = await bcrypt.compare(
      contrasena,
      usuarioEncontrado.contrasena
    );

    // 5. Si no coincide, error de autenticación
    if (!coincide) {
      return res.status(401).json({ mensaje: 'Error en la autenticación' });
    }

    // 6. Credenciales correctas: autenticación satisfactoria
    return res.status(200).json({ mensaje: 'Autenticación satisfactoria' });
  } catch (error) {
    return res
      .status(500)
      .json({ mensaje: 'Error en el servidor', detalle: error.message });
  }
};

// Exportamos las dos funciones para usarlas en las rutas
module.exports = { registrar, iniciarSesion };