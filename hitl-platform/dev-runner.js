/**
 * Multi-Tier Local Development Runner
 * Starts Platform API (5000), MCP Host (8080), and Host MFE (3000) simultaneously
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const services = [
  { name: 'Platform-API (Port 5000)', dir: './platform-api', color: '\x1b[36m' }, // Cyan
  { name: 'MCP-Host     (Port 8080)', dir: './mcp-app-host', color: '\x1b[35m' }, // Magenta
  { name: 'Host-MFE     (Port 3000)', dir: './host-mfe',     color: '\x1b[32m' }  // Green
];

const resetColor = '\x1b[0m';

console.log('=================================================================');
console.log('🚀 Starting HITL Brownbag Demo 3-Tier Stack...');
console.log('   - Tier 1: Host MFE       -> http://localhost:3000');
console.log('   - Tier 2: MCP App Host   -> http://localhost:8080');
console.log('   - Tier 3: Platform API   -> http://localhost:5000');
console.log('=================================================================\n');

const processes = [];

services.forEach(svc => {
  const cwd = path.resolve(__dirname, svc.dir);
  const isWindows = process.platform === 'win32';
  const npmCmd = isWindows ? 'npm.cmd' : 'npm';

  const child = spawn(npmCmd, ['start'], { cwd, shell: isWindows });

  child.stdout.on('data', data => {
    const lines = data.toString().split('\n');
    lines.forEach(line => {
      if (line.trim()) {
        console.log(`${svc.color}[${svc.name}]${resetColor} ${line}`);
      }
    });
  });

  child.stderr.on('data', data => {
    const lines = data.toString().split('\n');
    lines.forEach(line => {
      if (line.trim()) {
        console.error(`${svc.color}[${svc.name}] ERR:${resetColor} ${line}`);
      }
    });
  });

  child.on('close', code => {
    console.log(`${svc.color}[${svc.name}]${resetColor} Exited with code ${code}`);
  });

  processes.push(child);
});

process.on('SIGINT', () => {
  console.log('\nStopping all services...');
  processes.forEach(p => p.kill());
  process.exit();
});
