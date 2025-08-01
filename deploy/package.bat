@echo off
echo ========================================
echo  Software License Manager - IIS Package
echo ========================================

echo.
echo [1/6] Installing dependencies...
call npm install

echo.
echo [2/6] Building client application...
call npm run build

echo.
echo [3/6] Compiling TypeScript server...
call npx tsc --project server/tsconfig.json

echo.
echo [4/6] Creating deployment package...
if exist "license-manager-iis.zip" del "license-manager-iis.zip"
if exist "temp-deploy" rmdir /s /q "temp-deploy"
mkdir temp-deploy

echo.
echo [5/6] Copying files to deployment folder...
xcopy /e /y client\dist temp-deploy\client\dist\
xcopy /e /y server\*.js temp-deploy\server\
xcopy /e /y node_modules temp-deploy\node_modules\
copy web.config temp-deploy\
copy package.json temp-deploy\
copy package-lock.json temp-deploy\
copy deploy\*.md temp-deploy\

echo.
echo [6/6] Creating ZIP package...
powershell Compress-Archive -Path temp-deploy\* -DestinationPath license-manager-iis.zip -Force

echo.
echo Cleaning up temporary files...
rmdir /s /q temp-deploy

echo.
echo ========================================
echo Package created: license-manager-iis.zip
echo ========================================
echo.
echo Next Steps:
echo 1. Upload license-manager-iis.zip to your Windows Server
echo 2. Extract to C:\inetpub\wwwroot\license-manager\
echo 3. Follow the DEPLOYMENT_GUIDE.md instructions
echo.
pause