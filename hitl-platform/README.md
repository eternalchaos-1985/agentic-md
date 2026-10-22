# Enterprise HITL Adaptive Cards & Prompt Comparison Platform Stack

This directory contains the production-grade implementation projects for the brownbag presentation on **Human-in-the-Loop (HITL) Adaptive Cards with the Model Context Protocol (MCP)** vs traditional prompt-based conversational LLMs.

---

## 🏛️ 3-Tier Distributed Architecture

```
┌────────────────────────────────────────────────────────┐
│     Tier 1: Host MFE (Chat Container & Card Host)     │  (Port 3000)
└───────────────────────────┬────────────────────────────┘
                            │ A2A JSON-RPC / MCP Streamable HTTP
┌───────────────────────────▼────────────────────────────┐
│   Tier 2: MCP App Host & LLM Orchestrator              │  (Port 8080)
└───────────────────────────┬────────────────────────────┘
                            │ Delegated Bearer & TypeSpec REST Contracts
┌───────────────────────────▼────────────────────────────┐
│ Tier 3: Domain Platform API & Authoritative Cards      │  (Port 5000)
└───────────────────────────┬────────────────────────────┘
                            │ PostgreSQL Schema, Jobs & Audit Logs
┌───────────────────────────▼────────────────────────────┐
│           PostgreSQL Database (Port 5432)              │
└────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

| Directory | Role | Description |
|---|---|---|
| `db/` | Database | PostgreSQL `init.sql` schema: `organizations`, `templates`, `provisioning_plans`, `system_jobs`, `audit_logs`, `demo_comparisons`. |
| `platform-api/` | Tier 3 (Port 5000) | Express & PostgreSQL service generating authoritative Adaptive Card 1.5 JSON, soft-validation rule `VAL-PRV-204`, execution pipeline, and audit logging. |
| `mcp-app-host/` | Tier 2 (Port 8080) | Implements MCP Streamable HTTP (`/mcp`), A2A discovery (`/.well-known/agent-card.json`), card action proxy (`/api/card-action`), and LLM engine (Gemini/OpenAI/.env key). |
| `host-mfe/` | Tier 1 (Port 3000) | Enterprise AI Host chat micro-frontend with side-by-side comparative scorecard, official Microsoft Adaptive Cards JS rendering, and Protocol Inspector. |
| `docker-compose.yml` | Container Stack | Launches PostgreSQL, Platform API, MCP App Host, and Host MFE in isolated containers. |
| `BROWNBAG-DEMO-RUNBOOK.md`| Demo Runbook | Minute-by-minute presentation click paths and execution notes. |
| `BROWNBAG-PRESENTATION-SCRIPT.md`| Verbatim Presenter Script | Word-for-word presentation script with UI actions, timing marks, and architectural interjections. |

---

## ⚡ Quick Start Options

### Option A: Run Locally with Node.js (Recommended)

1. **Install dependencies across all 3 tiers:**
   ```bash
   npm run install:all
   ```

2. **Configure your LLM API Key (Optional):**
   Copy `.env.example` to `.env` in `hitl-platform/.env`:
   ```env
   # Add your Google Gemini or OpenAI API key:
   GEMINI_API_KEY=your_gemini_api_key_here
   # or
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   *(If no key is added, the platform automatically runs a high-fidelity offline enterprise simulator with 100% demo fidelity)*

3. **Start all 3 services simultaneously:**
   - **PowerShell (Windows):**
     ```powershell
     .\start-all.ps1
     ```
   - **Or npm:**
     ```bash
     npm start
     ```

4. **Open in Browser:**
   👉 **`http://localhost:3000`**

---

### Option B: Run with Docker Compose

If Docker Desktop is running on your machine:
```bash
docker compose up -d
```
All 4 containers (Postgres, Platform API, MCP Host, Host MFE) will spin up automatically with database schemas pre-seeded.

---

## 🔍 Key Endpoints & Verification

- **Host MFE:** `http://localhost:3000`
- **MCP A2A Agent Card:** `http://localhost:8080/.well-known/agent-card.json`
- **MCP Streamable HTTP:** `POST http://localhost:8080/mcp`
- **Scope Selection Card:** `GET http://localhost:5000/api/v1/provisioning/cards/scope`
- **PostgreSQL Audit Logs:** `GET http://localhost:5000/api/v1/audit/logs`
- **Platform Health:** `GET http://localhost:5000/health`
