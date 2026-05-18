// src/middlewares/auth.middleware.js
const verificarAdmin = (req, res, next) => {

    const claveSecreta = req.headers.autorizacion;
    const password = 'admin123';
            
    if (claveSecreta === password) {
        console.log('✅ Acceso Autorizado');
        next();
    } else {
        console.log('❌ Acceso Denegado');
        res.status(401).json({ error: 'Acceso no autorizado' });
    }
};
 

module.exports = { verificarAdmin };    
