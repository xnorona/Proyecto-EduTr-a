const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors()); 
app.use(express.json()); 

// Conexión a MongoDB
mongoose.connect('mongodb://localhost:27017/edutria')
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error de conexión:', err));

// Modelo de Usuario
const Usuario = mongoose.model('Usuario', {
    nombre: String,
    email: String,
    clave: String
});

// RUTA: Registro
app.post('/api/registrar', async (req, res) => {
    try {
        const nuevoUsuario = new Usuario(req.body);
        await nuevoUsuario.save();
        res.status(201).send({ mensaje: 'Usuario creado' });
    } catch (error) {
        res.status(400).send({ error: 'Error al registrar' });
    }
});

// RUTA: Login
app.post('/api/login', async (req, res) => {
    const { email, clave } = req.body;
    try {
        const usuario = await Usuario.findOne({ email, clave });
        if (usuario) {
            res.status(200).send({ nombre: usuario.nombre });
        } else {
            res.status(401).send({ error: 'Credenciales inválidas' });
        }
    } catch (error) {
        res.status(500).send({ error: 'Error de servidor' });
    }
});

app.listen(3000, () => console.log('🚀 Servidor en puerto 3000'));