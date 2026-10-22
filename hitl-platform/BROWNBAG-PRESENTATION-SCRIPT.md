# 🎙️ Beyond Chat: Enterprise Human-in-the-Loop (HITL) Agents with Adaptive Cards & MCP
## Complete Verbatim Brownbag Presentation Script & Presenter Guide

> **Session Format:** 35 Minutes Total  
> - **Act I: The Enterprise Problem & Architecture Boundary** (5 mins)  
> - **Act II: The Pain of Traditional Prompting** (6 mins)  
> - **Act III: The Governed Hybrid HITL Flow (Chat + Cards)** (13 mins)  
> - **Act IV: Architecture, PostgreSQL & Protocol Inspector** (6 mins)  
> - **Act V: Summary Scorecard & Q&A Defense** (5 mins)  
>
> **Target Audience:** Enterprise Architects, AI Engineers, Tech Leads, Security & Compliance Officers, Product Managers.  
> **Core Value Proposition:** *Chat is for discovery and inquiry; structured UI is for deterministic execution, validation, and sign-offs.*

---

## 🧭 Visual UI Flow Cheat Sheet for the Presenter

```
┌────────────────────────────────────────────────────────────────────────┐
│  STEP 1: Show Header & Live Scorecard Bar                              │
│  STEP 2: Left Panel -> Click Chip 1 ("Provision project for FY26")     │
│  STEP 3: Left Panel -> Click Chip 2 (Test Error: Year 2024)            │
│  STEP 4: Left Panel -> Click Chip 3 & 4 (Show Confirmation Friction)   │
│  STEP 5: Right Panel -> Ask Gemini in Chat: "List 18 entities in FY25" │
│  STEP 6: Right Panel -> Ask Gemini in Chat: "Why is 2024 restricted?" │
│  STEP 7: Right Panel -> Click "⚡ Launch Governed Provisioning (FY26)"  │
│  STEP 8: Right Panel -> Scope Card -> Select Org -> "Next: Review Plan"│
│  STEP 9: Right Panel -> Plan Card -> Input 2024 -> Soft-Validation Fail│
│  STEP 10: Right Panel -> Inline Fix to 2026 -> Green Card -> Authorize │
│  STEP 11: Right Panel -> REST Polling (12% -> 100%) -> Audit Download  │
│  STEP 12: Top Right -> Open "🔍 Protocol & Audit Inspector" Drawer     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🎬 ACT I: Opening & The Enterprise Dilemma (0:00 – 0:05)

### 🖥️ UI Action
* Open **`http://localhost:3000`** in Google Chrome or Edge in full screen (`F11`).
* Point the cursor to the top header badges:
  - `PostgreSQL Active` (or `InMemory DB Resilient`)
  - `MCP Streamable HTTP`
  - `LLM: google-gemini (AIza...Xd-g)`

### 🗣️ Presenter Script
> *"Good morning / afternoon everyone. Welcome to today’s brownbag: **Beyond Chat: Building Enterprise Human-in-the-Loop Agents with Adaptive Cards and the Model Context Protocol**.*
>
> *Over the past two years, almost every enterprise has built natural language chatbots. For summarizing PDFs, drafting emails, and open-ended Q&A, chat feels magical.*
>
> *However, the moment we ask an AI agent to do something **high-stakes and consequential**—such as provisioning an enterprise financial workspace across 18 legal entities, modifying IAM security roles, or executing database transactions—**unstructured chat completely breaks down**.*
>
> *Why? Because compliance officers, security architects, and auditors cannot accept an LLM inferring permission from vague language like 'Sure, go ahead'. Regulated enterprise systems mandate deterministic evidence review, strict parameter validation, and an unambiguous sign-off before any write operation is committed.*
>
> *Today, on screen, we have a running 3-tier enterprise reference stack designed to compare traditional prompt-based responses against governed Human-in-the-Loop Adaptive Cards."*

