@echo off
REM HabitTracker - Local Testing Server (Windows)
REM This script helps you test HabitTracker locally without deploying

echo.
echo 🚀 HabitTracker Local Server
echo ════════════════════════════
echo.
echo Choose your setup:
echo.
echo 1) Python 3 (Recommended)
echo    python -m http.server 8000
echo.
echo 2) Node.js http-server
echo    npx http-server -p 8000
echo.
echo 3) If neither available, use npm:
echo    npm install -g http-server
echo    http-server -p 8000
echo.
echo ════════════════════════════
echo.
echo Then open:
echo    http://localhost:8000
echo.
echo ⚠️  Note: Firebase requires HTTPS or localhost
echo    Local testing works fine with http://localhost:8000
echo.
echo 📱 Multi-Device Testing:
echo    Get your computer's IP:
echo    ipconfig (look for IPv4 Address)
echo    
echo    On other device: http://^<your-ip^>:8000
echo.
echo    Example: http://192.168.1.100:8000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Uncomment one of these to auto-start:
REM python -m http.server 8000
REM npx http-server -p 8000

pause
