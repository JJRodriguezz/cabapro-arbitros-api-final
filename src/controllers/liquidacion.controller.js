const springbootService = require('../services/springboot.service');

const getMiLiquidacion = async (req, res, next) => {
  try {
    const { id } = req.user;
    const { fechaInicio, fechaFin } = req.query;

    if (!fechaInicio || !fechaFin) {
      return res.status(400).json({
        success: false,
        message: 'fechaInicio y fechaFin son requeridos'
      });
    }

    const liquidacion = await springbootService.getLiquidacionPorArbitro(
      id,
      fechaInicio,
      fechaFin,
      req.token
    );

    res.json({
      success: true,
      data: liquidacion
    });
  } catch (error) {
    next(error);
  }
};

const downloadMiLiquidacion = async (req, res, next) => {
  try {
    const { id } = req.user;
    const { fechaInicio, fechaFin } = req.query;

    if (!fechaInicio || !fechaFin) {
      return res.status(400).json({
        success: false,
        message: 'fechaInicio y fechaFin son requeridos'
      });
    }

    const excel = await springbootService.downloadLiquidacionExcel(
      id,
      fechaInicio,
      fechaFin,
      req.token
    );

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=liquidacion_${id}_${fechaInicio}_${fechaFin}.xlsx`);
    res.send(excel);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMiLiquidacion,
  downloadMiLiquidacion
};