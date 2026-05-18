// src/servidor.js
const express = require('express');
const morgan = require('morgan');

const fs = require('node:fs/promises');
const path = require('node:path');

const rutasAPI = require('./rutas/api.rutas.js');

const app = express();
const PUERTO = 3000;

app.set('views', path.join(__dirname, 'vistas'));
app.set('view engine', 'pug');

app.use(morgan('dev'));
app.use(express.json());

app.use('/api', rutasAPI);

app.get('/panel', async (req, res) => {
    try {
        const rutaDB = path.join(__dirname, '../datos/tickets.json');
        const datos = await fs.readFile(rutaDB, 'utf-8');
        const tickets = JSON.parse(datos);
        res.render('dashboard', { tickets });
    } catch (error) {
        res.status(500).send('Error cargando el panel visual');
    }
});

app.listen(PUERTO, () => {
    console.log(`🛠️ Servidor Helpdesk corriendo en el puerto ${PUERTO}`);
});