@echo off
setlocal
cd /d "%~dp0"

echo ==========================================
echo   Starting Vishal Bansal Portfolio App
echo ==========================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not installed or not in PATH.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
    echo.
)

echo [INFO] Starting Next.js development server at http://localhost:3000 ...
echo [INFO] Press Ctrl+C to stop the server.
echo.

start "" /b cmd /c "ping -n 5 127.0.0.1 >nul & start http://localhost:3000"
call npm run dev

if errorlevel 1 (
    echo.
    echo [ERROR] Development server exited with an error.
    pause
    exit /b 1
)

endlocal
