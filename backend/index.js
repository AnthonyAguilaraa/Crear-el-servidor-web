require('dotenv').config(); // Carga las variables de entorno
const express = require('express');
const connectDB = require('./config/db');
const Empleado = require('./models/empleado');

// Inicializar
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // Para leer JSON en los POST

// Conectar a BD
connectDB();

// --- RUTAS ---

// 1. GET: Obtener todos los empleados
app.get('/api/empleados', async (req, res) => {
    try {
        const empleados = await Empleado.find();
        res.json(empleados);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. POST: Crear un nuevo empleado
app.post('/api/empleados', async (req, res) => {
    try {
        const nuevoEmpleado = new Empleado(req.body);
        await nuevoEmpleado.save();
        res.status(201).json({ mensaje: 'Empleado guardado', datos: nuevoEmpleado });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Arrancar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});