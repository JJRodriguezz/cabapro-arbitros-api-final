const express = require('express');
const router = express.Router();
const liquidacionController = require('../controllers/liquidacion.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { query } = require('express-validator');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

/**
 * @route   GET /api/liquidaciones/mi-liquidacion
 * @desc    Obtener liquidación del árbitro autenticado
 * @access  Private (Árbitro)
 * @query   fechaInicio, fechaFin (formato: YYYY-MM-DD)
 */
router.get(
  '/mi-liquidacion',
  [
    query('fechaInicio')
      .notEmpty()
      .withMessage('La fecha de inicio es requerida')
      .isISO8601()
      .withMessage('Formato de fecha inválido'),
    query('fechaFin')
      .notEmpty()
      .withMessage('La fecha de fin es requerida')
      .isISO8601()
      .withMessage('Formato de fecha inválido')
  ],
  liquidacionController.getMiLiquidacion
);

/**
 * @route   GET /api/liquidaciones/download
 * @desc    Descargar liquidación en Excel
 * @access  Private (Árbitro)
 * @query   fechaInicio, fechaFin
 */
router.get(
  '/download',
  [
    query('fechaInicio').notEmpty().isISO8601(),
    query('fechaFin').notEmpty().isISO8601()
  ],
  liquidacionController.downloadMiLiquidacion
);

module.exports = router;