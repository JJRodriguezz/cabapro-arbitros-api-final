const springbootService = require('../services/springboot.service');
const { generateToken } = require('../config/auth.config');

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username y password son requeridos'
      });
    }

    // Llamar a Spring Boot para autenticar
    const arbitroData = await springbootService.login(username, password);

    // Generar token JWT propio
    const token = generateToken({
      id: arbitroData.id,
      username: arbitroData.username,
      role: arbitroData.role || 'ARBITRO'
    });

    res.json({
      success: true,
      message: 'Login exitoso',
      data: {
        user: arbitroData,
        token
      }
    });
  } catch (error) {
    if (error.response && error.response.status === 401) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }
    next(error);
  }
};

const register = async (req, res, next) => {
  try {
    const userData = req.body;

    // Llamar a Spring Boot para registrar
    const result = await springbootService.register(userData);

    res.status(201).json({
      success: true,
      message: 'Registro exitoso',
      data: result
    });
  } catch (error) {
    if (error.response && error.response.status === 409) {
      return res.status(409).json({
        success: false,
        message: 'El username ya existe'
      });
    }
    next(error);
  }
};

module.exports = {
  login,
  register
};