const springbootService = require('../services/springboot.service');

const getDashboard = async (req, res, next) => {
  try {
    const { id } = req.user;
    const dashboardData = await springbootService.getDashboardData(id, req.token);

    res.json({
      success: true,
      data: dashboardData
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard
};