@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (set "PY=python") else (set "PY=py -3")
%PY% -m venv .venv
if errorlevel 1 goto erro
.venv\Scripts\python.exe -m pip install -r cobot-service\requirements-local.txt
if errorlevel 1 goto erro
set COBOT_MODE=replay
cd cobot-service
..\.venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port 8085
:erro
pause
