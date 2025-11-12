const express = require('express');
const router = express.Router();
const disponibilidadController = require('../controllers/disponibilidad.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { body, query } = require('express-validator');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

/**
 * @route   GET /api/disponibilidad
 * @desc    Obtener disponibilidad del árbitro autenticado
 * @access  Private (Árbitro)
 */
router.get('/', disponibilidadController.getMiDisponibilidad);

/**
 * @route   POST /api/disponibilidad
 * @desc    Crear disponibilidad del árbitro
 * @access  Private (Árbitro)
 */
router.post(
  '/',
  [
    body('tipoDisponibilidad')
      .notEmpty()
      .withMessage('El tipo de disponibilidad es requerido')
      .isIn(['COMPLETA', 'PARCIAL', 'NO_DISPONIBLE'])
      .withMessage('Tipo de disponibilidad inválido'),
    body('fechaInicio')
      .optional()
      .isISO8601()
      .withMessage('Formato de fecha inválido'),
    body('fechaFin')
      .optional()
      .isISO8601()
      .withMessage('Formato de fecha inválido'),
    body('horaInicio')
      .optional()
      .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .withMessage('Formato de hora inválido (HH:MM)'),
    body('horaFin')
      .optional()
      .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .withMessage('Formato de hora inválido (HH:MM)')
  ],
  disponibilidadController.crearDisponibilidad
);

/**
 * @route   PUT /api/disponibilidad
 * @desc    Actualizar disponibilidad del árbitro
 * @access  Private (Árbitro)
 */
router.put('/', disponibilidadController.actualizarDisponibilidad);

/**
 * @route   DELETE /api/disponibilidad
 * @desc    Eliminar disponibilidad del árbitro
 * @access  Private (Árbitro)
 */
router.delete('/', disponibilidadController.eliminarDisponibilidad);

/**
 * @route   GET /api/disponibilidad/verificar
 * @desc    Verificar si el árbitro está disponible en una fecha/hora
 * @access  Private (Árbitro)
 * @query   fechaHora (formato ISO 8601)
 */
router.get(
  '/verificar',
  [
    query('fechaHora')
      .notEmpty()
      .withMessage('La fecha y hora son requeridas')
      .isISO8601()
      .withMessage('Formato de fecha/hora inválido')
  ],
  disponibilidadController.verificarDisponibilidad
);

module.exports = router;