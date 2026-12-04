@echo off
chcp 65001 >nul
title Estacao Estoque - gateway (Grupo 4)
cd /d "%~dp0"

echo.
echo  ==========================================
echo   Estacao Estoque - Smart 4.0 (Grupo 4)
echo  ==========================================
echo.

rem 1) Prefere o Node.js instalado (o node.exe e assinado e nao costuma ser bloqueado pelo antivirus)
where node >nul 2>nul
if not errorlevel 1 (
  echo  Usando o Node.js instalado:
  node -v
  echo.
  start "" /b cmd /c "timeout /t 3 >nul & start http://localhost:3000"
  node gateway.cjs
  goto fim
)

rem 2) Sem Node.js: tenta o programa empacotado
if exist "estoque-gateway.exe" (
  start "" /b cmd /c "timeout /t 3 >nul & start http://localhost:3000"
  "estoque-gateway.exe"
  goto fim
)

echo  [ERRO] Node.js nao encontrado e o estoque-gateway.exe nao esta nesta pasta.
echo         Instale o Node.js LTS ^(https://nodejs.org^), reinicie o computador e abra este arquivo de novo.

:fim
echo.
echo  O gateway foi encerrado. Se apareceu algum erro acima, tire um print desta janela.
pause
