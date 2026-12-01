// Importamos mongoose para conectarnos a MongoDB
const mongoose = require('mongoose');

// Función que realiza la conexión a la base de datos
const conectarDB = async () => {
  try {
    // La URI se toma del archivo .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conexión a MongoDB exitosa');
  } catch (error) {
    // Si falla la conexión, mostramos el error y detenemos la app
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
};

// Exportamos la función para usarla en server.js
module.exports = conectarDB;