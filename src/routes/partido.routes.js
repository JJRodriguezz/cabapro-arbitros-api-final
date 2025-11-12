const express = require('express');
const router = express.Router();
const partidoController = require('../controllers/partido.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

/**
 * @route   GET /api/partidos
 * @desc    Obtener lista de todos los partidos activos
 * @access  Private (Árbitro)
 */
router.get('/', partidoController.getPartidos);

/**
 * @route   GET /api/partidos/:id
 * @desc    Obtener detalles de un partido específico
 * @access  Private (Árbitro)
 */
router.get('/:id', partidoController.getPartidoById);

module.exports = router;