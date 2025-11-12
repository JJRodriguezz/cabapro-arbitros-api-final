const springbootAPI = require('../config/axios.config');

/**
 * Servicio para comunicarse con la API de Spring Boot
 * Todos los métodos requieren token excepto login y register
 */
class SpringBootService {
  
  // ==========================================
  // AUTENTICACIÓN
  // ==========================================
  
  /**
   * Iniciar sesión de árbitro
   * @param {string} username - Nombre de usuario
   * @param {string} password - Contraseña
   * @returns {Promise<Object>} Datos del árbitro autenticado
   */
// ==========================================
  // AUTENTICACIÓN
  // ==========================================
  
  /**
   * Iniciar sesión de árbitro
   * @param {string} username - Nombre de usuario
   * @param {string} password - Contraseña
   * @returns {Promise<Object>} Datos del árbitro autenticado
   */
    async login(username, password) {
        const response = await springbootAPI.post('/api/auth/login', { username, password });
        
        // Spring Boot retorna: { success: true, message: "...", data: {...} }
        // Retornamos solo la parte de 'data'
        if (response.data && response.data.data) {
        return response.data.data;
        }
        
        // Fallback por si acaso
        return response.data;
    }

  /**
   * Registrar nuevo árbitro
   * @param {Object} userData - Datos del árbitro a registrar
   * @returns {Promise<Object>} Árbitro creado
   */
  async register(userData) {
    //  CAMBIO: Usar /api/auth/register
    const response = await springbootAPI.post('/api/auth/register', userData);
    return response.data.data || response.data;
  }

  // ==========================================
  // ÁRBITROS
  // ==========================================
  
  /**
   * Obtener árbitro por ID
   * @param {number} id - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Datos del árbitro
   */
  async getArbitroPorId(id, token) {
    const response = await springbootAPI.get(`/api/arbitros/${id}`, { token });
    return response.data;
  }

  /**
   * Obtener árbitro por username
   * @param {string} username - Nombre de usuario
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Datos del árbitro
   */
  async getArbitroPorUsername(username, token) {
    const response = await springbootAPI.get(`/api/arbitros/username/${username}`, { token });
    return response.data;
  }

  /**
   * Actualizar perfil de árbitro
   * @param {number} id - ID del árbitro
   * @param {Object} arbitroData - Datos a actualizar
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Árbitro actualizado
   */
  async actualizarArbitro(id, arbitroData, token) {
    const response = await springbootAPI.put(`/api/arbitros/${id}`, arbitroData, { token });
    return response.data;
  }

  /**
   * Cambiar contraseña del árbitro
   * @param {number} id - ID del árbitro
   * @param {Object} passwordData - { oldPassword, newPassword }
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Resultado
   */
  async cambiarPassword(id, passwordData, token) {
    const response = await springbootAPI.post(
      `/api/arbitros/${id}/cambiar-password`,
      passwordData,
      { token }
    );
    return response.data;
  }

  // ==========================================
  // ASIGNACIONES
  // ==========================================
  
  /**
   * Obtener asignaciones de un árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de asignaciones
   */
  async getAsignacionesPorArbitro(arbitroId, token) {
    const response = await springbootAPI.get(`/api/asignaciones/arbitro/${arbitroId}`, { token });
    return response.data;
  }

  /**
   * Obtener todas las asignaciones (admin)
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de todas las asignaciones
   */
  async getAllAsignaciones(token) {
    const response = await springbootAPI.get('/api/asignaciones', { token });
    return response.data;
  }

  /**
   * Aceptar una asignación
   * @param {number} asignacionId - ID de la asignación
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Asignación actualizada
   */
  async aceptarAsignacion(asignacionId, token) {
    const response = await springbootAPI.post(
      `/api/asignaciones/${asignacionId}/aceptar`,
      {},
      { token }
    );
    return response.data;
  }

  /**
   * Rechazar una asignación
   * @param {number} asignacionId - ID de la asignación
   * @param {string} motivo - Motivo del rechazo
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Asignación actualizada
   */
  async rechazarAsignacion(asignacionId, motivo, token) {
    const response = await springbootAPI.post(
      `/api/asignaciones/${asignacionId}/rechazar`,
      { motivo },
      { token }
    );
    return response.data;
  }

  // ==========================================
  // LIQUIDACIONES
  // ==========================================
  
  /**
   * Obtener liquidación de un árbitro en un período
   * @param {number} arbitroId - ID del árbitro
   * @param {string} fechaInicio - Fecha inicio (YYYY-MM-DD)
   * @param {string} fechaFin - Fecha fin (YYYY-MM-DD)
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Liquidación del árbitro
   */
  async getLiquidacionPorArbitro(arbitroId, fechaInicio, fechaFin, token) {
    const response = await springbootAPI.get(
      `/api/liquidaciones/arbitro/${arbitroId}`,
      {
        params: { fechaInicio, fechaFin },
        token
      }
    );
    return response.data;
  }

