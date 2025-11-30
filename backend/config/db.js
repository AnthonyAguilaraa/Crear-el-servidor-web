const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Lee la variable del archivo .env
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Base de datos MongoDB conectada exitosamente');
    } catch (error) {
        console.error('Error conectando a MongoDB:', error);
        process.exit(1); // Detiene la app si falla la conexión
    }
};

module.exports = connectDB;