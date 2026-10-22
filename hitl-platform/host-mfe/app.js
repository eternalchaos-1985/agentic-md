/**
 * Host Micro-Frontend Application Engine
 * Demonstrating Adaptive Cards HITL vs Prompt-Based LLM Friction
 */

(function () {
  'use strict';

  const MCP_BASE_URL = 'http://localhost:8080';
  const DOMAIN_API_BASE = 'http://localhost:5000';

  // Application State
  const state = {
    correlation: {
      jobId: 'job-' + Math.floor(10000 + Math.random() * 90000),
      appId: 'app-hitl-01',
      requestId: 'pending_submission'
    },
    currentCardJson: null,
    pollTimer: null,
    promptTurns: 0,
    promptKeystrokes: 0,
    hitlTurns: 0,
    hitlKeystrokes: 0,
    activeMode: 'comparison' // 'comparison', 'hitl-only', 'prompt-only'
  };

  // DOM Elements
  const mainContent = document.getElementById('main-content');
  const cardMountArea = document.getElementById('card-mount-area');
  const standbyCard = document.getElementById('standby-card');
  const lblPhase = document.getElementById('lbl-phase');
  const badgeDb = document.getElementById('badge-db');
  const badgeLlm = document.getElementById('badge-llm');

  // Prompt Chat Elements
  const promptThread = document.getElementById('prompt-chat-thread');
  const promptForm = document.getElementById('prompt-chat-form');
  const promptInput = document.getElementById('prompt-input');

  // Scorecard Elements
  const metricPromptKeystrokes = document.getElementById('metric-prompt-keystrokes');
  const metricHitlKeystrokes = document.getElementById('metric-hitl-keystrokes');
  const metricPromptTurns = document.getElementById('metric-prompt-turns');
  const metricHitlTurns = document.getElementById('metric-hitl-turns');

  // Inspector Elements
  const inspectorDrawer = document.getElementById('inspector-drawer');
  const btnToggleInspector = document.getElementById('btn-toggle-inspector');
  const btnCloseInspector = document.getElementById('btn-close-inspector');
  const btnResetDemo = document.getElementById('btn-reset-demo');
  const btnRefreshAudit = document.getElementById('btn-refresh-audit');
  const inspJobId = document.getElementById('insp-job-id');
  const inspAppId = document.getElementById('insp-app-id');
  const inspReqId = document.getElementById('insp-req-id');
  const inspLlmProvider = document.getElementById('insp-llm-provider');
  const rawCardJson = document.getElementById('raw-card-json');
  const auditTbody = document.getElementById('audit-tbody');

  // Mode Switch Buttons
  const btnModeComp = document.getElementById('btn-mode-comparison');
  const btnModeHitl = document.getElementById('btn-mode-hitl');
  const btnModePrompt = document.getElementById('btn-mode-prompt');

  // Trigger buttons
  const btnQuickProvision = document.getElementById('btn-quick-provision');
  const btnTestFail = document.getElementById('btn-test-validation-failure');
  const chipGolden = document.getElementById('chip-golden-path');
  const chipFail = document.getElementById('chip-fail-test');
  const chipPolicy = document.getElementById('chip-policy-faq');
  const chipTemplates = document.getElementById('chip-templates-faq');

  // Initialize
  async function init() {
    setupEventListeners();
    updateCorrelationDisplay();
    await checkSystemHealth();
  }

  function updateCorrelationDisplay() {
    inspJobId.textContent = state.correlation.jobId;
    inspAppId.textContent = state.correlation.appId;
    inspReqId.textContent = state.correlation.requestId;
  }

  async function checkSystemHealth() {
    try {
      const resp = await fetch(`${DOMAIN_API_BASE}/health`);
      const data = await resp.json();
      if (data.db?.isPostgresConnected) {
        badgeDb.textContent = 'PostgreSQL Active';
        badgeDb.className = 'badge badge-postgres';
      } else {
        badgeDb.textContent = 'InMemory DB (Resilient)';
        badgeDb.className = 'badge badge-orange';
      }
    } catch {
      badgeDb.textContent = 'Domain API Offline';
      badgeDb.className = 'badge badge-orange';
    }

    try {
      const resp = await fetch(`${MCP_BASE_URL}/api/llm/status`);
      const data = await resp.json();
      if (data.hasApiKey) {
        badgeLlm.textContent = `LLM: ${data.provider} (${data.maskedKey})`;
        inspLlmProvider.textContent = `${data.provider} (${data.maskedKey})`;
      } else {
        badgeLlm.textContent = `LLM: High-Fidelity Simulator`;
        inspLlmProvider.textContent = `Simulator (Add GEMINI_API_KEY to .env for Live API)`;
      }
    } catch {
      badgeLlm.textContent = 'MCP Host Offline';
    }
  }

  function setupEventListeners() {
    // Mode Switcher
    btnModeComp.addEventListener('click', () => setMode('comparison'));
    btnModeHitl.addEventListener('click', () => setMode('hitl-only'));
    btnModePrompt.addEventListener('click', () => setMode('prompt-only'));

    // Inspector
    btnToggleInspector.addEventListener('click', () => {
      inspectorDrawer.classList.toggle('open');
      if (inspectorDrawer.classList.contains('open')) {
        loadAuditLogs();
      }
    });
    btnCloseInspector.addEventListener('click', () => inspectorDrawer.classList.remove('open'));
    btnRefreshAudit.addEventListener('click', loadAuditLogs);
    btnResetDemo.addEventListener('click', resetAll);

    // Prompt Form Submit
    promptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = promptInput.value.trim();
      if (!val) return;
      handlePromptUserMessage(val);
      promptInput.value = '';
    });

    // Prompt Simulation Chips
    document.querySelectorAll('.chips-tray .chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-prompt-text');
        handlePromptUserMessage(text);
      });
    });

    // HITL Trigger Buttons
    btnQuickProvision.addEventListener('click', () => startHitlFlow(false));
    btnTestFail.addEventListener('click', () => startHitlFlow(true));
    chipGolden.addEventListener('click', () => startHitlFlow(false));
    chipFail.addEventListener('click', () => startHitlFlow(true));
    chipPolicy.addEventListener('click', () => handleHitlChipChat('Explain governance policy for fiscal rollovers (SOX-404)'));
    chipTemplates.addEventListener('click', () => handleHitlChipChat('Show available enterprise source templates'));
  }

  function setMode(mode) {
    state.activeMode = mode;
    btnModeComp.classList.toggle('active', mode === 'comparison');
    btnModeHitl.classList.toggle('active', mode === 'hitl-only');
    btnModePrompt.classList.toggle('active', mode === 'prompt-only');

    mainContent.className = 'main-content mode-' + mode;
  }

  // =========================================================================
  // Prompt-Based Chat Engine
  // =========================================================================
  async function handlePromptUserMessage(text) {
    state.promptTurns++;
    state.promptKeystrokes += text.length;
    updateScorecard();

    // Render User Bubble
    appendPromptBubble('user', text);

    if (!state.promptHistory) state.promptHistory = [];
    state.promptHistory.push({ role: 'user', text });

    try {
      const resp = await fetch(`${MCP_BASE_URL}/api/chat/prompt-mode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: text,
          history: state.promptHistory 
        })
      });
      const data = await resp.json();

      state.promptHistory.push({ role: 'model', text: data.text });
      appendPromptBubble('agent', data.text, data.frictionPoint);
    } catch {
      appendPromptBubble('agent', 'Connection error connecting to MCP Host for prompt chat.');
    }
  }

  function appendPromptBubble(sender, text, frictionNote = null) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble bubble-${sender}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let html = `<div class="bubble-meta">${sender === 'user' ? 'Enterprise User' : 'Traditional LLM Bot'} · ${time}</div>`;
    html += `<p>${formatMarkdown(text)}</p>`;

    if (frictionNote) {
      html += `<div class="bubble-friction">⚡ <strong>Friction Point:</strong> ${frictionNote}</div>`;
    }

    bubble.innerHTML = html;
    promptThread.appendChild(bubble);
    promptThread.scrollTop = promptThread.scrollHeight;
  }

  // =========================================================================
  // HITL Adaptive Card Flow
  // =========================================================================
  async function startHitlFlow(triggerValidationFailure = false) {
    state.hitlTurns++;
    updateScorecard();
    lblPhase.textContent = 'Fetching Scope Card';

    try {
      // Step 1: Call MCP Streamable HTTP tool `get_scope_card`
      const resp = await fetch(`${MCP_BASE_URL}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'tools/call',
          params: { name: 'get_scope_card' }
        })
      });
      const data = await resp.json();
      const card = data.result?.card;

      if (triggerValidationFailure) {
        // If testing failure scenario, immediately execute soft-validation with 2024
        await simulateFailScenario();
      } else {
        renderAdaptiveCard(card);
        lblPhase.textContent = 'Scope & Template Selection';
      }
    } catch (err) {
      alert('Error fetching Scope Card: ' + err.message);
    }
  }

  async function simulateFailScenario() {
    lblPhase.textContent = 'Testing Soft-Validation Rule';
    try {
      const resp = await fetch(`${MCP_BASE_URL}/api/card-action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          verb: 'validate',
          data: { fiscalYear: '2024', targetName: 'PRJ-FY24-HISTORICAL' },
          correlation: state.correlation
        })
      });
      const result = await resp.json();
      if (result.error?.card) {
        renderAdaptiveCard(result.error.card);
        lblPhase.textContent = 'Validation Failed (Rule VAL-PRV-204)';
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function handleHitlChipChat(prompt) {
    try {
      const resp = await fetch(`${MCP_BASE_URL}/api/chat/hitl-mode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt })
      });
      const data = await resp.json();
      if (data.card) {
        renderAdaptiveCard(data.card);
        lblPhase.textContent = 'Scope Selection Mounted';
      } else {
        alert(data.text);
      }
    } catch (err) {
      console.error(err);
    }
  }

  function renderAdaptiveCard(cardJson) {
    state.currentCardJson = cardJson;
    rawCardJson.textContent = JSON.stringify(cardJson, null, 2);

    cardMountArea.innerHTML = '';

    const adaptiveCard = new AdaptiveCards.AdaptiveCard();
    adaptiveCard.hostConfig = new AdaptiveCards.HostConfig({
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    });

    adaptiveCard.onExecuteAction = async (action) => {
      console.log('[Host-MFE] onExecuteAction:', action);
      state.hitlTurns++;
      updateScorecard();

      if (action.verb === 'downloadAudit') {
        window.open(`${DOMAIN_API_BASE}/api/v1/jobs/${state.correlation.requestId}/diagnostics`, '_blank');
        return;
      }

      if (action.verb === 'resetFlow') {
        resetAll();
        return;
      }

      // Collect form inputs from Adaptive Card action data
      const data = action.data || {};

      try {
        const res = await fetch(`${MCP_BASE_URL}/api/card-action`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            verb: action.verb,
            data,
            correlation: state.correlation
          })
        });
        const result = await res.json();

        if (result.nextCard === 'planReview') {
          renderAdaptiveCard(result.payload.card);
          lblPhase.textContent = 'Plan Review & Soft-Validation';
        } else if (result.nextCard === 'validationFailure') {
          renderAdaptiveCard(result.error.card);
          lblPhase.textContent = 'Validation Failure (Inline Error)';
        } else if (result.nextCard === 'jobProgress') {
          state.correlation.requestId = result.payload.requestId;
          updateCorrelationDisplay();
          renderAdaptiveCard(result.payload.card);
          lblPhase.textContent = 'Asynchronous Provisioning Active';
          startProgressPolling(result.payload.requestId);
        }
      } catch (err) {
        alert('Card Action Error: ' + err.message);
      }
    };

    adaptiveCard.parse(cardJson);
    const rendered = adaptiveCard.render();
    cardMountArea.appendChild(rendered);
  }

  function startProgressPolling(requestId) {
    if (state.pollTimer) clearInterval(state.pollTimer);

    state.pollTimer = setInterval(async () => {
      try {
        const res = await fetch(`${MCP_BASE_URL}/api/card-action`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            verb: 'poll',
            data: { requestId },
            correlation: state.correlation
          })
        });
        const data = await res.json();
        const payload = data.payload || data;

        if (payload.card) {
          renderAdaptiveCard(payload.card);
        }

        if (payload.terminal || payload.status === 'FINISHED') {
          clearInterval(state.pollTimer);
          lblPhase.textContent = 'Completed & Audited';
          loadAuditLogs();
        }
      } catch (err) {
        console.warn('Poll error:', err);
      }
    }, 1500);
  }

  // =========================================================================
  // Live Scorecard & Audit Logs
  // =========================================================================
  function updateScorecard() {
    metricPromptKeystrokes.textContent = `${state.promptKeystrokes} chars`;
    metricHitlKeystrokes.textContent = `${state.hitlKeystrokes} chars`;
    metricPromptTurns.textContent = `${state.promptTurns} turns`;
    metricHitlTurns.textContent = `${state.hitlTurns} clicks`;
  }

  async function loadAuditLogs() {
    try {
      const resp = await fetch(`${DOMAIN_API_BASE}/api/v1/audit/logs`);
      const logs = await resp.json();

      auditTbody.innerHTML = '';
      if (!logs || logs.length === 0) {
        auditTbody.innerHTML = '<tr><td colspan="5" class="text-center">No audit entries yet.</td></tr>';
        return;
      }

      logs.forEach(log => {
        const tr = document.createElement('tr');
        const time = new Date(log.executed_at).toLocaleTimeString();
        tr.innerHTML = `
          <td>${time}</td>
          <td><strong style="color:#a5b4fc;">${log.action_verb}</strong></td>
          <td><code>${log.request_id || 'N/A'}</code></td>
          <td><span class="badge ${log.status_code < 300 ? 'badge-green' : 'badge-orange'}">${log.status_code}</span></td>
          <td style="color:#94a3b8; font-size:0.7rem;">${JSON.stringify(log.payload_json || {})}</td>
        `;
        auditTbody.appendChild(tr);
      });
    } catch (err) {
      auditTbody.innerHTML = `<tr><td colspan="5" style="color:#f87171;">Failed to fetch audit records: ${err.message}</td></tr>`;
    }
  }

  function resetAll() {
    if (state.pollTimer) clearInterval(state.pollTimer);
    state.correlation.jobId = 'job-' + Math.floor(10000 + Math.random() * 90000);
    state.correlation.requestId = 'pending_submission';
    state.promptTurns = 0;
    state.promptKeystrokes = 0;
    state.promptHistory = [];
    state.hitlTurns = 0;
    state.hitlKeystrokes = 0;
    updateCorrelationDisplay();
    updateScorecard();

    cardMountArea.innerHTML = '';
    cardMountArea.appendChild(standbyCard);
    lblPhase.textContent = 'Awaiting Action';
    rawCardJson.textContent = '// Mount a card to inspect schema JSON';

    promptThread.innerHTML = `
      <div class="chat-bubble bubble-agent">
        <div class="bubble-meta">Traditional LLM Bot · 10:00 AM</div>
        <p>Hello. I am the traditional prompt-based provisioning bot. Tell me what workspace you would like to create.</p>
      </div>
    `;
  }

  function formatMarkdown(text) {
    if (!text) return '';
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
  }

  // Boot
  init();
})();
