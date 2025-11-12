const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chat.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { body } = require('express-validator');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

/**
 * @route   GET /api/chat/administradores
 * @desc    Obtener lista de administradores disponibles para chat
 * @access  Private (Árbitro)
 */
router.get('/administradores', chatController.getAdministradores);

/**
 * @route   GET /api/chat/conversaciones
 * @desc    Obtener todas las conversaciones del árbitro
 * @access  Private (Árbitro)
 */
router.get('/conversaciones', chatController.getMisConversaciones);

/**
 * @route   GET /api/chat/historial/:adminUsername
 * @desc    Obtener historial de mensajes con un administrador
 * @access  Private (Árbitro)
 */
router.get('/historial/:adminUsername', chatController.getHistorialChat);

/**
 * @route   POST /api/chat/enviar
 * @desc    Enviar mensaje a un administrador
 * @access  Private (Árbitro)
 */
router.post(
  '/enviar',
  [
    body('adminUsername')
      .notEmpty()
      .withMessage('El username del administrador es requerido')
      .trim(),
    body('mensaje')
      .notEmpty()
      .withMessage('El mensaje no puede estar vacío')
      .trim()
      .isLength({ min: 1, max: 1000 })
      .withMessage('El mensaje debe tener entre 1 y 1000 caracteres')
  ],
  chatController.enviarMensaje
);

/**
 * @route   PATCH /api/chat/marcar-leidos
 * @desc    Marcar mensajes como leídos
 * @access  Private (Árbitro)
 */
router.patch(
  '/marcar-leidos',
  [
    body('adminUsername')
      .notEmpty()
      .withMessage('El username del administrador es requerido')
  ],
  chatController.marcarMensajesLeidos
);

/**
 * @route   GET /api/chat/no-leidos/count
 * @desc    Contar mensajes no leídos
 * @access  Private (Árbitro)
 */
router.get('/no-leidos/count', chatController.contarMensajesNoLeidos);

module.exports = router;