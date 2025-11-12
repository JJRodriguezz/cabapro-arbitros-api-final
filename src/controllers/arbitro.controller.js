const springbootService = require('../services/springboot.service');

const getProfile = async (req, res, next) => {
  try {
    const { id } = req.user; // Del token JWT
    const arbitro = await springbootService.getArbitroPorId(id, req.token);

    res.json({
      success: true,
      data: arbitro
    });
  } catch (error) {
    next(error);
  }
};

const getProfileById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const arbitro = await springbootService.getArbitroPorId(id, req.token);

    res.json({
      success: true,
      data: arbitro
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  getProfileById
};