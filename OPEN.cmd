@echo off
setlocal
cd /d "%~dp0"
if not exist "node_modules" (
  call npm install
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
node --import tsx --test tests/correctness.test.ts
pause
if errorlevel 1 pause
