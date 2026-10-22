#!/usr/bin/env bash
set -e

echo "================================================================="
echo "🚀 Launching Enterprise HITL Demo Stack (PostgreSQL + MCP + Cards)"
echo "================================================================="

if [ ! -d "./platform-api/node_modules" ]; then
  echo "Installing platform-api dependencies..."
  npm --prefix platform-api install
fi

if [ ! -d "./mcp-app-host/node_modules" ]; then
  echo "Installing mcp-app-host dependencies..."
  npm --prefix mcp-app-host install
fi

if [ ! -d "./host-mfe/node_modules" ]; then
  echo "Installing host-mfe dependencies..."
  npm --prefix host-mfe install
fi

node dev-runner.js
