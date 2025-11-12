// integration-test.js
const axios = require('axios');

const NODE_API = 'http://localhost:3000';
const SPRING_API = 'http://localhost:8080';

async function testIntegration() {
  console.log(' Iniciando prueba de integración...\n');

  try {
    // 1. Verificar que ambos servidores están corriendo
    console.log('1️  Verificando servidores...');
    await axios.get(`${NODE_API}/health`);
    console.log(' Node.js API: OK');
    
    await axios.get(`${SPRING_API}/actuator/health`).catch(() => 
      axios.get(`${SPRING_API}/h2-console`)
    );
    console.log(' Spring Boot API: OK\n');

    // 2. Login a través de Node.js
    console.log('2️  Probando login...');
    const loginResponse = await axios.post(`${NODE_API}/api/auth/login`, {
      username: 'JulianC',
      password: '123456'
    });
    const token = loginResponse.data.data.token;
    const userId = loginResponse.data.data.user.id;
    console.log(' Login exitoso, token obtenido');
    console.log(`   User ID: ${userId}\n`);

    // 3. Obtener perfil
    console.log('3️  Obteniendo perfil del árbitro...');
    const perfilResponse = await axios.get(`${NODE_API}/api/arbitro/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const perfil = perfilResponse.data.data;
    const nombreCompleto = perfil.nombreCompleto || `${perfil.nombre} ${perfil.apellidos}`;
    console.log(' Perfil obtenido:', nombreCompleto);
    console.log(`   Email: ${perfil.email}`);
    console.log(`   Escalafón: ${perfil.escalafon || 'N/A'}`);

    // 4. Obtener asignaciones
    console.log('\n4️  Obteniendo asignaciones...');
    const asignacionesResponse = await axios.get(`${NODE_API}/api/asignaciones/mis-asignaciones`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const asignaciones = asignacionesResponse.data.data;
    console.log(` ${Array.isArray(asignaciones) ? asignaciones.length : 'N/A'} asignaciones encontradas`);
    
    if (Array.isArray(asignaciones) && asignaciones.length > 0) {
      console.log(`   Primera asignación: ${asignaciones[0].partido?.nombre || asignaciones[0].id}`);
    }

    // 5. Obtener partidos
    console.log('\n5️  Obteniendo partidos...');
    const partidosResponse = await axios.get(`${NODE_API}/api/partidos`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const partidos = partidosResponse.data.data;
    console.log(` ${Array.isArray(partidos) ? partidos.length : 'N/A'} partidos encontrados`);

    // 6. Obtener dashboard
    console.log('\n6️  Obteniendo dashboard...');
    const dashboardResponse = await axios.get(`${NODE_API}/api/dashboard`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const dashboard = dashboardResponse.data.data;
    console.log(' Dashboard obtenido:');
    console.log('   Estadísticas:', JSON.stringify(dashboard.estadisticas, null, 2));

    // 7. Probar liquidaciones (opcional, requiere fechas)
    console.log('\n7️  Obteniendo liquidaciones...');
    const fechaFin = new Date().toISOString().split('T')[0];
    const fechaInicio = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    try {
      const liquidacionResponse = await axios.get(
        `${NODE_API}/api/liquidaciones/mi-liquidacion?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const liquidacion = liquidacionResponse.data.data;
      console.log(' Liquidación obtenida:');
      console.log(`   Total a pagar: $${liquidacion.totalAPagar || 0}`);
      console.log(`   Partidos: ${liquidacion.cantidadPartidos || 0}`);
    } catch (error) {
      console.log('  No hay liquidaciones en este período');
    }

    console.log('\n' + '='.repeat(60));
    console.log(' ¡TODAS LAS PRUEBAS PASARON EXITOSAMENTE! 🎉');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('\n' + '='.repeat(60));
    console.error(' Error en la prueba:');
    console.error('='.repeat(60));
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.error(error.message);
    }
    console.error('='.repeat(60));
    process.exit(1);
  }
}

testIntegration();