  /**
   * Descargar liquidación en Excel de un árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {string} fechaInicio - Fecha inicio (YYYY-MM-DD)
   * @param {string} fechaFin - Fecha fin (YYYY-MM-DD)
   * @param {string} token - Token JWT
   * @returns {Promise<ArrayBuffer>} Archivo Excel
   */
  async downloadLiquidacionExcel(arbitroId, fechaInicio, fechaFin, token) {
    const response = await springbootAPI.get(
      `/api/liquidaciones/arbitro/${arbitroId}/excel`,
      {
        params: { fechaInicio, fechaFin },
        responseType: 'arraybuffer',
        token
      }
    );
    return response.data;
  }

  /**
   * Obtener liquidación general (todos los árbitros) - Admin
   * @param {string} fechaInicio - Fecha inicio
   * @param {string} fechaFin - Fecha fin
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Liquidación general
   */
  async getLiquidacionGeneral(fechaInicio, fechaFin, token) {
    const response = await springbootAPI.get('/api/liquidaciones', {
      params: { fechaInicio, fechaFin },
      token
    });
    return response.data;
  }

  // ==========================================
  // PARTIDOS
  // ==========================================
  
  /**
   * Obtener todos los partidos activos
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de partidos
   */
  async getPartidos(token) {
    const response = await springbootAPI.get('/api/partidos', { token });
    return response.data;
  }

  /**
   * Obtener partido por ID
   * @param {number} id - ID del partido
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Datos del partido
   */
  async getPartidoPorId(id, token) {
    const response = await springbootAPI.get(`/api/partidos/${id}`, { token });
    return response.data;
  }

  /**
   * Obtener partidos por torneo
   * @param {number} torneoId - ID del torneo
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de partidos del torneo
   */
  async getPartidosPorTorneo(torneoId, token) {
    const response = await springbootAPI.get(`/api/partidos/torneo/${torneoId}`, { token });
    return response.data;
  }

  /**
   * Obtener partidos próximos
   * @param {number} dias - Número de días hacia adelante
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de partidos próximos
   */
  async getPartidosProximos(dias, token) {
    const response = await springbootAPI.get('/api/partidos/proximos', {
      params: { dias },
      token
    });
    return response.data;
  }

  // ==========================================
  // DISPONIBILIDAD
  // ==========================================
  
  /**
   * Obtener disponibilidad de un árbitro
   * @param {string} username - Username del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Disponibilidad del árbitro
   */
  async getDisponibilidadPorArbitro(username, token) {
    const response = await springbootAPI.get(`/arbitro/disponibilidad/${username}`, { token });
    return response.data;
  }

  /**
   * Crear disponibilidad para un árbitro
   * @param {string} username - Username del árbitro
   * @param {Object} disponibilidadData - Datos de disponibilidad
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Disponibilidad creada
   */
  async crearDisponibilidad(username, disponibilidadData, token) {
    const response = await springbootAPI.post(
      `/arbitro/disponibilidad/${username}`,
      disponibilidadData,
      { token }
    );
    return response.data;
  }

  /**
   * Actualizar disponibilidad de un árbitro
   * @param {string} username - Username del árbitro
   * @param {Object} disponibilidadData - Datos actualizados
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Disponibilidad actualizada
   */
  async actualizarDisponibilidad(username, disponibilidadData, token) {
    const response = await springbootAPI.put(
      `/arbitro/disponibilidad/${username}`,
      disponibilidadData,
      { token }
    );
    return response.data;
  }

  /**
   * Eliminar disponibilidad de un árbitro
   * @param {string} username - Username del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<void>}
   */
  async eliminarDisponibilidad(username, token) {
    const response = await springbootAPI.delete(`/arbitro/disponibilidad/${username}`, { token });
    return response.data;
  }

  /**
   * Verificar si un árbitro está disponible en una fecha/hora
   * @param {string} username - Username del árbitro
   * @param {string} fechaHora - Fecha y hora en formato ISO
   * @param {string} token - Token JWT
   * @returns {Promise<boolean>} True si está disponible
   */
  async verificarDisponibilidadEnFecha(username, fechaHora, token) {
    const response = await springbootAPI.get(
      `/arbitro/disponibilidad/${username}/verificar`,
      {
        params: { fechaHora },
        token
      }
    );
    return response.data;
  }

  // ==========================================
  // NOTIFICACIONES
  // ==========================================
  
  /**
   * Obtener notificaciones de un árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {Object} params - { page, limit, leidas }
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de notificaciones
   */
  async getNotificacionesPorArbitro(arbitroId, params, token) {
    const response = await springbootAPI.get(`/api/notificaciones/arbitro/${arbitroId}`, {
      params,
      token
    });
    return response.data;
  }

