@echo off
title Sentinel Defense - Servidor Local
color 0A

echo =====================================================================
echo           INICIANDO SERVIDOR LOCAL - SENTINEL DEFENSE
echo =====================================================================
echo.

:: 1. Verificar Node.js
node -v >nul 2>&1
if errorlevel 1 goto NO_NODE

:: 2. Verificar dependencias
if not exist node_modules goto INSTALL_DEPS

:START_SERVER
echo [INFO] Iniciando servidor de desarrollo de Vite...
echo [INFO] La web se abrira automaticamente en http://localhost:5173
echo.
timeout /t 2 /nobreak >nul
start http://localhost:5173
call npm run dev
goto END

:INSTALL_DEPS
echo [INFO] Carpeta node_modules no encontrada.
echo [INFO] Instalando dependencias (npm install)...
echo [INFO] Por favor espere, esto puede tardar un momento...
echo.
call npm install
if errorlevel 1 goto DEPS_ERROR
echo.
echo [OK] Dependencias instaladas con exito.
echo.
goto START_SERVER

:NO_NODE
color 0C
echo [ERROR] Node.js no esta instalado en este sistema.
echo.
echo Para ejecutar esta web localmente, necesita instalar Node.js:
echo 1. Descargue e instale Node.js desde: https://nodejs.org/
echo 2. Cierre esta ventana y vuelva a ejecutar start.bat.
echo.
pause
exit

:DEPS_ERROR
color 0C
echo.
echo [ERROR] Hubo un error al instalar las dependencias con npm install.
echo Verifique su conexion a Internet e intentelo de nuevo.
echo.
pause
exit

:END
pause
