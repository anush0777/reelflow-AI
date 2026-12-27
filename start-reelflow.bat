@echo off
title Reelflow AI - One-Click Startup
echo.
echo  ███╗   ███╗ ██████╗ ██████╗  ██████╗ ██████╗  ██████╗ ██████╗
echo  █████╗ ████╗██╔═══██╗██╔══██╗██╔══██╗██╔══██╗██╔═══██╗██╔══██╗
echo  ██╔═██╗██╔══██║██║   ██║██║  ██║██║  ██║██████╔╝██║   ██║██████╔╝
echo  ██║  ██╗██║  ██║╚██████╔╝██████╔╝██████╔╝██║   ██║██╔══██╗██╔══██╗
echo  ██║  ██╗██║  ██║ ╚═══██╗██╔══██╗██╔══██╗██║   ██║██║  ██║██║  ██║
echo  ╚█████╔╝╚██████╔╝ ██████╔╝██║  ██║██║  ██║╚██████╔╝██████╔╝██████╔╝
echo   ╚════╝  ╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ╚═════╝
echo.
echo Starting Reelflow AI Server & Frontend...
echo.

:: Start the backend server in background
cd /d "%~dp0backend"
start "" node server.js
echo.
echo ✅ Backend server starting on http://localhost:3000

:: Wait a moment for server to start
timeout /t 3 /nobreak > nul

:: Open the frontend in default browser
start "" "http://localhost:3000"
echo.
echo 🌐 Opening Reelflow AI in your browser...
echo.
echo ============================================
echo Reelflow AI is now running!
echo - Dashboard: http://localhost:3000
echo - API: http://localhost:3000/api/reels
echo ============================================

pause