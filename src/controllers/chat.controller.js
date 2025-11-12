const springbootService = require('../services/springboot.service');

/**
 * Obtener lista de administradores para chatear
 */
const getAdministradores = async (req, res, next) => {
  try {
    const administradores = await springbootService.getAdministradoresActivos(
      req.token
    );

    res.json({
      success: true,
      data: administradores
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener conversaciones del árbitro
 */
const getMisConversaciones = async (req, res, next) => {
  try {
    const { id, username } = req.user;

    const conversaciones = await springbootService.getConversacionesPorArbitro(
      id,
      req.token
    );

    res.json({
      success: true,
      data: conversaciones
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener historial de mensajes con un administrador
 */
const getHistorialChat = async (req, res, next) => {
  try {
    const { username } = req.user;
    const { adminUsername } = req.params;

    if (!adminUsername) {
      return res.status(400).json({
        success: false,
        message: 'El username del administrador es requerido'
      });
    }

    const mensajes = await springbootService.getHistorialChat(
      username,
      adminUsername,
      req.token
    );

    res.json({
      success: true,
      data: mensajes
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Enviar mensaje a un administrador
 */
const enviarMensaje = async (req, res, next) => {
  try {
    const { username } = req.user;
    const { adminUsername, mensaje } = req.body;

    if (!adminUsername || !mensaje) {
      return res.status(400).json({
        success: false,
        message: 'El destinatario y el mensaje son requeridos'
      });
    }

    const result = await springbootService.enviarMensaje(
      {
        remitente: username,
        destinatario: adminUsername,
        mensaje,
        tipo: 'ARBITRO_TO_ADMIN'
      },
      req.token
    );

    res.status(201).json({
      success: true,
      message: 'Mensaje enviado exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Marcar mensajes como leídos
 */
const marcarMensajesLeidos = async (req, res, next) => {
  try {
    const { username } = req.user;
    const { adminUsername } = req.body;

    await springbootService.marcarMensajesLeidos(
      username,
      adminUsername,
      req.token
    );

    res.json({
      success: true,
      message: 'Mensajes marcados como leídos'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener cantidad de mensajes no leídos
 */
const contarMensajesNoLeidos = async (req, res, next) => {
  try {
    const { username } = req.user;

    const count = await springbootService.contarMensajesNoLeidos(
      username,
      req.token
    );

    res.json({
      success: true,
      data: {
        count
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdministradores,
  getMisConversaciones,
  getHistorialChat,
  enviarMensaje,
  marcarMensajesLeidos,
  contarMensajesNoLeidos
};