### 💡 Technical Interjection #1: The 3-Tier Enterprise Boundary
> *"Before we type our first message, notice how our infrastructure is partitioned:  
> - **Tier 1 (Port 3000): Host Micro-Frontend.** Owns the chat chrome and Adaptive Card rendering engine.  
> - **Tier 2 (Port 8080): MCP App Host (`project-provisioning-mcp`).** Speaks the Model Context Protocol over Streamable HTTP and correlates distributed session state.  
> - **Tier 3 (Port 5000): Domain Platform API & PostgreSQL.** Authoritative owner of business rules, validation schemas, and immutable audit ledgers.  
> Crucially, **Tier 1 never receives downstream database secrets or super-admin connection strings**—all permissions flow via delegated OAuth bearer token pass-through."*

---

## 🎬 ACT II: The Pain of Traditional Prompting (0:05 – 0:11)

### 🖥️ UI Action
* Focus on the **Left Column** (`Unstructured Prompt-Based Chat`).
* Click Prompt Chip **`1. "Provision project for FY26"`**.

### 🗣️ Presenter Script
> *"Let’s look at how most teams attempt this today: pure conversational prompting.*
>
> *The user types: 'Provision project for FY26'. Watch what the LLM does..."*

### 🖥️ UI Observation
* The bot prints a multi-paragraph interrogation:
  1. *Target Organization Unit Code (Options: '894-GL' for US-East, '412-EM' for EMEA, or '730-AP' for APAC)?*
  2. *Source Template Code (e.g., 'PRJ-2025-BASE')?*
  3. *Target Fiscal Year?*
* Point to the red **Friction Point** callout:  
  `⚡ Friction Point: User is forced to recall or copy-paste cryptic organization codes from memory.`
* Point up to the **Scorecard**: `Prompt Keystrokes: 26 chars | Turns: 1 turn`.

### 🗣️ Presenter Script
> *"Notice the user experience: The user is greeted by a wall of text. They are forced to recall or copy-paste cryptic internal codes like '894-GL'. If they are on a mobile device or under time pressure, this cognitive load causes immediate drop-off.*
>
> *Now, let’s see what happens when a domain business rule fails."*

### 🖥️ UI Action
* Click Prompt Chip **`2. "US-East, template BASE, 2024" (Test Error)`**.

### 🗣️ Presenter Script
> *"The user types in the parameters, but inputs fiscal year 2024. In our enterprise domain, 2024 is an archived historical fiscal period governed by SOX-404 compliance.*
>
> *Notice how the bot reacts: It rejects the input with rule `VAL-PRV-204`. But look at what it demands:*  
> **'Please re-type your entire configuration with a target year of 2026 or later, and explicitly specify whether you want GAAP or IFRS...'**
>
> *Because chat is an append-only stream of text, you cannot edit previous messages. If parameter #12 is wrong, you have to re-type the whole prompt. Look at our scorecard: keystrokes have spiked past 140 characters!"*

### 🖥️ UI Action
* Click Prompt Chip **`3. "Correct year to 2026"`**, then click **`4. "I AUTHORIZE PROVISIONING PRJ-FY26"`**.

### 🗣️ Presenter Script
> *"Finally, the user corrects the year, and the bot asks for confirmation. But notice how brittle this is:  
> The bot requires: 'Please type I AUTHORIZE PROVISIONING PRJ-FY26 exactly as written to proceed.'  
> If the user has a typo, extra whitespace, or autocorrect error, the whole cycle fails.  
> And worse: When an external auditor asks, 'Where is the cryptographic proof that user Jane Smith reviewed and authorized this exact ledger plan?', what do you show them? A messy text transcript? Compliance officers will immediately fail the audit."*

---

## 🎬 ACT III: The Governed Hybrid HITL Flow (Chat + Cards) (0:11 – 0:24)

### 🖥️ UI Action
* Direct the audience’s attention to the **Right Column** (`Governed HITL Control Surface`).
* Point out the two integrated tiers:
  - **Upper Section:** The mounted Adaptive Card execution surface.
  - **Lower Section:** The interactive Copilot Chat thread powered by live **Gemini 3.5 Flash**.

