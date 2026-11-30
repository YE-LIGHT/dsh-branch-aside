@echo off
setlocal
where node >nul 2>nul
if errorlevel 1 (
  echo Requires Node.js 20+ on PATH.
  pause
  exit /b 1
)
node "%~dp0cleanup-archived-branches.mjs" --apply
echo.
pause
