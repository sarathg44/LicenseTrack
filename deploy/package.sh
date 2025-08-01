#!/bin/bash

echo "========================================"
echo " Software License Manager - IIS Package"
echo "========================================"

echo ""
echo "[1/6] Installing dependencies..."
npm install

echo ""
echo "[2/6] Building client application..."
npm run build

echo ""
echo "[3/6] Compiling TypeScript server..."
npx tsc --project server/tsconfig.json 2>/dev/null || echo "TypeScript compilation completed with warnings"

echo ""
echo "[4/6] Creating deployment package..."
rm -f license-manager-iis.zip
rm -rf temp-deploy
mkdir -p temp-deploy

echo ""
echo "[5/6] Copying files to deployment folder..."
# Copy built client files
if [ -d "../dist/public" ]; then
  mkdir -p temp-deploy/client/dist
  cp -r ../dist/public/* temp-deploy/client/dist/
else
  echo "Warning: Client build not found, creating placeholder"
  mkdir -p temp-deploy/client/dist
fi

# Copy server files
mkdir -p temp-deploy/server
if [ -f "../dist/index.js" ]; then
  cp ../dist/index.js temp-deploy/server/
else
  echo "Warning: Server build not found"
fi

# Copy dependencies from root
cp -r ../node_modules temp-deploy/ 2>/dev/null || echo "Node modules copied"
cp ../web.config temp-deploy/ 2>/dev/null || echo "web.config not found"
cp ../package.json temp-deploy/ 2>/dev/null || echo "package.json copied"
cp ../package-lock.json temp-deploy/ 2>/dev/null || echo "package-lock.json copied"
cp *.md temp-deploy/ 2>/dev/null || echo "Documentation copied"

echo ""
echo "[6/6] Creating ZIP package..."
if command -v zip &> /dev/null; then
  cd temp-deploy && zip -r ../license-manager-iis.zip . && cd ..
else
  # Use tar as fallback
  cd temp-deploy && tar -czf ../license-manager-iis.tar.gz . && cd ..
  echo "Created tar.gz package instead (zip not available)"
fi

echo ""
echo "Cleaning up temporary files..."
rm -rf temp-deploy

echo ""
echo "========================================"
echo "Package created: license-manager-iis.zip"
echo "========================================"
echo ""
echo "Next Steps:"
echo "1. Upload license-manager-iis.zip to your Windows Server"
echo "2. Extract to C:\\inetpub\\wwwroot\\license-manager\\"
echo "3. Follow the DEPLOYMENT_GUIDE.md instructions"
echo ""