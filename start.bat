@echo off
rem Hieu Tan Goc: local server on this computer only (127.0.0.1). Needed only if the AI assistant cannot be reached from the double-clicked file.
cd /d "%~dp0"
start "" "http://127.0.0.1:8765/index.html"
py -3 -m http.server 8765 --bind 127.0.0.1 || python -m http.server 8765 --bind 127.0.0.1
pause
