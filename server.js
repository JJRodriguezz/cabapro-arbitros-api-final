require('dotenv').config();
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📡 Conectando a Spring Boot API: ${process.env.SPRINGBOOT_API_URL}`);
  console.log(`🌍 Entorno: ${process.env.NODE_ENV}`);
});