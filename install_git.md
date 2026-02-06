# Install Git for Windows

## Quick Installation
1. Go to [git-scm.com](https://git-scm.com/download/win)
2. Download "64-bit Git for Windows Setup"
3. Run the installer with default settings
4. Restart your terminal/command prompt

## Alternative: Using Winget (Windows 10/11)
```powershell
winget install Git.Git
```

## Verify Installation
After installation, restart your terminal and run:
```bash
git --version
```

## Configure Git (First Time Setup)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```