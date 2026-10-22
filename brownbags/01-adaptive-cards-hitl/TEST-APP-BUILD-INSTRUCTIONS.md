# Enterprise Test App Build Guide: 3-Tier HITL Agent Stack
## (Enterprise AI Host + MCP App Adapter + Domain Platform API)

This guide provides step-by-step instructions and runnable code to build the complete **3-Tier Test Application** on your work machine.

```
┌─────────────────────────────────┐
│     Tier 1: Enterprise AI Host  │  (Port 3000 - Chat Host + Adaptive Card SDK)
└────────────────┬────────────────┘
                 │ A2A JSON-RPC / MCP Streamable HTTP / Iframe Mount
┌────────────────▼────────────────┐
│   Tier 2: MCP App / Adapter     │  (Port 8080 - project-provisioning-mcp)
└────────────────┬────────────────┘
                 │ Delegated Bearer + TypeSpec REST Contracts
┌────────────────▼────────────────┐
│ Tier 3: Domain Platform API     │  (Port 5000 - Minimal API & Job State)
└─────────────────────────────────┘
```

---

## Directory Structure to Create

Create a root directory `hitl-test-app/` with three sub-projects:

```
hitl-test-app/
├── host/                     # Tier 1: AI Chat Host & Card Renderer
│   ├── index.html
│   ├── package.json
│   └── server.js
├── mcp-adapter/              # Tier 2: project-provisioning-mcp Service
│   ├── package.json
│   └── server.js
└── domain-api/               # Tier 3: Domain Platform API
    ├── Program.cs            # (.NET 8 Minimal API)
    └── domain-api.csproj
    # (Node.js fallback alternative provided below)
```

---

## 🛠️ Tier 3: Domain Platform API (Port 5000)

The Domain Platform API owns the authoritative business logic, validation rules, Adaptive Card JSON generation, and asynchronous job progress tracking.

### Option A: .NET 8 Implementation (Recommended)

1. Create directory and scaffold project:
   ```bash
   mkdir domain-api && cd domain-api
   dotnet new webapi -minimal -n DomainPlatformApi
   ```

2. Replace `Program.cs` with the following implementation:

