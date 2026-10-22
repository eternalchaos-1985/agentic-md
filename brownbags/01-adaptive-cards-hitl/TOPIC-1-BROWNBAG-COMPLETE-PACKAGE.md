# Brownbag Session 1: Complete Portable Package
## Beyond Chat — Building Enterprise Human-in-the-Loop (HITL) Agents with Adaptive Cards & MCP

> **Note for Transfer:** This document is self-contained. You can copy this file (and the companion [`TEST-APP-BUILD-INSTRUCTIONS.md`](TEST-APP-BUILD-INSTRUCTIONS.md)) directly to your work machine for presentation delivery and architecture review.

---

## 📋 Executive Overview

* **Title:** Beyond Chat — Building Enterprise Human-in-the-Loop (HITL) Agents with Adaptive Cards & Model Context Protocol (MCP)
* **Format:** 35–45 minute technical brownbag (15 min architecture presentation, 15 min live demonstration, 10 min discussion & Q&A)
* **Audience:** AI Engineers, Solution Architects, Frontend Engineers, Tech Leads, Product Managers
* **Core Value Proposition:** Transitioning conversational AI from toy chatbots to compliant, audit-ready enterprise operators by pairing free-form conversational discovery with deterministic host-rendered Adaptive Cards.

---

## 🎯 The Enterprise Problem Statement

1. **The "Chat Hallucination" Trap:** Free-text prompts like *"Sure, go ahead and provision it"* lack semantic rigor. LLMs cannot be trusted to extract complex parameters (multi-currency ledgers, organization IDs, fiscal constraints) without error.
2. **Multi-Turn User Fatigue:** Typing 15 structured parameters across 10 conversational turns leads to user frustration and drop-off.
3. **Compliance & Audit Deadlock:** Regulated enterprise systems require deterministic evidence review and an explicit sign-off action before executing consequential writes.

---

## 🏛️ The 3-Tier Architecture Pattern

```mermaid
flowchart LR
    User[Enterprise User] --> Host[Enterprise AI Host (Port 3000)]
    Host -->|A2A JSON-RPC / MCP Streamable HTTP| Adapter[MCP App Adapter (Port 8080)]
    Host -->|Mounts Native Card| Panel[Adaptive Card Panel]
    Panel -->|Action.Execute| Adapter
    Adapter -->|Delegated Bearer Token| DomainAPI[Domain Platform API (Port 5000)]
    DomainAPI -->|Core POST /provision| CoreBackend[Core Backend API & DB]
    CoreBackend --> Queue[Distributed Message Queue]
    Queue --> Worker[Background Provisioning Worker]
    Adapter -->|REST Polling GET /progress| DomainAPI
```

### Component Responsibility Matrix

| Layer | Responsibility | Must NOT |
|---|---|---|
| **Enterprise AI Host** | Owns chat chrome, conversation history, user entry points, and Adaptive Card rendering container. | Receive downstream database secrets or internal credentials. |
| **MCP App Adapter** (`project-provisioning-mcp`) | Adapts host protocols (A2A & MCP Streamable HTTP), correlates session IDs, and proxies client actions. | Contain authoritative business rules or write directly to databases. |
| **Domain Platform API** | Authoritative source of business rules, validation logic, Adaptive Card JSON schemas, and REST polling status. | Execute long-running jobs synchronously. |
| **Core Backend & Workers** | Executes database transactions, schema cloning, and entity replication. | Depend on conversational or agent protocols. |

---

## 📑 Slide Deck Outline & Presenter Script

### Slide 1: Title & Abstract
* **Headline:** Beyond Chat: Deterministic Agent Governance in the Enterprise
* **Speaker Script:** *"Welcome everyone. Today we are talking about why conversational agents often fail the moment they meet enterprise compliance, and how we solved this by combining the Model Context Protocol with host-rendered Adaptive Cards to create a true Human-in-the-Loop experience."*

### Slide 2: The Fallacy of "Chatting with your Database"
* **Headline:** Why Free-Text Fails for High-Stakes Operations
* **Talking Points:**
  - Ambiguous consent: LLMs inferring permission from vague language.
  - Lack of type-safety: Missing parameter schemas.
  - Audit failure: Compliance officers cannot verify unstructured prompt responses.
* **Speaker Script:** *"If an agent provisions an entire enterprise workspace with 18 business units, a simple 'Do you confirm? Yes/No' prompt is not enough. We need deterministic validation before writes occur."*

### Slide 3: The Hybrid Interaction Model
* **Headline:** Chat for Discovery, Structured UI for Execution
* **Talking Points:**
  - **Conversational Chat:** Natural language intent, policy inquiries, smart suggestion chips.
  - **Adaptive Cards (HITL Surface):** Organization pickers, itemized entity inventories, soft-validation failure states, and atomic `Action.Execute` approvals.

