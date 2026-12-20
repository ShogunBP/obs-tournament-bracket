@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ============================================
echo   Copa Bomba Patch - Servidor do Campeonato
echo ============================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERRO] Node.js nao encontrado!
    echo Baixe e instale em: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Instalando dependencias pela primeira vez...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERRO] Falha ao instalar dependencias.
        pause
        exit /b 1
    )
    echo.
)

echo Iniciando servidor...
echo Overlay OBS: http://localhost:3000/
echo Painel Admin: http://localhost:3000/painel
echo.
echo Mantenha esta janela aberta enquanto estiver usando o OBS.
echo Para fechar, aperte Ctrl+C ou feche esta janela.
echo.

start "" "http://localhost:3000/painel"
node server.js
pause
