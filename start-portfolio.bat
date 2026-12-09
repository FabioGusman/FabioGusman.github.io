@echo off
title Portofolio Fabio Gusman
cd /d "%~dp0"
echo Menjalankan server portofolio di http://localhost:3000 ...
start "" http://localhost:3000
node server.js
pause
