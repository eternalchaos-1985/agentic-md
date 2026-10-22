/**
 * Brownbag 03: MCP & A2A Runtime - Workbench Controller
 */

(function () {
  'use strict';

  // DOM Elements
  const tabs = document.querySelectorAll('.nav-tab');
  const panels = document.querySelectorAll('.tab-panel');

  const btnFetchCard = document.getElementById('btn-fetch-card');
  const codeAgentCard = document.getElementById('code-agent-card');

  const btnInvokeMcp = document.getElementById('btn-invoke-mcp');
  const selMcpTool = document.getElementById('sel-mcp-tool');
  const codeMcpStream = document.getElementById('code-mcp-stream');

  const btnRunTriadSim = document.getElementById('btn-run-triad-sim');
  const triadHostVal = document.getElementById('triad-host-val');
  const triadAppVal = document.getElementById('triad-app-val');
  const triadReqVal = document.getElementById('triad-req-val');
  const codeRedisState = document.getElementById('code-redis-state');

  const btnTestSandbox = document.getElementById('btn-test-sandbox');
  const sandboxEventStream = document.getElementById('sandbox-event-stream');

  function init() {
    setupTabNavigation();
    setupActions();
  }

  function setupTabNavigation() {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.getAttribute('data-tab');
        document.getElementById(target).classList.add('active');
      });
    });
  }

  function setupActions() {
    // Tab 1: Agent Card Fetch
    btnFetchCard.addEventListener('click', () => {
      codeAgentCard.textContent = "Fetching /.well-known/agent-card.json...";
      setTimeout(() => {
        const cardData = {
          "$schema": "https://a2a.enterprise.internal/schemas/agent-card-v1.json",
          "name": "project-provisioning-mcp",
          "version": "1.0.0",
          "description": "Enterprise project, workspace, and ledger provisioning agent adapter.",
          "protocol": "A2A-JSON-RPC-2.0",
          "mcpEndpoint": "/mcp",
          "uiResource": "/jobs/{jobId}/iframe/{appId}",
          "capabilities": {
            "streaming": true,
            "adaptiveCards": ["1.0", "1.5"],
            "humanInTheLoop": true
          },
          "authentication": {
            "type": "oauth2",
            "tokenForwarding": "delegated_user_bearer",
            "scopes": ["Enterprise.Projects.Write", "Enterprise.Audit.Read"]
          },
          "tools": [
            { "name": "validate_provisioning_scope", "description": "Soft-validates organization alignment" },
            { "name": "execute_provisioning_plan", "description": "Submits deterministic provisioning command" },
            { "name": "get_job_progress", "description": "Polls active asynchronous worker progress" }
          ]
        };
        codeAgentCard.textContent = JSON.stringify(cardData, null, 2);
      }, 350);
    });

    // Tab 2: MCP Tool Invocation Stream
    btnInvokeMcp.addEventListener('click', () => {
      const tool = selMcpTool.value;
      codeMcpStream.textContent = `--> POST /mcp HTTP/1.1\n--> Content-Type: application/json\n--> X-MCP-Session: sess-9921\n\n`;
      
      const payload = {
        "jsonrpc": "2.0",
        "id": "mcp-call-" + Date.now(),
        "method": "tools/call",
        "params": {
          "name": tool,
          "arguments": {
            "scopeId": "US-EAST-01",
            "templateId": "PRJ-2025-BASE",
            "fiscalYear": "2026"
          }
        }
      };

      codeMcpStream.textContent += JSON.stringify(payload, null, 2) + "\n\n<-- HTTP/1.1 200 OK (Streamable SSE)\n";

      setTimeout(() => {
        codeMcpStream.textContent += `event: message\ndata: {"jsonrpc":"2.0","method":"notifications/progress","params":{"progress":25,"status":"Validating contracts..."}}\n\n`;
      }, 500);

      setTimeout(() => {
        codeMcpStream.textContent += `event: message\ndata: {"jsonrpc":"2.0","method":"notifications/progress","params":{"progress":75,"status":"Command forwarded to Core Backend API..."}}\n\n`;
      }, 1000);

      setTimeout(() => {
        codeMcpStream.textContent += `event: result\ndata: {"jsonrpc":"2.0","id":"${payload.id}","result":{"content":[{"type":"text","text":"Execution dispatched."},{"type":"resource","uri":"ui://project-provisioning/jobs/job-89241"}]}}\n`;
      }, 1500);
    });

    // Tab 3: Triad Simulation
    btnRunTriadSim.addEventListener('click', () => {
      const jobId = "job-" + Math.floor(Math.random() * 90000 + 10000);
      const appId = "app-pv-" + Math.floor(Math.random() * 9000 + 1000);
      const reqId = "req-guid-" + Math.random().toString(36).substring(2, 8).toUpperCase();

      triadHostVal.textContent = jobId;
      triadAppVal.textContent = "mounting...";
      triadReqVal.textContent = "pending...";

      updateRedisJson(jobId, null, null, "INITIALIZING");

      setTimeout(() => {
        triadAppVal.textContent = appId;
        updateRedisJson(jobId, appId, null, "PANEL_MOUNTED");
      }, 700);

      setTimeout(() => {
        triadReqVal.textContent = reqId;
        updateRedisJson(jobId, appId, reqId, "BACKEND_JOB_QUEUED");
      }, 1400);
    });

    function updateRedisJson(jobId, appId, reqId, status) {
      const stateObj = {
        "key": `session:${jobId}`,
        "status": status,
        "triad": {
          "jobId": jobId,
          "appId": appId || "none",
          "requestId": reqId || "pending"
        },
        "sessionTokens": "REDACTED (Delegated bearer forwarded, never stored in Redis)",
        "ttlSeconds": 1789,
        "updatedAt": new Date().toISOString()
      };
      codeRedisState.textContent = JSON.stringify(stateObj, null, 2);
    }

    // Tab 4: Sandbox PostMessage Log
    btnTestSandbox.addEventListener('click', () => {
      const time = new Date().toLocaleTimeString();
      const actionPayload = {
        "source": "mcp-app-iframe",
        "action": "Action.Execute",
        "verb": "executeProvisioning",
        "correlation": { "jobId": "job-89241", "appId": "app-pv-4481" },
        "sanitizedFields": { "targetFiscalYear": "2026", "templateId": "PRJ-2025-BASE" }
      };

      const item = document.createElement('div');
      item.className = 'stream-item';
      item.innerHTML = `<span style="color:#6ee7b7;">[${time}] window.postMessage</span> &rarr; ${JSON.stringify(actionPayload)}`;
      sandboxEventStream.appendChild(item);
      sandboxEventStream.scrollTop = sandboxEventStream.scrollHeight;
    });
  }

  init();
})();
