@echo off
REM One-click deploy to Cloudflare Workers.
setlocal
cd /d "%~dp0"

echo.
echo   Deep Cut deploy
echo   ---------------
echo.

where wrangler >nul 2>nul
if errorlevel 1 (
  echo wrangler not found on PATH. Using npx...
  set WRANGLER=npx --yes wrangler
) else (
  set WRANGLER=wrangler
)

echo Deploying worker + assets...
%WRANGLER% deploy
if errorlevel 1 (
  echo.
  echo Deploy failed. Common causes:
  echo   - Not logged in            ^(run: wrangler login^)
  echo   - KV ids placeholder in wrangler.toml
  echo.
  pause
  exit /b 1
)

echo.
echo Done. Your URL:
echo   https://deepcut1.randomthingsthatarecool.dev/
echo.
pause
