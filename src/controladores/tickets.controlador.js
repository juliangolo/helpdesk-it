// src/controladores/tickets.controlador.js
const fs = require('node:fs/promises');
const path = require('node:path');

const rutaDB = path.join(__dirname, '../../datos/tickets.json');

// --- GET: OBTENER TODOS LOS TICKETS ---
const obtenerTickets = async (req, res) => {
    try {
        const datos = await fs.readFile(rutaDB, 'utf-8');
        const tickets = JSON.parse(datos);
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ error: 'Error accediendo a la base de datos de tickets' });
    }
};

// --- POST: CREAR UN NUEVO TICKET ---
const crearTicket = async (req, res) => {
    try {
        const nuevoTicket = req.body;
        const datos = await fs.readFile(rutaDB, 'utf-8');
        const tickets = JSON.parse(datos);

        nuevoTicket.id = tickets.length > 0 ? tickets[tickets.length - 1].id + 1 : 1;
        tickets.push(nuevoTicket);

        await fs.writeFile(rutaDB, JSON.stringify(tickets, null, 2));
        res.status(201).json(nuevoTicket);
    } catch (error) {
        res.status(500).json({ error: 'Error guardando el ticket' });
    }
};

module.exports = { obtenerTickets, crearTicket };