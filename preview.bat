@echo off
cd /d "%~dp0"
start "" http://localhost:4322
call npx astro preview --port 4322
pause
