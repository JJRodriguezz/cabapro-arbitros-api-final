const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Importar rutas
const authRoutes = require('./routes/auth.routes');
const arbitroRoutes = require('./routes/arbitro.routes');
const asignacionRoutes = require('./routes/asignacion.routes');
const liquidacionRoutes = require('./routes/liquidacion.routes');
const partidoRoutes = require('./routes/partido.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const disponibilidadRoutes = require('./routes/disponibilidad.routes');
const notificacionRoutes = require('./routes/notificacion.routes');
const chatRoutes = require('./routes/chat.routes');

// Middleware de errores
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

// Middlewares globales
app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de salud
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'CABA Pro - Árbitros API',
    springboot: process.env.SPRINGBOOT_API_URL
  });
});

// Rutas principales
app.use('/api/auth', authRoutes);
app.use('/api/arbitro', arbitroRoutes);
app.use('/api/asignaciones', asignacionRoutes);
app.use('/api/liquidaciones', liquidacionRoutes);
app.use('/api/partidos', partidoRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/disponibilidad', disponibilidadRoutes);
app.use('/api/notificaciones', notificacionRoutes);
app.use('/api/chat', chatRoutes);

// Ruta 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Middleware de manejo de errores
app.use(errorMiddleware);

module.exports = app;