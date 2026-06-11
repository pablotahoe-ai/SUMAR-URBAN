@echo off
cd /d "%~dp0"
echo Iniciando URBAN Showroom...
start "" "http://localhost:4178"
"D:\NODEJS\node.exe" local-server.js
