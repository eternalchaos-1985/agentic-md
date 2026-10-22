---
type: adr
status: accepted
tags: [project-provisioning, domain-platform-api, core-backend-api, messaging, idempotency]
---

# Project Provisioning Execution Architecture

> [!NOTE]
> **Parent:** [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md)
> · **Role:** Architecture Decision Record (ADR) defining the single execution path,
> idempotency lease, and asynchronous status polling contracts.
> Runtime context: [Provisioning MCP App Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md).

**Decision Status:** Accepted — Option B (HTTP Delegate to Core Backend API)

## Context & Problem Statement

The Domain Platform API exposes an agent-facing contract that initiates project provisioning workflows. In the existing enterprise web application, project and workspace provisioning is managed by a single backend execution pipeline:

1. `ProjectController.ProvisionAsync` creates an asynchronous `SystemJob` row (type `ProvisionProject`, status `New`), publishes a `ProvisionProjectMessage` to the message queue, and returns `202 Accepted` with `{ requestId }`.
2. A background worker (`ProjectProvisioningConsumer`) consumes the message, establishes execution context from the message header, and runs the step execution pipeline.
3. Live status is pushed to the web frontend via SignalR WebSockets.

The Domain Platform API does not configure direct queue consumer workers. Project provisioning processing is long-running and must not run synchronously in the Domain Platform API, nor should the business execution pipeline be duplicated there.

## Architectural Decision

> [!IMPORTANT]
> A distributed message queue executes the background job. WebSockets notify the browser web application only. Conversational agents observe job completion strictly by polling REST status endpoints—never by subscribing directly to internal message queues or WebSockets.

The Domain Platform API delegates provisioning execution over HTTP to the existing Core Backend API endpoint (**Option B**):

1. `POST /api/v1/projects/{projectId}/provisioning/execute` on the Domain Platform API validates request parameters, authorizes user permissions on the target scope, verifies organizational alignment, and calls `POST /api/v1/projects/{id}/provision` on the Core Backend API forwarding the caller's delegated bearer token.
2. The Domain Platform API returns `202 Accepted` containing the `requestId` issued by the Core Backend API—ensuring a unified tracking ID across both conversational agents and standard web interfaces.
3. The Domain Platform API contains zero business execution step logic, zero database job creation queries, and zero duplicate command validation.

## Evaluated Alternatives

| Option | Architecture Strategy | Evaluation & Decision |
| --- | --- | --- |
| **Option A** | Direct Message Queue Publication from Domain Platform API | **Rejected:** Requires transport credentials, queue bindings, and worker configuration in the API container; creates multiple competing submission paths and risks schema drift. |
| **Option B** | **HTTP Delegation to Core Backend API** | **Chosen:** Enforces a single canonical execution path; guarantees 100% functional parity between agents and web UI; eliminates message bus configuration in the API layer. |
| **Option C** | Shared In-Process Job Submission Library | **Deferred:** Avoids network hop but still requires queue configuration; serves as a prospective optimization if internal network policies prevent HTTP delegation. |

## Security Implications & Defense-in-Depth

### 1. Transparent Token Propagation
The caller's delegated OAuth bearer token is forwarded verbatim from the Domain Platform API to the Core Backend API. The Core Backend API validates and re-authorizes the request against the authentic user context. Elevated service principals are never utilized for job creation, ensuring an agent cannot exceed the human user's native entitlements.

### 2. Dual Authorization Enforcement
Authorization is strictly evaluated at both trust boundaries:
- The **Domain Platform API** enforces resource-level authorization filters (e.g., verifying `Contributor` role on both source and target scopes; non-authorized access yields `403 ACCESS_DENIED`).
- The **Core Backend API** independently verifies entity permissions using its native security filters. A defect in one layer cannot breach the other.

### 3. Antiforgery / CSRF Boundary Isolation
Cross-Site Request Forgery (CSRF) protection is scoped specifically to cookie-authenticated browser requests:
- The browser web application authenticates via cookies and is mandated to transmit antiforgery tokens (`X-XSRF-TOKEN`).
- The Domain Platform API authenticates purely via OAuth bearer tokens without cookies.
- Core endpoints validate antiforgery tokens only when the incoming request is cookie-authenticated; bearer-authenticated machine requests bypass antiforgery verification safely without weakening browser defenses.

### 4. Injection and SSRF Defense
Core Backend API base addresses are sourced from immutable server configuration. Callers can only supply validated, strongly-typed route identifiers (integers and UUIDs).

## Asynchronous Job Feedback & REST Polling Contract

The background worker executes the pipeline and records state transitions in the persistent database `SystemJob` record.

### Polling Mechanism
Agents poll `GET /api/v1/projects/{projectId}/provisioning/jobs/{requestId}` at intervals between 2 and 5 seconds.
- `projectId` may reference either the source template/project or the newly created target project.
- Access is verified against route identifiers on each poll (`403 ACCESS_DENIED` for unauthorized users; `404 RESOURCE_NOT_FOUND` for invalid request IDs).

### Terminal Status Handling

| Terminal Status | System State | Agent Action |
| --- | --- | --- |
| `finishedSuccessfully` | `targetProjectId` contains the identifier of the created project. | Display success card with link to new target project. |
| `partialSuccess` | `isPartialSuccess` is true; job created the project but flagged non-blocking rule gaps. | Display partial success card and offer diagnostics download. |
| `finishedWithError` | `errorCode` is `PROVISIONING_FAILED`; `retryable` is false. | Inform user of failure; direct user to application logs; do not blindly resubmit. |

## Distributed Idempotency Strategy

To protect against duplicate project creation from network timeouts or aggressive client retries:
1. State mutation requests require an `Idempotency-Key` HTTP header.
2. The Domain Platform API takes a distributed lock/lease on `provisioning:{sourceProjectId}:{targetScopeId}:{Idempotency-Key}`.
3. If an execution request with the identical key is in flight or completed, the server immediately returns the cached `202 Accepted` response with the original `requestId` without triggering duplicate execution.

## Verification Checklist

1. Acquire delegated bearer token for a user with contributor permissions.
2. Submit `POST /api/v1/projects/{projectId}/provisioning/execute` with target parameters and unique `Idempotency-Key`.
3. Verify `202 Accepted` with assigned `requestId`.
4. Poll status endpoint until terminal state is reached.
5. Replay identical request with identical `Idempotency-Key` and verify original `requestId` is returned with zero duplicate records created.
6. Submit request with unauthorized credentials and verify `403 ACCESS_DENIED`.

## Related Documents

- [AgentBase Client Workflow-to-Agent](AgentBase%20Client%20Workflow-to-Agent.md) (Parent Pattern)
- [System Landscape & Architecture](System-Landscape.md) (Tier Definitions)
- [Provisioning MCP App Communication Architecture](Provisioning-MCP-App-Communication-Architecture.md) (Runtime Protocols)
- [Adaptive Cards HITL PoC](Adaptive-Card-HITL-POC.md) (Control Surfaces)
