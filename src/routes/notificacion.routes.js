const express = require('express');
const router = express.Router();
const notificacionController = require('../controllers/notificacion.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { query } = require('express-validator');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

/**
 * @route   GET /api/notificaciones
 * @desc    Obtener todas las notificaciones del árbitro
 * @access  Private (Árbitro)
 * @query   page, limit, leidas (opcional)
 */
router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Página inválida'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Límite inválido'),
    query('leidas').optional().isBoolean().withMessage('Valor booleano requerido')
  ],
  notificacionController.getMisNotificaciones
);

/**
 * @route   GET /api/notificaciones/no-leidas
 * @desc    Obtener solo notificaciones no leídas
 * @access  Private (Árbitro)
 */
router.get('/no-leidas', notificacionController.getNotificacionesNoLeidas);

/**
 * @route   GET /api/notificaciones/count
 * @desc    Contar notificaciones no leídas
 * @access  Private (Árbitro)
 */
router.get('/count', notificacionController.contarNoLeidas);

/**
 * @route   GET /api/notificaciones/:id
 * @desc    Obtener una notificación específica
 * @access  Private (Árbitro)
 */
router.get('/:id', notificacionController.getNotificacionById);

/**
 * @route   PATCH /api/notificaciones/:id/leer
 * @desc    Marcar una notificación como leída
 * @access  Private (Árbitro)
 */
router.patch('/:id/leer', notificacionController.marcarComoLeida);

/**
 * @route   PATCH /api/notificaciones/leer-todas
 * @desc    Marcar todas las notificaciones como leídas
 * @access  Private (Árbitro)
 */
router.patch('/leer-todas', notificacionController.marcarTodasLeidas);

/**
 * @route   DELETE /api/notificaciones/:id
 * @desc    Eliminar una notificación
 * @access  Private (Árbitro)
 */
router.delete('/:id', notificacionController.eliminarNotificacion);

module.exports = router;