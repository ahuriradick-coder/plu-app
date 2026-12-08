@echo off
cd /d "%~dp0backend"
echo Starting PLU Mobi BACKEND on http://localhost:4000
node src/index.js
pause
