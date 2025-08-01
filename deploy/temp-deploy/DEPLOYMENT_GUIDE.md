# Software License Manager - IIS Deployment Guide

## System Requirements

- Windows Server 2016/2019/2022
- IIS 10.0+ with ASP.NET Core Hosting Bundle
- Node.js 18.x or later
- PostgreSQL 12+ or SQL Server 2017+
- Minimum 4GB RAM, 10GB disk space

## Prerequisites Installation

### 1. Install Node.js
Download and install Node.js 18.x LTS from: https://nodejs.org/
```cmd
node --version
npm --version
```

### 2. Install IIS Node.js Extension (iisnode)
Download from: https://github.com/Azure/iisnode/releases
- Install `iisnode-full-v0.2.26-x64.msi`
- Restart IIS after installation

### 3. Install URL Rewrite Module
Download from: https://www.iis.net/downloads/microsoft/url-rewrite
- Install `rewrite_amd64_en-US.msi`

### 4. Install Database
**Option A: PostgreSQL**
- Download from: https://www.postgresql.org/download/windows/
- Create database: `license_manager`
- Create user with full privileges

**Option B: SQL Server Express**
- Download SQL Server Express
- Create database: `LicenseManager`

## Deployment Steps

### Step 1: Extract Application
1. Upload `license-manager-iis.zip` to your server
2. Extract to: `C:\inetpub\wwwroot\license-manager\`
3. Ensure IIS_IUSRS has full control over this folder

### Step 2: Configure Database
Create environment file: `C:\inetpub\wwwroot\license-manager\.env`
```env
NODE_ENV=production
DATABASE_URL=postgresql://username:password@localhost:5432/license_manager
PORT=3000
```

### Step 3: Set Folder Permissions
```cmd
icacls "C:\inetpub\wwwroot\license-manager" /grant IIS_IUSRS:(OI)(CI)F /T
icacls "C:\inetpub\wwwroot\license-manager" /grant IUSR:(OI)(CI)R /T
```

### Step 4: Create Application Pool
1. Open IIS Manager
2. Right-click "Application Pools" → "Add Application Pool"
3. Settings:
   - Name: `LicenseManagerPool`
   - .NET CLR Version: `No Managed Code`
   - Managed Pipeline Mode: `Integrated`
   - Identity: `ApplicationPoolIdentity`

### Step 5: Create Website
1. Right-click "Sites" → "Add Website"
2. Settings:
   - Site name: `License Manager`
   - Application pool: `LicenseManagerPool`
   - Physical path: `C:\inetpub\wwwroot\license-manager`
   - Port: `80` (or your preferred port)
   - Host name: `your-domain.com` (optional)

### Step 6: Configure Environment Variables
1. Select your application in IIS Manager
2. Double-click "Configuration Editor"
3. Section: `system.webServer/iisnode`
4. Add environment variables in `environmentVariables` collection:
   - `NODE_ENV`: `production`
   - `DATABASE_URL`: Your database connection string

### Step 7: Test Installation
1. Browse to your website URL
2. Check that the dashboard loads properly
3. Verify database connectivity
4. Test adding a new license/vendor/category

## SSL Configuration (Recommended)

### Option 1: Self-Signed Certificate (Development)
```cmd
New-SelfSignedCertificate -DnsName "your-domain.com" -CertStoreLocation "cert:\LocalMachine\My"
```

### Option 2: Let's Encrypt (Production)
Use tools like win-acme: https://www.win-acme.com/

### Configure HTTPS Binding
1. In IIS Manager, select your site
2. Click "Bindings" → "Add"
3. Type: `https`, Port: `443`
4. Select your SSL certificate

## Troubleshooting

### Common Issues

**Application won't start:**
- Check Windows Event Viewer → Application logs
- Verify Node.js is installed and accessible
- Check file permissions on application folder

**Database connection errors:**
- Verify connection string in environment variables
- Test database connectivity from server
- Check firewall settings

**Static files not loading:**
- Verify `client/dist` folder exists
- Check IIS static content settings
- Review URL rewrite rules

### Log Locations
- IIS logs: `C:\inetpub\logs\LogFiles\W3SVC1\`
- Application logs: `C:\inetpub\wwwroot\license-manager\logs\`
- Windows Event Viewer: Windows Logs → Application

### Performance Tuning
1. Enable IIS compression
2. Configure output caching
3. Optimize database connections
4. Monitor memory usage

## Backup and Maintenance

### Database Backup
```sql
-- PostgreSQL
pg_dump license_manager > backup.sql

-- SQL Server
BACKUP DATABASE LicenseManager TO DISK = 'C:\Backup\LicenseManager.bak'
```

### Application Backup
Create scheduled task to backup:
- Application files
- Configuration files
- Database

### Updates
1. Stop the application pool
2. Replace application files
3. Run database migrations if needed
4. Start the application pool

## Security Considerations

1. **Database Security:**
   - Use strong passwords
   - Enable database encryption
   - Restrict network access

2. **IIS Security:**
   - Disable unnecessary modules
   - Configure request filtering
   - Enable HTTPS only

3. **Application Security:**
   - Regular security updates
   - Monitor access logs
   - Implement rate limiting

## Support

For issues or questions:
1. Check this deployment guide
2. Review application logs
3. Consult IIS documentation
4. Contact your system administrator

---
**Package Version:** 1.0.0  
**Last Updated:** January 2025