  /**
   * Obtener notificaciones no leídas
   * @param {number} arbitroId - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de notificaciones no leídas
   */
  async getNotificacionesNoLeidas(arbitroId, token) {
    const response = await springbootAPI.get(`/api/notificaciones/arbitro/${arbitroId}/no-leidas`, {
      token
    });
    return response.data;
  }

  /**
   * Contar notificaciones no leídas
   * @param {number} arbitroId - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<number>} Cantidad de notificaciones no leídas
   */
  async contarNotificacionesNoLeidas(arbitroId, token) {
    const response = await springbootAPI.get(`/api/notificaciones/arbitro/${arbitroId}/count`, {
      token
    });
    return response.data;
  }

  /**
   * Obtener una notificación por ID
   * @param {number} id - ID de la notificación
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Notificación
   */
  async getNotificacionPorId(id, token) {
    const response = await springbootAPI.get(`/api/notificaciones/${id}`, { token });
    return response.data;
  }

  /**
   * Marcar notificación como leída
   * @param {number} id - ID de la notificación
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Notificación actualizada
   */
  async marcarNotificacionLeida(id, token) {
    const response = await springbootAPI.patch(`/api/notificaciones/${id}/leer`, {}, { token });
    return response.data;
  }

  /**
   * Marcar todas las notificaciones como leídas
   * @param {number} arbitroId - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<void>}
   */
  async marcarTodasNotificacionesLeidas(arbitroId, token) {
    const response = await springbootAPI.patch(
      `/api/notificaciones/arbitro/${arbitroId}/leer-todas`,
      {},
      { token }
    );
    return response.data;
  }

  /**
   * Eliminar una notificación
   * @param {number} id - ID de la notificación
   * @param {string} token - Token JWT
   * @returns {Promise<void>}
   */
  async eliminarNotificacion(id, token) {
    const response = await springbootAPI.delete(`/api/notificaciones/${id}`, { token });
    return response.data;
  }

  // ==========================================
  // CHAT
  // ==========================================
  
  /**
   * Obtener lista de administradores activos
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de administradores
   */
  async getAdministradoresActivos(token) {
    const response = await springbootAPI.get('/chat/administradores', { token });
    return response.data;
  }

  /**
   * Obtener conversaciones de un árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de conversaciones
   */
  async getConversacionesPorArbitro(arbitroId, token) {
    const response = await springbootAPI.get(`/chat/conversaciones/arbitro/${arbitroId}`, {
      token
    });
    return response.data;
  }

  /**
   * Obtener historial de chat entre árbitro y admin
   * @param {string} arbitroUsername - Username del árbitro
   * @param {string} adminUsername - Username del admin
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de mensajes
   */
  async getHistorialChat(arbitroUsername, adminUsername, token) {
    const response = await springbootAPI.get(
      `/chat/historial/${arbitroUsername}/${adminUsername}`,
      { token }
    );
    return response.data;
  }

  /**
   * Enviar mensaje en el chat
   * @param {Object} mensajeData - { remitente, destinatario, mensaje, tipo }
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Mensaje enviado
   */
  async enviarMensaje(mensajeData, token) {
    const response = await springbootAPI.post('/chat/enviar', mensajeData, { token });
    return response.data;
  }

  /**
   * Marcar mensajes como leídos
   * @param {string} arbitroUsername - Username del árbitro
   * @param {string} adminUsername - Username del admin
   * @param {string} token - Token JWT
   * @returns {Promise<void>}
   */
  async marcarMensajesLeidos(arbitroUsername, adminUsername, token) {
    const response = await springbootAPI.patch(
      `/chat/marcar-leidos/${arbitroUsername}/${adminUsername}`,
      {},
      { token }
    );
    return response.data;
  }

  /**
   * Contar mensajes no leídos
   * @param {string} username - Username del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<number>} Cantidad de mensajes no leídos
   */
  async contarMensajesNoLeidos(username, token) {
    const response = await springbootAPI.get(`/chat/no-leidos/${username}/count`, { token });
    return response.data;
  }

 // ==========================================
  // DASHBOARD
  // ==========================================
  
