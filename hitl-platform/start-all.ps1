# PowerShell Run Script for HITL Brownbag Demo Stack

Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "🚀 Launching Enterprise HITL Demo Stack (PostgreSQL + MCP + Cards)" -ForegroundColor Green
Write-Host "=================================================================" -ForegroundColor Cyan

# Install dependencies if not present
if (-not (Test-Path ".\platform-api\node_modules")) {
    Write-Host "Installing platform-api dependencies..." -ForegroundColor Yellow
    npm --prefix platform-api install
}

if (-not (Test-Path ".\mcp-app-host\node_modules")) {
    Write-Host "Installing mcp-app-host dependencies..." -ForegroundColor Yellow
    npm --prefix mcp-app-host install
}

if (-not (Test-Path ".\host-mfe\node_modules")) {
    Write-Host "Installing host-mfe dependencies..." -ForegroundColor Yellow
    npm --prefix host-mfe install
}

# Start all three tiers using dev-runner.js
node dev-runner.js
