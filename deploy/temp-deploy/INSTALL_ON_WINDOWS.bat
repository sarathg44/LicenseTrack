@echo off
echo ========================================
echo  Software License Manager - IIS Setup
echo ========================================

echo.
echo This script will help you install the License Manager on Windows Server with IIS.
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo Error: This script must be run as Administrator.
    echo Right-click and select "Run as administrator"
    pause
    exit /b 1
)

echo [1/8] Checking prerequisites...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorLevel% neq 0 (
    echo Error: Node.js is not installed.
    echo Please download and install Node.js 18.x LTS from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✓ Node.js is installed
)

REM Check if IIS is available
sc query W3SVC >nul 2>&1
if %errorLevel% neq 0 (
    echo Error: IIS is not installed or not running.
    echo Please install IIS through Windows Features.
    pause
    exit /b 1
) else (
    echo ✓ IIS is available
)

echo.
echo [2/8] Creating application directory...
set INSTALL_PATH=C:\inetpub\wwwroot\license-manager
if not exist "%INSTALL_PATH%" mkdir "%INSTALL_PATH%"

echo.
echo [3/8] Copying application files...
xcopy /e /y * "%INSTALL_PATH%\"

echo.
echo [4/8] Installing Node.js dependencies...
cd "%INSTALL_PATH%"
call npm install --production

echo.
echo [5/8] Setting up folder permissions...
icacls "%INSTALL_PATH%" /grant IIS_IUSRS:(OI)(CI)F /T
icacls "%INSTALL_PATH%" /grant IUSR:(OI)(CI)R /T

echo.
echo [6/8] Creating Application Pool...
%WINDIR%\system32\inetsrv\appcmd add apppool /name:"LicenseManagerPool" /managedRuntimeVersion: /processModel.identityType:ApplicationPoolIdentity

echo.
echo [7/8] Creating Website...
%WINDIR%\system32\inetsrv\appcmd add site /name:"License Manager" /physicalPath:"%INSTALL_PATH%" /bindings:http/*:8080:

echo.
echo [8/8] Configuring Application Pool for Website...
%WINDIR%\system32\inetsrv\appcmd set app "License Manager/" /applicationPool:"LicenseManagerPool"

echo.
echo ========================================
echo Installation completed successfully!
echo ========================================
echo.
echo Next steps:
echo 1. Configure your database connection in the IIS environment variables
echo 2. Browse to http://localhost:8080 to access the application
echo 3. Review DEPLOYMENT_GUIDE.md for database setup instructions
echo.

echo Database configuration:
echo - Open IIS Manager
echo - Select 'License Manager' website
echo - Double-click 'Configuration Editor'  
echo - Add DATABASE_URL environment variable
echo.

pause