```csharp
using System.Text.Json;
using System.Text.Json.Nodes;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options => {
    options.AddDefaultPolicy(p => p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();
app.UseCors();

// In-memory job state store
var inMemoryJobs = new Dictionary<string, JobState>();

// 1. Scope Card Generator Endpoint
app.MapGet("/api/v1/provisioning/cards/scope", () => {
    return Results.Json(new {
        schema = "http://adaptivecards.io/schemas/adaptive-card.json",
        type = "AdaptiveCard",
        version = "1.5",
        cardKind = "scope",
        body = new object[] {
            new { type = "TextBlock", text = "Select Provisioning Scope & Organization", weight = "Bolder", size = "Medium" },
            new { 
                type = "Input.ChoiceSet", 
                id = "organizationId", 
                label = "Target Organization Unit",
                value = "US-EAST-01",
                choices = new[] {
                    new { title = "Global Operations (US-East) — Code: 894-GL", value = "US-EAST-01" },
                    new { title = "EMEA Strategic Unit — Code: 412-EM", value = "EU-WEST-02" },
                    new { title = "APAC Regional Unit — Code: 730-AP", value = "APAC-SG-03" }
                }
            }
        },
        actions = new[] {
            new { type = "Action.Execute", title = "Next: Select Source Template", verb = "selectScope" }
        }
    });
});

// 2. Soft-Validation & Plan Review Card Endpoint
app.MapPost("/api/v1/provisioning/plan", (PlanRequest req) => {
    bool hasOverlapError = req.FiscalYear != null && int.TryParse(req.FiscalYear, out int fy) && fy < 2026;

    if (hasOverlapError) {
        // Return 422 with validationFailure card
        return Results.Json(new {
            status = "VALIDATION_FAILED",
            cardKind = "validationFailure",
            error = new {
                code = "VAL-PRV-204",
                message = $"Fiscal year {req.FiscalYear} overlaps with closed historical ledger. Target year must be 2026 or later."
            }
        }, statusCode: 422);
    }

    return Results.Json(new {
        status = "PLAN_READY",
        cardKind = "planReview",
        plan = new {
            targetName = req.TargetName ?? "PRJ-FY26-EXPANSION",
            organizationId = req.OrganizationId ?? "US-EAST-01",
            entitiesCount = 18,
            accountingStandard = "Standard GAAP v4",
            fiscalYear = req.FiscalYear ?? "2026"
        }
    });
});

// 3. Execution Endpoint (Issues 202 Accepted & Enqueues Background Work)
app.MapPost("/api/v1/projects/provisioning/execute", (ExecuteRequest req) => {
    var requestId = "req-" + Guid.NewGuid().ToString("N")[..8].ToUpper();
    inMemoryJobs[requestId] = new JobState(requestId, 10, "RUNNING", DateTime.UtcNow);

    // Simulate async background processing
    _ = Task.Run(async () => {
        await Task.Delay(2000);
        inMemoryJobs[requestId] = inMemoryJobs[requestId] with { Percent = 40, Status = "RUNNING" };
        await Task.Delay(2500);
        inMemoryJobs[requestId] = inMemoryJobs[requestId] with { Percent = 80, Status = "RUNNING" };
        await Task.Delay(2000);
        inMemoryJobs[requestId] = inMemoryJobs[requestId] with { Percent = 100, Status = "FINISHED" };
    });

    return Results.Accepted($"/api/v1/jobs/{requestId}/progress", new {
        requestId,
        correlation = new { req.JobId, req.AppId },
        status = "Enqueued",
        message = "Provisioning job published to message bus."
    });
});

// 4. REST Polling Endpoint
app.MapGet("/api/v1/jobs/{requestId}/progress", (string requestId) => {
    if (!inMemoryJobs.TryGetValue(requestId, out var job)) {
        return Results.NotFound(new { error = "Job not found" });
    }
    return Results.Ok(new {
        requestId = job.RequestId,
        progress = job.Percent,
        status = job.Status,
        terminal = job.Status == "FINISHED"
    });
});

app.Run("http://localhost:5000");

record PlanRequest(string? OrganizationId, string? FiscalYear, string? TargetName);
record ExecuteRequest(string JobId, string AppId, string OrganizationId, string FiscalYear, string TargetName);
record JobState(string RequestId, int Percent, string Status, DateTime StartedAt);
```

### Option B: Node.js Express Alternative for Tier 3

If you don't have the .NET SDK installed, create `domain-api/server.js` using Node.js:

```javascript
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const jobs = new Map();

app.get('/api/v1/provisioning/cards/scope', (req, res) => {
  res.json({
    cardKind: 'scope',
    title: 'Select Scope & Organization',
    organizations: [
      { id: 'US-EAST-01', name: 'Global Operations (US-East)' },
      { id: 'EU-WEST-02', name: 'EMEA Strategic Unit' }
    ]
  });
});

app.post('/api/v1/provisioning/plan', (req, res) => {
  const { fiscalYear, targetName } = req.body;
  if (parseInt(fiscalYear) < 2026) {
    return res.status(422).json({
      cardKind: 'validationFailure',
      code: 'VAL-PRV-204',
      message: `Fiscal year ${fiscalYear} conflicts with archived period. Must be >= 2026.`
    });
  }
  res.json({
    cardKind: 'planReview',
    targetName: targetName || 'PRJ-FY26-EXPANSION',
    entities: 18,
    fiscalYear
  });
});

app.post('/api/v1/projects/provisioning/execute', (req, res) => {
  const requestId = 'req-' + Math.random().toString(36).substring(2, 9).toUpperCase();
  jobs.set(requestId, { progress: 15, status: 'RUNNING' });
  
  setTimeout(() => jobs.set(requestId, { progress: 60, status: 'RUNNING' }), 2000);
  setTimeout(() => jobs.set(requestId, { progress: 100, status: 'FINISHED' }), 4500);

  res.status(202).json({ requestId, status: 'Accepted' });
});

app.get('/api/v1/jobs/:requestId/progress', (req, res) => {
  const job = jobs.get(req.params.requestId);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json({ requestId: req.params.requestId, ...job });
});

app.listen(5000, () => console.log('Domain Platform API running on http://localhost:5000'));
```