### Slide 4: Technology Choice: Host-Rendered Cards vs Embedded IFrames
* **Headline:** Why Adaptive Cards Won the Spike
* **Key Takeaway:**
  - *Embedded IFrames:* Require bespoke React/Angular bundles, complex `postMessage` security bridges, and custom styling.
  - *Adaptive Cards:* Pure declarative JSON output from the Domain API. The host renders it natively using existing theme tokens, WCAG accessibility, and ambient authentication.

### Slide 5: The Lifecycle State Machine
```text
[Scope Selection] ──> [Source Template] ──> [Plan Review] ──> [Soft-Validation] ──> [Authorize & Execute] ──> [REST Polling] ──> [Terminal Success]
```
* **Speaker Script:** *"Notice how transitions occur: only through validated tool output, an explicit user button click, or a durable backend job state change."*

### Slide 6: Soft-Validation vs Hard Commits
* **Headline:** Fail Fast Without Re-prompting
* **Talking Points:**
  - Soft-validation runs the identical command payload as execution, but in dry-run mode.
  - Validation failures emit a non-blocking `validationFailure` card with inline error descriptions, letting the user fix inputs without restarting the conversation.

### Slide 7: The Distributed Correlation Triad
* **Headline:** Unifying Distributed State Without Passing Secrets
* **The Triad:**
  - `jobId`: Conversation task ID assigned by Enterprise AI Host.
  - `appId`: Mounted UI panel / iframe instance.
  - `requestId`: Durable job GUID issued by the Core database queue.
* **Speaker Script:** *"This correlation triad is stored in distributed cache (Redis) with TTL leases, enabling seamless multi-device continuity and audit traceability."*

---

## 💻 Live Demo Execution Guide

Follow these exact steps when presenting the live demo (using either the standalone simulation app or the 3-tier test app):

1. **Step 1: Initiation via Natural Language**
   - Click the prompt chip: `⚡ Provision Project for FY26`.
   - *Explain:* The agent dispatches an intent to the MCP adapter, which fetches a structured **Scope Selection** card from the Domain API.
2. **Step 2: Scope & Template Selection**
   - Select Organization: `Global Operations (US-East)`. Click `Next`.
   - Select Template: `FY25 Strategic Expansion Template`. Click `Generate Plan`.
3. **Step 3: Trigger Soft-Validation Failure (The Key Teaching Moment)**
   - Click `💥 Test Validation Failure` (or input fiscal year `2024`).
   - *Explain:* The Domain API runs rule `VAL-PRV-204` (historical period overlap). Notice how a yellow `validationFailure` banner appears with inline error guidance. No database rows were created.
4. **Step 4: Fix & Authorize**
   - Correct the year to `2026`. Click `Re-validate` (green badge appears).
   - Click `🛡️ Authorize & Execute Provisioning`.
   - *Explain:* The button click emits a strongly typed `Action.Execute` payload.
5. **Step 5: Background Progress Polling**
   - Observe the card transition to `jobProgress`.
   - *Explain:* The agent doesn't hold open heavy WebSockets or listen to internal message queues. The adapter polls the Domain API REST endpoint every 1.5 seconds.
6. **Step 6: Completion & Diagnostics**
   - Show the terminal green completion card.
   - Click `Download Diagnostics Package (.json)` to show the audit trail.

---

## ❓ Frequently Asked Questions (Audience Q&A Prep)

### Q: "What prevents an agent from executing actions the user isn't allowed to do?"
**Answer:** The architecture enforces **Delegated Token Pass-Through**. The agent runtime does not use an elevated service principal or super-admin connection string. The user's Entra ID bearer token is forwarded verbatim to the Domain Platform API and Core Backend API. If the user is a `Viewer`, the backend immediately issues an HTTP `403 ACCESS_DENIED`.

### Q: "Why REST status polling instead of WebSockets in the agent?"
**Answer:** Cloud-hosted agent containers (Kubernetes / serverless containers) scale horizontally. Stateful WebSockets require sticky sessions, complex connection draining during deployments, and heavy connection pools. REST status polling against a cached status endpoint is lightweight, resilient to restarts, and cloud-native.

### Q: "What if the user clicks Execute twice during high latency?"
**Answer:** Every execution command generates an `Idempotency-Key` header. The Domain API caches the key with a distributed lease. Duplicate submissions return the existing `202 Accepted` and tracking `requestId` without enqueuing a second background job.

---

## 🛠️ Companion Build Instructions

To build and run the 3-tier runnable test app locally on your work machine, refer to:
👉 **[`TEST-APP-BUILD-INSTRUCTIONS.md`](TEST-APP-BUILD-INSTRUCTIONS.md)**
