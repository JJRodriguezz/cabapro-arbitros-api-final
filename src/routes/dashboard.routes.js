const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

/**
 * @route   GET /api/dashboard
 * @desc    Obtener datos del dashboard del árbitro
 * @access  Private (Árbitro)
 */
router.get('/', dashboardController.getDashboard);

module.exports = router;