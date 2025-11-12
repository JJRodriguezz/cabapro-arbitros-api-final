const express = require('express');
const router = express.Router();
const asignacionController = require('../controllers/asignacion.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

/**
 * @route   GET /api/asignaciones/mis-asignaciones
 * @desc    Obtener todas las asignaciones del árbitro autenticado
 * @access  Private (Árbitro)
 */
router.get('/mis-asignaciones', asignacionController.getMisAsignaciones);

/**
 * @route   GET /api/asignaciones/arbitro/:arbitroId
 * @desc    Obtener asignaciones por ID de árbitro
 * @access  Private (Árbitro)
 */
router.get('/arbitro/:arbitroId', asignacionController.getAsignacionesPorArbitro);

module.exports = router;