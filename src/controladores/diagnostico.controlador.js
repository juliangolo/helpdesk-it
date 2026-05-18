// src/controladores/diagnostico.controlador.js
const { exec } = require('node:child_process');
const dns = require('node:dns/promises');

const probarRed = async (req, res) => {
    try {
        const datosRed = await dns.lookup('github.com');
        res.json({ estado: 'Online', servidor: 'GitHub', ip: datosRed.address });
    
    } catch (error) {
        res.status(500).json({ error: 'Fallo de conexión a la red externa' });    
    }
};

const verMemoria = (req, res) => {
    exec('vm_stat', (error, stdout, stderr) => {
        if (error) {
            res.status(500).json({ error: 'Fallo del sistema', detalle: error.message });
        } else {
            res.json({ diagnostico: stdout.trim()});
        }
    });
};

module.exports = { probarRed, verMemoria };