### 🗣️ Presenter Script
> *"Now let’s look at the Human-in-the-Loop pattern. A common misconception is that HITL means replacing chat with rigid forms. It doesn't!  
> We strongly advocate for a **Hybrid Interaction Surface**:  
> **Chat for discovery, inquiry, and lists; structured Adaptive Cards for deterministic execution and sign-off.**  
>
> *Watch this: while I’m planning my project, I don't need to leave the conversation to read external documentation. I can ask questions directly in the chat below."*

---

### Step 1: Conversational Discovery & Inquiry (The Chat Half)

### 🖥️ UI Action
* In the lower HITL chat, click inquiry chip: **`📋 List 18 entities in FY25 template`**.

### 🗣️ Presenter Script
> *"I ask: 'List the 18 entities in the FY25 template'.  
> Watch how Gemini 3.5 Flash queries our domain knowledge base and immediately returns the itemized breakdown:  
> - 8 Regional Operating Units  
> - 4 Tax Holding Subsidiaries  
> - 4 Shared Services Hubs  
> - 2 Consolidation Elimination Ledgers  
>
> *Now let's ask why historical years are restricted."*

### 🖥️ UI Action
* Click inquiry chip: **`❓ Why is fiscal year 2024 restricted?`** (or click `⚖️ What is rule BUD-04?`).

### 🗣️ Presenter Script
> *"Gemini explains the regulatory context: Rule `VAL-PRV-204` enforces SOX-404 financial compliance because historical fiscal ledgers are sealed against new workspace creations.*
>
> *Notice the key advantage: **The user gets full conversational flexibility to understand the domain**, but when it comes time to execute, we don't ask them to type 18 fields. We transition to the structured card!"*

---

### Step 2: Mounting the Scope Selection Card via MCP Tool Call

### 🖥️ UI Action
* Click the button: **`⚡ Launch Governed Provisioning (FY26)`** (or prompt chip `⚡ Provision Project for FY26`).

### 🖥️ UI Observation
* 1. The **Scope Selection Adaptive Card** mounts cleanly in the top container.
* 2. An automated synchronization event appears in the chat thread below:  
  `📋 [Copilot Action] Scope Selection Adaptive Card mounted above.`

### 🗣️ Presenter Script
> *"The moment intent to provision is triggered, our LLM doesn't ask 10 questions. It invokes an **MCP Streamable HTTP tool** called `get_scope_card`.*
>
> *Instantly, our Host Micro-Frontend compiles and mounts a **governed Microsoft Adaptive Card** directly inside the experience."*

### 💡 Technical Interjection #2: Why Host-Rendered Adaptive Cards (v1.5)?
> *"Why did we choose Adaptive Cards over embedding custom React IFrames?  
> 1. **Zero Bundle Bloat:** The Domain API emits pure, lightweight declarative JSON schemas. No megabytes of JavaScript frameworks or bundler dependencies over the network.  
> 2. **Native Host Styling & WCAG Accessibility:** The host container compiles the JSON into native HTML elements that inherit the host's CSS theme tokens, high-contrast dark mode, and screen-reader accessibility out of the box.  
> 3. **Ambient Security:** The card runs within the ambient security context of the host—eliminating `postMessage` attack vectors or iframe credential proxying."*

---

### Step 3: Selection & Plan Review

### 🖥️ UI Action
* Point out the dropdowns on the card:
  - **Target Organization Unit:** `Global Operations (US-East) — Code: 894-GL`
  - **Source Template / Baseline:** `FY25 Strategic Expansion Template (18 Entities · Standard GAAP v4)`
* Select `Global Operations (US-East)`.
* Click **`Next: Review Plan & Constraints →`**.

### 🖥️ UI Observation
* 1. The card transitions to **`📋 Review Project Configuration Plan`**.
* 2. The lower chat logs an event:  
  `🏢 [HITL Action] Scope selected: Global Operations (US-East)... Plan Review card mounted.`

### 🗣️ Presenter Script
> *"Notice the user experience difference: No typing cryptic IDs. Validated dropdowns populated directly from our PostgreSQL database. Keystrokes required: **Zero**.*
>
> *When I click 'Next', the card emits a strongly typed `Action.Execute` payload to our MCP adapter, which asks the Domain Platform API to generate the plan review card. Notice how the chat thread below records the state transition in real-time."*

