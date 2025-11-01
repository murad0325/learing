@echo off
echo ====================================
echo Pushing E-Learning System to GitHub
echo ====================================
echo.

REM Initialize git if not already done
if not exist .git (
    echo Initializing git repository...
    git init
) else (
    echo Git repository already initialized.
)

echo.
echo Adding all files...
git add .

echo.
echo Creating commit...
git commit -m "Initial commit: E-Learning System frontend"

echo.
echo Setting branch to main...
git branch -M main

echo.
echo Adding remote origin...
REM Remove existing remote if it exists
git remote remove origin 2>nul
git remote add origin https://github.com/murad0325/learing.git

echo.
echo Pushing to GitHub...
echo (You may be prompted for your GitHub username and password/token)
git push -u origin main

echo.
echo ====================================
echo Done! Check your GitHub repository:
echo https://github.com/murad0325/learing
echo ====================================
pause


