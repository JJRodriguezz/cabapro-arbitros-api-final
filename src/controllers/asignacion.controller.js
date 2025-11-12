const springbootService = require('../services/springboot.service');

const getMisAsignaciones = async (req, res, next) => {
  try {
    const { id } = req.user;
    const asignaciones = await springbootService.getAsignacionesPorArbitro(id, req.token);

    res.json({
      success: true,
      data: asignaciones
    });
  } catch (error) {
    next(error);
  }
};

const getAsignacionesPorArbitro = async (req, res, next) => {
  try {
    const { arbitroId } = req.params;
    const asignaciones = await springbootService.getAsignacionesPorArbitro(arbitroId, req.token);

    res.json({
      success: true,
      data: asignaciones
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMisAsignaciones,
  getAsignacionesPorArbitro
};