---

### Step 4: The Soft-Validation Teaching Moment

### 🖥️ UI Action
* On the Plan Review card, change the `Target Fiscal Year` field to **`2024`**.
* Click **`🔍 Soft-Validate Inputs`** (or click the quick-test chip `💥 Test Period Overlap (2024)`).

### 🖥️ UI Observation
* 1. A vibrant yellow **`⚠️ Validation Policy Failure`** banner replaces the plan, displaying:  
  `Rule Violation: VAL-PRV-204 (Closed Historical Period)`  
  `Fiscal year '2024' conflicts with closed historical financial ledger...`
* 2. The lower chat logs:  
  `⚠️ [Validation Event] Rule VAL-PRV-204 triggered for year '2024'. Inline error card presented.`

### 🗣️ Presenter Script
> *"This is the single most important architectural teaching moment of the session:*
>
> *Notice what happened when I tested year 2024:  
> 1. The Domain API executed a **dry-run soft validation** using the exact same rule engine that runs during execution.  
> 2. It returned an HTTP `422 Unprocessable Entity` with a structured `validationFailure` card.  
> 3. **Zero database rows were written.**  
> 4. And look at the UX: The conversation did NOT abort. I don't have to re-type 6 parameters. The card gives me inline input fields with precise remediation guidance right where the error occurred.*
>
> *Let's fix it: I type `2026` and click **Re-Validate & Return to Plan**."*

### 🖥️ UI Action
* Change the year to **`2026`** and click **`🔄 Re-Validate & Return to Plan`**.
* The card flips to a green banner: **`✅ Pre-flight Validation Passed`**.

---

### Step 5: Atomic Authorization & Background REST Polling

### 🖥️ UI Action
* Click **`🛡️ Authorize & Execute Provisioning`**.

### 🖥️ UI Observation
* 1. The card transitions to **`⚙️ Provisioning in Progress`**.
* 2. Progress advances automatically:
  - `12%`: *Allocating PostgreSQL multi-tenant schema partitions*
  - `42%`: *Cloning 18 legal entity balance sheets & GL ledgers*
  - `78%`: *Configuring Entra ID security scopes & audit telemetry*
  - `100%`: *🎉 Provisioning Completed Successfully*
* 3. The lower chat logs:  
  `🛡️ [HITL Action] Execution authorized! SystemJob published to queue with Request ID: req-XXXXX.`  
  `🎉 [Provisioning Finished] All 18 legal entities active in PostgreSQL.`

### 🗣️ Presenter Script
> *"Now that the plan is validated, I click 'Authorize & Execute Provisioning'.*
>
> *Unlike clicking 'Yes' in chat, this button click emits a cryptographically verifiable `Action.Execute` payload with an `Idempotency-Key` header.*
>
> *The Domain Platform API immediately responds with HTTP `202 Accepted` and issues a unique tracking `requestId`.*
>
> *Watch the card advance through its REST polling loop until all 18 legal entity database partitions are confirmed healthy in PostgreSQL."*

### 💡 Technical Interjection #3: Why REST Polling over WebSockets?
> *"Why does the agent adapter poll REST endpoints rather than holding open heavy WebSockets?  
> In modern enterprise cloud architectures (AWS ECS, Azure Container Apps, Kubernetes), agent runtimes scale horizontally and restart frequently.  
> Stateful WebSockets require sticky load balancers and complex connection draining. Lightweight REST status polling against a cached endpoint is stateless, cloud-native, and immune to container restarts."*

---

### Step 6: Completion & Downloadable Audit Package

### 🖥️ UI Action
* Click the button: **`📦 Download Audit Package (.json)`**.
* Browser downloads `diagnostics-req-XXXXX.json`.

### 🗣️ Presenter Script
> *"At completion, the user can click 'Download Audit Package'. This JSON file contains the complete tamper-evident audit record: the initiating user identity, the exact plan reviewed, the soft-validation checksum, and the execution timestamps—everything an internal auditor needs."*

---