  /**
   * Obtener datos completos del dashboard del árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Datos del dashboard
   */
  async getDashboardData(arbitroId, token) {
    try {
      // Realizar múltiples llamadas en paralelo para optimizar
      const [asignacionesResponse, perfil, notificacionesCountResponse, mensajesCount] = await Promise.all([
        this.getAsignacionesPorArbitro(arbitroId, token),
        this.getArbitroPorId(arbitroId, token),
        this.contarNotificacionesNoLeidas(arbitroId, token).catch(() => ({ count: 0 })),
        // Si tienes el username, puedes obtener mensajes no leídos
        Promise.resolve(0)
      ]);

      // ✅ CORRECCIÓN: Asegurarse de que asignaciones sea un array
      let asignaciones = [];
      
      // Si la respuesta es un objeto con propiedad 'data'
      if (asignacionesResponse && Array.isArray(asignacionesResponse)) {
        asignaciones = asignacionesResponse;
      } else if (asignacionesResponse && Array.isArray(asignacionesResponse.data)) {
        asignaciones = asignacionesResponse.data;
      } else if (typeof asignacionesResponse === 'object') {
        // Si es un objeto, intentar extraer el array
        asignaciones = Object.values(asignacionesResponse).filter(item => 
          item && typeof item === 'object' && item.id
        );
      }

      // Obtener el count de notificaciones
      const notificacionesCount = typeof notificacionesCountResponse === 'number' 
        ? notificacionesCountResponse 
        : notificacionesCountResponse?.count || 0;

      // Procesar asignaciones
      const asignacionesPendientes = asignaciones.filter(a => 
        a.estado === 'PENDIENTE' || a.estado === 'PENDING'
      );
      const asignacionesAceptadas = asignaciones.filter(a => 
        a.estado === 'ACEPTADA' || a.estado === 'ACCEPTED'
      );
      const asignacionesCompletadas = asignaciones.filter(a => 
        a.estado === 'COMPLETADA' || a.estado === 'COMPLETED'
      );

      // Calcular próximos partidos (siguientes 7 días)
      const hoy = new Date();
      const proximosPartidos = asignacionesAceptadas
        .filter(a => {
          if (!a.partido || !a.partido.fechaHora) return false;
          const fechaPartido = new Date(a.partido.fechaHora);
          return fechaPartido >= hoy;
        })
        .sort((a, b) => new Date(a.partido.fechaHora) - new Date(b.partido.fechaHora))
        .slice(0, 5);

      return {
        arbitro: perfil,
        estadisticas: {
          asignacionesPendientes: asignacionesPendientes.length,
          asignacionesAceptadas: asignacionesAceptadas.length,
          asignacionesCompletadas: asignacionesCompletadas.length,
          totalAsignaciones: asignaciones.length,
          notificacionesNoLeidas: notificacionesCount,
          mensajesNoLeidos: mensajesCount || 0
        },
        proximosPartidos,
        asignacionesPendientes: asignacionesPendientes.slice(0, 5),
        ultimasAsignaciones: asignaciones.slice(0, 10)
      };
    } catch (error) {
      console.error('Error obteniendo datos del dashboard:', error);
      throw error;
    }
  }

  // ==========================================
  // CALENDARIO
  // ==========================================
  
  /**
   * Obtener eventos del calendario de un árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {string} mes - Mes (1-12)
   * @param {string} anio - Año
   * @param {string} token - Token JWT
   * @returns {Promise<Array>} Lista de eventos del calendario
   */
  async getCalendarioArbitro(arbitroId, mes, anio, token) {
    const response = await springbootAPI.get(`/api/calendario/arbitro/${arbitroId}`, {
      params: { mes, anio },
      token
    });
    return response.data;
  }

  // ==========================================
  // PERFIL
  // ==========================================
  
  /**
   * Subir foto de perfil
   * @param {number} arbitroId - ID del árbitro
   * @param {FormData} formData - FormData con la foto
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} URL de la foto
   */
  async subirFotoPerfil(arbitroId, formData, token) {
    const response = await springbootAPI.post(
      `/api/arbitros/${arbitroId}/foto`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        token
      }
    );
    return response.data;
  }

  /**
   * Actualizar configuración del árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {Object} config - Configuración
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Configuración actualizada
   */
  async actualizarConfiguracion(arbitroId, config, token) {
    const response = await springbootAPI.put(
      `/api/arbitros/${arbitroId}/configuracion`,
      config,
      { token }
    );
    return response.data;
  }

  // ==========================================
  // ESTADÍSTICAS
  // ==========================================
  
  /**
   * Obtener estadísticas del árbitro
   * @param {number} arbitroId - ID del árbitro
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Estadísticas
   */
  async getEstadisticasArbitro(arbitroId, token) {
    const response = await springbootAPI.get(`/api/estadisticas/arbitro/${arbitroId}`, { token });
    return response.data;
  }

  /**
   * Obtener resumen de ganancias
   * @param {number} arbitroId - ID del árbitro
   * @param {string} anio - Año
   * @param {string} token - Token JWT
   * @returns {Promise<Object>} Resumen de ganancias por mes
   */
  async getResumenGanancias(arbitroId, anio, token) {
    const response = await springbootAPI.get(
      `/api/estadisticas/arbitro/${arbitroId}/ganancias`,
      {
        params: { anio },
        token
      }
    );
    return response.data;
  }
}

module.exports = new SpringBootService();