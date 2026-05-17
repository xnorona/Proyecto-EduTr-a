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

// 1. Definir el Esquema
const usuarioSchema = new mongoose.Schema({
  nombre: String,
  apellido: String,
  dia: Number,
  mes: String,
  anio: Number,
  genero: String,
  email: { type: String, unique: true },
  clave: String
});

// 2. CREAR EL MODELO (Esta es la línea que te faltaba)
const Usuario = mongoose.model('Usuario', usuarioSchema);

// RUTA: Registro
app.post('/api/registrar', async (req, res) => {
    try {
        // Ahora 'Usuario' ya existe y puede recibir req.body completo
        const nuevoUsuario = new Usuario(req.body);
        await nuevoUsuario.save();
        res.status(201).send({ mensaje: 'Usuario creado con éxito' });
    } catch (error) {
        console.error(error);
        res.status(400).send({ error: 'Error al registrar: El email ya existe o faltan datos' });
    }
});

// RUTA: Login
app.post('/api/login', async (req, res) => {
    const { email, clave } = req.body;
    try {
        const usuario = await Usuario.findOne({ email, clave });
        if (usuario) {
            // Enviamos también el apellido para un saludo más completo
            res.status(200).send({ 
              nombre: usuario.nombre,
              apellido: usuario.apellido 
            });
        } else {
            res.status(401).send({ error: 'Credenciales inválidas' });
        }
    } catch (error) {
        res.status(500).send({ error: 'Error de servidor' });
    }
});

app.listen(3000, () => console.log('🚀 Servidor en puerto 3000'));