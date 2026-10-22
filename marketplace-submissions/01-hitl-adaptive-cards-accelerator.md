# AI Marketplace Solution Package: HITL Adaptive Cards Accelerator

> **Catalog Listing:** `HITL Adaptive Cards - Enterprise Agent Governance Accelerator`  
> **Solution Type:** `Accelerator` / `Framework`  
> **Status:** `PILOT` | Ready for Client Deployments & Architecture Workshops  
> **Business Unit:** App Innovation | AI CoE  
> **Author / Submitter:** John Paul Ang (`johnpaul.ang@3cloudsolutions.com`)  
> **Companion Codebase:** [`brownbags/01-adaptive-cards-hitl/`](../brownbags/01-adaptive-cards-hitl/index.html) · [`Adaptive-Card-HITL-POC.md`](../Adaptive-Card-HITL-POC.md)

---

## 1. Executive Summary

Conversational Generative AI provides an intuitive discovery interface, but completely fails when applied to consequential enterprise writes (cloud resource provisioning, financial authorizations, CRM/ERP entity mutation).

The **HITL Adaptive Cards Accelerator** bridges conversational discovery and deterministic enterprise execution. By pairing the **Model Context Protocol (MCP)** with host-rendered **Adaptive Cards (v1.5)**, this accelerator gives delivery teams a production-proven architecture for:
- Replacing unstructured chat prompts with strict, schema-validated interactive review panels.
- Executing soft-validation gates against domain APIs in real-time before writes occur.
- Enforcing zero-privilege escalation through delegated OAuth bearer token pass-through.
- Providing deterministic, auditable human-in-the-loop approvals that meet enterprise compliance standards.

---

## 2. Marketplace Metadata Record

