// src/rutas/api.rutas.js
// 1. IMPORTACIONES
const express = require('express');
const router = express.Router();

// Importo mis controladores y el middleware
const ticketsControlador = require('../controladores/tickets.controlador');
const diagnosticoControlador = require('../controladores/diagnostico.controlador');
const { verificarAdmin } = require('../middlewares/auth.middleware');

// --- RUTAS PÚBLICAS (Para todos los empleados) ---
router.get('/', ticketsControlador.obtenerTickets);
router.post('/', ticketsControlador.crearTicket);

// --- RUTAS PROTEGIDAS (Solo para el equipo de IT) ---
router.get('/diagnostico/red', verificarAdmin, diagnosticoControlador.probarRed);
router.get('/diagnostico/memoria', verificarAdmin, diagnosticoControlador.verMemoria);

module.exports = router;


