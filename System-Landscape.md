---
type: landscape
status: current
tags: [enterprise-systems, agent-runtime, ai-host, architecture]
---

# Enterprise System Landscape & Tier Boundaries

> [!NOTE]
> **Parent:** [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md)
> · **Role:** system landscape for the reference implementation. Defines the
> responsibility boundaries between the conversation host, agent runtime, and core domain systems.

The enterprise agent architecture integrates three primary systems:
1. **Core Enterprise System (System of Record):** The client's business domain application, transactional databases, and asynchronous job execution workers.
2. **Agent Runtime Platform:** The microservice layer hosting agent skills, chat micro-frontends, Adaptive Card components, and MCP tool servers (e.g., `project-provisioning-mcp`).
3. **Enterprise AI Host:** The corporate conversation and collaboration host that discovers agents and renders interactive UI panels for users.

This document defines the architectural map and component boundaries.

## Glossary & Tier Mapping

| Generic Architectural Term | Role & Definition | Pattern Mapping |
| --- | --- | --- |
| **Core Enterprise System** | Core business domain system, data stores, calculation engines, and transactional pipelines. | System of Record |
| **Agent Runtime Platform** | Containerized agent execution environment, skill registry, tool adapters, and MCP servers. | MCP App / Agent Adapter |
| **Enterprise AI Host** | Enterprise chat and collaboration platform that discovers agents via A2A protocols and mounts iframe panels. | AgentBase Host |
| **Domain Platform API** | Vertical-slice minimal API exposing task-oriented contracts, card schemas, validation, and REST status polling. | Domain API |
| **Core Backend API** | Primary backend service managing business entities, database contexts, and background worker queues. | Core Service of Record |
| **A2A (Agent-to-Agent)** | Standardized JSON-RPC protocol used by the host to discover agents, dispatch tasks, and receive callbacks. | Invocation Protocol |
| **MCP App** | Model Context Protocol service serving structured tools and an embedded HTML/Adaptive Card UI resource. | UI Extension Contract |
| **HITL** | Human-in-the-Loop: deterministic review, validation, and approval panels for consequential actions. | HITL Panel |
| **Project Provisioning** | Workspace, project, and record configuration provisioning and setup workflow. | Reference Agent Scope |
| **`jobId` / `appId` / `requestId`** | Host conversation task ID / mounted UI instance ID / backend asynchronous job execution GUID. | Correlation Triad |

## System Responsibilities Matrix

| System Tier | Primary Ownership | Strict Boundaries & Constraints |
| --- | --- | --- |
| **Core Enterprise System** | Business entities, financial/operational models, database persistence, job pipelines, and audit logs. | Does not manage conversational turns, agent prompt engineering, or host UI chrome. |
| **Agent Runtime Platform** | Agent skills, interaction-mode workers, prompt catalogs, Adaptive Card host renderers, and MCP services. | Does not contain authoritative business logic; never performs direct database writes without domain APIs. |
| **Enterprise AI Host** | Conversational threads, agent discovery (A2A), security boundaries, and mounting approved UI iframes. | Never receives domain backend credentials or database connection strings in UI payloads. |

## Dual Access Paths to Core Business Operations

End users can interact with the enterprise domain either directly via the product web interface or conversationally through the Enterprise AI Host. Both paths converge on the exact same core execution services and transactional databases.

```mermaid
flowchart LR
    User[User]
    User --> Browser[Browser UI]
    User --> Host[Enterprise AI Host]
    Browser --> Shell[Application Shell]
    Shell --> WebApp[Core Web Application]
    WebApp -->|Authenticated Session| Backend[Core Backend API]
    Host -->|A2A / MCP| AgentRuntime[Agent Runtime Platform]
    AgentRuntime -->|Delegated Bearer Token| DomainAPI[Domain Platform API]
    DomainAPI -->|Forwarded Bearer Token| Backend
    Backend --> DB[(Enterprise Database)]
    Backend --> Queue[Distributed Message Queue]
    Queue --> Backend
    Backend --> Engine[Domain Worker / Pipeline Engine]
```

The browser UI is the primary web application. The conversational path is an auxiliary client leveraging the same domain services. The Domain Platform API does not duplicate or fork business rules or worker pipelines. This enforces the pattern's fundamental principle: **Use One Execution Path**. The architectural decision is documented in [Provisioning Agent Execution Architecture](Provisioning-Agent-Execution-Architecture.md).

## Reference Technology Stack

