# Windows Setup Instructions

## Issue: better-sqlite3 Native Compilation

The `better-sqlite3` package requires native compilation on Windows, which needs Visual Studio Build Tools.

## Solution Options

### Option 1: Install Visual Studio Build Tools (Recommended)

1. Download and install **Visual Studio Build Tools**:
   - Go to: https://visualstudio.microsoft.com/downloads/
   - Download "Build Tools for Visual Studio 2022"
   - During installation, select "Desktop development with C++" workload
   - This includes the C++ compiler needed for native modules

2. After installation, restart your terminal and run:
   ```bash
   npm install
   ```

### Option 2: Use Prebuilt Binaries (Faster)

Install using npm with prebuilt binaries:

```bash
npm install --build-from-source=false
```

Or set environment variable:

```bash
set npm_config_build_from_source=false
npm install
```

### Option 3: Use Alternative SQLite Package (Development Only)

For local development, you can temporarily use a different SQLite driver. However, this requires code changes and is not recommended for production.

### Option 4: Use WSL (Windows Subsystem for Linux)

If you have WSL installed:

```bash
wsl
cd /mnt/c/Users/kecit/Desktop/ERP
npm install
```

This avoids Windows native compilation issues entirely.

## Quick Fix: Install Build Tools via npm

Try this command (may take 10-15 minutes):

```bash
npm install --global windows-build-tools
```

Then run:
```bash
npm install
```

## After Installation

Once dependencies are installed:

1. Set up environment variables:
   ```bash
   copy .env.example .env
   # Edit .env with your Shopify credentials
   ```

2. Initialize database:
   ```bash
   npm run db:generate
   npm run db:push
   npm run init-db
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## Troubleshooting

If you still get errors:

1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Delete node_modules and reinstall:**
   ```bash
   rmdir /s /q node_modules
   del package-lock.json
   npm install
   ```

3. **Check Node.js version:**
   ```bash
   node --version
   ```
   Should be 18.x or higher.

4. **Verify Python is installed:**
   ```bash
   python --version
   ```
   Node-gyp needs Python 3.x.

## Alternative: Use Docker (If Available)

If you have Docker Desktop installed:

```bash
docker run -it -v %cd%:/app -w /app node:20 npm install
```

This runs npm install in a Linux container, avoiding Windows compilation issues.
