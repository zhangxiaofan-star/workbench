@echo off
setlocal
cd /d "%~dp0"

if not exist config.json (
  echo [AIFIX AutoTest] config.json not found. Copy config.example.json to config.json and set ci_token first.
  exit /b 1
)

if defined AIFIX_PYTHON goto run_custom
where python >nul 2>nul
if not errorlevel 1 goto run_python
where py >nul 2>nul
if not errorlevel 1 goto run_py
echo [AIFIX AutoTest] Python 3 not found. Set AIFIX_PYTHON to your Python executable.
exit /b 1

:run_custom
"%AIFIX_PYTHON%" -B server.py %*
exit /b %ERRORLEVEL%

:run_python
python -B server.py %*
exit /b %ERRORLEVEL%

:run_py
py -3 -B server.py %*
exit /b %ERRORLEVEL%
