@echo off
REM Upload a puzzle JSON file to the PUZZLES KV namespace.
REM
REM Usage:  upload-puzzle.bat data\2026-12-28.json
REM The file's base name (minus .json) becomes the KV key AND the puzzle's
REM date, so name it YYYY-MM-DD.json.
setlocal
cd /d "%~dp0"

if "%~1"=="" (
  echo Usage: upload-puzzle.bat path\to\YYYY-MM-DD.json
  echo.
  echo Uploads a puzzle file to the PUZZLES KV namespace. The base name
  echo becomes the date key, so name files like 2026-12-28.json.
  pause
  exit /b 1
)

set FILE=%~1
set KEY=%~n1

where wrangler >nul 2>nul && (set WRANGLER=wrangler) || (set WRANGLER=npx --yes wrangler)

echo Uploading %FILE% as key "%KEY%" ...
%WRANGLER% kv key put --binding=PUZZLES "%KEY%" --path "%FILE%"
if errorlevel 1 (
  echo.
  echo Upload failed. Check that:
  echo   - %FILE% exists and is valid JSON
  echo   - wrangler is logged in ^(wrangler login^)
  echo   - PUZZLES binding exists in wrangler.toml with a real id
  echo.
  pause
  exit /b 1
)

echo.
echo Done. Puzzle for %KEY% is live.
echo.
pause
