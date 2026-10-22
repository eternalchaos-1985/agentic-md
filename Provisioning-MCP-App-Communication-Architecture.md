---
type: architecture
status: current
tags: [project-provisioning, mcp-app, a2a, enterprise-host, agent-runtime]
---

# Project Provisioning MCP App Communication Architecture

> [!NOTE]
> **Parent:** [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md)
> · **Role:** runtime architecture of the reference implementation. Covers the
> pattern's *host*, *adapter*, and *HITL panel* components.

## Purpose

This document explains how the Project Provisioning MCP application works and how the Enterprise AI Host, the MCP agent adapter, the Domain Platform API, the Core Backend API, and the asynchronous job execution pipeline communicate.

The reference workflow is **Project Provisioning** (workspace, project, and record configuration provisioning and setup). System tier boundaries and ownership are defined in [System Landscape & Architecture](System-Landscape.md).

## Scope and Current Status

The reference service is `project-provisioning-mcp` running on the Agent Runtime Platform. It supports:

- Enterprise AI Host discovery and asynchronous A2A (Agent-to-Agent) requests.
- MCP Streamable HTTP tools and an MCP App HTML UI resource.
- An Adaptive Card human-in-the-loop (HITL) workflow (derived from the [Adaptive Cards HITL PoC](Adaptive-Card-HITL-POC.md)).
- Server-side calls to authenticated Domain Platform API provisioning endpoints.
- Asynchronous Core Backend API job submission and REST status polling.
- Diagnostics package generation and conversational summary reporting.
- Distributed Redis persistence for conversation, job, and session correlation.

The standard web application interface does not call this MCP application or the Domain Platform API; it submits directly to the Core Backend API. Both entry paths converge on the exact same Core background job pipeline.

## System Context & Flow

```mermaid
flowchart LR
    User[User in AI Host] --> Host[Enterprise AI Host]
    Host -->|A2A JSON-RPC| Agent[Project Provisioning MCP App]
    Host -->|MCP Streamable HTTP| Agent
    Agent -->|RUNNING and FEEDBACK callbacks| Host
    Host -->|Mount iframe| Panel[Adaptive Card Panel]
    Panel -->|Same-origin iframe API| Agent
    Agent -->|HTTPS + Delegated Bearer| Platform[Domain Platform API]
    Platform -->|HTTPS + Forwarded Bearer| Core[Core Backend API]
    Core -->|Create SystemJob| Database[(Enterprise Database)]
    Core -->|Publish Message| Bus[Distributed Queue / Bus]
    Bus --> Worker[Project Provisioning Worker]
    Worker -->|Update Job and Target Record| Database
    Agent -->|Poll Progress and Completion Cards| Platform
    Agent -.->|Optional State| Redis[(Redis Cache)]
    Browser[Web Application Wizard] -->|Direct Authenticated Session| Core
```

> [!IMPORTANT]
> The Enterprise AI Host owns conversation chrome and panel hosting. The MCP app owns agent protocol adaptation and panel orchestration. The Domain Platform API owns the agent-facing contract. The Core Backend API and worker consumers own business execution.

## Runtime Components

### Enterprise AI Host

Discovers the agent through standard endpoints: `/.well-known/agent-card.json` or `/.well-known/agent.json`. The host initiates workflows through A2A JSON-RPC or MCP workflow tools.

The host never receives domain backend credentials in panel payloads. It receives asynchronous job state updates and an `mcp_app` attachment via callbacks, then mounts the returned application inside an isolated iframe.

### Provisioning MCP App Server

The service exposes an HTTP server with four core responsibilities:

| Route | Responsibility |
| --- | --- |
| `POST /` | Accepts A2A JSON-RPC requests from the conversational host. |
| `/mcp` | Accepts stateless MCP Streamable HTTP requests. Each request initializes a fresh stateless MCP server and transport. |
| `/jobs/{jobId}/iframe/{appId}` and `/api/` | Serves the interactive panel UI and proxies client-side card actions. |
| `/health`, `/ready` | Reports container liveness; readiness verifies downstream Domain Platform API health. |

The MCP server is identified as `project-provisioning-mcp` version `1.0.0`.

### Adaptive Card Panel

The client-side browser bundle renders the card thread and handles `Action.Execute` events. It supports two transport environments:
- **Enterprise AI Host:** Uses the same-origin iframe API bridge.
- **Standard MCP App Host:** Uses the MCP Apps standard `App` bridge to call app-visible MCP tools.

The bridge executes an `app:loaded` → `host:init` → `app:ready` handshake with the parent window and emits `app:resize` notifications as card content dynamically expands.

### Domain Platform API