## 🎬 ACT IV: The Architecture & PostgreSQL Inspector (0:24 – 0:30)

### 🖥️ UI Action
* Click the top-right button: **`🔍 Protocol & Audit Inspector`**.
* The dark drawer slides in smoothly from the right.

### 🗣️ Presenter Script
> *"Let’s open the hood and see the distributed systems engineering that powers this."*

### 1. The Distributed Correlation Triad
### 🖥️ UI Action
* Point to the **Correlation Triad box** in the inspector:
  - `jobId`: e.g. `job-78072`
  - `appId`: `app-hitl-01`
  - `requestId`: e.g. `req-2L42KBI`

### 🗣️ Presenter Script
> *"To maintain state across the Enterprise AI Host, the MCP Adapter, and the Database without passing super-admin credentials, we use the **Distributed Correlation Triad**:  
> 1. `jobId`: The conversational session managed by the host.  
> 2. `appId`: The instance identifier of the mounted card surface.  
> 3. `requestId`: The durable, immutable job GUID generated by PostgreSQL.*
>
> *This triad is stored in distributed cache with short TTL leases, giving us end-to-end traceability across microservices."*

---

### 2. Live PostgreSQL Audit Trail
### 🖥️ UI Action
* Point to the table under **`Live PostgreSQL Audit Trail (audit_logs table)`**.
* Click **`🔄 Refresh DB`**.

### 🗣️ Presenter Script
> *"Notice this table: these are real, live records queried directly from our PostgreSQL database's `audit_logs` table:  
> - `GENERATE_SCOPE_CARD` with HTTP `200`  
> - `SOFT_VALIDATION_FAILED` with HTTP `422`  
> - `PLAN_VALIDATED` with HTTP `200`  
> - `EXECUTE_PROVISIONING_AUTHORIZED` with HTTP `202`  
> Every transition in the state machine is logged with actor ID, IP address, and payload parameters. This is what transforms an AI experiment into production-grade enterprise software."*

---

## 🎬 ACT V: Summary Scorecard & Q&A Defense (0:30 – 0:35)

### 🖥️ UI Action
* Close the inspector.
* Point to the **Live User-Friendliness Scorecard** bar across the top.

### 🗣️ Presenter Script
> *"To wrap up, let's look at the numbers on our live scorecard:  
> - **Keystrokes:** 226 manual characters in prompt mode vs **0 characters** in HITL mode.  
> - **Interaction Turns:** 6 frustrating conversational turns vs **2 structured clicks**.  
> - **Error Recovery:** Manually retyping a paragraph vs **instant inline field correction**.  
> - **Compliance:** Ambiguous conversational consent vs **100% deterministic, audit-ready PostgreSQL records**.  
>  
> *The conclusion is clear: **Chat is for discovery; structured UI is for execution.** By combining the Model Context Protocol with host-rendered Adaptive Cards, we bridge the gap between AI agility and enterprise governance.*
>  
> *Thank you everyone, and I'd love to open the floor for any questions!"*

---

## 🛡️ Audience Q&A Defense Sheet (Presenter Cheat Sheet)

### Q1: "What prevents the agent from doing something unauthorized?"
> **Answer:** *"The architecture uses **Delegated Token Pass-Through**. The agent does not run as a super-admin service principal. The user's Entra ID bearer token is forwarded verbatim to the Domain Platform API. If an unauthorized user attempts an action, the backend immediately throws an HTTP `403 FORBIDDEN`."*

### Q2: "Can Adaptive Cards work on Microsoft Teams, Slack, or mobile apps?"
> **Answer:** *"Yes! Adaptive Cards is an open Microsoft specification (`adaptivecards.io`). The identical declarative JSON generated by our Domain API can be rendered natively in Microsoft Teams, Webex, iOS, Android, and Flutter without changing a single line of backend logic."*

### Q3: "What if the user clicks Execute twice during network latency?"
> **Answer:** *"Every card action includes an `Idempotency-Key` header with correlation GUIDs. The Domain API caches the key with a distributed Redis lease; a second click returns the existing `202 Accepted` and tracking `requestId` without spawning duplicate background jobs."*
