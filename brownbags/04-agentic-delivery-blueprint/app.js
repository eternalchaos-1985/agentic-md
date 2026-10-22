/**
 * Brownbag 04: Delivery Blueprint Studio - Controller
 */

(function () {
  'use strict';

  const initialTasks = [
    {
      id: 'task-1',
      title: 'Verify Org Hierarchy & Entitlements',
      meta: 'Check user role in directory',
      targetCategory: 'automate',
      reason: 'Deterministic lookup via Domain Platform API.'
    },
    {
      id: 'task-2',
      title: 'Propose Target Name & Fiscal Setup',
      meta: 'Analyze prior-period conventions',
      targetCategory: 'assist',
      reason: 'Generative recommendation based on historical naming.'
    },
    {
      id: 'task-3',
      title: 'Human Review & Authorization',
      meta: 'Review 18 entities and GAAP ledger',
      targetCategory: 'approve',
      reason: 'Consequential action requiring deterministic Human-in-the-Loop.'
    },
    {
      id: 'task-4',
      title: 'Unhedged Foreign Currency Risk',
      meta: 'Budget mismatch > $250k',
      targetCategory: 'escalate',
      reason: 'Policy exception outside normal agent autonomy bounds.'
    },
    {
      id: 'task-5',
      title: 'Duplicate Email Blast to 4 Lists',
      meta: 'Manual distribution updates',
      targetCategory: 'remove',
      reason: 'Wasteful legacy handoff replaced by single audit log.'
    }
  ];

  let unclassifiedTasks = [...initialTasks];

  // DOM Elements
  const tabs = document.querySelectorAll('.nav-tab');
  const panels = document.querySelectorAll('.tab-panel');
  const taskPoolRow = document.getElementById('task-pool-row');
  const btnAutoClassify = document.getElementById('btn-auto-classify');
  const btnResetStudio = document.getElementById('btn-reset-studio');
  const stageCards = document.querySelectorAll('.stage-card');
  const stageDetailBox = document.getElementById('stage-detail-box');

  const stageChecklists = {
    0: {
      title: "Stage 0: Qualify the Opportunity",
      items: [
        "Named business sponsor and accountable tech owner identified.",
        "High-frequency operational pain point (Project Provisioning).",
        "Deterministic human fallback exists (Web UI wizard).",
        "Data sources and integration owners are accessible."
      ]
    },
    1: {
      title: "Stage 1: Discover Current Workflow",
      items: [
        "Service blueprint documented with 5 legacy handoffs.",
        "Baseline cycle time measured (3.5 business days manual).",
        "Error and rework loops mapped.",
        "Entra ID authorization constraints captured."
      ]
    },
    2: {
      title: "Stage 2: Redesign Future State",
      items: [
        "Classified tasks into Automate, Assist, Approve, Escalate, Remove.",
        "Structured controls mandated over free-form chat.",
        "Human approval points strictly isolated before writes.",
        "Replay and idempotency strategy approved by architecture."
      ]
    },
    3: {
      title: "Stage 3: Contracts & Evaluation",
      items: [
        "TypeSpec OpenAPI schemas approved for Domain Platform API.",
        "Threat model signed off (zero token persistence in session).",
        "Deterministic soft-validation error models defined.",
        "Quantitative regression evaluation dataset established."
      ]
    },
    4: {
      title: "Stage 4: Thin Vertical Slice",
      items: [
        "Host invokes agent via A2A JSON-RPC.",
        "Adapter resolves user context without hardcoded credentials.",
        "Adaptive Card mounts and displays live domain data.",
        "One approved write converges on Core Backend API & Queue.",
        "Full OpenTelemetry correlation spans across all 3 tiers."
      ]
    },
    5: {
      title: "Stage 5: Harden for Production",
      items: [
        "Distributed Idempotency-Key validation in Core API (In Progress).",
        "Rate limiting, circuit breaking, and bounded retries.",
        "WCAG accessibility and localization certification (Pending).",
        "Prometheus & OpenTelemetry dashboard alerts configured."
      ]
    },
    6: {
      title: "Stage 6: Deploy & Operate",
      items: [
        "Automated container promotion pipeline across environments.",
        "Continuous evaluation against prompt drift.",
        "Operational telemetry tracking business cycle time savings.",
        "Feedback loop for onboarding next client workflow."
      ]
    }
  };

  function init() {
    setupTabs();
    renderTaskPool();
    setupClassificationHandlers();
    setupStageInteractions();
  }

  function setupTabs() {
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

  function renderTaskPool() {
    taskPoolRow.innerHTML = '';
    unclassifiedTasks.forEach(task => {
      const card = document.createElement('div');
      card.className = 'task-item-card';
      card.innerHTML = `
        <div class="task-title">${task.title}</div>
        <div class="task-meta">${task.meta}</div>
      `;
      card.addEventListener('click', () => {
        classifyTask(task);
      });
      taskPoolRow.appendChild(card);
    });
  }

  function classifyTask(task) {
    unclassifiedTasks = unclassifiedTasks.filter(t => t.id !== task.id);
    renderTaskPool();

    const targetContainer = document.getElementById(`cards-${task.targetCategory}`);
    const card = document.createElement('div');
    card.className = 'task-item-card';
    card.innerHTML = `
      <div class="task-title">${task.title}</div>
      <div class="task-meta" style="color:#6ee7b7;">${task.reason}</div>
    `;
    targetContainer.appendChild(card);
    updateCounts();
  }

  function updateCounts() {
    ['automate', 'assist', 'approve', 'escalate', 'remove'].forEach(cat => {
      const count = document.getElementById(`cards-${cat}`).children.length;
      document.getElementById(`count-${cat}`).textContent = count;
    });
  }

  function setupClassificationHandlers() {
    btnAutoClassify.addEventListener('click', () => {
      const copy = [...unclassifiedTasks];
      copy.forEach(task => classifyTask(task));
    });

    btnResetStudio.addEventListener('click', () => {
      ['automate', 'assist', 'approve', 'escalate', 'remove'].forEach(cat => {
        document.getElementById(`cards-${cat}`).innerHTML = '';
      });
      unclassifiedTasks = [...initialTasks];
      renderTaskPool();
      updateCounts();
    });
  }

  function setupStageInteractions() {
    stageCards.forEach(card => {
      card.addEventListener('click', () => {
        const stageNum = card.getAttribute('data-stage');
        const stageData = stageChecklists[stageNum];
        if (!stageData) return;

        stageDetailBox.innerHTML = `
          <h3>Gate Requirement Checklist: ${stageData.title}</h3>
          <ul class="checklist">
            ${stageData.items.map(item => `<li><span class="check-icon">✓</span> ${item}</li>`).join('')}
          </ul>
        `;
      });
    });
  }

  init();
})();
