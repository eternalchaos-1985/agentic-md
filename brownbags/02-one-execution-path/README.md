# Brownbag Session 2: The "One Execution Path" Pattern — Connecting LLM Agents to Legacy Enterprise Backends

**Focus Topic:** Enterprise Integration, Security Boundaries, Token Forwarding, and Replay Protection  
**Duration:** 35–45 minutes (15 min talk, 15 min live demo, 10 min Q&A)  
**Target Audience:** Enterprise Architects, Backend Engineers (.NET/Java), Platform/Cloud Engineers, Security & IAM Leads  
**Reference Architecture:** [Provisioning Agent Execution Architecture (ADR)](file:///c:/Users/jpang/Dev/agentic-md/Provisioning-Agent-Execution-Architecture.md) · [System Landscape & Architecture](file:///c:/Users/jpang/Dev/agentic-md/System-Landscape.md)

---

## 1. Executive Summary & The Architectural Conflict

When organizations add conversational AI to existing enterprise software (like ERP, CRM, or financial reporting systems), developers face a dangerous fork in the road:
* **The "Short-Cut" Antipattern:** The agent or MCP tool bypasses existing application layers and executes direct SQL writes, or directly publishes messages to internal message queues (`Azure Service Bus` / `RabbitMQ`).
* **Why This Fails in Production:**
  1. **Dual Validation Drift:** Business rules evolve in the primary web app, but the agent's custom logic drifts, leading to corrupted data.
  2. **Security Privilege Escalation:** When backend APIs can't see the authentic user's delegated identity, developers often fall back to using an elevated super-admin service principal.
  3. **Competing Asynchronous Queues:** The agent container ends up needing queue connection strings, transaction listeners, and consumer bindings, polluting container boundaries.

**The Solution:** The **"One Execution Path" Pattern** (Option B in our Architecture Decision Record). The agent calls a specialized **Domain Platform API**, which forwards the caller's delegated bearer token directly to the existing **Core Backend API**. Both web browser clicks and agent actions converge on the exact same transactional database and background worker pipeline.

---

## 2. Session Outline & Flow (Slide-by-Slide)

### Segment 1: The Enterprise Dual-Access Dilemma (00:00 - 08:00)
* **Slide 1:** Title: *One Execution Path — Why Agents Must Not Bypass the Core Domain*.
* **Slide 2: Two Front Doors, One Vault:** Visualizing user journeys:
  * Path A: Traditional Browser SPA (Cookie session, CSRF tokens, SignalR status).
  * Path B: AI Host Conversational Agent (OAuth Bearer tokens, A2A/MCP, REST polling).
* **Slide 3: Evaluated Alternatives (The ADR Breakdown):**
  * *Option A (Direct Queue Publish from Agent):* Rejected due to credential leakage and worker drift.
  * *Option B (HTTP Delegation to Core Backend):* Chosen. Enforces 100% parity and reuse.
  * *Option C (Shared In-Process Library):* Deferred.

### Segment 2: Security & Execution Engineering (08:00 - 15:00)
* **Slide 4: Transparent Token Propagation:** Never elevate service principals; forward the user's authentic Entra ID bearer token verbatim.
* **Slide 5: Dual Authorization Enforcement:** Why authorization checks must be executed independently at both trust boundaries (Domain API and Core Backend API).
* **Slide 6: CSRF Boundary Isolation:** Why browser sessions require `X-XSRF-TOKEN`, whereas machine/agent calls authenticate purely via bearer tokens without cookie exposure.
* **Slide 7: Distributed Idempotency:** Using `Idempotency-Key` headers to protect against network retries and LLM replays.

### Segment 3: Live Dual-Screen Demonstration (15:00 - 30:00)
*(Follow the step-by-step demo script in Section 4)*

### Segment 4: Discussion & Audience Q&A (30:00 - 40:00)
*(Use the prepared discussion questions in Section 3)*

---

## 3. Discussion Questions & Speaking Points

### Q1: "Why create a Domain Platform API at all if it just forwards to Core Backend API?"
> **Key Talking Point:** The Core Backend API is optimized for web browser UI components (fine-grained endpoints, cookie auth, SignalR websockets, nested DTOs). The Domain Platform API acts as an **Agent Facade**:
> 1. Exposes contract-first TypeSpec/OpenAPI schemas tailored for LLM tool calling.
> 2. Implements standardized error envelopes (`PlatformProblemDetails` with `retryable` and `actorRequired`).
> 3. Enforces idempotency keys so agents don't accidentally provision duplicate projects upon retry.
> 4. Converts WebSocket-only events into predictable, cacheable REST polling endpoints.

### Q2: "How do we prevent an agent from performing actions the human user isn't allowed to do?"
> **Key Talking Point:** The agent runtime never uses a system-level connection string or admin service principal. It uses **delegated OAuth bearer token pass-through**. If John Doe does not have `Project.Create` rights in the Core database, the Core Backend API immediately returns `403 Forbidden`, regardless of what the agent requested.

### Q3: "What happens if a network glitch causes the agent to re-send the execution request?"
> **Key Talking Point:** Every state-mutating command includes an `Idempotency-Key` generated from the correlation hash. If a duplicate arrives within the lease window (e.g. 5 minutes), the Domain API returns the existing `202 Accepted` status without creating a duplicate job in the database.

---

## 4. Live Demo Guide & Presenter Script

### Demo App Location:
Open [`brownbags/02-one-execution-path/index.html`](file:///c:/Users/jpang/Dev/agentic-md/brownbags/02-one-execution-path/index.html) in your browser.

### Step-by-Step Script:

1. **Step 1: Set Up the Dual View**
   * **Action:** Direct attention to the split screen. On the left is the **Enterprise Web App Wizard**; on the right is the **AI Host Conversational Agent**.
   * **Narrate:** *"Notice we have two completely different user experiences: a traditional enterprise web UI and a modern conversational AI agent. Watch what happens behind the scenes when users trigger actions in each."*

2. **Step 2: Submit via Traditional Web App**
   * **Action:** In the left panel, click `Submit Project via Web Wizard`.
   * **Narrate:** *"The web app submits via cookie-authenticated `POST /api/v1/projects/provision` with an `X-XSRF-TOKEN`. Look at the live pipeline telemetry below: Core Backend API creates a SystemJob row and publishes a message to MassTransit. Live status streams to the web UI via SignalR."*

3. **Step 3: Submit via Conversational Agent**
   * **Action:** In the right panel, click `Trigger Agent Provisioning Command`.
   * **Narrate:** *"Now watch the agent path. The agent calls the Domain Platform API using a delegated Bearer token. The Domain API validates the schema, attaches the Idempotency-Key, and forwards the HTTP request to the exact same Core Backend API. Look at the database: both jobs landed in the exact same `SystemJob` table and triggered the same background worker!"*

4. **Step 4: Test Token Security & Permission Breach**
   * **Action:** Toggle the user role in the top header from `Contributor` to `Viewer (Read-Only)`. Trigger the agent command again.
   * **Narrate:** *"Because we forward authentic user tokens instead of using elevated agent credentials, the Core Backend API rejects the call with `403 ACCESS_DENIED`. The agent cannot breach user entitlements."*

5. **Step 5: Test Idempotency Replay Protection**
   * **Action:** Click `Simulate Network Glitch & Duplicate Retry`.
   * **Narrate:** *"The agent retries with the same Idempotency-Key. Instead of creating a duplicate project, the API recognizes the active lease and returns the existing tracking ID without re-executing."*