---

## 🔌 Tier 2: MCP App / Adapter (`project-provisioning-mcp` on Port 8080)

This service bridges the Enterprise AI Host to the Domain API, exposing:
1. `GET /.well-known/agent-card.json` for discovery.
2. `POST /mcp` for Streamable HTTP tool calls.
3. `POST /api/card-action` to handle `Action.Execute` events from the mounted card.

1. Create directory and setup:
   ```bash
   mkdir mcp-adapter && cd mcp-adapter
   npm init -y
   npm install express cors axios
   ```

2. Create `mcp-adapter/server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const DOMAIN_API_BASE = 'http://localhost:5000';

// 1. A2A Agent Discovery Specification
app.get('/.well-known/agent-card.json', (req, res) => {
  res.json({
    name: 'project-provisioning-mcp',
    version: '1.0.0',
    description: 'Enterprise Project Provisioning Agent Adapter',
    protocol: 'A2A-JSON-RPC-2.0',
    mcpEndpoint: '/mcp',
    uiResource: '/jobs/{jobId}/iframe/{appId}',
    capabilities: {
      humanInTheLoop: true,
      adaptiveCards: ['1.5']
    },
    tools: [
      { name: 'get_scope_card', description: 'Returns scope picker Adaptive Card' },
      { name: 'validate_and_plan', description: 'Runs soft-validation against business rules' },
      { name: 'execute_provisioning', description: 'Submits execution to Core backend' }
    ]
  });
});

// 2. Stateless MCP Streamable HTTP Tools Endpoint
app.post('/mcp', async (req, res) => {
  const { method, params } = req.body;

  if (method === 'tools/call') {
    const toolName = params?.name;
    const args = params?.arguments || {};

    try {
      if (toolName === 'get_scope_card') {
        const response = await axios.get(`${DOMAIN_API_BASE}/api/v1/provisioning/cards/scope`);
        return res.json({ result: { card: response.data } });
      }

      if (toolName === 'validate_and_plan') {
        const response = await axios.post(`${DOMAIN_API_BASE}/api/v1/provisioning/plan`, args);
        return res.json({ result: response.data });
      }

      if (toolName === 'execute_provisioning') {
        const response = await axios.post(`${DOMAIN_API_BASE}/api/v1/projects/provisioning/execute`, args);
        return res.json({ result: response.data });
      }

      return res.status(404).json({ error: `Tool ${toolName} not found` });
    } catch (err) {
      if (err.response && err.response.data) {
        return res.json({ result: err.response.data });
      }
      return res.status(500).json({ error: err.message });
    }
  }

  res.status(400).json({ error: 'Unsupported MCP method' });
});

// 3. Card Action Proxy (Receives Action.Execute events from Host Panel)
app.post('/api/card-action', async (req, res) => {
  const { verb, data, correlation } = req.body;
  console.log(`[MCP-APP] Received card action: verb=${verb}`, correlation);

  try {
    if (verb === 'selectScope') {
      const resp = await axios.post(`${DOMAIN_API_BASE}/api/v1/provisioning/plan`, {
        organizationId: data.organizationId,
        fiscalYear: '2026',
        targetName: 'PRJ-FY26-EXPANSION'
      });
      return res.json({ nextCard: 'planReview', payload: resp.data });
    }

    if (verb === 'validate') {
      const resp = await axios.post(`${DOMAIN_API_BASE}/api/v1/provisioning/plan`, data);
      return res.json({ nextCard: 'planReview', payload: resp.data });
    }

    if (verb === 'execute') {
      const resp = await axios.post(`${DOMAIN_API_BASE}/api/v1/projects/provisioning/execute`, {
        jobId: correlation.jobId,
        appId: correlation.appId,
        ...data
      });
      return res.json({ nextCard: 'jobProgress', payload: resp.data });
    }

    if (verb === 'poll') {
      const resp = await axios.get(`${DOMAIN_API_BASE}/api/v1/jobs/${data.requestId}/progress`);
      return res.json(resp.data);
    }
  } catch (err) {
    if (err.response && err.response.data) {
      return res.json({ nextCard: 'validationFailure', error: err.response.data });
    }
    return res.status(500).json({ error: err.message });
  }
});

// Health Probes
app.get('/health', (req, res) => res.json({ status: 'HEALTHY' }));

app.listen(8080, () => console.log('MCP App Adapter running on http://localhost:8080'));
```