The Domain Platform API exposes contract-first provisioning endpoints. It returns structured Adaptive Cards for scope selection, source template/project selection, plan preview, validation, progress tracking, completion, and diagnostics. Card conventions are detailed in the [Adaptive Cards HITL PoC](Adaptive-Card-HITL-POC.md#6-representative-request-shapes--card-conventions).

The Domain Platform API does not execute the provisioning worker directly. It validates inputs, verifies user authorization, delegates execution to the Core Backend API, and exposes REST resources for polling.

### Core Backend API & Worker Engine

The Domain Platform API delegates to the existing Core endpoint:
`POST /api/v1/projects/{sourceProjectId}/provision`

The Core Backend API records an asynchronous `SystemJob`, publishes a queue message, and returns `202 Accepted` with a tracking `requestId`. A background consumer worker picks up the message and executes the deterministic provisioning step pipeline.

The architectural decision and security controls are documented in [Provisioning Agent Execution Architecture](Provisioning-Agent-Execution-Architecture.md).

## Communication Protocols

### A2A JSON-RPC

The Enterprise AI Host posts task requests to `POST /`. The agent reads execution context from headers and metadata, classifies user intent, and returns an immediate response.

For an interactive panel request:
1. The MCP app creates or retrieves a correlated job.
2. Returns `TASK_STATE_SUBMITTED`.
3. Asynchronously dispatches a callback with state `RUNNING`.
4. Follows with a `FEEDBACK` callback containing the `mcp_app` attachment.
5. The Enterprise AI Host mounts the iframe upon receiving the attachment.

For follow-up diagnostics questions, the agent loads the diagnostics summary for the completed job and returns a conversational summary without reopening the iframe.

### MCP Streamable HTTP

Clients interact via `/mcp`. The server exposes:

| Classification | Tools & Resources |
| --- | --- |
| Workflow Tools | `runWorkflow`, `continueWorkflow`, `checkStatus` |
| Application Tools | `show-provisioning`, `get-source-card`, `get-plan-card`, `submit-provisioning`, `get-progress-card`, `get-completion-card`, `download-diagnostics`, `widget-log` |
| UI Resource | `ui://project-provisioning/mcp-app.html` |

### Host Asynchronous Callbacks

Callbacks communicate external job status, correlation IDs, active workflow steps, and panel attachments:

| Callback Status | Semantic Meaning |
| --- | --- |
| `QUEUED` | Synchronous acknowledgement upon workflow initialization. |
| `RUNNING` | Notification that the interactive panel is preparing to mount. |
| `FEEDBACK` | Attaches or updates the interactive UI panel. |
| `COMPLETED` | Marks the conversational turn as successfully finalized. |

Because the host refreshes displayed content on `FEEDBACK`, each step update reattaches the panel reference so the UI remains active. Callbacks are protected via host allowlists (`CALLBACK_ALLOWED_HOSTS`) and use bounded retry backoff.

### Panel-to-Server Same-Origin HTTP

Inside the host iframe, client actions invoke same-origin API routes:

| HTTP Method | Route | Description |
| --- | --- | --- |
| `GET` | `.../api/scope` | Fetches client / organizational scope card. |
| `POST` | `.../api/source` | Selects source project and optional target scope. |
| `POST` | `.../api/plan` | Generates detailed plan review card. |
| `POST` | `.../api/submit` | Executes soft-validation and job submission. |
| `POST` | `.../api/progress` | Fetches active job progress card. |
| `POST` | `.../api/completion` | Fetches terminal completion or failure card. |
| `POST` | `.../api/diagnostics` | Retrieves structured diagnostics findings. |
| `POST` | `.../api/step` | Advances step indicator on host rail. |
| `GET` | `.../api/diagnostics-file` | Proxies binary diagnostics workbook download. |

The browser iframe never communicates with the Domain Platform API directly and never handles backend tokens.

### MCP App to Domain Platform API

The server-side client calls authenticated Domain Platform API endpoints with the delegated bearer token:

| HTTP Method | Domain Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/provisioning/scope-card` | Initial scope selection card. |
| `GET` | `/api/v1/scopes/{scopeId}/provisioning/source-card` | Source entity and project selection card. |
| `GET` | `/api/v1/projects/{sourceId}/provisioning/plan-card` | Plan review card and configuration preview. |
| `POST` | `/api/v1/projects/{sourceId}/provisioning/validate` | Server-side soft validation check. |
| `POST` | `/api/v1/projects/{sourceId}/provisioning/execute` | Submits provisioning job; returns `202` with `requestId`. |
| `GET` | `/api/v1/projects/{id}/provisioning/jobs/{requestId}/progress-card` | Progress card snapshot for polling. |
| `GET` | `/api/v1/projects/{id}/provisioning/jobs/{requestId}/completion-card` | Terminal completion card snapshot. |
| `GET` | `/api/v1/projects/{id}/provisioning/jobs/{requestId}/diagnostics` | Full diagnostics workbook payload. |
| `GET` | `/api/v1/projects/{id}/provisioning/jobs/{requestId}/diagnostics-summary` | Machine-readable diagnostics summary. |

## End-to-End Execution Sequence

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Host as Enterprise AI Host
    participant Agent as Project Provisioning MCP App
    participant Panel as Adaptive Card Iframe
    participant Platform as Domain Platform API
    participant Core as Core Backend API
    participant Worker as Background Worker
    participant Job as SystemJob Record

    User->>Host: Open project provisioning
    Host->>Agent: A2A SendMessage or MCP runWorkflow
    Agent-->>Host: Submitted / QUEUED with jobId
    Agent->>Host: Callback RUNNING
    Agent->>Host: Callback FEEDBACK with mcp_app
    Host->>Panel: Mount iframe (/jobs/{jobId}/iframe/{appId})
    Panel->>Host: app:loaded
    Host->>Panel: host:init
    Panel->>Host: app:ready
    Panel->>Agent: GET api/scope
    Agent->>Platform: GET scope-card (with Bearer)
    Platform-->>Agent: Scope Adaptive Card
    Agent-->>Panel: Scope Adaptive Card

    loop Entity, Source, and Plan Selections
        User->>Panel: Select options (Action.Execute)
        Panel->>Agent: POST api/source or api/plan
        Agent->>Platform: Request next card
        Platform-->>Agent: Adaptive Card JSON
        Agent-->>Panel: Render Adaptive Card
        Panel->>Agent: POST api/step
        Agent->>Host: FEEDBACK callback with updated step
    end

    User->>Panel: Submit provisioning
    Panel->>Agent: POST api/submit
    Agent->>Platform: POST validate
    Platform-->>Agent: Validation result (Ready or Warning Card)

    alt Validation Requires User Action
        Agent-->>Panel: Validation correction card
    else Validation Succeeded
        Agent->>Platform: POST execute
        Platform->>Core: POST /projects/{id}/provision
        Core->>Job: Create SystemJob
        Core->>Worker: Enqueue background message
        Core-->>Platform: 202 Accepted { requestId }
        Platform-->>Agent: 202 Accepted { requestId }
        Agent->>Platform: GET progress-card
        Platform-->>Agent: Progress card
        Agent-->>Panel: Progress card
        Worker->>Job: Process provisioning steps asynchronously

        loop Polling Until Terminal
            Panel->>Agent: POST api/progress
            Agent->>Platform: GET progress-card
            Platform->>Job: Query job status
            Job-->>Platform: Job status snapshot
            Platform-->>Agent: Progress card
            Agent-->>Panel: Render progress card
        end

        Panel->>Agent: POST api/completion
        Agent->>Platform: GET completion-card
        Platform-->>Agent: Completion card
        Agent-->>Panel: Render completion card
        Panel->>Agent: POST api/complete
        Agent->>Platform: GET diagnostics-summary
        Agent->>Host: FEEDBACK callback with final summary
    end
```

## State, Correlation & Security Boundaries

### Correlation Hierarchy

The architecture decouples conversational, application, and backend job state across four distinct identifiers:

| Identifier | Scope & System |
| --- | --- |
| `jobId` | Correlates the conversational thread and callback notifications in the Enterprise AI Host. |
| `appId` | Identifies the mounted interactive iframe panel instance. |
| `requestId` | Persistent UUID tracking backend job execution in the Core Enterprise System. |
| `sessionId` / `correlationId` | End-to-end distributed tracing across microservice boundaries. |

### Token Security & Session Storage

1. **Server-Side Token Boundary:** Inbound delegated user tokens are maintained strictly in server-side session state for downstream API calls. Tokens are never serialized into HTML, card payloads, or browser client code.
2. **Redis Caching:** Distributed cache stores job status and session aliases with a 24-hour TTL. Bearer tokens are explicitly excluded from Redis storage.
3. **Browser Resiliency:** Client-side rendering state is preserved in browser `sessionStorage` keyed by `jobId` and `appId`, enabling seamless card restoration if an iframe remounts.

## Failure Modes & Resiliency Controls

- **Readiness Probes:** `/ready` returns `503 Service Unavailable` if connectivity to the Domain Platform API fails.
- **Fail-Open UI on Errors:** If an execution step fails, the panel remains visible and renders an explicit failure card with actionable next steps.
- **Idempotency Replay Safety:** State mutations carry an `Idempotency-Key` lease to prevent duplicate submissions during network retries.
- **Read-Only Polling:** Job progress queries are idempotent GET requests that inspect database state without side effects.

## Prospective Deployment Strategy

The service deploys as an immutable container (`project-provisioning-mcp`) leveraging standard enterprise Helm charts and CI/CD promotion pipelines:
- **Registry & Tagging:** Builds run against code changes, producing immutable container images imported into enterprise registries.
- **Environment Promotion:** DEV, STG, and PRD deploy identical promoted image tags through standard Helm values and release gates.
- **Narrow Public Surface:** The internal service listener and `/mcp` endpoints remain strictly cluster-internal. Only authorized proxy paths (`/jobs/` for iframe assets and `/a2a/` for validated JSON-RPC) are exposed via ingress gateways.
- **Probe Verification:** Helm deployments leverage the application's `/health` liveness probe and `/ready` downstream readiness probe.

## Related Specifications

- [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md) (Parent Pattern)
- [System Landscape & Architecture](System-Landscape.md) (Enterprise Tiers)
- [Provisioning Agent Execution Architecture](Provisioning-Agent-Execution-Architecture.md) (Backend Execution ADR)
- [Adaptive Cards HITL PoC](Adaptive-Card-HITL-POC.md) (Card Schemas & Control Model)