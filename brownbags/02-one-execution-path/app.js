/**
 * Brownbag 02: One Execution Path - Dual Architecture Simulator
 */

(function () {
  'use strict';

  let currentRole = 'Contributor'; // 'Contributor' | 'Viewer'
  let activeJobsCount = 0;
  let lastAgentIdempotencyKey = null;
  let lastAgentRequestId = null;

  // DOM Elements
  const selUserRole = document.getElementById('sel-user-role');
  const btnReset = document.getElementById('btn-reset');
  const btnSubmitWeb = document.getElementById('btn-submit-web');
  const btnSubmitAgent = document.getElementById('btn-submit-agent');
  const btnSimulateDuplicate = document.getElementById('btn-simulate-duplicate');
  const webStatusMsg = document.getElementById('web-status-msg');
  const agentStatusMsg = document.getElementById('agent-status-msg');
  const pipeApiPath = document.getElementById('pipe-api-path');
  const pipeApiAuth = document.getElementById('pipe-api-auth');
  const pipeDbRow = document.getElementById('pipe-db-row');
  const pipeWorkerStatus = document.getElementById('pipe-worker-status');
  const auditLogStream = document.getElementById('audit-log-stream');

  const nodeApi = document.getElementById('node-api');
  const nodeCore = document.getElementById('node-core');
  const nodeDb = document.getElementById('node-db');
  const nodeWorker = document.getElementById('node-worker');

  function init() {
    selUserRole.addEventListener('change', (e) => {
      currentRole = e.target.value;
      logAudit(`[SECURITY] Active user entitlement changed to: ${currentRole.toUpperCase()}`);
    });

    btnReset.addEventListener('click', resetState);
    btnSubmitWeb.addEventListener('click', handleWebSubmit);
    btnSubmitAgent.addEventListener('click', () => handleAgentSubmit(false));
    btnSimulateDuplicate.addEventListener('click', () => handleAgentSubmit(true));
  }

  function logAudit(msg) {
    const time = new Date().toLocaleTimeString();
    auditLogStream.innerHTML = `<span style="color: #6ee7b7;">[${time}]</span> ${msg}`;
  }

  function clearNodeHighlights() {
    [nodeApi, nodeCore, nodeDb, nodeWorker].forEach(node => {
      node.classList.remove('highlight-web', 'highlight-agent');
    });
  }

  function highlightPipeline(pathType) {
    clearNodeHighlights();
    const className = pathType === 'web' ? 'highlight-web' : 'highlight-agent';
    nodeApi.classList.add(className);
    setTimeout(() => nodeCore.classList.add(className), 300);
    setTimeout(() => nodeDb.classList.add(className), 600);
    setTimeout(() => nodeWorker.classList.add(className), 900);
  }

  // Path A: Web Submission
  function handleWebSubmit() {
    if (currentRole === 'Viewer') {
      webStatusMsg.innerHTML = '<span style="color: #f87171;">HTTP 403 Forbidden: User role Viewer cannot create projects.</span>';
      logAudit('[ACCESS DENIED] Web UI request rejected by Core Backend API: 403 FORBIDDEN');
      return;
    }

    const reqId = 'req-web-' + Math.floor(Math.random() * 90000 + 10000);
    activeJobsCount++;
    pipeDbRow.textContent = `Rows: ${activeJobsCount} Active Jobs`;
    pipeApiPath.textContent = 'POST /api/v1/projects/provision';
    pipeApiAuth.textContent = 'Auth: Cookie Session + X-XSRF-TOKEN';

    highlightPipeline('web');
    webStatusMsg.innerHTML = `<span style="color: #c4b5fd;">202 Accepted { requestId: "${reqId}" }</span>`;
    logAudit(`[WEB CALL] Core Backend API accepted job -> MassTransit published -> SignalR connected`);

    pipeWorkerStatus.textContent = `Worker processing ${reqId} via MassTransit...`;
    setTimeout(() => {
      pipeWorkerStatus.textContent = 'Worker idle (Job Completed)';
      webStatusMsg.innerHTML += ' &rarr; <span style="color: #6ee7b7;">SignalR: Status = Finished</span>';
    }, 2500);
  }

  // Path B: Agent Submission (With Idempotency & Token Forwarding)
  function handleAgentSubmit(isDuplicate) {
    let idempotencyKey;

    if (isDuplicate) {
      if (!lastAgentIdempotencyKey) {
        agentStatusMsg.innerHTML = '<span style="color: #fcd34d;">No previous agent request to replay. Trigger a normal command first.</span>';
        return;
      }
      idempotencyKey = lastAgentIdempotencyKey;
      logAudit(`[REPLAY DETECTED] Retrying with existing Idempotency-Key: ${idempotencyKey}`);
    } else {
      idempotencyKey = 'idemp-' + Math.random().toString(36).substring(2, 9);
      lastAgentIdempotencyKey = idempotencyKey;
    }

    if (currentRole === 'Viewer') {
      agentStatusMsg.innerHTML = '<span style="color: #f87171;">HTTP 403 Forbidden: Delegated OAuth token lacks Contributor role.</span>';
      logAudit('[SECURITY CHECK] Domain Platform API forwarded token -> Core Backend returned 403 FORBIDDEN (Zero Privilege Escalation)');
      return;
    }

    if (isDuplicate) {
      // Replay handled by Idempotency lease
      agentStatusMsg.innerHTML = `<span style="color: #fcd34d;">Replay Cache Hit: Existing RequestId returned (${lastAgentRequestId}) without duplicate DB insert.</span>`;
      logAudit(`[IDEMPOTENCY LEASE] Duplicate blocked: returned 202 with existing ${lastAgentRequestId}`);
      return;
    }

    // Normal fresh agent submit
    const reqId = 'req-agent-' + Math.floor(Math.random() * 90000 + 10000);
    lastAgentRequestId = reqId;
    activeJobsCount++;
    pipeDbRow.textContent = `Rows: ${activeJobsCount} Active Jobs`;
    pipeApiPath.textContent = 'POST /api/v1/projects/execute (Delegated to Core)';
    pipeApiAuth.textContent = 'Auth: Delegated Bearer Token + Idempotency-Key';

    highlightPipeline('agent');
    agentStatusMsg.innerHTML = `<span style="color: #a5f3fc;">Domain API 202 Accepted &rarr; Delegated to Core Backend API { requestId: "${reqId}" }</span>`;
    logAudit(`[AGENT CALL] Domain Platform API HTTP-delegated to Core Backend API with forwarded user token.`);

    pipeWorkerStatus.textContent = `Worker processing ${reqId} via MassTransit...`;
    setTimeout(() => {
      pipeWorkerStatus.textContent = 'Worker idle (Job Completed)';
      agentStatusMsg.innerHTML += ' &rarr; <span style="color: #6ee7b7;">REST Poll: Status = Finished</span>';
    }, 2500);
  }

  function resetState() {
    activeJobsCount = 0;
    lastAgentIdempotencyKey = null;
    lastAgentRequestId = null;
    clearNodeHighlights();
    pipeDbRow.textContent = 'Rows: 0 Active Jobs';
    pipeApiPath.textContent = 'Awaiting Request...';
    pipeApiAuth.textContent = 'Auth: -';
    pipeWorkerStatus.textContent = 'Idle';
    webStatusMsg.textContent = 'Ready for user action.';
    agentStatusMsg.textContent = 'Ready for agent dispatch.';
    logAudit('[RESET] Telemetry and database state reset to initial.');
  }

  init();
})();
