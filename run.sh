#!/usr/bin/env bash
# ==========================================================================
# FILE: run.sh  (Mac / Linux)
# PURPOSE: Starts the Talkly Genie frontend on localhost with ONE command.
#   1. Checks that Node.js is installed (on Mac it uses Homebrew if available)
#   2. Checks that the Node.js version is new enough for Vite
#   3. Installs the project packages (npm), and repairs them if they are broken
#   4. Starts the app and opens it in the browser
# HOW TO USE: In a terminal, inside this folder:   bash run.sh
# ==========================================================================

# Go to the "frontend" folder next to this file (works from any folder).
SCRIPT_FOLDER="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_FOLDER/frontend" || { echo "[ERROR] The frontend folder was not found."; exit 1; }

echo ""
echo "=========================================="
echo "  Talkly Genie - starting the frontend"
echo "=========================================="
echo ""

# ---------- Step 1: Is Node.js installed? ----------
echo "[1/4] Checking Node.js..."
if ! command -v node > /dev/null 2>&1; then
  if command -v brew > /dev/null 2>&1; then
    echo "      Node.js is not installed. Installing it with Homebrew..."
    brew install node
  else
    echo "[ERROR] Node.js is not installed."
    echo "        Install the LTS version from https://nodejs.org and run this file again."
    exit 1
  fi
fi
echo "      Found Node.js $(node -v)"

# ---------- Step 2: Is the Node.js version new enough? ----------
# Vite needs Node.js 20.19 or newer (20.x), or 22.12 or newer.
echo "[2/4] Checking Node.js version..."
NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
NODE_MINOR=$(node -p "process.versions.node.split('.')[1]")
NODE_OK=0
if [ "$NODE_MAJOR" -gt 22 ]; then NODE_OK=1; fi
if [ "$NODE_MAJOR" -eq 22 ] && [ "$NODE_MINOR" -ge 12 ]; then NODE_OK=1; fi
if [ "$NODE_MAJOR" -eq 20 ] && [ "$NODE_MINOR" -ge 19 ]; then NODE_OK=1; fi
if [ "$NODE_OK" -ne 1 ]; then
  echo "[ERROR] Node.js $(node -v) is too old. Version 20.19+ or 22.12+ is needed."
  echo "        Update it from https://nodejs.org and run this file again."
  exit 1
fi
echo "      Version is OK."

# ---------- Step 3: Install the packages ----------
echo "[3/4] Installing packages (first time takes 1-2 minutes)..."

# Cleans the packages and installs them again. Stops the script if it still fails.
repair_packages() {
  echo "      Package install had a problem. Cleaning and trying again..."
  rm -rf node_modules
  npm cache verify > /dev/null 2>&1
  if ! npm install --no-audit --no-fund; then
    echo "[ERROR] Packages could not be installed. Check your internet connection."
    exit 1
  fi
}

if [ -d node_modules ]; then
  # Packages are already there: "npm install" only adds what is missing (fast).
  npm install --no-audit --no-fund || repair_packages
else
  # First time: "npm ci" installs the EXACT versions written in package-lock.json.
  npm ci --no-audit --no-fund || repair_packages
fi

# If Vite is missing, the packages are broken, so repair them.
if [ ! -f node_modules/.bin/vite ]; then
  repair_packages
fi

# ---------- Step 4: Start the app ----------
# If the app is ALREADY running (e.g. run.sh was started twice), Vite will not
# start a second copy. So we just open the running app in the browser.
if curl -s http://localhost:5173/ 2> /dev/null | grep -q "Talkly Genie"; then
  echo "[4/4] The app is already running. Opening http://localhost:5173 ..."
  if command -v open > /dev/null 2>&1; then
    open http://localhost:5173/        # Mac
  else
    xdg-open http://localhost:5173/    # Linux
  fi
  exit 0
fi

echo "[4/4] Starting the app..."
echo ""
echo "  The browser will open by itself (usually http://localhost:5173)."
echo "  If port 5173 is busy, the next free port is used - see the address below."
echo "  Keep this terminal OPEN while using the app. Press Ctrl + C to stop it."
echo ""
npm run dev -- --open
