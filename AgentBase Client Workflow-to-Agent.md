---
type: pattern
status: draft
tags: [agentbase, agentic-delivery, pattern]
---

# AgentBase Client Workflow-to-Agent Delivery Pattern

> [!NOTE]
> **Parent document.** This page defines the generic pattern. The Project Provisioning
> Agent is the worked reference implementation. See the [document map](#document-map)
> and the canvas [Agentic-Delivery-Map.canvas](Agentic-Delivery-Map.canvas).

## Purpose

This pattern turns a client or business-unit workflow into a production AI
agent on AgentBase. It is intended for hands-on delivery teams that own the
work from discovery through deployment and early-life support.

The pattern generalizes the [project provisioning MCP app](Provisioning-MCP-App-Communication-Architecture.md):

- The host owns conversation, discovery, and panel placement.
- The MCP app adapts AgentBase protocols and orchestrates the experience.
- A domain API owns business rules, authorization, and UI contracts.
- Existing systems remain the system of record and execute business work.
- Human approval is explicit before consequential actions.
- Long-running work is asynchronous and observable by correlation ID.

> [!IMPORTANT]
> AgentBase-specific APIs, identity flows, deployment pipelines, and UI extension
> contracts must be confirmed during inception (see
> [AgentBase inception questions](#agentbase-inception-questions)). This document
> defines the required capabilities without inventing platform interfaces.

## Document map

| Document | Role | Read it for |
| --- | --- | --- |
| **This page** | Pattern (parent) | Principles, delivery stages, gates, definition of done |
| [System Landscape](System-Landscape.md) | System landscape | Who owns what, enterprise tech stack, architecture glossary |
| [Provisioning MCP App Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md) | Runtime architecture | Protocols, panel bridge, identity, state, deployment |
| [Provisioning Agent Execution Architecture](Provisioning-Agent-Execution-Architecture.md) | Decision record (ADR) | One execution path, idempotency, job polling |
| [Adaptive Cards HITL PoC](Adaptive-Card-HITL-POC.md) | Spike / technical design | HITL control model, card contract, enrolling more agents |

Suggested reading order: this page → [landscape](System-Landscape.md) →
[communication](Provisioning-MCP-App-Communication-Architecture.md) →
[execution ADR](Provisioning-Agent-Execution-Architecture.md) →
[HITL PoC](Adaptive-Card-HITL-POC.md).

## Target outcomes

Each engagement should produce:

- A measured current-state workflow and a prioritized automation opportunity.
- A redesigned future-state workflow with explicit human and agent roles.
- A thin vertical slice that proves identity, one real integration, one
  approval, and one measurable outcome.
- A production agent deployed through AgentBase's supported release path.
- Operational ownership, telemetry, evaluation evidence, and a reusable
  capability map for the next workflow.

## Guiding principles

### Redesign before automating

Do not reproduce every current manual step. Remove duplicate approvals,
unnecessary handoffs, and data re-entry before assigning work to an agent.

### Keep business authority outside the model

The model may interpret intent, summarize evidence, and recommend next actions.
Deterministic services must authorize access, validate commands, calculate
business results, and commit writes.

### Use one execution path

Agent-initiated and existing application-initiated work should converge on the
same domain service or job pipeline. Do not duplicate business workflows in an
agent or MCP server.

### Make consequential actions deterministic

Use structured inputs, server validation, an explicit review state, and a
human action for creates, updates, submissions, or external communications.
Treat the approval action itself as confirmation; do not ask for a second
free-text confirmation.

### Design for failure and replay

Every write has an idempotency strategy. Every long-running operation returns a
correlation ID. Unknown outcomes are reconciled through status lookup, not
blind resubmission.

### Preserve user authority

Prefer delegated user identity. Enforce authorization again at the domain
boundary. A platform or service identity must not silently broaden the user's
access.

## Reference architecture

```mermaid
flowchart LR
    User[Client user] --> Host[AgentBase host]
    Host -->|Agent protocol| Adapter[MCP app / agent adapter]
    Host -->|Mount approved UI| Panel[HITL panel]
    Panel -->|Same-origin actions| Adapter
    Adapter -->|Delegated identity| Domain[Domain API]
    Domain -->|Authorized command| Record[System of record]
    Domain -->|Submit async work| Queue[Job or workflow runtime]
    Queue --> Worker[Existing worker]
    Worker --> Record
    Adapter -->|Read status| Domain
    Adapter -.->|Correlation only| State[(Session state)]
    Adapter --> Telemetry[Logs, traces, metrics, evaluations]
    Domain --> Telemetry
```

### Responsibility boundaries

| Component | Owns | Must not |
| --- | --- | --- |
| **AgentBase host** | Discovers and invokes the agent. Owns conversation chrome, user entry points, and approved UI placement. Supplies authenticated user and conversation context. | Receive downstream credentials in panel content. |
| **MCP app or agent adapter** | Adapts AgentBase protocols to domain operations. Maintains workflow phase and correlation. Hosts or serves the human-in-the-loop experience. Calls only allowlisted domain operations. | Contain authoritative business rules or write directly to domain systems of record. |
| **Domain API** | Exposes task-oriented, contract-first operations. Validates identifiers, inputs, access, and business constraints. Returns structured review, validation, status, completion, and error models. | Execute the business work itself; it delegates to the system of record. |
| **System of record and workers** | Remain the authority for data and transactional execution. Own durable job state, audit records, and business side effects. Support status lookup by a stable request or job identifier. | Depend on the agent or its protocols. |

## Delivery lifecycle

```mermaid
flowchart LR
    S0[0 Qualify] --> S1[1 Discover] --> S2[2 Redesign] --> S3[3 Contracts and evaluation]
    S3 --> S4[4 Thin vertical slice] --> S5[5 Harden] --> S6[6 Deploy and release] --> S7[7 Operate and improve]
    S7 -.->|Next workflow| S0
```

### Stage 0: Qualify the opportunity

Select a workflow only when it has:

- A named business owner and accountable technical owner.
- A frequent or high-value user problem.
- Accessible source data and integration owners.
- A bounded decision or task with observable outcomes.
- A viable human fallback.

Reject or defer use cases that depend on unavailable data, have no owner, or
require the model to make an unreviewable regulated decision.

> **Gate:** signed problem statement, baseline measures, sponsor, and initial
> risk classification.

### Stage 1: Discover the current workflow

Run interviews and observation sessions with operators, approvers, control
owners, and system owners. Capture:

- Trigger, desired outcome, and definition of done.
- Actors, systems, queues, handoffs, and approval points.
- Inputs, outputs, evidence, and data classification.
- Rules, exceptions, rework loops, and escalation paths.
- Current cycle time, touch time, volume, error rate, and abandonment rate.
- Authentication, authorization, retention, and audit obligations.

Produce a current-state service blueprint and an evidence-backed opportunity
statement. Separate confirmed facts from assumptions.

> **Gate:** users and process owner validate the current-state map and baseline.

### Stage 2: Redesign the workflow

Classify each step as:

| Class | Meaning |
| --- | --- |
| **Automate** | Deterministic retrieval, transformation, routing, or execution. |
| **Assist** | Drafting, summarization, classification, or recommendation. |
| **Approve** | A human reviews evidence and authorizes a consequential action. |
| **Escalate** | Uncertainty, policy exception, access failure, or unsafe state. |
| **Remove** | Duplicate or non-value-adding work. |

Define the future-state happy path and the top exception paths. Minimize model
turns and avoid using chat where a structured control is safer. The
[HITL PoC surface table](Adaptive-Card-HITL-POC.md#2-hitl-surface-framing--control-model)
is a worked example of this split.

> **Gate:** product, business, risk, and engineering approve the future-state
> workflow and human-control points.

### Stage 3: Define contracts and evaluation

Before implementation, define:

- Agent intents and supported boundaries.
- Tool schemas with typed inputs, outputs, and error envelopes.
- Domain API operations and ownership.
- Workflow states and legal transitions.
- Human-in-the-loop forms, review evidence, and action semantics.
- Idempotency scope and correlation identifiers.
- Authentication and token propagation.
- Data handling, retention, redaction, and logging policy.
- Evaluation dataset, pass criteria, and prohibited outcomes.

Prefer a phase model such as:

```text
discover -> select -> review -> validate -> approve -> execute -> monitor -> complete
```

Each transition must be caused by one of three things: validated tool output,
an explicit user action, or a durable job-state change.

> **Gate:** contract review and threat model complete; evaluation cases approved
> before prompt tuning.

### Stage 4: Build a thin vertical slice

Implement one end-to-end journey through real boundaries:

1. AgentBase invokes the agent.
2. The adapter resolves user and conversation context.
3. One read operation calls a real domain integration.
4. The user reviews structured evidence.
5. One approved write enters the existing execution path.
6. The agent obtains and displays the durable result.
7. Logs and traces connect the conversation, tool call, and domain request.

Use fixture responses only for isolated UI and failure testing. A demo that
bypasses identity or the system of record does not satisfy this gate.

> **Gate:** vertical slice passes happy path, access denial, validation failure,
> ambiguous submission, and downstream outage tests.

### Stage 5: Harden for production

Add:

- Schema validation at every trust boundary.
- Delegated authorization and resource-level access checks.
- Callback and outbound-host allowlists.
- Bounded retries with exponential backoff for safe reads.
- Idempotent writes and reconciliation for uncertain outcomes.
- Durable workflow correlation without persisting credentials.
- Timeouts, circuit breaking, rate limits, and concurrency limits.
- Accessible and localizable user-facing content.
- Prompt-injection resistance for retrieved or external content.
- Secret management through approved platform configuration.
- Audit events for approvals, tool calls, writes, and policy decisions.

> **Gate:** security, accessibility, privacy, reliability, and operational
> readiness reviews complete.

### Stage 6: Deploy and release

Deploy through the existing AgentBase build, registry, environment, and
promotion mechanisms. Avoid a bespoke pipeline unless the platform cannot
support a documented requirement.

Promote one immutable artifact across environments. Keep environment-specific
URLs, audiences, scopes, allowlists, and secrets in deployment configuration.
Use readiness checks that verify critical downstream dependencies without
turning transient failures into cascading restarts.

Release progressively:

1. Delivery-team users with synthetic or non-production data.
2. Named client champions in a controlled environment.
3. Limited production cohort with rapid rollback.
4. Wider rollout after outcome and safety thresholds hold.

> **Gate:** rollback tested, support rota active, runbook published, and business
> owner approves production expansion.

### Stage 7: Operate and improve

Measure the whole workflow, not just model quality:

- Task completion and correct completion.
- Human acceptance, edit, override, and escalation rates.
- Cycle-time and touch-time reduction.
- Tool success, retry, timeout, and authorization-denial rates.
- Duplicate-write prevention and reconciliation outcomes.
- Cost and latency by workflow phase.
- Unsupported-intent and safe-refusal rates.

Review failed and overridden sessions with privacy controls. Feed verified
findings into contracts, tools, workflow design, and evaluation cases before
changing prompts.

> **Gate:** service-level objectives and business outcomes meet the agreed
> threshold for the next rollout cohort.

## Reusable implementation patterns

| Pattern | Rule | Provisioning example |
| --- | --- | --- |
| **Protocol adapter** | Isolate AgentBase discovery, invocation, callbacks, and panel hosting from domain orchestration. Platform protocol changes should not force domain API changes. | [MCP app server](Provisioning-MCP-App-Communication-Architecture.md#provisioning-mcp-app-server) |
| **Server-side credential boundary** | Keep delegated tokens and downstream credentials on the server. UI resources receive display data and opaque correlation identifiers, never bearer tokens. | [Token security](Provisioning-MCP-App-Communication-Architecture.md#token-security--session-storage) |
| **Contract-first tools** | Generate or validate tool definitions from owned API contracts. Use narrow business operations instead of a generic URL, SQL, or unrestricted API tool. | [Domain contracts](Adaptive-Card-HITL-POC.md#5-domain-api--agent-runtime-separation-of-concerns) |
| **Deterministic HITL state machine** | The server owns valid phases and transitions. The model can explain the state, but cannot skip validation, approval, or authorization. | [Card kinds](Adaptive-Card-HITL-POC.md#42-standard-card-kinds) |
| **Structured evidence before approval** | The review surface shows the exact target, material inputs, expected effect, warnings, and validation result. The command payload is built from validated structured values rather than reconstructed from prose. | [Plan card and validate](Adaptive-Card-HITL-POC.md#41-step-progression) |
| **Async command plus status** | Writes return an accepted acknowledgement and request ID. The agent reads status through REST or the platform's supported job contract until terminal. Do not couple the agent to an internal message bus or browser-only event channel. | [Agent polling](Provisioning-Agent-Execution-Architecture.md#polling-mechanism) |
| **Correlation without credential persistence** | Persist conversation ID, agent job ID, domain request ID, phase, timestamps, and outcome. Do not persist access tokens in workflow state. | [State and correlation](Provisioning-MCP-App-Communication-Architecture.md#state-correlation--security-boundaries) |
| **Error taxonomy** | Return stable machine-readable categories (below). Include whether retry is safe and whether a human must act. Do not expose internal exceptions or sensitive data. | `PlatformProblemDetails` in [Domain Platform API](System-Landscape.md#2-domain-platform-api) |
| **Observability by workflow phase** | Propagate correlation across AgentBase, adapter, domain API, and worker. Record phase duration and outcome with redacted structured fields. Keep model transcripts out of general logs unless explicitly approved. | Gap: not yet documented for provisioning |

Error categories:

- User input required.
- Access denied.
- Business validation failed.
- Dependency unavailable.
- Execution failed.
- Unknown submission outcome.

## Suggested delivery backlog

**Foundation**

- Confirm AgentBase discovery, invocation, callback, UI, identity, and
  deployment contracts.
- Create the agent service skeleton, health checks, configuration validation,
  and telemetry.
- Establish environment registration and delegated access to the first domain
  API.

**Experience and orchestration**

- Implement intent boundaries and workflow state machine.
- Build structured discovery, selection, review, approval, progress, and
  completion surfaces.
- Add session correlation and restart/resume behavior.

**Domain integration**

- Add task-oriented read models.
- Add validate and execute operations using the existing business workflow.
- Add idempotency, status, diagnostics, and audit contracts.

**Assurance**

- Build golden-path, exception, adversarial, and access-control evaluations.
- Add contract, integration, and end-to-end tests.
- Complete threat model, privacy assessment, and accessibility review.

**Release and operations**

- Add AgentBase deployment and promotion configuration.
- Create dashboards, alerts, runbooks, rollback, and support ownership.
- Run controlled adoption and compare results with the discovery baseline.

## Definition of done

An AgentBase workflow is production-ready only when:

- [ ] The business owner accepts the redesigned workflow.
- [ ] Every consequential write requires explicit, recorded approval unless a
      formally approved policy permits automation.
- [ ] The domain service, not the model, enforces business rules and authorization.
- [ ] Agent and existing application paths use the same execution authority.
- [ ] Writes are idempotent or have a documented reconciliation control.
- [ ] End-to-end correlation and audit evidence are available.
- [ ] Evaluation covers happy paths, exceptions, unsafe requests, prompt
      injection, access denial, and dependency failures.
- [ ] Deployment, rollback, support, and incident ownership are tested.
- [ ] Production outcome measures are compared with the original baseline.

## Reference implementation: project provisioning agent

The Project Provisioning Agent is the first workflow delivered with this pattern. It automates workspace and project configuration provisioning. Use it
as a worked example, not as a template to copy literally.

### Component mapping

| Pattern component | Reference implementation | Detail |
| --- | --- | --- |
| AgentBase host | Enterprise AI Host | [Communication: Enterprise AI Host](Provisioning-MCP-App-Communication-Architecture.md#enterprise-ai-host) |
| MCP app / agent adapter | `project-provisioning-mcp` (Agent Runtime) | [Communication: MCP app server](Provisioning-MCP-App-Communication-Architecture.md#provisioning-mcp-app-server) |
| HITL panel | Adaptive Card iframe panel | [HITL PoC](Adaptive-Card-HITL-POC.md) |
| Domain API | Domain Platform API | [Landscape: Domain Platform API](System-Landscape.md#2-domain-platform-api) |
| System of record | Core Backend API and Enterprise Database (`SystemJob`) | [Execution ADR](Provisioning-Agent-Execution-Architecture.md) |
| Job or workflow runtime | Distributed Message Queue (e.g. MassTransit / Service Bus) | [Landscape: messaging and jobs](System-Landscape.md#3-asynchronous-messaging--workers) |
| Existing worker | `ProjectProvisioningConsumer` | [Execution ADR: context](Provisioning-Agent-Execution-Architecture.md#context--problem-statement) |
| Session state | Optional Redis (correlation only) | [Communication: state](Provisioning-MCP-App-Communication-Architecture.md#state-correlation--security-boundaries) |

### Principles in practice

| Principle | How provisioning applies it |
| --- | --- |
| Keep business authority outside the model | Domain Platform API builds the cards and validates; Core creates the job. The MCP app only orchestrates. |
| Use one execution path | Domain Platform API delegates to the existing Core endpoint over HTTP (Option B) instead of publishing its own message. |
| Make consequential actions deterministic | `Action.Execute` on the plan card runs validate, then execute. No free-text confirmation. |
| Design for failure and replay | `Idempotency-Key` lease at Domain Platform API; REST polling by `requestId`; failures are never auto-resubmitted. |
| Preserve user authority | The user's bearer is forwarded to Core; authorization runs in both Domain Platform API and Core. |

### Gaps against the definition of done

> [!WARNING]
> These items are open in the provisioning reference implementation. Track them
> before claiming production readiness.

| Gap | Source |
| --- | --- |
| Core does not deduplicate `Idempotency-Key`; replay protection relies on the Domain Platform API store. | [Execution ADR: idempotency](Provisioning-Agent-Execution-Architecture.md#distributed-idempotency-strategy) |
| Automated end-to-end test (Domain Platform API → Core API → worker → poll) is deferred; sign-off is manual. | [Execution ADR: manual verification](Provisioning-Agent-Execution-Architecture.md#verification-checklist) |
| Accessibility and localization of card strings are not certified. | [HITL PoC: cross-cutting controls](Adaptive-Card-HITL-POC.md#8-cross-cutting-quality-controls) |
| Agent runtime deployment pipeline is proposed, pending automated promotion. | [Communication: deployment strategy](Provisioning-MCP-App-Communication-Architecture.md#prospective-deployment-strategy) |
| No documented phase-level telemetry, evaluation dataset, or outcome baseline. | Not covered in any current document |

## AgentBase inception questions

Resolve these before selecting concrete libraries or deployment topology:

1. Which discovery and invocation protocols does AgentBase require?
2. Does it support MCP Streamable HTTP, A2A callbacks, MCP Apps, or another UI
   extension contract?
3. How does it deliver delegated user identity and resource context?
4. Which callback destinations, iframe origins, and outbound hosts are
   permitted?
5. What durable state, secrets, telemetry, and evaluation services does the
   platform provide?
6. What are its image, release, promotion, rollback, and registration paths?
7. Which accessibility, localization, retention, and client-isolation controls
   are inherited from the platform, and which remain the agent team's duty?
8. What production support boundary exists between the AgentBase platform team,
   the builder team, and the client's system owners?