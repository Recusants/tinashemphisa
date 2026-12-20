@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   Pushing Portfolio to GitHub (main + master)
echo ============================================
echo.

git add -A

git diff --cached --quiet
if %errorlevel% equ 0 (
    echo No new file changes to commit. Syncing branches...
) else (
    for /f "tokens=1-3 delims=/ " %%a in ("%date%") do set TODAY=%%a-%%b-%%c
    git commit -m "Update portfolio (%TODAY%)"
    if errorlevel 1 (
        echo.
        echo [ERROR] Commit failed.
        pause
        exit /b 1
    )
)

echo.
echo Pushing to main...
git push origin main
if errorlevel 1 (
    echo.
    echo [ERROR] Push to main failed. Check your internet or GitHub login.
    pause
    exit /b 1
)

echo.
echo Syncing master (for GitHub Pages)...
git push origin main:master
if errorlevel 1 (
    echo.
    echo [ERROR] Push to master failed.
    pause
    exit /b 1
)

echo.
echo ============================================
echo   Done! Live in ~30s at:
echo   https://recusants.github.io/tinashemphisa/
echo ============================================
echo.
pause
