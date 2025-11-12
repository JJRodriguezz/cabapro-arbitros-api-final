const springbootService = require('../services/springboot.service');

const getPartidos = async (req, res, next) => {
  try {
    const partidos = await springbootService.getPartidos(req.token);

    res.json({
      success: true,
      data: partidos
    });
  } catch (error) {
    next(error);
  }
};

const getPartidoById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const partido = await springbootService.getPartidoPorId(id, req.token);

    res.json({
      success: true,
      data: partido
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPartidos,
  getPartidoById
};