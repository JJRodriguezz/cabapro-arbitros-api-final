const axios = require('axios');

const springbootAPI = axios.create({
  baseURL: process.env.SPRINGBOOT_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar token de autenticación
springbootAPI.interceptors.request.use(
  (config) => {
    // Si el request tiene un token, lo agregamos
    if (config.token) {
      config.headers.Authorization = `Bearer ${config.token}`;
      delete config.token; // Removemos para no enviarlo en el body
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar respuestas
springbootAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // El servidor respondió con un código de error
      console.error('Error de Spring Boot:', error.response.status, error.response.data);
    } else if (error.request) {
      // La petición fue hecha pero no hubo respuesta
      console.error('Sin respuesta de Spring Boot:', error.request);
    } else {
      // Error en la configuración de la petición
      console.error('Error en la petición:', error.message);
    }
    return Promise.reject(error);
  }
);

module.exports = springbootAPI;