| Layer | Standard Implementation Choice |
| --- | --- |
| Backend Runtime | .NET 8 / C# |
| Core Backend Web Host | ASP.NET Core with embedded enterprise SDK framework |
| Domain Platform API Host | ASP.NET Core Minimal API (Vertical Slice Architecture) |
| Asynchronous Workers | Background worker service / isolated function worker |
| Data Tier | Relational Database (SQL Server) with EF Core and DACPAC migrations |
| Frontend Shell & Apps | Modern TypeScript SPA (Angular / React) with micro-frontend architecture |
| Realtime Notifications | SignalR (browser web application status streaming only) |
| Messaging Bus | Distributed message queue (MassTransit on Azure Service Bus) |
| State & Cache | Distributed cache (Redis) with in-memory fallback |
| Identity & Access | Microsoft Entra ID (OIDC / OAuth 2.0); delegated bearer tokens for agents |
| Configuration & Secrets | Centralized Key Vault & App Configuration services (no secrets in source code) |
| Telemetry & Metrics | OpenTelemetry, Application Insights, and structured audit logs |

## Core Runtime Tiers

### 1. Core Backend Web Host

The primary product server. It hosts the web application shell, business APIs, and database contexts. It owns job creation, transactional boundaries, and background message publication.

### 2. Domain Platform API

A contract-first service designed specifically for agent consumption. Handlers execute the same underlying domain and calculation services that the core web host uses, but with agent-oriented contracts:
- TypeSpec contracts compiled directly to OpenAPI definitions.
- Standardized problem envelopes (`PlatformProblemDetails` with `errorCode`, `retryable`, and `actorRequired`).
- Distributed idempotency keys on state mutation requests.
- Append-only decision audit logging.
- Delegated OAuth bearer authentication and resource authorization filters.
- Predictable REST polling endpoints instead of browser-oriented websockets.

The Domain Platform API delegates long-running tasks to the Core Backend API via authenticated HTTP requests, ensuring complete parity between human-initiated and agent-initiated jobs.

### 3. Asynchronous Messaging & Workers

Long-running jobs are processed asynchronously via distributed message queues:
- **Operations Queue:** Project creation, workspace provisioning, configuration export, and batch processing.
- **Calculation Queue:** Analytical engines, reconciliation, and data synchronization.

Worker consumers unpack forwarded user context (`IUserContextMessage`) so audit records preserve the initiating human identity without requiring service elevation. The web application monitors jobs over WebSockets, while external agents poll the Domain Platform API REST endpoints. Both observe the exact same persistent job rows.

## Agent Runtime Platform & MCP App

The Agent Runtime Platform is the middle tier connecting conversational hosts to enterprise domain APIs:
- Exposes standard agent discovery endpoints (`/.well-known/agent-card.json`).
- Handles incoming A2A JSON-RPC tasks and MCP Streamable HTTP tool calls.
- Packages interactive UI resources rendered within host iframes.
- Preserves workflow state and session correlation (e.g. in Redis) without caching bearer tokens.
- Implements resilient error handling and bounded retry policies.

The Project Provisioning Agent serves as the primary reference implementation:
- Service container: `project-provisioning-mcp`
- Supported protocols: A2A JSON-RPC on `POST /`, MCP Streamable HTTP on `/mcp`.
- UI panel: Adaptive Card interactive iframe app mounted by the Enterprise AI Host.
- Downstream integration: Calls the Domain Platform API with the caller's delegated bearer token.

Adding a new workflow involves authoring new skill prompt catalogs and domain card builders—never forking the conversational host. For details, see [Adaptive Cards HITL PoC](Adaptive-Card-HITL-POC.md).

## Enterprise AI Host

The Enterprise AI Host provides the front-door conversational environment for end users:
1. Discovers available enterprise agents dynamically.
2. Initiates tasks over A2A or MCP protocols.
3. Receives asynchronous progress callbacks (`QUEUED`, `RUNNING`, `FEEDBACK`).
4. Mounts the returned interactive UI attachment (`mcp_app`) inside a sandboxed iframe.
5. Manages iframe lifecycle handshakes (`app:loaded` → `host:init` → `app:ready`).
6. Ensures domain bearer tokens remain strictly contained on the server side.

The full protocol, handshake, and callback specifications are detailed in [Provisioning MCP App Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md).

## Cross-Document Navigation

**In this documentation suite:**

| Topic | Document |
| --- | --- |
| Delivery pattern (Parent) | [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md) |
| Runtime communication & protocols | [Provisioning MCP App Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md) |
| Backend execution & idempotency ADR | [Provisioning Agent Execution Architecture](Provisioning-Agent-Execution-Architecture.md) |
| HITL card contract & spike | [Adaptive Cards HITL PoC](Adaptive-Card-HITL-POC.md) |
| Visual delivery canvas | [Agentic Delivery Map Canvas](Agentic-Delivery-Map.canvas) |