---

## 🖥️ Tier 1: Enterprise AI Host & Card Container (Port 3000)

This is the user-facing host container. It presents the chat stream, dynamic composer chips, discovers the MCP agent, and mounts host-rendered Adaptive Cards using the official `adaptivecards` JavaScript SDK.

1. Create directory and setup:
   ```bash
   mkdir host && cd host
   npm init -y
   npm install express
   ```

2. Create `host/server.js`:

```javascript
const express = require('express');
const app = express();
app.use(express.static('.'));
app.listen(3000, () => console.log('Enterprise AI Host running on http://localhost:3000'));
```

3. Create `host/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Enterprise AI Host - 3-Tier Integration Test</title>
  <!-- Load Official Microsoft Adaptive Cards SDK -->
  <script src="https://unpkg.com/adaptivecards@3.0.0/dist/adaptivecards.min.js"></script>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 20px; }
    .layout { display: grid; grid-template-columns: 380px 1fr; gap: 20px; height: calc(100vh - 40px); }
    .chat-box, .card-box { background: #1e293b; border-radius: 8px; border: 1px solid #334155; display: flex; flex-direction: column; overflow: hidden; }
    .header { padding: 12px 16px; background: #0f172a; border-bottom: 1px solid #334155; font-weight: bold; }
    .messages { flex: 1; padding: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
    .msg { padding: 8px 12px; border-radius: 6px; font-size: 0.85rem; max-width: 85%; }
    .msg-agent { background: #334155; align-self: flex-start; }
    .msg-user { background: #4f46e5; align-self: flex-end; }
    .chips { padding: 8px 16px; display: flex; gap: 8px; background: #1e293b; border-top: 1px solid #334155; }
    .chip { background: #312e81; color: #c7d2fe; border: 1px solid #4338ca; padding: 6px 12px; border-radius: 9999px; cursor: pointer; font-size: 0.75rem; }
    .card-mount { padding: 24px; flex: 1; overflow-y: auto; display: flex; justify-content: center; align-items: flex-start; }
    /* Native Adaptive Card Light/Dark override */
    .ac-container { background-color: #1e293b !important; color: #f8fafc !important; }
    .ac-textBlock { color: #f8fafc !important; }
    .ac-pushButton { background-color: #4f46e5 !important; color: #fff !important; border: none !important; border-radius: 4px; padding: 8px 16px; font-weight: 600; cursor: pointer; margin-top: 12px; }
  </style>
</head>
<body>
  <div class="layout">
    <!-- Chat Column -->
    <div class="chat-box">
      <div class="header">Enterprise AI Host (Port 3000)</div>
      <div class="messages" id="messages">
        <div class="msg msg-agent">Ready. Connect to project-provisioning-mcp on Port 8080.</div>
      </div>
      <div class="chips">
        <button class="chip" onclick="triggerFlow()">⚡ Provision Project for FY26</button>
      </div>
    </div>

    <!-- Adaptive Card Column -->
    <div class="card-box">
      <div class="header">Host-Rendered Adaptive Card Panel (HITL Surface)</div>
      <div class="card-mount" id="card-mount">
        <div style="color: #64748b; margin-top: 60px;">Click 'Provision Project' chip to mount card.</div>
      </div>
    </div>
  </div>

  <script>
    const MCP_ADAPTER_URL = 'http://localhost:8080';
    const correlation = { jobId: 'job-' + Date.now(), appId: 'app-ui-01' };

    function appendMsg(sender, text) {
      const msg = document.createElement('div');
      msg.className = 'msg msg-' + sender;
      msg.textContent = text;
      document.getElementById('messages').appendChild(msg);
    }

    async function triggerFlow() {
      appendMsg('user', 'Provision Project for FY26');
      appendMsg('agent', 'Connecting to MCP adapter and fetching Scope Selection Card...');

      // Call MCP Streamable HTTP tool
      const res = await fetch(`${MCP_ADAPTER_URL}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'tools/call',
          params: { name: 'get_scope_card' }
        })
      });
      const data = await res.json();
      renderCard(data.result.card);
    }

    function renderCard(cardJson) {
      const mount = document.getElementById('card-mount');
      mount.innerHTML = '';

      // Initialize AdaptiveCards engine
      const adaptiveCard = new AdaptiveCards.AdaptiveCard();
      adaptiveCard.hostConfig = new AdaptiveCards.HostConfig({
        fontFamily: "Segoe UI, sans-serif"
      });

      // Handle Action.Execute
      adaptiveCard.onExecuteAction = async (action) => {
        console.log('Action executed:', action);
        appendMsg('user', `Executed card action: ${action.title || action.verb}`);

        // Forward to MCP adapter card-action proxy
        const res = await fetch(`${MCP_ADAPTER_URL}/api/card-action`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            verb: action.verb,
            data: action.data || {},
            correlation
          })
        });
        const result = await res.json();
        
        if (result.nextCard === 'planReview') {
          renderPlanCard(result.payload.plan);
        } else if (result.nextCard === 'validationFailure') {
          alert('Validation Error: ' + result.error.error.message);
        } else if (result.nextCard === 'jobProgress') {
          pollProgress(result.payload.requestId);
        }
      };

      adaptiveCard.parse(cardJson);
      mount.appendChild(adaptiveCard.render());
    }

    function renderPlanCard(plan) {
      const planCard = {
        type: "AdaptiveCard",
        version: "1.5",
        body: [
          { type: "TextBlock", text: "Plan Review: " + plan.targetName, weight: "Bolder", size: "Medium" },
          { type: "TextBlock", text: "Fiscal Year: " + plan.fiscalYear },
          { type: "TextBlock", text: "Entities Included: " + plan.entitiesCount }
        ],
        actions: [
          { type: "Action.Execute", title: "Authorize & Execute", verb: "execute" }
        ]
      };
      renderCard(planCard);
    }

    function pollProgress(requestId) {
      const mount = document.getElementById('card-mount');
      mount.innerHTML = `<div><h3>Provisioning in Progress</h3><p>Tracking Request ID: <code>${requestId}</code></p><p id="p-status">Status: Enqueued...</p></div>`;

      const timer = setInterval(async () => {
        const res = await fetch(`${MCP_ADAPTER_URL}/api/card-action`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ verb: 'poll', data: { requestId }, correlation })
        });
        const data = await res.json();
        document.getElementById('p-status').textContent = `Progress: ${data.progress}% (${data.status})`;

        if (data.terminal) {
          clearInterval(timer);
          mount.innerHTML = `<h2 style="color:#4ade80;">🎉 Provisioning Finished!</h2><p>Request: ${requestId}</p>`;
          appendMsg('agent', `Job ${requestId} completed successfully.`);
        }
      }, 1500);
    }
  </script>
</body>
</html>
```

---

## 🚀 Execution & Verification Commands

Open three terminal windows on your work machine:

```bash
# Terminal 1: Run Domain Platform API (Port 5000)
cd hitl-test-app/domain-api
dotnet run
# (Or if using Node: node server.js)

# Terminal 2: Run MCP Adapter (Port 8080)
cd hitl-test-app/mcp-adapter
node server.js

# Terminal 3: Run Enterprise AI Host (Port 3000)
cd hitl-test-app/host
node server.js
```

### Verification Steps
1. Open `http://localhost:3000` in Google Chrome or Edge.
2. Click **⚡ Provision Project for FY26**.
3. Verify that the **Scope Selection Card** is rendered using the official Adaptive Card JS engine.
4. Click **Next: Select Source Template** to step into Plan Review.
5. Click **Authorize & Execute** and observe the live REST polling loop advancing to 100%.
