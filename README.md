# Contabo VPS Setup Guide

## Complete Development & Deployment Environment

**Server Details:**

- IP: `164.68.106.103`
- OS: Ubuntu 24.04 LTS
- Specs: 4 vCPU, 8GB RAM, 150GB SSD
- Location: Germany (EU)

**Author Note:** For experienced developer new to cloud infrastructure
**Last Updated:** February 2026

---

## ⚠️ Common Pitfalls & Solutions (Read This First!)

**Issues you WILL face if you don't follow this guide carefully:**

### 1. Docker "Permission Denied" Error

**Problem:** After installing Docker, you get "permission denied while trying to connect to the Docker daemon socket"

**Solution:** You MUST logout and login again after adding user to docker group:

```bash
sudo usermod -aG docker $USER
exit  # Logout
ssh dev@164.68.106.103  # Login again
docker run hello-world  # Now works ✅
```

### 2. ClickHouse "Service Not Found" Error

**Problem:** ClickHouse says "Server started" but `systemctl status clickhouse-server` says "Unit not found"

**Solution:** You installed the wrong way (manual binary). Must use APT:

```bash
# Reinstall using APT repository (see Section 4.1)
sudo apt-get install -y clickhouse-server clickhouse-client
```

### 3. Python pip "externally-managed-environment" Error

**Problem:** Can't install Python packages with pip, getting externally-managed error

**Solution:** ALWAYS use virtual environments (venv) for Python projects:

```bash
cd ~/projects/python-api
python3 -m venv venv
source venv/bin/activate  # Activates venv
pip install fastapi  # Now works ✅
```

### 4. Can't Save File in Nano Editor

**Problem:** When trying to save in nano, getting confused with Ctrl+O vs save prompt

**Solution:** When you see "Save modified buffer?":

- Just press `Y` (not Ctrl+O)
- Then press `Enter`
- Done! ✅

Or use automated `sed` commands provided in this guide.

### 5. VS Code Can't Connect to Server

**Problem:** SSH connection fails or times out

**Solution:** Make sure SSH key is set up and you've logged in/out after docker group change:

```bash
ssh-copy-id dev@164.68.106.103
ssh dev@164.68.106.103  # Test connection first
```

---

## Table of Contents

