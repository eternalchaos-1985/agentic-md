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

  // HITL Unified Chat Elements
  const hitlChatThread = document.getElementById('hitl-chat-thread');
  const hitlChatForm = document.getElementById('hitl-chat-form');
  const hitlChatInput = document.getElementById('hitl-chat-input');
  const chipInqTemplates = document.getElementById('chip-inquire-templates');
  const chipInqPolicy = document.getElementById('chip-inquire-policy');
  const chipInqBud = document.getElementById('chip-inquire-bud');
  const btnQuickProvision = document.getElementById('btn-quick-provision');
  const btnTestFail = document.getElementById('btn-test-validation-failure');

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
    if (btnQuickProvision) btnQuickProvision.addEventListener('click', () => startHitlFlow(false));
    if (btnTestFail) btnTestFail.addEventListener('click', () => startHitlFlow(true));

    // HITL Chat Form Submit (Unified Conversational Flow)
    if (hitlChatForm) {
      hitlChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = hitlChatInput.value.trim();
        if (!val) return;
        handleHitlUserMessage(val);
        hitlChatInput.value = '';
      });
    }

    // HITL Suggested Context Inquiry Chips
    if (chipInqTemplates) chipInqTemplates.addEventListener('click', () => handleHitlUserMessage('Can you list and describe the 18 entities in the FY25 template?'));
    if (chipInqPolicy) chipInqPolicy.addEventListener('click', () => handleHitlUserMessage('Why is fiscal year 2024 restricted under VAL-PRV-204 and SOX-404?'));
    if (chipInqBud) chipInqBud.addEventListener('click', () => handleHitlUserMessage('What is rule BUD-04 regarding the 12% budget buffer?'));
  }

  function setMode(mode) {
    state.activeMode = mode;
    btnModeComp.classList.toggle('active', mode === 'comparison');
    btnModeHitl.classList.toggle('active', mode === 'hitl-only');
    btnModePrompt.classList.toggle('active', mode === 'prompt-only');

    mainContent.className = 'main-content mode-' + mode;
  }

  // =========================================================================
  // Thinking Indicator Animation Helpers
  // =========================================================================
  function showThinkingBubble(threadEl, botName = 'Agent') {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bubble-agent bubble-thinking';
    bubble.innerHTML = `
      <div class="thinking-content">
        <span class="thinking-label">${botName} is thinking</span>
        <span class="thinking-dots">
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
        </span>
      </div>
    `;
    threadEl.appendChild(bubble);
    threadEl.scrollTop = threadEl.scrollHeight;
    return bubble;
  }

  function removeThinkingBubble(bubbleEl) {
    if (bubbleEl && bubbleEl.parentNode) {
      bubbleEl.parentNode.removeChild(bubbleEl);
    }
  }

  // =========================================================================
  // Unified HITL Chat Engine (Gemini 3.5 Flash)
  // =========================================================================
  async function handleHitlUserMessage(text) {
    appendHitlBubble('user', text);

    if (!state.hitlHistory) state.hitlHistory = [];
    state.hitlHistory.push({ role: 'user', text });

    const thinkingEl = showThinkingBubble(hitlChatThread, 'Governed Copilot');

    try {
      const resp = await fetch(`${MCP_BASE_URL}/api/chat/hitl-mode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: state.hitlHistory
        })
      });
      const data = await resp.json();
      removeThinkingBubble(thinkingEl);

      state.hitlHistory.push({ role: 'model', text: data.text });
      appendHitlBubble('agent', data.text);

      if (data.card) {
        renderAdaptiveCard(data.card);
        lblPhase.textContent = 'Scope Selection Card Rendered';
        appendHitlSystemEvent('📋 [Copilot Action] Scope Selection Adaptive Card rendered inline.');
      }
    } catch {
      removeThinkingBubble(thinkingEl);
      appendHitlBubble('agent', 'Error communicating with Governed Copilot service.');
    }
  }

  function appendHitlBubble(sender, text) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble bubble-${sender}`;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    bubble.innerHTML = `
      <div class="bubble-meta">${sender === 'user' ? 'Enterprise User' : 'Governed Copilot'} · ${time}</div>
      <p>${formatMarkdown(text)}</p>
    `;
    hitlChatThread.appendChild(bubble);
    hitlChatThread.scrollTop = hitlChatThread.scrollHeight;
  }

  function appendHitlSystemEvent(text) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bubble-system-event';
    bubble.innerHTML = `<span>${text}</span>`;
    hitlChatThread.appendChild(bubble);
    hitlChatThread.scrollTop = hitlChatThread.scrollHeight;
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

    const thinkingEl = showThinkingBubble(promptThread, 'Traditional LLM Bot');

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
      removeThinkingBubble(thinkingEl);

      state.promptHistory.push({ role: 'model', text: data.text });
      appendPromptBubble('agent', data.text, data.frictionPoint);
    } catch {
      removeThinkingBubble(thinkingEl);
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
  // HITL Adaptive Card Flow (Embedded Inline in Unified Chat)
  // =========================================================================
  function getOrCreateCardMountArea() {
    let mountEl = document.getElementById('card-mount-area');
    if (!mountEl) {
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble bubble-agent bubble-card-container';
      bubble.id = 'hitl-card-bubble';
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      bubble.innerHTML = `
        <div class="bubble-meta">Governed Provisioning Copilot · Interactive Control Card · ${time}</div>
        <div class="embedded-card-mount" id="card-mount-area"></div>
      `;
      hitlChatThread.appendChild(bubble);
      mountEl = document.getElementById('card-mount-area');
    }
    return mountEl;
  }

  async function startHitlFlow(triggerValidationFailure = false) {
    state.hitlTurns++;
    updateScorecard();
    lblPhase.textContent = 'Fetching Scope Card';

    if (triggerValidationFailure) {
      appendHitlBubble('user', 'Validate configuration targeting Fiscal Year 2024');
      const thinkingEl = showThinkingBubble(hitlChatThread, 'Domain Validator');
      try {
        await simulateFailScenario();
        removeThinkingBubble(thinkingEl);
      } catch {
        removeThinkingBubble(thinkingEl);
      }
    } else {
      appendHitlBubble('user', 'Provision new enterprise workspace for FY26');
      const thinkingEl = showThinkingBubble(hitlChatThread, 'Governed Copilot');

      try {
        const resp = await fetch(`${MCP_BASE_URL}/mcp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            method: 'tools/call',
            params: { name: 'get_scope_card' }
          })
        });
        const data = await resp.json();
        removeThinkingBubble(thinkingEl);

        appendHitlBubble('agent', 'I have initiated your provisioning workflow. Please configure your scope parameters and environment specifications in the interactive control card below:');
        const card = data.result?.card;
        renderAdaptiveCard(card);
        lblPhase.textContent = 'Scope & Template Selection';
      } catch (err) {
        removeThinkingBubble(thinkingEl);
        alert('Error fetching Scope Card: ' + err.message);
      }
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

  function renderAdaptiveCard(cardJson) {
    state.currentCardJson = cardJson;
    rawCardJson.textContent = JSON.stringify(cardJson, null, 2);

    const mountEl = getOrCreateCardMountArea();
    mountEl.innerHTML = '';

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

      const data = action.data || {};
      const thinkingEl = showThinkingBubble(hitlChatThread, 'MCP Adapter');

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
        removeThinkingBubble(thinkingEl);

        if (result.nextCard === 'planReview') {
          renderAdaptiveCard(result.payload.card);
          lblPhase.textContent = 'Plan Review & Soft-Validation';
          appendHitlSystemEvent(`🏢 [HITL Action] Scope selected: ${data.organizationId || 'US-EAST-01'}. Target: ${data.targetName || 'PRJ-FY26-EXPANSION'}. Plan Review card rendered inline.`);
        } else if (result.nextCard === 'validationFailure') {
          renderAdaptiveCard(result.error.card);
          lblPhase.textContent = 'Validation Failure (Inline Error)';
          appendHitlSystemEvent(`⚠️ [Validation Event] Rule VAL-PRV-204 triggered for year '${data.fiscalYear || '2024'}'. Inline error card presented.`);
        } else if (result.nextCard === 'jobProgress') {
          state.correlation.requestId = result.payload.requestId;
          updateCorrelationDisplay();
          renderAdaptiveCard(result.payload.card);
          lblPhase.textContent = 'Asynchronous Provisioning Active';
          appendHitlSystemEvent(`🛡️ [HITL Action] Execution authorized! SystemJob published to queue with Request ID: ${result.payload.requestId}. Starting status polling...`);
          startProgressPolling(result.payload.requestId);
        }
      } catch (err) {
        removeThinkingBubble(thinkingEl);
        alert('Card Action Error: ' + err.message);
      }
    };

    adaptiveCard.parse(cardJson);
    const rendered = adaptiveCard.render();
    mountEl.appendChild(rendered);
    hitlChatThread.scrollTop = hitlChatThread.scrollHeight;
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
          appendHitlSystemEvent(`🎉 [Provisioning Finished] All 18 legal entities active in PostgreSQL. Compliance audit package ready for export.`);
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

    lblPhase.textContent = 'Awaiting Action';
    rawCardJson.textContent = '// Mount a card to inspect schema JSON';

    promptThread.innerHTML = `
      <div class="chat-bubble bubble-agent">
        <div class="bubble-meta">Traditional LLM Bot · 10:00 AM</div>
        <p>Hello. I am the traditional prompt-based provisioning bot. Tell me what workspace you would like to create.</p>
      </div>
    `;

    hitlChatThread.innerHTML = `
      <div class="chat-bubble bubble-agent">
        <div class="bubble-meta">Governed Provisioning Copilot · Live</div>
        <p>Welcome! I am your <strong>Enterprise Provisioning Copilot</strong>. You can chat with me naturally to discover available templates, query compliance policies (such as <code>VAL-PRV-204</code>), or initiate a new workspace allocation.</p>
        <p style="margin-top: 8px; font-size: 0.82rem; color: #a5b4fc;">💡 <em>When you are ready to configure or provision, I will provide an interactive Adaptive Card directly inside this chat thread for deterministic validation and approval.</em></p>
      </div>
    `;
    state.hitlHistory = [];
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