| Metadata Field | Submitted Value |
|---|---|
| **Solution Name** | `HITL Adaptive Cards - Enterprise Agent Governance Accelerator` |
| **Owner Team** | App Innovation / AI CoE |
| **Business Unit** | App Innovation |
| **Solution Type** | Accelerator |
| **Technologies** | Adaptive Cards (v1.5), Model Context Protocol (MCP), Azure OpenAI, JSON-RPC (A2A), TypeScript, REST APIs, OAuth 2.0 |
| **Audience** | AI Engineers, Enterprise Solution Architects, App Innovation Delivery Teams, Product Leads |
| **Readiness Level** | PILOT |
| **Supporting Links** | Repository: [`3cloud-sandbox/agentic-md`](https://github.com/3cloud-sandbox/agentic-md) · Demo: `brownbags/01-adaptive-cards-hitl/index.html` |

---

## 3. The Business Problem Addressed

In enterprise agentic workflows, conversational text interfaces present three fatal failure modes:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   THE CONVERSATIONAL FAILURE TRAP                      │
├──────────────────────────┬───────────────────────┬─────────────────────┤
│   Chat Hallucination     │  Multi-Turn Fatigue   │  Audit & Compliance │
│                          │                       │                     │
│  "Sure, go ahead and     │  Asking a user to     │  Compliance officers│
│  provision it" lacks     │  type 15 parameters   │  cannot sign off on │
│  semantic rigor. LLMs    │  over 10 chat turns   │  unstructured text. │
│  drift on org IDs,       │  causes frustration   │  No immutable, side-│
│  currencies, & limits.   │  and high drop-offs.  │  by-side audit trail│
└──────────────────────────┴───────────────────────┴─────────────────────┘
```

1. **The "Chat Hallucination" Trap:** Free-text prompts like *"Sure, go ahead and provision it"* lack semantic rigor. LLMs cannot be trusted to extract complex multi-parameter payloads (currencies, fiscal periods, organization IDs) without parameter drift or hallucination.
2. **Multi-Turn User Fatigue:** Typing 15 structured parameters across 10 conversational turns leads to user frustration, high drop-off rates, and missed constraints.
3. **Compliance & Audit Deadlock:** Regulated enterprise systems require deterministic evidence review, side-by-side entity validation, and an explicit, tamper-resistant sign-off action before executing consequential writes.

---

## 4. Architectural Pattern: 3-Tier Execution Topology

This accelerator enforces strict boundary separation across three distinct system tiers:

```mermaid
flowchart TD
    subgraph Tier1["Tier 1: Enterprise AI Host"]
        User([Enterprise User]) <--> HostApp["Enterprise AI Host (Port 3000)"]
        HostApp --- HostRenderer["Adaptive Cards Host Renderer (Native)"]
    end

    subgraph Tier2["Tier 2: Agent Runtime & MCP"]
        HostApp <-->|A2A JSON-RPC / MCP Streamable HTTP| MCPAdapter["MCP App Adapter (Port 8080)"]
        HostRenderer -.->|Action.Execute Submit| MCPAdapter
        SessionState[("Redis / State Cache\n(Correlation Triad)")] <--> MCPAdapter
    end

    subgraph Tier3["Tier 3: Core Domain & Backend"]
        MCPAdapter -->|Delegated Bearer Token| DomainAPI["Domain Platform API (Port 5000)"]
        DomainAPI -->|Core POST /provision| CoreBackend["Core Backend API & DB"]
        CoreBackend --> Queue["Distributed Message Queue"]
        Queue --> Worker["Background Provisioning Worker"]
        MCPAdapter -.->|GET /progress Status Polling| DomainAPI
    end
```

### Component Responsibility Matrix

| Layer | Strict Responsibility | Boundary Constraint (Must NOT) |
|---|---|---|
| **Enterprise AI Host** | Owns chat chrome, conversation history, user session context, and native Adaptive Card host rendering. | Must **never** receive downstream database secrets or internal service credentials in UI payloads. |
| **MCP App Adapter** (`project-provisioning-mcp`) | Adapts host protocols (A2A JSON-RPC & MCP Streamable HTTP), correlates session IDs, and proxies client actions. | Must **never** contain authoritative business logic or write directly to databases without domain APIs. |
| **Domain Platform API** | Authoritative source of business rules, validation logic, Adaptive Card JSON schemas, and REST polling status. | Must **never** execute long-running jobs synchronously. |
| **Core Backend & Workers** | Executes transactional database mutations, schema cloning, and entity replication. | Must **never** depend on conversational prompts or agent protocols. |

---

## 5. Core Technical Capabilities

### 5.1 Host-Rendered Adaptive Card Surface
- Uses **Adaptive Cards Schema v1.5** with native host styling.
- Cards are rendered by the host container rather than raw HTML iframes, preserving corporate accessibility, dark/light theme tokens, and input containment.

### 5.2 Two-Stage Validation Gates (Soft vs. Hard Validation)
- **Client-Side Soft Validation:** Real-time form checks (e.g., character lengths, required flags, pattern matching) inside the card before submission.
- **Server-Side Domain Validation:** When the user clicks an action, the payload is verified against the Domain API. If quota limits or naming collisions occur, the card transitions dynamically into an inline warning state without resetting user inputs.

### 5.3 The Correlation Triad (`jobId` / `appId` / `requestId`)
To support asynchronous execution without holding HTTP connections open:
- `jobId`: Tracks the overall conversation task lifecycle on the AI host.
- `appId`: Identifies the mounted interactive UI panel instance.
- `requestId`: GUID generated for each backend transaction, guaranteeing idempotency and end-to-end distributed tracing.

---

## 6. Included Assets in this Repository

| Asset | File Location | Purpose |
|---|---|---|
| **Interactive Demo App** | [`brownbags/01-adaptive-cards-hitl/index.html`](../brownbags/01-adaptive-cards-hitl/index.html) | Live interactive browser app demonstrating intent classification, card rendering, and validation errors. |
| **Demo Application Logic** | [`brownbags/01-adaptive-cards-hitl/app.js`](../brownbags/01-adaptive-cards-hitl/app.js) | Client engine managing conversational state, card templates, and simulated domain APIs. |
| **Adaptive Card Design & CSS** | [`brownbags/01-adaptive-cards-hitl/styles.css`](../brownbags/01-adaptive-cards-hitl/styles.css) | Polished dark-mode enterprise theme with responsive layout and status indicators. |
| **Technical Design & Schema PoC** | [`Adaptive-Card-HITL-POC.md`](../Adaptive-Card-HITL-POC.md) | Architectural specification, JSON payload contracts, and enrollment guide for new agents. |
| **Session Guide & Slide Deck** | [`brownbags/01-adaptive-cards-hitl/TOPIC-1-BROWNBAG-COMPLETE-PACKAGE.md`](../brownbags/01-adaptive-cards-hitl/TOPIC-1-BROWNBAG-COMPLETE-PACKAGE.md) | Complete 45-minute slide-by-slide presenter guide, talking points, and Q&A answers. |
| **Presenter Quick-Start** | [`brownbags/01-adaptive-cards-hitl/README.md`](../brownbags/01-adaptive-cards-hitl/README.md) | Step-by-step instructions for running the live demo during client brownbags or discovery sessions. |

---

## 7. How to Run & Deliver the Demo

### Quick Launch (No Installation Required)
The interactive demo is zero-dependency and runs in any modern browser:
```powershell
# Windows PowerShell
Start-Process "c:\Users\jpang\Dev\agentic-md\brownbags\01-adaptive-cards-hitl\index.html"
```

### 3-Step Demo Script for Client Presentations
1. **Show Conversational Discovery:** Type *"I need to provision a new project workspace for Northwind Traders"* to demonstrate natural language intent routing and entity extraction.
2. **Trigger the HITL Review Card:** Demonstrate the auto-generated Adaptive Card featuring pre-filled parameters, cost center selectors, and itemized entity inventories.
3. **Demonstrate Soft Validation Failure & Recovery:** Intentionally clear a required field or enter an existing duplicate name. Show the card catching the domain constraint inline without dropping conversational state.
4. **Execute Atomic Approval:** Click **"Confirm & Provision"** to demonstrate delegated token pass-through and asynchronous job progress tracking.

---

## 8. Client Engagement Pitch & Target Value

* **Target Engagements:** Azure OpenAI enterprise pilots, Copilot Studio / custom agent implementations, and app modernization projects where AI agents mutate backend records.
* **Client Value Proposition:** *"We don't just build chatbots that hope for the best—we deliver enterprise-governed agentic workflows with deterministic validation, zero privilege escalation, and full auditability."*