1. [Initial Setup & Security](#1-initial-setup--security)
2. [VS Code Remote Development](#2-vs-code-remote-development)
3. [Install Development Stack](#3-install-development-stack)
4. [ClickHouse Setup](#4-clickhouse-setup)
5. [React App Deployment](#5-react-app-deployment)
6. [Python API Deployment](#6-python-api-deployment)
7. [GitHub Actions CI/CD](#7-github-actions-cicd)
8. [Domain & SSL Setup](#8-domain--ssl-setup-optional)
9. [Monitoring & Maintenance](#9-monitoring--maintenance)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Initial Setup & Security

### 1.1 Connect to Server

```bash
# From your laptop
ssh dev@164.68.106.103
```

### 1.2 Update System

```bash
# Update package lists and upgrade
sudo apt update && sudo apt upgrade -y

# Install essential tools
sudo apt install -y build-essential curl wget git vim ufw htop
```

### 1.3 Configure Firewall (CRITICAL)

```bash
# Allow SSH (port 22) - MUST DO FIRST!
sudo ufw allow 22/tcp

# Allow HTTP and HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Allow ClickHouse ports
sudo ufw allow 8123/tcp  # HTTP interface
sudo ufw allow 9000/tcp  # Native protocol

# Enable firewall
sudo ufw enable
# Type: y

# Check status
sudo ufw status numbered
```

### 1.4 Set Up SSH Keys (More Secure than Passwords)

**On your LAPTOP (not server):**

```bash
# Generate SSH key if you don't have one
ssh-keygen -t ed25519 -C "your_email@example.com"
# Press Enter for default location
# Set a passphrase (optional but recommended)

# Copy public key to server
ssh-copy-id dev@164.68.106.103
# Enter your password one last time

# Test SSH key login
ssh dev@164.68.106.103
# Should login WITHOUT password!
```

---

## 2. VS Code Remote Development

### 2.1 Install VS Code Extension (On Laptop)

1. Open VS Code
2. Press `Ctrl+Shift+X` (or `Cmd+Shift+X` on Mac)
3. Search: **Remote - SSH**
4. Install the extension by Microsoft

### 2.2 Configure SSH Connection

**On your laptop:**

```bash
# Open SSH config file
# Windows: C:\Users\YourName\.ssh\config
# Mac/Linux: ~/.ssh/config

# In VS Code, press F1
# Type: "Remote-SSH: Open SSH Configuration File"
# Choose your config file
```

**Add this configuration:**

```ssh-config
Host contabo-dev
  HostName 164.68.106.103
  User dev
  Port 22
  IdentityFile ~/.ssh/id_ed25519
  ServerAliveInterval 60
  ServerAliveCountMax 3

Host contabo-root
  HostName 164.68.106.103
  User root
  Port 22
  IdentityFile ~/.ssh/id_ed25519
```

### 2.3 Connect to Server

1. Press `F1` in VS Code
2. Type: **Remote-SSH: Connect to Host**
3. Select: **contabo-dev**
4. New VS Code window opens connected to server!

### 2.4 Install VS Code Extensions on Server

**Once connected to server, install these extensions:**

- **Essential:**
  - ESLint
  - Prettier - Code formatter
  - GitLens
  - Docker
- **React/TypeScript:**
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - Auto Rename Tag
- **Python:**
  - Python
  - Pylance
  - Python Debugger
- **Database:**
  - SQLTools
  - SQLTools ClickHouse Driver

**Note:** These install ON THE SERVER, not your laptop!

---

## 3. Install Development Stack

### 3.1 Install Node.js 20 (for React)

```bash
# Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x

# Install global packages
sudo npm install -g pm2 yarn pnpm
```

### 3.2 Install Python 3.12 & Development Tools

```bash
# Python 3.12 is pre-installed on Ubuntu 24.04
python3 --version  # Should show Python 3.12.x

# Install Python development packages (system-wide via apt)
sudo apt install -y python3-pip python3-venv python3-full python3-dev

# Install pipx for global Python tools (optional but recommended)
sudo apt install -y pipx
pipx ensurepath

# IMPORTANT: Ubuntu 24.04 uses externally-managed Python
# DO NOT upgrade pip globally - use virtual environments instead!
# This protects system Python from breaking

# Verify installation
python3 --version
python3 -m venv --help  # Should show venv help
```

**Note:** Ubuntu 24.04 prevents global pip installations to protect system Python. Always use virtual environments for projects!

### 3.3 Install Docker (Optional but Recommended)

```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add user to docker group
sudo usermod -aG docker $USER

# Start Docker
sudo systemctl start docker
sudo systemctl enable docker

# CRITICAL: You must logout and login for group changes to take effect
echo "⚠️  IMPORTANT: Logout and login again for Docker group to take effect!"
echo "Run: exit"
echo "Then: ssh dev@164.68.106.103"
```

**IMPORTANT - Docker Group Membership:**

After adding your user to the docker group, you **MUST logout and login again**:

```bash
# Logout
exit

# Login again
ssh dev@164.68.106.103

# Now test Docker (should work without sudo)
docker run hello-world
# Should download and run successfully! ✅

# Clean up test container
docker rm $(docker ps -aq)
```

**If you still get "permission denied" errors:**

```bash
# Check if you're in docker group
groups
# Should show: dev sudo docker

# If 'docker' is missing, add yourself again:
sudo usermod -aG docker $USER

# Then MUST logout and login
exit
ssh dev@164.68.106.103

# Verify docker works
docker ps
```

**Alternative (temporary, for current session only):**

```bash
# Apply group without logout (temporary)
newgrp docker

# Test
docker run hello-world
# Works, but only in this terminal session
```

### 3.4 Install Nginx (Web Server)

```bash
# Install Nginx
sudo apt install -y nginx

# Start and enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Test - open in browser: http://164.68.106.103
# Should see "Welcome to nginx" page
```

---

## 4. ClickHouse Setup

### 4.1 Install ClickHouse (via Official APT Repository - RECOMMENDED)

**⚠️ IMPORTANT:** Install via APT repository, NOT the manual binary method. This ensures proper systemd service setup.

```bash
# Install dependencies
sudo apt-get install -y apt-transport-https ca-certificates curl gnupg

# Add ClickHouse GPG key
curl -fsSL 'https://packages.clickhouse.com/rpm/lts/repodata/repomd.xml.key' | sudo gpg --dearmor -o /usr/share/keyrings/clickhouse-keyring.gpg

# Add ClickHouse repository
echo "deb [signed-by=/usr/share/keyrings/clickhouse-keyring.gpg] https://packages.clickhouse.com/deb stable main" | sudo tee /etc/apt/sources.list.d/clickhouse.list

# Update package list
sudo apt-get update

# Install ClickHouse server and client
# Using DEBIAN_FRONTEND=noninteractive to skip password prompts
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y clickhouse-server clickhouse-client

# Start ClickHouse service
sudo systemctl start clickhouse-server

# Enable to start on boot
sudo systemctl enable clickhouse-server

# Check status - should show "active (running)"
sudo systemctl status clickhouse-server
```

**Expected output:**

```
● clickhouse-server.service - ClickHouse Server (analytic DBMS for big data)
     Loaded: loaded (/lib/systemd/system/clickhouse-server.service; enabled)
     Active: active (running) since ...
```

### 4.1.1 Fix Minor Warnings (Optional but Recommended)

If you see PID file warnings in the status, fix them:

```bash
# Create PID directory with correct permissions
sudo mkdir -p /run/clickhouse-server
sudo chown clickhouse:clickhouse /run/clickhouse-server

# Restart service
sudo systemctl restart clickhouse-server

# Check status again - warnings should be gone
sudo systemctl status clickhouse-server
```

### 4.1.2 Test ClickHouse Connection

```bash
# Connect to ClickHouse
clickhouse-client

# You should see:
# ClickHouse client version X.X.X
# Connecting to localhost:9000 as user default.
# Connected to ClickHouse server version X.X.X

# Test query
SELECT 1;
# Should return: 1

# Check version
SELECT version();

# Show databases
SHOW DATABASES;
# Should show: INFORMATION_SCHEMA, default, information_schema, system

# Exit
exit;
```

### 4.2 Configure ClickHouse for Remote Access

**Important:** This allows your Python API and external tools to connect to ClickHouse.

```bash
# Edit ClickHouse configuration
sudo nano /etc/clickhouse-server/config.xml
```

**In nano editor:**

1. **Find the listen_host line:**
   - Press `Ctrl+W` (Where Is / Search)
   - Type: `listen_host`
   - Press `Enter`

2. **You'll see this line (around line 156):**

   ```xml
   <!-- <listen_host>::</listen_host> -->
   ```

3. **Uncomment it (remove `<!--` and `-->`)**

   **Change from:**

   ```xml
   <!-- <listen_host>::</listen_host> -->
   ```

   **To:**

   ```xml
   <listen_host>::</listen_host>
   ```

4. **Save and exit:**
   - Press `Ctrl+X` (nano will ask: "Save modified buffer?")
   - Press `Y` (Yes, save)
   - Press `Enter` (Confirm filename)
   - Nano exits automatically ✅

**Alternative (automated method):**

If you prefer not to use nano, run this command instead:

```bash
# Automatically uncomment the listen_host line
sudo sed -i 's/<!-- <listen_host>::<\/listen_host> -->/<listen_host>::<\/listen_host>/' /etc/clickhouse-server/config.xml

# Verify the change
sudo grep -A 2 -B 2 "listen_host" /etc/clickhouse-server/config.xml
# Should show: <listen_host>::</listen_host> (without <!-- -->)
```

**Restart ClickHouse to apply changes:**

```bash
# Restart service
sudo systemctl restart clickhouse-server

# Check it's running
sudo systemctl status clickhouse-server
# Should show: active (running)

# Test HTTP interface
curl http://localhost:8123
# Should return: Ok.
```

### 4.3 Create Database and User

```bash
# Connect to ClickHouse
clickhouse-client

# Inside ClickHouse prompt:
CREATE DATABASE myapp_db;

CREATE USER myapp_user IDENTIFIED BY 'your_strong_password_here';
GRANT ALL ON myapp_db.* TO myapp_user;

-- Create a test table
USE myapp_db;
CREATE TABLE events (
    id UInt64,
    event_name String,
    user_id UInt64,
    timestamp DateTime,
    properties String
) ENGINE = MergeTree()
ORDER BY (timestamp, id);

-- Insert test data
INSERT INTO events VALUES
(1, 'page_view', 123, now(), '{"page": "/home"}'),
(2, 'click', 123, now(), '{"button": "signup"}');

-- Query test data
SELECT * FROM events;

-- Exit
exit;
```

### 4.4 Test Remote Connection

**From your laptop (to test external access):**

```bash
# Install clickhouse-client on your laptop (optional)
# Or use HTTP interface

curl http://164.68.106.103:8123
# Should return: Ok.

# Query via HTTP
echo "SELECT * FROM myapp_db.events" | curl -u myapp_user:your_strong_password_here 'http://164.68.106.103:8123/' --data-binary @-
```

---

## 5. React App Deployment

### 5.1 Create React App Structure

```bash
# Create projects directory
mkdir -p ~/projects
cd ~/projects

# Clone your React repo (replace with your actual repo)
git clone https://github.com/yourusername/your-react-app.git
cd your-react-app

# Or create new React app
npx create-react-app my-react-app
cd my-react-app
```

### 5.2 Build React App

```bash
# Install dependencies
npm install

# Build for production
npm run build
# Creates a 'build' folder with static files
```

### 5.3 Configure Nginx for React App

```bash
# Create Nginx config for React app
sudo nano /etc/nginx/sites-available/react-app
```

**Add this configuration:**

```nginx
server {
    listen 80;
    server_name 164.68.106.103;  # Replace with your domain if you have one
    root /home/dev/projects/my-react-app/build;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**Enable the site:**

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/react-app /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx config
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

**Test:** Open `http://164.68.106.103` in browser - should see your React app!

### 5.4 Auto-Deployment Script

```bash
# Create deployment script
nano ~/projects/my-react-app/deploy.sh
```

```bash
#!/bin/bash
# React App Deployment Script

echo "🚀 Starting deployment..."

# Navigate to project
cd ~/projects/my-react-app

# Pull latest code
git pull origin main

# Install dependencies
npm install

# Build
npm run build

# Reload Nginx
sudo systemctl reload nginx

echo "✅ Deployment complete!"
```

```bash
# Make executable
chmod +x ~/projects/my-react-app/deploy.sh

# Run deployment
./deploy.sh
```

---

## 6. Python API Deployment

### 6.1 Create Python API Structure

```bash
cd ~/projects

# Clone your Python API repo
git clone https://github.com/yourusername/your-python-api.git
cd your-python-api

# Or create new Python API project
mkdir python-api
cd python-api
```

### 6.2 Set Up Python Virtual Environment

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate
# Your prompt should now show: (venv) dev@vmi3077518:~/projects/python-api$

# Upgrade pip INSIDE the virtual environment (safe!)
pip install --upgrade pip

# Install FastAPI and related packages
pip install fastapi "uvicorn[standard]"

# Install ClickHouse drivers
pip install clickhouse-driver clickhouse-connect

# Install other useful packages
pip install python-dotenv requests pydantic pydantic-settings

# Verify installations
pip list
```

**IMPORTANT - Virtual Environment Workflow:**

```bash
# Every time you work on this project:
cd ~/projects/python-api
source venv/bin/activate  # Activate venv

# Now you can run Python commands
python app.py
pip install newpackage

# When done working
deactivate  # Exit venv
```

**VS Code Integration:**

- VS Code will auto-detect the `venv` folder
- It will ask to select it as Python interpreter
- Terminal in VS Code will auto-activate venv!

### 6.3 Create Sample FastAPI App

```bash
# Create main API file
nano app.py
```

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import clickhouse_driver
import os

app = FastAPI(title="My Python API")

# CORS middleware for React app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ClickHouse connection
def get_clickhouse_client():
    return clickhouse_driver.Client(
        host='localhost',
        port=9000,
        user='myapp_user',
        password='your_strong_password_here',
        database='myapp_db'
    )

@app.get("/")
def read_root():
    return {"message": "Python API is running!"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/events")
def get_events():
    client = get_clickhouse_client()
    result = client.execute("SELECT * FROM events LIMIT 10")
    return {"events": result}

@app.post("/events")
def create_event(event_name: str, user_id: int):
    client = get_clickhouse_client()
    client.execute(
        "INSERT INTO events (id, event_name, user_id, timestamp, properties) VALUES",
        [[0, event_name, user_id, "now()", "{}"]]
    )
    return {"message": "Event created"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

```bash
# Save: Ctrl+O, Enter
# Exit: Ctrl+X
```

### 6.4 Create requirements.txt

```bash
# Make sure venv is activated!
source venv/bin/activate

# Generate requirements file
pip freeze > requirements.txt

# View the file
cat requirements.txt
# Should show: fastapi, uvicorn, clickhouse-driver, etc.
```

**Your requirements.txt should look like:**

```
annotated-types==0.6.0
anyio==4.2.0
certifi==2023.11.17
click==8.1.7
clickhouse-connect==0.7.0
clickhouse-driver==0.2.7
fastapi==0.109.0
h11==0.14.0
httptools==0.6.1
idna==3.6
pydantic==2.5.3
pydantic-core==2.14.6
python-dotenv==1.0.0
pytz==2023.3
sniffio==1.3.0
starlette==0.35.1
typing-extensions==4.9.0
uvicorn==0.26.0
uvloop==0.19.0
watchfiles==0.21.0
websockets==12.0
```

### 6.5 Test API Locally

```bash
# Run API
python app.py

# Or with uvicorn
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

**Test in another terminal:**

```bash
curl http://localhost:8000
# Should return: {"message": "Python API is running!"}

curl http://localhost:8000/events
# Should return events from ClickHouse
```

### 6.6 Set Up systemd Service (Keep API Running)

```bash
# Create systemd service file
sudo nano /etc/systemd/system/python-api.service
```

```ini
[Unit]
Description=Python FastAPI Application
After=network.target clickhouse-server.service

[Service]
Type=simple
User=dev
WorkingDirectory=/home/dev/projects/python-api
Environment="PATH=/home/dev/projects/python-api/venv/bin"
ExecStart=/home/dev/projects/python-api/venv/bin/uvicorn app:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
# Save and enable service
sudo systemctl daemon-reload
sudo systemctl start python-api
sudo systemctl enable python-api

# Check status
sudo systemctl status python-api

# View logs
sudo journalctl -u python-api -f
```

### 6.7 Configure Nginx Reverse Proxy for API

```bash
# Edit Nginx config to add API proxy
sudo nano /etc/nginx/sites-available/react-app
```

**Update configuration to include API:**

```nginx
server {
    listen 80;
    server_name 164.68.106.103;

    # React app (root)
    root /home/dev/projects/my-react-app/build;
    index index.html;

    # API proxy
    location /api {
        rewrite ^/api/(.*) /$1 break;
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # React app routes
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
# Test and reload Nginx
sudo nginx -t
sudo systemctl reload nginx
```

**Now your API is accessible at:**

- `http://164.68.106.103/api/`
- `http://164.68.106.103/api/events`

---

## 7. GitHub Actions CI/CD

### 7.1 Set Up SSH Deploy Key

**On your server:**

```bash
# Generate deployment SSH key
ssh-keygen -t ed25519 -C "github-deploy" -f ~/.ssh/github_deploy
# Press Enter for no passphrase

# View public key
cat ~/.ssh/github_deploy.pub
# Copy this for GitHub
```

### 7.2 Create GitHub Secrets

**In your GitHub repository:**

1. Go to: **Settings → Secrets and variables → Actions**
2. Click: **New repository secret**
3. Add these secrets:

```
SSH_HOST = 164.68.106.103
SSH_USER = dev
SSH_PRIVATE_KEY = (paste contents of ~/.ssh/github_deploy from server)
```

### 7.3 React App CI/CD Workflow

**Create file in your repo:** `.github/workflows/deploy-react.yml`

```yaml
name: Deploy React App

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "20"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Build React app
        run: npm run build
        env:
          CI: false

      - name: Deploy to server
        uses: appleboy/scp-action@master
        with:
          host: ${{ secrets.SSH_HOST }}
          username: ${{ secrets.SSH_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          source: "build/*"
          target: "/home/dev/projects/my-react-app/"
          strip_components: 0

      - name: Reload Nginx
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SSH_HOST }}
          username: ${{ secrets.SSH_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            sudo systemctl reload nginx
            echo "✅ React app deployed successfully!"
```

### 7.4 Python API CI/CD Workflow

**Create file:** `.github/workflows/deploy-python.yml`

```yaml
name: Deploy Python API

on:
  push:
    branches: [main]
    paths:
      - "**.py"
      - "requirements.txt"
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SSH_HOST }}
          username: ${{ secrets.SSH_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /home/dev/projects/python-api
            git pull origin main
            source venv/bin/activate
            pip install -r requirements.txt
            sudo systemctl restart python-api
            echo "✅ Python API deployed successfully!"

      - name: Health check
        run: |
          sleep 5
          curl -f http://${{ secrets.SSH_HOST }}/api/health || exit 1
```

### 7.5 Test CI/CD

```bash
# On your laptop, make a change and push
git add .
git commit -m "Test CI/CD deployment"
git push origin main

# Go to GitHub → Actions tab
# Watch your deployment run!
```

---

## 8. Domain & SSL Setup (Optional)

### 8.1 Point Domain to Server

**In your domain registrar (GoDaddy, Namecheap, etc.):**

```
Add A Record:
Type: A
Name: @ (or subdomain like 'app')
Value: 164.68.106.103
TTL: 300
```

Wait 5-10 minutes for DNS propagation.

### 8.2 Install SSL Certificate (Free with Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Follow prompts:
# - Enter email
# - Agree to terms
# - Choose redirect HTTP to HTTPS: Yes

# Test auto-renewal
sudo certbot renew --dry-run
```

**Certbot automatically:**

- Gets SSL certificate
- Configures Nginx
- Sets up auto-renewal

Your site now works with `https://yourdomain.com`!

---

## 9. Monitoring & Maintenance

### 9.1 Monitor Services

```bash
# Check all services
sudo systemctl status nginx
sudo systemctl status clickhouse-server
sudo systemctl status python-api

# View logs
sudo journalctl -u nginx -f
sudo journalctl -u python-api -f
sudo journalctl -u clickhouse-server -f

# System resources
htop  # Install: sudo apt install htop
df -h  # Disk usage
free -h  # Memory usage
```

### 9.2 Set Up Log Rotation

```bash
# Create logrotate config for Python API
sudo nano /etc/logrotate.d/python-api
```

```
/var/log/python-api/*.log {
    daily
    rotate 7
    compress
    delaycompress
    notifempty
    create 0640 dev dev
    sharedscripts
    postrotate
        systemctl reload python-api
    endscript
}
```

### 9.3 Create Backup Script

```bash
# Create backup directory
mkdir -p ~/backups

# Create backup script
nano ~/backup.sh
```

```bash
#!/bin/bash
# Backup Script

BACKUP_DIR=~/backups
DATE=$(date +%Y%m%d_%H%M%S)

echo "🔄 Starting backup: $DATE"

# Backup ClickHouse data
clickhouse-client --query "BACKUP DATABASE myapp_db TO Disk('backups', 'clickhouse_$DATE.zip')"

# Backup project files
cd ~/projects
tar -czf $BACKUP_DIR/projects_$DATE.tar.gz my-react-app python-api

# Backup Nginx configs
sudo tar -czf $BACKUP_DIR/nginx_$DATE.tar.gz /etc/nginx/sites-available/

# Keep only last 7 days of backups
find $BACKUP_DIR -type f -mtime +7 -delete

echo "✅ Backup complete: $DATE"
```

```bash
# Make executable
chmod +x ~/backup.sh

# Set up daily cron job
crontab -e
# Add this line:
0 2 * * * /home/dev/backup.sh >> /home/dev/backup.log 2>&1
```

### 9.4 Install Monitoring (Optional)

```bash
# Install Netdata for real-time monitoring
bash <(curl -Ss https://my-netdata.io/kickstart.sh)

# Access at: http://164.68.106.103:19999
```

---

## 9.5 Python Virtual Environment Best Practices

### Understanding Virtual Environments

**Why use venv?**

- Isolates project dependencies
- Prevents package conflicts
- Protects system Python
- Makes deployment reproducible

### Common venv Commands

```bash
# Create virtual environment
python3 -m venv venv

# Activate (Linux/Mac)
source venv/bin/activate

# Deactivate
deactivate

# Delete virtual environment
rm -rf venv

# Recreate from requirements.txt
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Managing Multiple Python Projects

```bash
# Project structure
~/projects/
├── python-api/
│   ├── venv/          # Virtual environment for this project
│   ├── app.py
│   └── requirements.txt
├── python-worker/
│   ├── venv/          # Separate venv for this project
│   ├── worker.py
│   └── requirements.txt
└── data-pipeline/
    ├── venv/          # Another separate venv
    └── pipeline.py

# Each project has its own isolated dependencies!
```

### Installing Global Python Tools

```bash
# For tools you want available everywhere, use pipx
sudo apt install pipx

# Install global tools
pipx install black       # Code formatter
pipx install ruff        # Linter
pipx install httpie      # HTTP client
pipx install poetry      # Dependency manager

# These won't interfere with your projects!
```

### VS Code Integration

```bash
# 1. Open project in VS Code
code ~/projects/python-api

# 2. VS Code will detect venv and ask:
#    "Do you want to select 'venv' as the Python interpreter?"
#    Click: Yes

# 3. Terminal in VS Code auto-activates venv!
# 4. Python extension uses correct interpreter
```

---

## 10. Troubleshooting

### Common Issues and Solutions

#### React App Not Loading

```bash
# Check Nginx is running
sudo systemctl status nginx

# Check build directory exists
ls -la ~/projects/my-react-app/build

# Check Nginx logs
sudo tail -f /var/log/nginx/error.log

# Rebuild app
cd ~/projects/my-react-app
npm run build
sudo systemctl reload nginx
```

#### Python API Not Responding

```bash
# Check service status
sudo systemctl status python-api

# View logs
sudo journalctl -u python-api -n 50

# Restart service
sudo systemctl restart python-api

# Test directly
curl http://localhost:8000

# Check if port is listening
sudo netstat -tulpn | grep 8000
```

#### ClickHouse Connection Errors

**Error: "Unit clickhouse-server.service could not be found"**

This happens if you installed ClickHouse using the manual binary method instead of APT.

```bash
# Check if ClickHouse is running manually
ps aux | grep clickhouse

# If running manually, stop it
sudo clickhouse stop 2>/dev/null

# Remove manual installation
sudo rm -f /usr/bin/clickhouse
sudo rm -rf /etc/clickhouse-server
sudo rm -rf /var/lib/clickhouse
sudo rm -rf /var/log/clickhouse-server

# Reinstall via APT (proper method)
sudo apt-get install -y apt-transport-https ca-certificates curl gnupg
curl -fsSL 'https://packages.clickhouse.com/rpm/lts/repodata/repomd.xml.key' | sudo gpg --dearmor -o /usr/share/keyrings/clickhouse-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/clickhouse-keyring.gpg] https://packages.clickhouse.com/deb stable main" | sudo tee /etc/apt/sources.list.d/clickhouse.list
sudo apt-get update
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y clickhouse-server clickhouse-client

# Start service
sudo systemctl start clickhouse-server
sudo systemctl enable clickhouse-server

# Verify
sudo systemctl status clickhouse-server
```

**Error: "Server started" but systemctl doesn't work**

You installed the binary version. Follow the reinstall steps above.

**Error: ClickHouse won't start**

```bash
# Check logs
sudo journalctl -u clickhouse-server -n 50

# Or check log files
sudo tail -f /var/log/clickhouse-server/clickhouse-server.log
sudo tail -f /var/log/clickhouse-server/clickhouse-server.err.log

# Common fix: Check permissions
sudo chown -R clickhouse:clickhouse /var/lib/clickhouse
sudo chown -R clickhouse:clickhouse /var/log/clickhouse-server
sudo chown -R clickhouse:clickhouse /etc/clickhouse-server

# Restart
sudo systemctl restart clickhouse-server
```

**Error: "Connection refused" when connecting**

```bash
# Check ClickHouse is running
sudo systemctl status clickhouse-server

# Check it's listening on correct port
sudo netstat -tulpn | grep clickhouse
# Should show ports 8123 and 9000

# Check firewall allows connections
sudo ufw status
# Should show 8123/tcp and 9000/tcp as ALLOWED

# If not allowed, add rules:
sudo ufw allow 8123/tcp
sudo ufw allow 9000/tcp
```

**Error: Can't save config file in nano**

See the nano troubleshooting section above. Quick fix:

```bash
# Exit nano without saving
Press: Ctrl+X
Press: N

# Use automated method instead
sudo sed -i 's/<!-- <listen_host>::<\/listen_host> -->/<listen_host>::<\/listen_host>/' /etc/clickhouse-server/config.xml
sudo systemctl restart clickhouse-server
```

#### Can't SSH Into Server

```bash
# Try from different network (use phone hotspot)
# Check firewall allows SSH
sudo ufw status

# Use VNC from Contabo control panel:
# Login to my.contabo.com
# Click VNC Console
```

#### Python pip Install Errors

**Error: "externally-managed-environment"**

```bash
# This is NORMAL on Ubuntu 24.04!
# Solution: Always use virtual environments

# DON'T DO THIS:
python3 -m pip install --upgrade pip  # ❌ Will fail
sudo pip install package  # ❌ Breaks system

# DO THIS INSTEAD:
cd ~/projects/python-api
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip  # ✅ Works in venv
pip install package  # ✅ Safe
```

**Error: "No module named 'fastapi'"**

```bash
# You forgot to activate venv!
cd ~/projects/python-api
source venv/bin/activate  # Activate first
python app.py  # Now it works
```

**Error: Command 'pip' not found**

```bash
# Install pip via apt
sudo apt install python3-pip

# Or use python3 -m pip instead
python3 -m pip --version
```

#### Nano Editor Issues

**Problem: Can't save file in nano**

When editing files with `sudo nano`, follow these exact steps to save:

```bash
# After making changes in nano:

Method 1 (When you see "Save modified buffer?" prompt):
1. Press: Y (Yes, save)
2. Press: Enter (Confirm filename)
3. Done! Nano exits automatically ✅

Method 2 (If not at save prompt yet):
1. Press: Ctrl+X (Try to exit)
2. Nano asks: "Save modified buffer?"
3. Press: Y (Yes)
4. Press: Enter (Confirm)
5. Done! ✅

Common mistakes:
❌ Don't press Ctrl+O when you see "Save modified buffer?" - just press Y
❌ Don't forget to press Enter after pressing Y
```

**Nano Quick Reference:**

```
Ctrl+X = Exit (will prompt to save if modified)
Ctrl+O = Save (Write Out) - use BEFORE trying to exit
Ctrl+W = Search (Where Is)
Ctrl+V = Page Down
Ctrl+Y = Page Up
Ctrl+C = Cancel current operation

At "Save modified buffer?" prompt:
Y = Yes, save
N = No, don't save
Ctrl+C = Cancel, go back to editing
```

**Alternative: Use sed for config edits**

If you're uncomfortable with nano, use `sed` commands provided in this guide instead:

```bash
# Example: Edit ClickHouse config without nano
sudo sed -i 's/<!-- <listen_host>::<\/listen_host> -->/<listen_host>::<\/listen_host>/' /etc/clickhouse-server/config.xml

# Verify the change
sudo grep "listen_host" /etc/clickhouse-server/config.xml
```

#### Disk Space Full

```bash
# Check disk usage
df -h

# Find large files
sudo du -h --max-depth=1 / | sort -hr | head -20

# Clean up
sudo apt autoremove
sudo apt autoclean
docker system prune -a  # If using Docker
```

---

## Quick Reference Commands

### Service Management

```bash
# Nginx
sudo systemctl start|stop|restart|reload nginx
sudo nginx -t  # Test config

# Python API
sudo systemctl start|stop|restart python-api
sudo journalctl -u python-api -f  # View logs

# ClickHouse
sudo systemctl start|stop|restart clickhouse-server
clickhouse-client  # Connect to ClickHouse
```

### Deployment

```bash
# React App
cd ~/projects/my-react-app
git pull
npm install
npm run build
sudo systemctl reload nginx

# Python API (IMPORTANT: Must activate venv!)
cd ~/projects/python-api
git pull
source venv/bin/activate  # Activate venv first!
pip install -r requirements.txt
deactivate
sudo systemctl restart python-api
```

### VS Code

```bash
# Connect to server
# Press F1 → "Remote-SSH: Connect to Host" → contabo-dev

# Open project folder
# File → Open Folder → /home/dev/projects/your-project
```

---

## Architecture Overview

```
┌─────────────────────────────────────────────────┐
│         Your Laptop (Local Development)         │
│                                                 │
│  VS Code ──SSH──┐                              │
│  Git Push ──────┼──► GitHub                    │
└─────────────────┼─────────────────────────────┘
                  │
                  │ SSH/Git
                  ▼
┌─────────────────────────────────────────────────┐
│       Contabo VPS (164.68.106.103)             │
│                                                 │
│  ┌─────────────────────────────────────┐      │
│  │  Nginx (Port 80/443)                │      │
│  │  ├─ / → React App (Static Files)    │      │
│  │  └─ /api → Python API (Port 8000)   │      │
│  └─────────────────────────────────────┘      │
│                    │                            │
│                    ▼                            │
│  ┌─────────────────────────────────────┐      │
│  │  Python API (FastAPI/Flask)         │      │
│  │  Port 8000                          │      │
│  └─────────────────────────────────────┘      │
│                    │                            │
│                    ▼                            │
│  ┌─────────────────────────────────────┐      │
│  │  ClickHouse Database                │      │
│  │  Ports: 9000 (Native), 8123 (HTTP)  │      │
│  └─────────────────────────────────────┘      │
│                                                 │
│  GitHub Actions CI/CD ──► Auto Deploy         │
└─────────────────────────────────────────────────┘
```

---

## Next Steps

### Immediate (Today)

1. ✅ Complete VS Code Remote SSH setup
2. ✅ Install all development tools (Node, Python, ClickHouse)
3. ✅ Deploy a "Hello World" React app
4. ✅ Deploy a simple Python API
5. ✅ Test ClickHouse connection from API

### This Week

6. Set up GitHub Actions CI/CD
7. Configure proper environment variables
8. Set up SSL if you have a domain
9. Create backup script and test it
10. Monitor resource usage

### Optimization (Later)

11. Add Redis for caching
12. Set up monitoring with Netdata
13. Implement proper logging
14. Add database indexes in ClickHouse
15. Set up staging environment

---

## Support & Resources

### Official Documentation

- **React:** https://react.dev
- **FastAPI:** https://fastapi.tiangolo.com
- **ClickHouse:** https://clickhouse.com/docs
- **Nginx:** https://nginx.org/en/docs/
- **GitHub Actions:** https://docs.github.com/actions

### Your Server

- **Control Panel:** https://my.contabo.com
- **Server IP:** 164.68.106.103
- **SSH:** `ssh dev@164.68.106.103`

### Common URLs (After Setup)

- **React App:** http://164.68.106.103
- **Python API:** http://164.68.106.103/api
- **ClickHouse HTTP:** http://164.68.106.103:8123
- **Netdata (if installed):** http://164.68.106.103:19999

---

## Security Checklist

- [ ] Firewall enabled (ufw)
- [ ] SSH key authentication set up
- [ ] Root login disabled (optional)
- [ ] Regular system updates scheduled
- [ ] Backups configured and tested
- [ ] SSL certificate installed (if using domain)
- [ ] Environment variables properly secured
- [ ] Database passwords changed from defaults
- [ ] Fail2ban installed (optional, for SSH protection)

---

**Last Updated:** February 2026  
**Server:** Contabo Cloud VPS 10 SSD  
**Maintainer:** Ankit

**Questions?** Review this README or check the troubleshooting section.

---

## Changelog

**2026-02-11 (Updated - v2.0):**

- ✅ Fixed ClickHouse installation (now uses APT repository, not manual binary)
- ✅ Added detailed ClickHouse systemd service setup
- ✅ Fixed Docker group membership (added explicit logout/login requirement)
- ✅ Fixed Python pip issues (added proper venv workflow for Ubuntu 24.04)
- ✅ Added nano editor troubleshooting (save/exit confusion)
- ✅ Added "Common Pitfalls" section at beginning
- ✅ Added automated `sed` alternatives for config edits
- ✅ Tested all steps on actual Contabo VPS (Ubuntu 24.04)
- ✅ Added PID file warning fix for ClickHouse
- ✅ Improved troubleshooting sections with real errors encountered

**2026-02-10 (Initial):**

- Initial setup completed
- Dev and root users configured
- Ready for application deployment
