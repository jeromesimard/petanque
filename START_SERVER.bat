@echo off
echo ========================================
echo Petanque App - Local Server
echo ========================================
echo.
echo Starting server...
echo.

REM Try Python first
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Using Python server
    echo.
    echo Server running at:
    echo.
    for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
        echo   http://%%a:8000
    )
    echo   http://localhost:8000
    echo.
    echo Open one of these URLs on your phone's browser
    echo Make sure phone is on same WiFi network!
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
    goto :end
)

REM Try npx/node
npx --version >nul 2>&1
if %errorlevel% == 0 (
    echo Using Node.js server
    echo.
    echo Server will show URLs below...
    echo Open the Network URL on your phone's browser
    echo.
    npx serve -p 8000
    goto :end
)

REM No server available
echo ERROR: Neither Python nor Node.js found!
echo.
echo Please install one of:
echo   - Python: https://www.python.org/downloads/
echo   - Node.js: https://nodejs.org/
echo.
pause
goto :end

:end
