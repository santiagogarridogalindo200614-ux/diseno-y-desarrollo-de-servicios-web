// Importamos mongoose para definir el esquema
const mongoose = require('mongoose');

// Esquema: define la estructura de los documentos "usuarios" en MongoDB
const usuarioSchema = new mongoose.Schema(
  {
    // Nombre de usuario: obligatorio y único (no se puede repetir)
    usuario: {
      type: String,
      required: [true, 'El usuario es obligatorio'],
      unique: true,
      trim: true,
    },
    // Contraseña: se guardará cifrada (hash), nunca en texto plano
    contrasena: {
      type: String,
      required: [true, 'La contraseña es obligatoria'],
    },
  },
  {
    // Agrega automáticamente createdAt y updatedAt
    timestamps: true,
  }
);

// Creamos y exportamos el modelo (la colección será "usuarios")
module.exports = mongoose.model('Usuario', usuarioSchema);