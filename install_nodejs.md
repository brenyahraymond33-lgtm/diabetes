# Install Node.js for Railway CLI

## Option 1: Download from Official Site
1. Go to [nodejs.org](https://nodejs.org)
2. Download the LTS version for Windows
3. Run the installer
4. Restart your terminal

## Option 2: Using Chocolatey (if you have it)
```powershell
choco install nodejs
```

## Option 3: Using Winget (Windows 10/11)
```powershell
winget install OpenJS.NodeJS
```

## After Installation
Restart your terminal and verify:
```bash
node --version
npm --version
```

Then install Railway CLI:
```bash
npm install -g @railway/cli
```

## Deploy with CLI
```bash
railway login
railway init
railway up
```