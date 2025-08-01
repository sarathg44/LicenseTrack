# Software License Manager - IIS Deployment Package

This package contains everything needed to deploy the Software License Manager application on Windows Server with IIS.

## Quick Start

### For Windows Users:
```cmd
cd deploy
package.bat
```

### For Linux/Mac Users:
```bash
cd deploy
chmod +x package.sh
./package.sh
```

## What's Included

- **web.config** - IIS configuration for Node.js hosting
- **Compiled application** - Ready-to-run server and client files
- **Dependencies** - All required Node.js modules
- **Documentation** - Complete deployment guide

## Package Contents

```
license-manager-iis.zip
├── client/dist/          # Built frontend application
├── server/              # Compiled Node.js server
├── node_modules/        # All dependencies
├── web.config           # IIS configuration
├── package.json         # Application metadata
└── DEPLOYMENT_GUIDE.md  # Complete setup instructions
```

## System Requirements

- Windows Server 2016/2019/2022
- IIS 10.0+ with iisnode extension
- Node.js 18.x or later
- PostgreSQL 12+ or SQL Server 2017+
- 4GB RAM minimum, 10GB disk space

## Deployment Process

1. **Run packaging script** (package.bat or package.sh)
2. **Upload** license-manager-iis.zip to your Windows Server
3. **Extract** to C:\inetpub\wwwroot\license-manager\
4. **Follow** DEPLOYMENT_GUIDE.md for detailed setup

## Features Included

✅ Complete license management system  
✅ Vendor and category management  
✅ Multi-currency support (AED/USD)  
✅ Renewal date tracking  
✅ Dashboard with statistics  
✅ Export functionality  
✅ Responsive web interface  

## Database Support

- **Primary:** PostgreSQL 12+
- **Alternative:** SQL Server 2017+
- **Configuration:** Via environment variables

## Security Features

- Environment variable protection
- IIS security headers
- HTTPS support ready
- Database connection encryption
- Input validation and sanitization

## Support

Refer to DEPLOYMENT_GUIDE.md for:
- Step-by-step installation
- Troubleshooting guide
- Performance optimization
- Security configuration
- Backup procedures

---
**Version:** 1.0.0  
**Compatible with:** Windows Server 2016+, IIS 10+