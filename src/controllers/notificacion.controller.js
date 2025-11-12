const springbootService = require('../services/springboot.service');

/**
 * Obtener todas las notificaciones del árbitro autenticado
 */
const getMisNotificaciones = async (req, res, next) => {
  try {
    const { id, username } = req.user;
    const { page = 1, limit = 20, leidas } = req.query;

    const notificaciones = await springbootService.getNotificacionesPorArbitro(
      id,
      { page, limit, leidas },
      req.token
    );

    res.json({
      success: true,
      data: notificaciones
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener notificaciones no leídas
 */
const getNotificacionesNoLeidas = async (req, res, next) => {
  try {
    const { id } = req.user;

    const notificaciones = await springbootService.getNotificacionesNoLeidas(
      id,
      req.token
    );

    res.json({
      success: true,
      data: notificaciones
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Contar notificaciones no leídas
 */
const contarNoLeidas = async (req, res, next) => {
  try {
    const { id } = req.user;

    const count = await springbootService.contarNotificacionesNoLeidas(
      id,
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

/**
 * Marcar notificación como leída
 */
const marcarComoLeida = async (req, res, next) => {
  try {
    const { id: userId } = req.user;
    const { id } = req.params;

    await springbootService.marcarNotificacionLeida(id, req.token);

    res.json({
      success: true,
      message: 'Notificación marcada como leída'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Marcar todas las notificaciones como leídas
 */
const marcarTodasLeidas = async (req, res, next) => {
  try {
    const { id } = req.user;

    await springbootService.marcarTodasNotificacionesLeidas(id, req.token);

    res.json({
      success: true,
      message: 'Todas las notificaciones marcadas como leídas'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Eliminar una notificación
 */
const eliminarNotificacion = async (req, res, next) => {
  try {
    const { id: notifId } = req.params;

    await springbootService.eliminarNotificacion(notifId, req.token);

    res.json({
      success: true,
      message: 'Notificación eliminada exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener una notificación específica
 */
const getNotificacionById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const notificacion = await springbootService.getNotificacionPorId(
      id,
      req.token
    );

    res.json({
      success: true,
      data: notificacion
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMisNotificaciones,
  getNotificacionesNoLeidas,
  contarNoLeidas,
  marcarComoLeida,
  marcarTodasLeidas,
  eliminarNotificacion,
  getNotificacionById
};