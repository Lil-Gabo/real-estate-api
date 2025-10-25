const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();
const propiedadesRoutes = require('./Routes/propiedades');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json()); 
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.status(200).send('API REST para Agencia de Bienes Raíces de Miami funcionando.');
});

app.use('/propiedades', propiedadesRoutes);

app.use((req, res, next) => {
    res.status(404).json({ error: 'Ruta no encontrada.' });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor Express escuchando en http://localhost:${PORT}`);
    console.log('Base de Datos: Firebase Firestore');
});