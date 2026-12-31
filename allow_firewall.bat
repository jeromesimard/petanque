@echo off
echo ========================================
echo Adding Firewall Rule for Petanque App
echo ========================================
echo.
echo This will allow port 8000 through Windows Firewall
echo You may need to run this as Administrator
echo.
pause

netsh advfirewall firewall add rule name="Petanque App Server" dir=in action=allow protocol=TCP localport=8000

if %errorlevel% == 0 (
    echo.
    echo ✅ SUCCESS! Firewall rule added.
    echo.
    echo Now try accessing http://10.0.0.46:8000 from your phone
    echo.
) else (
    echo.
    echo ❌ ERROR! Please run this as Administrator:
    echo    Right-click → "Run as administrator"
    echo.
)

pause
