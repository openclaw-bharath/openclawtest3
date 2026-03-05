@echo off
REM Todo MERN Stack Application Startup Script
REM This script starts both backend and frontend servers

echo.
echo ========================================
echo  Todo MERN Stack Application
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js is installed: 
node --version
echo.

REM Start Backend Server
echo Starting Backend Server...
echo.
cd /d "%~dp0backend"
start cmd /k "npm run dev"
echo Backend is starting on http://localhost:5000
timeout /t 3

REM Start Frontend Server
cls
echo Starting Frontend Server...
echo.
cd /d "%~dp0frontend"
start cmd /k "npm run dev"
echo Frontend is starting on http://localhost:3000
echo.

echo.
echo ========================================
echo Both servers are now running!
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:5000/api/health
echo.
echo To stop the servers, close the command windows.
echo ========================================
echo.

pause
