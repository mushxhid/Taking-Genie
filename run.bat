@echo off
REM ==========================================================================
REM FILE: run.bat  (Windows)
REM PURPOSE: Starts the Talkly Genie frontend on localhost with ONE double-click.
REM   1. Checks that Node.js is installed (installs it with winget if it is missing)
REM   2. Checks that the Node.js version is new enough for Vite
REM   3. Installs the project packages (npm), and repairs them if they are broken
REM   4. Starts the app and opens it in the browser
REM HOW TO USE: Double-click this file, or type  run.bat  in a terminal.
REM ==========================================================================

setlocal EnableExtensions
title Talkly Genie - Frontend

REM %~dp0 is the folder of this file, so it works from anywhere (also with spaces).
cd /d "%~dp0frontend"
if errorlevel 1 (
    echo [ERROR] The "frontend" folder was not found next to run.bat.
    goto :failed
)

echo.
echo ==========================================
echo   Talkly Genie - starting the frontend
echo ==========================================
echo.

REM ---------- Step 1: Is Node.js installed? ----------
echo [1/4] Checking Node.js...
where node >nul 2>nul
if not errorlevel 1 goto :node_found

echo       Node.js is not installed. Trying to install it with winget...
where winget >nul 2>nul
if errorlevel 1 goto :no_winget
winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
REM The new PATH is not loaded in this window yet, so add the Node.js folder ourselves.
set "PATH=%ProgramFiles%\nodejs;%PATH%"
where node >nul 2>nul
if errorlevel 1 (
    echo.
    echo [INFO] Node.js was installed. Please CLOSE this window and run run.bat again.
    goto :failed
)

:node_found
for /f "delims=" %%v in ('node -v') do set NODE_TEXT=%%v
echo       Found Node.js %NODE_TEXT%

REM ---------- Step 2: Is the Node.js version new enough? ----------
REM Vite needs Node.js 20.19 or newer (20.x), or 22.12 or newer.
echo [2/4] Checking Node.js version...
for /f "tokens=1,2 delims=." %%a in ('node -p "process.versions.node"') do (
    set NODE_MAJOR=%%a
    set NODE_MINOR=%%b
)
set NODE_OK=0
if %NODE_MAJOR% GTR 22 set NODE_OK=1
if %NODE_MAJOR% EQU 22 if %NODE_MINOR% GEQ 12 set NODE_OK=1
if %NODE_MAJOR% EQU 20 if %NODE_MINOR% GEQ 19 set NODE_OK=1
if "%NODE_OK%"=="1" goto :version_ok

echo       Node.js %NODE_TEXT% is too old. Version 20.19+ or 22.12+ is needed.
where winget >nul 2>nul
if errorlevel 1 goto :no_winget
echo       Updating Node.js with winget...
winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
echo.
echo [INFO] Node.js was updated. Please CLOSE this window and run run.bat again.
goto :failed

:version_ok
echo       Version is OK.

REM ---------- Step 3: Install the packages ----------
echo [3/4] Installing packages (first time takes 1-2 minutes)...
if exist "node_modules\" goto :update_packages

REM First time: "npm ci" installs the EXACT versions written in package-lock.json.
call npm ci --no-audit --no-fund
if errorlevel 1 goto :repair_packages
goto :check_packages

:update_packages
REM Packages are already there: "npm install" only adds what is missing (fast).
call npm install --no-audit --no-fund
if errorlevel 1 goto :repair_packages

:check_packages
REM If Vite is missing, the packages are broken, so repair them.
if not exist "node_modules\.bin\vite.cmd" goto :repair_packages
goto :start_app

:repair_packages
echo.
echo       Package install had a problem. Cleaning and trying again...
if exist "node_modules\" rmdir /s /q "node_modules"
call npm cache verify >nul 2>nul
call npm install --no-audit --no-fund
if errorlevel 1 (
    echo.
    echo [ERROR] Packages could not be installed.
    echo         Check your internet connection and run run.bat again.
    goto :failed
)
if not exist "node_modules\.bin\vite.cmd" (
    echo [ERROR] Vite was not installed correctly.
    goto :failed
)

REM ---------- Step 4: Start the app ----------
:start_app
REM If the app is ALREADY running (e.g. run.bat was opened twice), Vite will not
REM start a second copy. So we just open the running app in the browser.
curl -s http://localhost:5173/ 2>nul | findstr /c:"Talkly Genie" >nul 2>nul
if not errorlevel 1 (
    echo [4/4] The app is already running. Opening http://localhost:5173 ...
    start "" http://localhost:5173/
    goto :end
)

echo [4/4] Starting the app...
echo.
echo   The browser will open by itself (usually http://localhost:5173).
echo   If port 5173 is busy, the next free port is used - see the address below.
echo   Keep this window OPEN while using the app. Press Ctrl + C to stop it.
echo.
REM "--open" opens the browser on the correct address.
call npm run dev -- --open
if errorlevel 1 (
    echo.
    echo [ERROR] The app stopped with an error. Read the message above.
    goto :failed
)
goto :end

:no_winget
echo.
echo [ERROR] Node.js could not be installed automatically (winget is not available).
echo         Please install the LTS version from https://nodejs.org
echo         then run run.bat again.
goto :failed

:failed
echo.
pause
exit /b 1

:end
endlocal
