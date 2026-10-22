---
type: spike
status: complete
tags: [project-provisioning, hitl, adaptive-cards, mcp-apps, agent-runtime]
---

# Adaptive Cards HITL PoC — Technical Design Document

> [!NOTE]
> **Parent:** [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md)
> · **Role:** spike establishing the Human-in-the-Loop (HITL) control model. Demonstrates
> *structured evidence review before approval* and *deterministic HITL state machines*.
> The production implementation is detailed in
> [Provisioning MCP App Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md).

| Specification Field | Record Value |
| --- | --- |
| Evaluation Spike | SPIKE-HITL-01 — Rich HITL Controls: Adaptive Cards vs Embedded MCP Apps PoC |
| Parent Feature | FEAT-AGENT-01 — Build Project Provisioning Agent APIs |
| Status | Adaptive Cards pilot complete (V3 validated) · MCP App packaging demonstrated (V4) · Productionized on Agent Runtime Platform (V5 `project-provisioning-mcp`) |
| Target Audience | Enterprise Architecture / AI Engineering / Domain Platform Teams |

## Version Lineage

| Version | Milestone Description | Primary Documentation |
| --- | --- | --- |
| V1 / V2 | Initial feasibility proof-of-concept for structured cards | Early prototype archive |
| V3 | Host-rendered Adaptive Cards pilot in chat micro-frontend | This document (§4–§11) |
| V4 | Same cards packaged within an MCP App container | This document (§14) |
| V5 | Production A2A + iframe service (`project-provisioning-mcp`) | [Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md) |

## 1. Executive Summary

Phase 1 Project Provisioning Agent human-in-the-loop (HITL) requires structured UI controls directly inside the enterprise chat experience: selecting organizational scope, choosing a source template or project, reviewing configuration plans, soft-validating rules, confirming execution, and monitoring real-time job progress. Unstructured free-form chat text alone cannot provide the deterministic verification required for enterprise compliance.

This technical spike evaluated and implemented an end-to-end Adaptive Cards architecture spanning:
- **Domain Platform API:** Serves authoritative Adaptive Card JSON, enforces domain validation rules, executes commands, and formats progress/diagnostics snapshots.
- **Agent Runtime Platform:** Acts as a generic Adaptive Card host (rendering cards, capturing `Action.Execute` events, running background polling loops, and injecting dynamic composer chips).

> [!IMPORTANT]
> **Architectural Recommendation:** Adopt host-rendered Adaptive Cards as the core HITL interaction model for agent workflows. Domain cards remain authored and validated by the Domain Platform API, while host presentation logic is owned by the Agent Runtime Platform. This enables seamless onboarding of additional agent workflows without modifying the host chat container.

## 2. HITL Surface Framing & Control Model

| Workflow Surface | Structured UI Mandated? | Adaptive Card Implementation |
| --- | --- | --- |
| Select Scope / Organization | Yes | Scope selection card (`cardKind: scope`) |
| Select Source Project & Target | Yes | Source selection card (`cardKind: source`) |
| Review Plan & Configuration | Yes | Plan review card + collapsible inventory containers |
| Soft-Validate Prior to Save | Yes | Validate action → plan stay or `validationFailure` card |
| Authorize & Confirm Execution | Yes | Plan `Action.Execute` → validate → execute |
| Active Job Progress Tracking | Yes | Progress card + automated host polling (`cardKind: jobProgress`) |
| Completion & Diagnostics | Yes | Terminal completion card + downloadable findings package |
| Conversational Inquiries | No (Chat + Context) | Dynamic composer prompt chips + sticky `cardKind` state |

**Structured Controls vs Chat:** High-stakes operations (scope pickers, parameter confirmation, execution approvals, and progress monitoring) must be rendered via structured Adaptive Cards. Conversational inquiries and inventory explanations remain in free-form chat, guided by smart composer chips that suggest context-aware prompts based on the active workflow phase.

## 3. Technology Evaluation & Recommendations

| Evaluation Dimension | Host-Rendered Adaptive Cards (Chosen) | Embedded MCP App (V4) |
| --- | --- | --- |
| Host Integration | Renders natively within existing chat micro-frontends | Requires sandboxed iframe and postMessage bridge |
| Control Richness | ChoiceSets, FactSets, Action.Execute, collapsible containers | Full HTML/CSS flexibility |
| Authentication | Inherits ambient host authentication securely | Requires host-to-iframe credential proxying |
| Implementation Effort | Low to Medium (reusable across all agents) | Medium to High (requires bespoke web bundles) |
| Platform Portability | Portable across any host supporting Adaptive Card JSON | Portable across hosts implementing the MCP Apps specification |

## 4. End-to-End Workflow Capabilities

### 4.1 Step Progression

```mermaid
stateDiagram-v2
    [*] --> ScopeSelection: Initialize agent
    ScopeSelection --> SourceSelection: Select organization
    SourceSelection --> PlanReview: Select source project
    PlanReview --> ValidationFailure: Validate returns errors
    ValidationFailure --> PlanReview: User corrects parameters
    PlanReview --> JobExecution: Confirm & execute
    JobExecution --> InFlightProgress: Enqueue SystemJob
    InFlightProgress --> InFlightProgress: Polling (cardPoll)
    InFlightProgress --> TerminalSuccess: Status = Finished
    InFlightProgress --> TerminalFailure: Status = Error
    TerminalSuccess --> [*]
    TerminalFailure --> [*]
```

