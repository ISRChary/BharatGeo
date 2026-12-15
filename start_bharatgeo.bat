@echo off
title BharatGeo PRO - Local UPSC Atlas Server
echo ============================================================
echo   BharatGeo PRO - Starting Local Server on Port 8000...
echo   Keep this window open while studying. Press Ctrl+C to stop.
echo ============================================================
start "" http://localhost:8000
python -m http.server 8000
pause
