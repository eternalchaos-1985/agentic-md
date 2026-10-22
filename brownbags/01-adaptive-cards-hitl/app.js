/**
 * Brownbag 01: Adaptive Cards HITL State Machine & Simulation Engine
 */

(function () {
  'use strict';

  // Application State
  const state = {
    jobId: 'job-89241',
    appId: 'app-pv-4481',
    requestId: 'pending_submission',
    currentPhase: 'idle', // 'scope', 'source', 'plan', 'validationFailure', 'executing', 'progress', 'completed'
    workflowData: {
      organizationId: 'US-EAST-01',
      organizationName: 'Global Operations (US-East)',
      sourceProjectId: 'PRJ-2025-BASE',
      sourceProjectName: 'FY25 Strategic Expansion Template',
      targetProjectName: 'FY26-Strategic-Expansion-NorthAmerica',
      targetFiscalYear: '2026',
      entitiesIncluded: 18,
      chartOfAccounts: 'Standard GAAP v4',
      budgetEnforced: true,
      hasValidationError: false
    },
    pollingTimer: null,
    pollStep: 0,
    logs: [
      { time: '09:30:00', text: 'A2A Protocol initialized (Host -> project-provisioning-mcp)' },
      { time: '09:30:01', text: 'GET /.well-known/agent-card.json HTTP/1.1 200 OK' }
    ]
  };

  // DOM Elements
  const chatMessages = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chipsRow = document.getElementById('chips-row');
  const standbyView = document.getElementById('standby-view');
  const cardFrame = document.getElementById('card-frame');
  const btnQuickLaunch = document.getElementById('btn-quick-launch');
  const btnToggleInspector = document.getElementById('btn-toggle-inspector');
  const btnCloseInspector = document.getElementById('btn-close-inspector');
  const btnResetDemo = document.getElementById('btn-reset-demo');
  const inspectorDrawer = document.getElementById('inspector-drawer');
  const lblPhaseName = document.getElementById('lbl-phase-name');
  const cardPhasePill = document.getElementById('card-phase-pill');
  const corrSummary = document.getElementById('corr-summary');
  const inspectorJobId = document.getElementById('inspector-jobid');
  const inspectorAppId = document.getElementById('inspector-appid');
  const inspectorRequestId = document.getElementById('inspector-requestid');
  const jsonCardPayload = document.getElementById('json-card-payload');
  const telemetryLog = document.getElementById('telemetry-log');

  // Initialize
  function init() {
    setupEventListeners();
    updateCorrelationDisplay();
  }

  function setupEventListeners() {
    // Chat Submit
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      handleUserChatMessage(text);
      chatInput.value = '';
    });

    // Suggestion Chips
    chipsRow.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      const prompt = chip.getAttribute('data-prompt');
      handleUserChatMessage(prompt);
    });

    // Quick Launch
    btnQuickLaunch.addEventListener('click', () => {
      triggerWorkflowStart();
    });

    // Inspector Toggle
    btnToggleInspector.addEventListener('click', () => {
      inspectorDrawer.classList.toggle('hidden');
    });

    btnCloseInspector.addEventListener('click', () => {
      inspectorDrawer.classList.add('hidden');
    });

    // Reset Demo
    btnResetDemo.addEventListener('click', resetDemo);

    // Inspector Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-tab');
        document.getElementById(targetId).classList.add('active');
      });
    });
  }

  // Handle User Chat Messages
  function handleUserChatMessage(text) {
    appendChatMessage('user', text);

    addTelemetryLog(`User message dispatched: "${text}"`);

    // Simple Intent Parser
    const lower = text.toLowerCase();
    if (lower.includes('provision') || lower.includes('launch') || lower.includes('start') || lower.includes('project')) {
      setTimeout(() => {
        appendChatMessage('agent', "I'm initiating the **Project Provisioning Workflow**. I have mounted the authorized **Scope Selection** card in your review panel.");
        setPhase('scope');
      }, 400);
    } else if (lower.includes('template') || lower.includes('show')) {
      setTimeout(() => {
        appendChatMessage('agent', "Here are the top available enterprise templates:\n- **FY25 Strategic Expansion** (18 entities, Standard GAAP)\n- **Regional Operational Base** (6 entities, Light GAAP)\n- **M&A Onboarding Scaffold** (34 entities, Multi-currency)");
      }, 400);
    } else if (lower.includes('policy') || lower.includes('faq')) {
      setTimeout(() => {
        appendChatMessage('agent', "Governance Policy **SEC-PRV-401**: All new fiscal projects require explicit human review of the itemized entity list and a zero-conflict soft-validation check before queue execution.");
      }, 400);
    } else {
      setTimeout(() => {
        appendChatMessage('agent', `I understand "${text}". You can initiate project provisioning by clicking **Launch Provisioning Flow** or the chip above.`);
      }, 400);
    }
  }

  function appendChatMessage(sender, text) {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msgDiv = document.createElement('div');
    msgDiv.className = `message message-${sender}`;
    msgDiv.innerHTML = `
      <div class="msg-avatar">${sender === 'user' ? '👤' : '🤖'}</div>
      <div class="msg-bubble">
        <div class="msg-meta">${sender === 'user' ? 'You' : 'Provisioning Agent'} · ${timeStr}</div>
        <p>${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>
      </div>
    `;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function triggerWorkflowStart() {
    appendChatMessage('user', 'Launch Project Provisioning Flow');
    setTimeout(() => {
      appendChatMessage('agent', 'Mounting structured **Scope Selection** card for project provisioning.');
      setPhase('scope');
    }, 300);
  }

  // Phase Controller & Card Renderer
  function setPhase(phase) {
    state.currentPhase = phase;
    standbyView.classList.add('hidden');
    cardFrame.classList.remove('hidden');

    updatePhaseBadge(phase);
    addTelemetryLog(`State transition -> ${phase.toUpperCase()}`);

    switch (phase) {
      case 'scope':
        renderScopeCard();
        break;
      case 'source':
        renderSourceCard();
        break;
      case 'plan':
        renderPlanCard(false);
        break;
      case 'validationFailure':
        renderPlanCard(true);
        break;
      case 'progress':
        renderProgressCard();
        break;
      case 'completed':
        renderCompletedCard();
        break;
    }
  }

  function updatePhaseBadge(phase) {
    const titles = {
      idle: 'Awaiting Activation',
      scope: 'Step 1: Scope Selection',
      source: 'Step 2: Source Template',
      plan: 'Step 3: Plan Review & Soft Validation',
      validationFailure: 'Step 3: Validation Failed (Action Required)',
      progress: 'Step 4: Active Background Execution',
      completed: 'Provisioning Completed'
    };
    lblPhaseName.textContent = titles[phase] || phase;

    cardPhasePill.className = 'card-phase-pill';
    if (phase === 'validationFailure') {
      cardPhasePill.classList.add('badge-warning');
    } else if (phase === 'completed') {
      cardPhasePill.classList.add('badge-success');
    } else if (phase === 'progress') {
      cardPhasePill.classList.add('badge-blue');
    }
  }

  // ==========================================
  // CARD RENDERERS (Emulating Adaptive Cards)
  // ==========================================

  // 1. Scope Selection Card
  function renderScopeCard() {
    updateCardPayloadInspector({
      "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
      "type": "AdaptiveCard",
      "version": "1.5",
      "cardKind": "scope",
      "body": [
        { "type": "TextBlock", "text": "Select Provisioning Scope & Organization", "weight": "Bolder", "size": "Medium" },
        { "type": "Input.ChoiceSet", "id": "organizationId", "label": "Target Organization" }
      ],
      "actions": [{ "type": "Action.Execute", "title": "Next: Select Source Template", "verb": "selectScope" }]
    });

    cardFrame.innerHTML = `
      <div class="card-topbar">
        <div class="card-title-badge">
          <span class="badge badge-purple">Step 1 of 4</span>
          <h3>Organizational Scope Selection</h3>
        </div>
        <span class="chat-session-id">cardKind: scope</span>
      </div>

      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">
        Select the target enterprise organization and region. Permissions are verified against your delegated Entra ID token.
      </p>

      <div class="form-group">
        <label for="sel-org">Target Organization Unit</label>
        <select id="sel-org" class="form-control">
          <option value="US-EAST-01" selected>Global Operations (US-East) — Code: 894-GL</option>
          <option value="EU-WEST-02">EMEA Strategic Regional Unit — Code: 412-EM</option>
          <option value="APAC-SG-03">Asia-Pacific Financial Services — Code: 730-AP</option>
        </select>
      </div>

      <div class="form-group">
        <label for="sel-region">Primary Data Residency Zone</label>
        <select id="sel-region" class="form-control">
          <option value="eastus2" selected>Azure East US 2 (Virginia - Primary)</option>
          <option value="westeurope">Azure West Europe (Amsterdam)</option>
          <option value="southeastasia">Azure Southeast Asia (Singapore)</option>
        </select>
      </div>

      <div class="card-action-bar">
        <button class="btn btn-secondary" onclick="window.adaptiveCardEngine.cancel()">Cancel</button>
        <button class="btn btn-primary" onclick="window.adaptiveCardEngine.submitScope()">
          Next: Select Source Project &rarr;
        </button>
      </div>
    `;
  }

  // 2. Source Selection Card
  function renderSourceCard() {
    updateCardPayloadInspector({
      "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
      "type": "AdaptiveCard",
      "version": "1.5",
      "cardKind": "source",
      "body": [
        { "type": "TextBlock", "text": "Select Source Template & Baseline", "weight": "Bolder" },
        { "type": "Input.ChoiceSet", "id": "sourceProjectId", "label": "Source Template" }
      ],
      "actions": [{ "type": "Action.Execute", "title": "Generate Plan", "verb": "selectSource" }]
    });

    cardFrame.innerHTML = `
      <div class="card-topbar">
        <div class="card-title-badge">
          <span class="badge badge-purple">Step 2 of 4</span>
          <h3>Source Baseline & Template</h3>
        </div>
        <span class="chat-session-id">cardKind: source</span>
      </div>

      <div class="fact-grid">
        <div class="fact-item">
          <span class="fact-title">Selected Scope</span>
          <span class="fact-value">${state.workflowData.organizationName}</span>
        </div>
        <div class="fact-item">
          <span class="fact-title">Authorized Roles</span>
          <span class="fact-value">Contributor, ProjectAdmin</span>
        </div>
      </div>

      <div class="form-group">
        <label for="sel-source">Source Project Template</label>
        <select id="sel-source" class="form-control">
          <option value="PRJ-2025-BASE" selected>FY25 Strategic Expansion Template (18 Entities)</option>
          <option value="PRJ-2025-LIGHT">Regional Light Standard (6 Entities)</option>
          <option value="PRJ-2024-ARCH">FY24 Archive Baseline (Historic Snapshot)</option>
        </select>
      </div>

      <div class="form-group">
        <label for="txt-target-name">Target Project Name</label>
        <input type="text" id="txt-target-name" class="form-control" value="${state.workflowData.targetProjectName}">
      </div>

      <div class="card-action-bar">
        <button class="btn btn-secondary" onclick="window.adaptiveCardEngine.backToScope()">&larr; Back</button>
        <button class="btn btn-primary" onclick="window.adaptiveCardEngine.submitSource()">
          Generate Plan & Review &rarr;
        </button>
      </div>
    `;
  }

  // 3. Plan Review Card (With Soft-Validation Logic)
  function renderPlanCard(hasError) {
    updateCardPayloadInspector({
      "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
      "type": "AdaptiveCard",
      "version": "1.5",
      "cardKind": hasError ? "validationFailure" : "planReview",
      "body": [
        { "type": "TextBlock", "text": "Strategic Project Provisioning Plan", "weight": "Bolder" },
        { "type": "Container", "items": [{ "type": "FactSet" }] }
      ],
      "actions": [
        { "type": "Action.Execute", "title": "Validate Plan", "verb": "validate" },
        { "type": "Action.Execute", "title": "Authorize & Execute", "verb": "execute" }
      ]
    });

    const errorBanner = hasError ? `
      <div class="validation-banner error">
        <div class="banner-icon">⚠️</div>
        <div class="banner-content">
          <h4>Soft-Validation Constraint Violation</h4>
          <p><strong>Rule VAL-PRV-204:</strong> Fiscal year <strong>${state.workflowData.targetFiscalYear}</strong> overlaps with an archived closed period. Valid forward target year must be <strong>2026</strong> or later.</p>
        </div>
      </div>
    ` : `
      <div class="validation-banner success">
        <div class="banner-icon">✅</div>
        <div class="banner-content">
          <h4>Plan Pre-Validation Succeeded</h4>
          <p>Zero naming collisions, schema constraints satisfied, 18 entity records ready for provisioning pipeline.</p>
        </div>
      </div>
    `;

    cardFrame.innerHTML = `
      <div class="card-topbar">
        <div class="card-title-badge">
          <span class="badge ${hasError ? 'badge-warning' : 'badge-success'}">Step 3 of 4</span>
          <h3>Plan Review & Authorization Gate</h3>
        </div>
        <span class="chat-session-id">cardKind: ${hasError ? 'validationFailure' : 'planReview'}</span>
      </div>

      ${errorBanner}

      <div class="fact-grid">
        <div class="fact-item">
          <span class="fact-title">Target Project Name</span>
          <span class="fact-value">${state.workflowData.targetProjectName}</span>
        </div>
        <div class="fact-item">
          <span class="fact-title">Target Organization</span>
          <span class="fact-value">Global Operations (US-East)</span>
        </div>
        <div class="fact-item">
          <span class="fact-title">Entities Included</span>
          <span class="fact-value">18 Sub-units</span>
        </div>
        <div class="fact-item">
          <span class="fact-title">Accounting Standard</span>
          <span class="fact-value">Standard GAAP v4</span>
        </div>
      </div>

      <div class="form-group">
        <label for="txt-fy">Target Fiscal Year</label>
        <input type="text" id="txt-fy" class="form-control ${hasError ? 'error' : ''}" value="${state.workflowData.targetFiscalYear}">
        ${hasError ? '<div class="field-error-msg">Year must be >= 2026. Please update to proceed.</div>' : ''}
      </div>

      <!-- Collapsible Inventory List -->
      <div class="collapsible-container">
        <div class="collapsible-header" onclick="window.adaptiveCardEngine.toggleInventory()">
          <span class="collapsible-title">
            <span>📦</span> Itemized Entity Inventory (18 Entities)
          </span>
          <span id="lbl-inv-toggle">&#9660;</span>
        </div>
        <div class="collapsible-body" id="inv-body">
          <table class="inventory-table">
            <thead>
              <tr>
                <th>Entity Code</th>
                <th>Entity Name</th>
                <th>Currency</th>
                <th>Default Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>US-101</td><td>North America HQ Corp</td><td>USD</td><td>Active</td></tr>
              <tr><td>US-102</td><td>East Coast Logistics LLC</td><td>USD</td><td>Active</td></tr>
              <tr><td>CA-201</td><td>Canada Regional Branch</td><td>CAD</td><td>Active</td></tr>
              <tr><td>MX-301</td><td>Mexico Manufacturing S.A.</td><td>MXN</td><td>Active</td></tr>
              <tr><td>...</td><td>+ 14 additional regional entities</td><td>USD</td><td>Active</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card-action-bar">
        <button class="btn btn-secondary" onclick="window.adaptiveCardEngine.simulateValidationFailure()">
          💥 Test Validation Failure
        </button>
        <button class="btn btn-secondary" onclick="window.adaptiveCardEngine.revalidate()">
          🔄 Re-validate Plan
        </button>
        <button class="btn btn-primary" ${hasError ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''} onclick="window.adaptiveCardEngine.executeProvisioning()">
          🛡️ Authorize & Execute Provisioning
        </button>
      </div>
    `;
  }

  // 4. In-Flight Progress Card
  function renderProgressCard() {
    updateCardPayloadInspector({
      "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
      "type": "AdaptiveCard",
      "version": "1.5",
      "cardKind": "jobProgress",
      "body": [
        { "type": "TextBlock", "text": "Provisioning Execution In-Flight", "weight": "Bolder" },
        { "type": "ProgressBar", "value": 25 }
      ],
      "actions": [{ "type": "Action.Execute", "title": "Refresh Status", "verb": "pollStatus" }]
    });

    cardFrame.innerHTML = `
      <div class="card-topbar">
        <div class="card-title-badge">
          <span class="badge badge-blue">Step 4 of 4</span>
          <h3>Provisioning in Progress</h3>
        </div>
        <span class="chat-session-id">cardKind: jobProgress</span>
      </div>

      <div class="progress-container">
        <div class="progress-header">
          <span id="lbl-progress-status">Initiating backend pipeline...</span>
          <span id="lbl-progress-percent">10%</span>
        </div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" id="progress-bar-fill" style="width: 10%;"></div>
        </div>

        <div class="progress-step-list">
          <div class="progress-step-item active" id="p-step-1">
            <span class="step-bullet">1</span>
            <span>Enqueue SystemJob to Core Message Bus (MassTransit)</span>
          </div>
          <div class="progress-step-item" id="p-step-2">
            <span class="step-bullet">2</span>
            <span>Cloning database schema & ledger tables</span>
          </div>
          <div class="progress-step-item" id="p-step-3">
            <span class="step-bullet">3</span>
            <span>Copying 18 organizational entities & mapping permissions</span>
          </div>
          <div class="progress-step-item" id="p-step-4">
            <span class="step-bullet">4</span>
            <span>Generating audit trail & diagnostics snapshot</span>
          </div>
        </div>
      </div>

      <div class="fact-grid" style="margin-top: 20px;">
        <div class="fact-item">
          <span class="fact-title">Tracking Request ID</span>
          <span class="fact-value"><code>${state.requestId}</code></span>
        </div>
        <div class="fact-item">
          <span class="fact-title">Polling Mode</span>
          <span class="fact-value">REST Polling (Interval: 1.5s)</span>
        </div>
      </div>
    `;

    startPollingSimulation();
  }

  // 5. Terminal Completed Card
  function renderCompletedCard() {
    updateCardPayloadInspector({
      "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
      "type": "AdaptiveCard",
      "version": "1.5",
      "cardKind": "terminalSuccess",
      "body": [
        { "type": "TextBlock", "text": "Project Provisioning Completed Successfully", "weight": "Bolder" },
        { "type": "FactSet" }
      ],
      "actions": [
        { "type": "Action.OpenUrl", "title": "Open Provisioned Workspace", "url": "https://erp.enterprise.internal/projects/PRJ-FY26-NA-998" },
        { "type": "Action.Execute", "title": "Download Diagnostics", "verb": "downloadDiagnostics" }
      ]
    });

    cardFrame.innerHTML = `
      <div class="terminal-success-view">
        <div class="success-icon-badge">🎉</div>
        <h3 style="color: #6ee7b7; font-size: 1.3rem; margin-bottom: 8px;">Provisioning Completed Successfully</h3>
        <p style="color: var(--text-muted); font-size: 0.88rem; max-width: 520px; margin: 0 auto 24px;">
          Workspace <strong>${state.workflowData.targetProjectName}</strong> has been created with all 18 sub-entities, security boundaries, and GAAP ledger structures.
        </p>

        <div class="fact-grid" style="text-align: left; max-width: 600px; margin: 0 auto 24px;">
          <div class="fact-item">
            <span class="fact-title">New Project ID</span>
            <span class="fact-value">PRJ-FY26-NA-998</span>
          </div>
          <div class="fact-item">
            <span class="fact-title">Execution Cycle Time</span>
            <span class="fact-value">6.4 seconds</span>
          </div>
          <div class="fact-item">
            <span class="fact-title">Audit Status</span>
            <span class="fact-value">Signed by delegated OAuth</span>
          </div>
          <div class="fact-item">
            <span class="fact-title">RequestId</span>
            <span class="fact-value"><code>${state.requestId}</code></span>
          </div>
        </div>

        <div class="card-action-bar" style="justify-content: center;">
          <button class="btn btn-secondary" onclick="window.adaptiveCardEngine.downloadDiagnostics()">
            📥 Download Diagnostics Package (.json)
          </button>
          <button class="btn btn-primary" onclick="alert('Navigating to provisioned project workspace in primary Core Web Application.');">
            🔗 Open Project Workspace &rarr;
          </button>
        </div>
      </div>
    `;

    appendChatMessage('agent', `🎉 **Provisioning Finished!** New project **${state.workflowData.targetProjectName}** is ready. Correlation Request ID: \`${state.requestId}\`.`);
  }

  // ==========================================
  // PROGRESS POLLING SIMULATION
  // ==========================================
  function startPollingSimulation() {
    state.pollStep = 1;
    state.pollingTimer = setInterval(() => {
      state.pollStep++;
      const fill = document.getElementById('progress-bar-fill');
      const statusText = document.getElementById('lbl-progress-status');
      const percentText = document.getElementById('lbl-progress-percent');

      if (!fill) {
        clearInterval(state.pollingTimer);
        return;
      }

      if (state.pollStep === 2) {
        fill.style.width = '35%';
        percentText.textContent = '35%';
        statusText.textContent = 'Schema tables created. Copying entity rows...';
        document.getElementById('p-step-1').className = 'progress-step-item completed';
        document.getElementById('p-step-2').className = 'progress-step-item active';
        addTelemetryLog(`POLL GET /jobs/${state.requestId}/progress -> 35% RUNNING`);
      } else if (state.pollStep === 3) {
        fill.style.width = '70%';
        percentText.textContent = '70%';
        statusText.textContent = '18 entities replicated. Assigning access roles...';
        document.getElementById('p-step-2').className = 'progress-step-item completed';
        document.getElementById('p-step-3').className = 'progress-step-item active';
        addTelemetryLog(`POLL GET /jobs/${state.requestId}/progress -> 70% RUNNING`);
      } else if (state.pollStep === 4) {
        fill.style.width = '95%';
        percentText.textContent = '95%';
        statusText.textContent = 'Finalizing transaction and generating audit hash...';
        document.getElementById('p-step-3').className = 'progress-step-item completed';
        document.getElementById('p-step-4').className = 'progress-step-item active';
        addTelemetryLog(`POLL GET /jobs/${state.requestId}/progress -> 95% RUNNING`);
      } else if (state.pollStep >= 5) {
        clearInterval(state.pollingTimer);
        fill.style.width = '100%';
        percentText.textContent = '100%';
        document.getElementById('p-step-4').className = 'progress-step-item completed';
        addTelemetryLog(`POLL GET /jobs/${state.requestId}/progress -> 100% FINISHED`);
        setTimeout(() => {
          setPhase('completed');
        }, 800);
      }
    }, 1500);
  }

  // ==========================================
  // ARCHITECTURE & TELEMETRY HELPERS
  // ==========================================
  function updateCorrelationDisplay() {
    corrSummary.textContent = `${state.jobId} / ${state.appId} / ${state.requestId.substring(0, 8)}`;
    inspectorJobId.textContent = state.jobId;
    inspectorAppId.textContent = state.appId;
    inspectorRequestId.textContent = state.requestId;
  }

  function updateCardPayloadInspector(jsonObj) {
    jsonCardPayload.textContent = JSON.stringify(jsonObj, null, 2);
  }

  function addTelemetryLog(msg) {
    const timeStr = new Date().toLocaleTimeString();
    state.logs.push({ time: timeStr, text: msg });
    const row = document.createElement('div');
    row.className = 'log-entry highlight';
    row.textContent = `[${timeStr}] ${msg}`;
    telemetryLog.appendChild(row);
    telemetryLog.scrollTop = telemetryLog.scrollHeight;
  }

  function resetDemo() {
    if (state.pollingTimer) clearInterval(state.pollingTimer);
    state.currentPhase = 'idle';
    state.requestId = 'pending_submission';
    state.workflowData.targetFiscalYear = '2026';
    updateCorrelationDisplay();
    standbyView.classList.remove('hidden');
    cardFrame.classList.add('hidden');
    updatePhaseBadge('idle');
    chatMessages.innerHTML = `
      <div class="message message-agent">
        <div class="msg-avatar">🤖</div>
        <div class="msg-bubble">
          <div class="msg-meta">Provisioning Agent · Demo Reset</div>
          <p>Demo environment has been reset to pristine state. Click <strong>Launch Provisioning Flow</strong> or use a prompt chip below.</p>
        </div>
      </div>
    `;
    addTelemetryLog('Demo state reset by presenter');
  }

  // ==========================================
  // EXPOSED ENGINE METHODS (Called by Buttons)
  // ==========================================
  window.adaptiveCardEngine = {
    cancel: () => {
      setPhase('idle');
      standbyView.classList.remove('hidden');
      cardFrame.classList.add('hidden');
      appendChatMessage('agent', 'Scope selection cancelled by user.');
    },

    submitScope: () => {
      const org = document.getElementById('sel-org').value;
      state.workflowData.organizationId = org;
      state.workflowData.organizationName = document.getElementById('sel-org').selectedOptions[0].text;
      addTelemetryLog(`Action.Execute: selectScope(org=${org})`);
      setPhase('source');
    },

    backToScope: () => {
      setPhase('scope');
    },

    submitSource: () => {
      state.workflowData.sourceProjectId = document.getElementById('sel-source').value;
      state.workflowData.targetProjectName = document.getElementById('txt-target-name').value;
      addTelemetryLog(`Action.Execute: selectSource(template=${state.workflowData.sourceProjectId})`);
      setPhase('plan');
    },

    simulateValidationFailure: () => {
      state.workflowData.targetFiscalYear = '2024'; // Conflict
      addTelemetryLog('Simulating validation failure (VAL-PRV-204)');
      setPhase('validationFailure');
    },

    revalidate: () => {
      const fyVal = document.getElementById('txt-fy') ? document.getElementById('txt-fy').value : '2026';
      state.workflowData.targetFiscalYear = fyVal;

      if (parseInt(fyVal) < 2026) {
        addTelemetryLog(`Validation check rejected: Year ${fyVal} < 2026`);
        setPhase('validationFailure');
      } else {
        addTelemetryLog(`Validation check passed: Year ${fyVal} >= 2026`);
        setPhase('plan');
      }
    },

    toggleInventory: () => {
      const body = document.getElementById('inv-body');
      const toggle = document.getElementById('lbl-inv-toggle');
      if (body.style.display === 'none') {
        body.style.display = 'block';
        toggle.innerHTML = '&#9660;';
      } else {
        body.style.display = 'none';
        toggle.innerHTML = '&#9654;';
      }
    },

    executeProvisioning: () => {
      state.requestId = 'req-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      updateCorrelationDisplay();

      addTelemetryLog(`HTTP POST /api/v1/projects/execute -> HTTP 202 Accepted { requestId: "${state.requestId}" }`);
      appendChatMessage('user', `🛡️ **Authorized Provisioning Execution** for ${state.workflowData.targetProjectName} (FY${state.workflowData.targetFiscalYear}).`);
      
      setTimeout(() => {
        setPhase('progress');
      }, 500);
    },

    downloadDiagnostics: () => {
      const diagData = {
        metadata: {
          jobId: state.jobId,
          appId: state.appId,
          requestId: state.requestId,
          timestamp: new Date().toISOString(),
          status: 'PROVISIONING_COMPLETED'
        },
        payload: state.workflowData,
        auditTrail: [
          { action: 'ScopeSelected', actor: 'user@enterprise.internal', timestamp: '09:30:15' },
          { action: 'SoftValidationRun', result: 'PASSED', timestamp: '09:30:45' },
          { action: 'ExecutionAuthorized', authorizationMode: 'Action.Execute', timestamp: '09:31:02' },
          { action: 'CoreJobSubmitted', destination: 'MassTransit.ServiceBus', timestamp: '09:31:03' }
        ]
      };

      const blob = new Blob([JSON.stringify(diagData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `provisioning-diagnostics-${state.requestId}.json`;
      a.click();
      URL.revokeObjectURL(url);
      addTelemetryLog(`Diagnostics exported: provisioning-diagnostics-${state.requestId}.json`);
    }
  };

  // Run on Load
  init();
})();