1. **Scope Selection:** Lists authorized organizations or client portfolios.
2. **Source Selection:** Displays prior-period projects and accepts an optional target scope.
3. **Plan Review:** Renders target project parameters, reporting periods, and itemized entity inventory.
4. **Validation Check:** Executes soft validation against the identical command body used for execution; errors return a non-blocking `validationFailure` card without enqueueing a job.
5. **Execution:** Submits job to backend queue and returns `202 Accepted` with correlation `requestId`.
6. **Progress Polling:** Emits `jobProgress` cards polled periodically until a terminal state is reached.
7. **Completion & Diagnostics:** Displays summary outcomes and enables direct export of diagnostics packages.

### 4.2 Standard Card Kinds

| `cardKind` | Purpose & Behavior |
| --- | --- |
| `scope` | Organizational and portfolio selection pickers. |
| `source` | Source template/project selection and optional target scope inputs. |
| `plan` | Parameter review, fact sets, and execution submit trigger. |
| `validationFailure` | Validation error display; leaves the workflow on the review phase without queueing work. |
| `jobProgress` | Real-time execution progress indicator driving host poll timers. |
| `completion` | Terminal success state with links to target entities and summaries. |
| `jobFailure` | Terminal error card reporting failure categories without exposing internal exceptions. |

## 5. Domain API & Agent Runtime Separation of Concerns

| Capability Layer | Primary Ownership | Excluded Responsibilities |
| --- | --- | --- |
| **Domain Platform API** | Domain rules, entity validation, Adaptive Card JSON schemas, OpenAPI contracts. | Chat chrome, composer chip UI, client poll timers. |
| **Agent Skill Definitions** | Domain vocabulary, prompt chip catalogs, usage instructions, interaction mode. | Card visual layout and transactional execution. |
| **Agent Runtime Host** | Card rendering, Action.Execute event routing, poll timer execution, chip display. | Authoritative domain business rules. |

This separation ensures domain business logic remains fully auditable and centralized within core services, while conversational and user experience patterns can evolve independently on the agent platform.

## 6. Representative Request Shapes & Card Conventions

### Command Body Shape
Soft validation and execution share the exact same payload schema:

```json
{
  "targetProject": {
    "name": "Target FY2026 Project",
    "projectTypeId": 1,
    "reportingPeriodStartDate": "2026-01-01",
    "reportingPeriodEndDate": "2026-12-31",
    "fiscalYear": 2026
  },
  "targetScopeGuid": "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"
}
```

When `targetScopeGuid` is omitted, the source project's parent scope is utilized by default.

### Adaptive Card Metadata Properties

- `Action.Execute` (`data.verb`): Dispatches typed action verbs (e.g., `provisioning.submit`, `provisioning.selectScope`).
- `cardKind`: Stamped by the Domain Platform API to inform the host of the current workflow phase.
- `cardPoll`: Encodes polling intervals and target endpoints for active background jobs.
- `contextHint`: Encapsulates job correlation metadata (e.g., `requestId`, target entity IDs).

## 7. Onboarding Additional Agents via the Adaptive Card Engine

New agent workflows conforming to this phase machine can be enrolled in days without forking or redeploying the chat container:

### Onboarding Checklist
1. **Domain Platform API:**
   - Author Adaptive Card JSON builders conforming to the standard `cardKind` lifecycle.
   - Publish OpenAPI endpoints named with standard substrings (`ScopeCard`, `SourceCard`, `PlanCard`, `validate`, `execute`, `ProgressCard`, `CompletionCard`).
2. **Agent Skill Configuration:**
   - Set `metadata.interactionMode` to `adaptive-card` or `hybrid`.
   - Author the composer prompt catalog with contextual `whenCardKinds` visibility filters.
   - Define domain nouns and restart synonyms in `usageInstructions`.
   - Wire MCP tool definitions to the corresponding domain API operations.
3. **Verification:**
   - Validate full flow: Scope → Source → Plan → Validation → Execution → Progress → Completion.
   - Verify that validation failures return corrective cards without enqueuing backend jobs.

## 8. Cross-Cutting Quality Controls

| Evaluation Dimension | Stance & Mitigation |
| --- | --- |
| **Secrets & Credentials** | Zero bearer tokens stored in card payloads or client scripts; authentication is managed server-side. |
| **Entity Scoping** | Live Domain Platform API endpoints enforce organizational and project-level contributor permissions. |
| **Accessibility (WCAG)** | Host-rendered Adaptive Cards inherit standard host accessibility controls; formal audit required prior to GA. |
| **Localization (i18n)** | Card text definitions are currently English; localization catalogs are managed via Domain Platform API builders. |

## Related Architecture Documents

- [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md) (Parent Pattern)
- [System Landscape & Architecture](System-Landscape.md) (Tier Boundaries)
- [Provisioning MCP App Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md) (Runtime Protocols)
- [Provisioning Agent Execution Architecture](Provisioning-Agent-Execution-Architecture.md) (Backend Execution ADR)