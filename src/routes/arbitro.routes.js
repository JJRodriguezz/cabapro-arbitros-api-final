const express = require('express');
const router = express.Router();
const arbitroController = require('../controllers/arbitro.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.get('/profile', authMiddleware, arbitroController.getProfile);
router.get('/:id', authMiddleware, arbitroController.getProfileById);

module.exports = router;