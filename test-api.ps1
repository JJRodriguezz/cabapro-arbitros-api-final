# test-api.ps1 - Script para probar la API

$baseUrl = "http://localhost:3000"

Write-Host "🧪 Probando API de Árbitros..." -ForegroundColor Cyan

# 1. Health Check
Write-Host "`n1️⃣  Health Check..." -ForegroundColor Yellow
curl "$baseUrl/health"

# 2. Login (ajusta username y password)
Write-Host "`n2️⃣  Login..." -ForegroundColor Yellow
$loginResponse = curl -X POST "$baseUrl/api/auth/login" `
  -H "Content-Type: application/json" `
  -d '{"username":"arbitro1","password":"password123"}' | ConvertFrom-Json

$token = $loginResponse.data.token
Write-Host "Token obtenido: $token" -ForegroundColor Green

# 3. Perfil del árbitro
Write-Host "`n3️⃣  Obteniendo perfil..." -ForegroundColor Yellow
curl "$baseUrl/api/arbitro/profile" `
  -H "Authorization: Bearer $token"

# 4. Asignaciones
Write-Host "`n4️⃣  Obteniendo asignaciones..." -ForegroundColor Yellow
curl "$baseUrl/api/asignaciones/mis-asignaciones" `
  -H "Authorization: Bearer $token"

# 5. Dashboard
Write-Host "`n5️⃣  Obteniendo dashboard..." -ForegroundColor Yellow
curl "$baseUrl/api/dashboard" `
  -H "Authorization: Bearer $token"

# 6. Partidos
Write-Host "`n6️⃣  Obteniendo partidos..." -ForegroundColor Yellow
curl "$baseUrl/api/partidos" `
  -H "Authorization: Bearer $token"

Write-Host "`n✅ Pruebas completadas!" -ForegroundColor Green