const mongoose = require('mongoose');

const EmpleadoSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: true 
    },
    puesto: { 
        type: String, 
        required: true 
    },
    salario: { 
        type: Number, 
        required: true 
    },
    habilidades: [String], // Un array de strings (ej: ["Node", "Java"])
    contratado: { 
        type: Date, 
        default: Date.now 
    }
});

// Esto creará la colección 'empleados' (Mongoose lo pluraliza automáticamente)
module.exports = mongoose.model('Empleado', EmpleadoSchema);