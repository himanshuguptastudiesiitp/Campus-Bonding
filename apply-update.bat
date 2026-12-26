@echo off
setlocal
cd /d "%~dp0"

echo Checking the Prof. Rahul homepage update...
git apply --check index-update.patch
if errorlevel 1 (
    echo.
    echo Could not apply the patch. Make sure this folder is inside the Campus-Bonding repository root,
    echo your branch has the latest index.html, and index.html has no conflicting edits.
    pause
    exit /b 1
)

git apply index-update.patch
if errorlevel 1 (
    echo Patch application failed. No successful update was made.
    pause
    exit /b 1
)

echo.
echo Success! Only index.html has been updated with the Prof. Rahul card.
echo Review the change, then commit and push it to GitHub.
pause
