# Enterprise Agentic AI Delivery Suite & Architecture Patterns

A comprehensive enterprise repository of production agent delivery patterns, Model Context Protocol (MCP) runtimes, Human-in-the-Loop (HITL) Adaptive Card governance accelerators, and turnkey brownbag enablement suites.

---

## 🏛️ Repository Overview

This repository contains field-tested reference architectures, technical decision records (ADRs), interactive web applications, and enablement packages developed for enterprise AI engagements:

```
agentic-md/
├── hitl-platform/                 # Runnable 3-Tier HITL & Prompt Comparison Platform Stack
│   ├── db/                        # PostgreSQL schema & init script
│   ├── platform-api/              # Tier 3: Domain Platform API & Authoritative Adaptive Cards (Port 5000)
│   ├── mcp-app-host/              # Tier 2: MCP Streamable HTTP & LLM Orchestrator (Port 8080)
│   ├── host-mfe/                  # Tier 1: Host Chat MFE & Live Comparative Scorecard (Port 3000)
│   ├── docker-compose.yml         # Containerized PostgreSQL & service orchestration
│   └── BROWNBAG-DEMO-RUNBOOK.md   # Live presentation runbook comparing Prompt vs HITL
├── brownbags/                     # Turnkey 4-Session Brownbag Suite & Interactive Apps
│   ├── 01-adaptive-cards-hitl/    # Topic 1: HITL Governance with Adaptive Cards (v1.5)
│   ├── 02-one-execution-path/     # Topic 2: "One Execution Path" Legacy Connector Pattern
│   ├── 03-mcp-a2a-runtime/        # Topic 3: MCP HTTP & A2A JSON-RPC Runtime
│   ├── 04-agentic-delivery-blueprint/ # Topic 4: 7-Stage Workflow-to-Agent Lifecycle
│   └── index.html                 # Master brownbag portal
├── marketplace-submissions/       # 3Cloud AI Marketplace Solution Packages
│   ├── 01-hitl-adaptive-cards-accelerator.md
│   ├── 02-workflow-to-agent-delivery-framework.md
│   └── README.md
├── gh-300-test-app/               # Microsoft Exam GH-300: GitHub Copilot Exam Simulator
├── GH-300_review/                 # Expanded GH-300 Interactive Study & Practice Review Suite
├── MCP-Apps.md                    # Deep-Dive Architecture Guide to Model Context Protocol Apps
├── AgentBase Client Workflow-to-Agent.md  # Definitive W2A Delivery Playbook
├── Adaptive-Card-HITL-POC.md      # HITL Schema Specification & Technical PoC
├── System-Landscape.md            # 3-Tier Enterprise Boundary Definitions
├── Provisioning-Agent-Execution-Architecture.md  # ADR: One Execution Path
└── Provisioning-MCP-App-Communication-Architecture.md # MCP App Architecture
```

---

## 🚀 Key Solution Packages

### 1. [HITL Adaptive Cards Governance Accelerator](marketplace-submissions/01-hitl-adaptive-cards-accelerator.md)
* **Problem:** Conversational text chat lacks the semantic rigor, auditability, and safety required for consequential enterprise operations.
* **Solution:** Combines host-rendered Adaptive Cards (v1.5) with Model Context Protocol (MCP) streamable tools for deterministic review panels, soft-validation gates, and atomic approvals.
* **Interactive Demo:** Open [`brownbags/01-adaptive-cards-hitl/index.html`](brownbags/01-adaptive-cards-hitl/index.html).

### 2. [Workflow-to-Agent (W2A) Delivery Framework](marketplace-submissions/02-workflow-to-agent-delivery-framework.md)
* **Problem:** 80% of enterprise GenAI POCs fail because teams automate broken 25-step manual processes without redesigning roles or enforcing production gates.
* **Solution:** A 7-stage lifecycle with a 5-way taxonomy (*Automate, Assist, Approve, Escalate, Remove*), the *Thin Vertical Slice* gate, and a Definition of Done (DoD) gap audit.
* **Interactive Studio:** Open [`brownbags/04-agentic-delivery-blueprint/index.html`](brownbags/04-agentic-delivery-blueprint/index.html).

### 3. [One Execution Path Legacy Connector Pattern](Provisioning-Agent-Execution-Architecture.md)
* **Problem:** Creating shadow backdoor APIs for agents causes privilege escalation and security compliance failures.
* **Solution:** Enforces a single execution path where web users and agents converge on identical domain microservices with delegated OAuth token pass-through and idempotency replay leases.
* **Interactive Simulator:** Open [`brownbags/02-one-execution-path/index.html`](brownbags/02-one-execution-path/index.html).

### 4. [MCP & A2A Enterprise Agent Runtime](Provisioning-MCP-App-Communication-Architecture.md)
* **Problem:** Managing state across asynchronous agent jobs and multi-agent coordination.
* **Solution:** Implements the Correlation Triad (`jobId` / `appId` / `requestId`) in Redis/cache, agent discovery via `agent-card.json`, and iframe security sandboxing.
* **Interactive Trace:** Open [`brownbags/03-mcp-a2a-runtime/index.html`](brownbags/03-mcp-a2a-runtime/index.html).

### 5. [GH-300 GitHub Copilot Practice Suite](gh-300-test-app/README.md)
* **Description:** An interactive, zero-install exam simulator featuring 65 scenario-based questions across all 5 official Microsoft GH-300 Copilot certification domains.
* **Interactive App:** Open [`gh-300-test-app/index.html`](gh-300-test-app/index.html).

---

## 💻 Running the Implementation Projects
 
### 1. Runnable 3-Tier HITL & Prompt Comparison Platform Stack
```powershell
cd hitl-platform
npm run install:all

# Option 1: Native Local Runner (starts ports 3000, 8080, and 5000 simultaneously)
.\start-all.ps1

# Option 2: Docker Compose (includes containerized PostgreSQL)
docker compose up -d
```
Then open **`http://localhost:3000`** in your browser.

### 2. Standalone Browser Brownbag Portals & Simulators

All standalone browser portals in this repository run directly without dependencies:

```powershell
# Brownbag Master Portal
Start-Process "brownbags\index.html"

# Solution 1: HITL Adaptive Cards Standalone Simulator
Start-Process "brownbags\01-adaptive-cards-hitl\index.html"

# Solution 2: W2A Delivery Studio
Start-Process "brownbags\04-agentic-delivery-blueprint\index.html"

# Solution 5: GH-300 Exam Simulator
Start-Process "gh-300-test-app\index.html"
```

---

## 📄 License & Attribution
Maintained by **John Paul Ang** (`johnpaul.ang@3cloudsolutions.com`) · 3Cloud Solutions App Innovation & AI CoE.
