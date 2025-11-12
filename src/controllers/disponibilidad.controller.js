const springbootService = require('../services/springboot.service');

/**
 * Obtener la disponibilidad del árbitro autenticado
 */
const getMiDisponibilidad = async (req, res, next) => {
  try {
    const { id, username } = req.user;

    const disponibilidad = await springbootService.getDisponibilidadPorArbitro(
      username,
      req.token
    );

    res.json({
      success: true,
      data: disponibilidad
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Crear o actualizar disponibilidad del árbitro
 */
const crearDisponibilidad = async (req, res, next) => {
  try {
    const { id, username } = req.user;
    const disponibilidadData = req.body;

    // Validaciones básicas
    if (!disponibilidadData.tipoDisponibilidad) {
      return res.status(400).json({
        success: false,
        message: 'El tipo de disponibilidad es requerido'
      });
    }

    const result = await springbootService.crearDisponibilidad(
      username,
      disponibilidadData,
      req.token
    );

    res.status(201).json({
      success: true,
      message: 'Disponibilidad creada exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Actualizar disponibilidad existente
 */
const actualizarDisponibilidad = async (req, res, next) => {
  try {
    const { id, username } = req.user;
    const disponibilidadData = req.body;

    const result = await springbootService.actualizarDisponibilidad(
      username,
      disponibilidadData,
      req.token
    );

    res.json({
      success: true,
      message: 'Disponibilidad actualizada exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Eliminar disponibilidad
 */
const eliminarDisponibilidad = async (req, res, next) => {
  try {
    const { username } = req.user;

    await springbootService.eliminarDisponibilidad(username, req.token);

    res.json({
      success: true,
      message: 'Disponibilidad eliminada exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verificar si el árbitro está disponible en una fecha/hora específica
 */
const verificarDisponibilidad = async (req, res, next) => {
  try {
    const { username } = req.user;
    const { fechaHora } = req.query;

    if (!fechaHora) {
      return res.status(400).json({
        success: false,
        message: 'La fecha y hora son requeridas'
      });
    }

    const disponible = await springbootService.verificarDisponibilidadEnFecha(
      username,
      fechaHora,
      req.token
    );

    res.json({
      success: true,
      data: {
        disponible,
        fechaHora
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMiDisponibilidad,
  crearDisponibilidad,
  actualizarDisponibilidad,
  eliminarDisponibilidad,
  verificarDisponibilidad
};