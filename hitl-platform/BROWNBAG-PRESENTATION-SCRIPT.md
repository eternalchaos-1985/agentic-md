# 🎙️ Brownbag Presentation Script: Beyond Chat
## Human-in-the-Loop (HITL) Adaptive Cards with Model Context Protocol (MCP)

> **Format:** 30–35 Minutes Total  
> - **Act I: The Enterprise Problem & UI Framing** (5 mins)  
> - **Act II: The Pain of Traditional Prompting** (6 mins)  
> - **Act III: The Governed HITL Adaptive Cards Flow** (12 mins)  
> - **Act IV: Architecture, PostgreSQL & Protocol Inspector** (7 mins)  
> - **Act V: Q&A & Technical Defense** (5 mins)  

---

## 🧭 Visual Cheat Sheet for the Presenter

```
┌────────────────────────────────────────────────────────────────────────┐
│  STEP 1: Show Header & Live Scorecard Bar                              │
│  STEP 2: Left Panel -> Click Chip 1 ("Provision project for FY26")     │
│  STEP 3: Left Panel -> Click Chip 2 (Test Error: Year 2024)            │
│  STEP 4: Left Panel -> Click Chip 3 & 4 (Show Confirmation Friction)   │
│  STEP 5: Right Panel -> Click "⚡ Launch Governed Provisioning (FY26)"  │
│  STEP 6: Right Panel -> Select Org & Source -> "Next: Review Plan"     │
│  STEP 7: Right Panel -> Input 2024 -> Soft-Validation Error Banner    │
│  STEP 8: Right Panel -> Fix to 2026 -> Green Validation -> Authorize   │
│  STEP 9: Right Panel -> REST Polling (12% -> 100%) -> Audit Download   │
│  STEP 10: Top Right -> Open "🔍 Protocol & Audit Inspector" Drawer     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🎬 ACT I: Opening & The Enterprise Dilemma (0:00 – 0:05)

### 🖥️ UI Action
* Have **`http://localhost:3000`** open in full screen (F11).
* Point the laser pointer / cursor at the top header badges:
  - `PostgreSQL Active` (or `InMemory DB Resilient`)
  - `MCP Streamable HTTP`
  - `LLM: google-gemini (AIza...Xd-g)`

### 🗣️ Speaker Script
> *"Good morning / afternoon everyone. Welcome to our session: **Beyond Chat: Building Enterprise Human-in-the-Loop Agents with Adaptive Cards and Model Context Protocol**.*
>
> *Over the last two years, every enterprise has built conversational chatbots. For Q&A, drafting emails, and summarizing documents, natural language chat is magical.*
>
> *However, the moment we ask an AI agent to do something **high-stakes and consequential**—like provisioning a multi-million-dollar financial workspace, creating database schemas across 18 legal entities, or modifying IAM roles—**unstructured chat completely fails**.*
>
> *Why? Because compliance officers, security architects, and auditors cannot accept an LLM saying 'I think the user meant to confirm'. Regulated systems require deterministic evidence review, strict parameter validation, and an unambiguous sign-off before a write occurs.*
>
> *Today, on screen, we have a live 3-tier enterprise stack built specifically to compare the two paradigms side-by-side."*

### 💡 Tech Interjection #1: The 3-Tier Enterprise Boundary
> *"Before we type a single word, notice our architecture:  
> - **Tier 1 (Port 3000):** Enterprise AI Host Micro-Frontend. Owns the chat chrome and renders native UI components.  
> - **Tier 2 (Port 8080):** MCP App Host Adapter (`project-provisioning-mcp`). Speaks Model Context Protocol and correlates distributed session state.  
> - **Tier 3 (Port 5000):** Domain Platform API & PostgreSQL. Authoritative source of business logic, schema validation, and audit ledgers.  
> Crucially, **Tier 1 never touches database secrets or downstream connection strings**—all permissions flow via delegated bearer tokens."*

---

## 🎬 ACT II: The Pain of Traditional Prompting (0:05 – 0:11)

### 🖥️ UI Action
* Direct the audience's attention to the **Left Column** (`Unstructured Prompt-Based Chat`).
* Click Prompt Chip **`1. "Provision project for FY26"`**.

### 🗣️ Speaker Script
> *"Let's look at how almost every GenAI team tries to solve this today: pure conversational prompting.*
>
> *The user types: 'Provision project for FY26'. Watch what the LLM does..."*

### 🖥️ UI Observation
* The bot prints a wall of text:
  1. *Target Organization Unit Code (Options: 894-GL, 412-EM, 730-AP)?*
  2. *Source Template Code (PRJ-2025-BASE)?*
  3. *Target Fiscal Year?*
* Point to the red **Friction Point Badge**:  
  `⚡ Friction Point: User is forced to recall or copy-paste cryptic organization codes from memory.`
* Point up to the **Scorecard**: `Prompt Keystrokes: 26 chars | Turns: 1 turn`.

### 🗣️ Speaker Script
> *"Look at this interaction. The user has to read a multi-paragraph questionnaire. They have to know or copy-paste cryptic corporate codes like '894-GL'. If they're on a mobile device or in a hurry, this is already an awful user experience.*
>
> *Now, let's see what happens when a business rule fails."*

### 🖥️ UI Action
* Click Prompt Chip **`2. "US-East, template BASE, 2024" (Test Error)`**.

### 🗣️ Speaker Script
> *"The user types in the parameters, but inputs fiscal year 2024. In our enterprise domain, 2024 is a closed historical fiscal ledger governed by SOX-404 compliance.*
>
> *Notice the bot's reaction: It rejects the input with rule `VAL-PRV-204`. But look at what it demands:*  
> **'Please re-type your entire configuration with a target year of 2026 or later...'**
>
> *Because chat is an append-only stream of strings, you cannot edit previous text. If you make a mistake on parameter #12, you must re-type the whole prompt. Notice our scorecard: keystrokes have jumped to over 100 characters!"*

### 🖥️ UI Action
* Click Prompt Chip **`3. "Correct year to 2026"`**, then click **`4. "I AUTHORIZE PROVISIONING PRJ-FY26"`**.

### 🗣️ Speaker Script
> *"Finally, the user corrects the year, and the bot asks for confirmation. But notice how fragile this is:  
> The bot says: 'Type I AUTHORIZE PROVISIONING PRJ-FY26 exactly as written to proceed.'  
> If there's a typo, extra space, or autocorrect error, it fails.  
> And more dangerously: If an auditor asks, 'Where is the cryptographic proof that user John Doe authorized this exact ledger plan?', what do you show them? A messy text chat transcript? Compliance officers will immediately fail the audit."*

---

## 🎬 ACT III: The Governed HITL Adaptive Cards Flow (0:11 – 0:23)

### 🖥️ UI Action
* Shift attention to the **Right Column** (`Governed HITL Control Surface`).
* Point out the dual hybrid layout:
  - **Upper Section:** The mounted Adaptive Card execution surface.
  - **Lower Section:** The interactive Copilot Chat thread powered by live **Gemini 3.5 Flash**.
* Click the inquiry chip: **`📋 List 18 entities in FY25 template`** (or type a question like *"Why is 2024 restricted?"*).

### 🗣️ Speaker Script
> *"Now, look at the right-hand panel: This is our **Hybrid Governed HITL Surface**.*
>
> *A common misconception is that Human-in-the-Loop means abandoning natural language chat. It doesn't! We firmly believe: **Chat is for discovery and inquiry; structured Adaptive Cards are for deterministic execution and sign-off**.*
>
> *Watch this: while planning, I can still chat freely with the agent. I click 'List 18 entities in FY25 template'—and Gemini 3.5 Flash immediately breaks down the 8 operating entities, 4 tax subsidiaries, 4 shared services units, and 2 consolidation ledgers directly from our PostgreSQL database.*
>
> *Now, when it's time to actually configure and execute the provisioning, we don't ask the user to type 18 fields. We launch the structured card!"*

### 🖥️ UI Action
* Click the button: **`⚡ Launch Governed Provisioning (FY26)`** (or prompt chip `⚡ Provision Project for FY26`).
* Point out that:
  1. The **Scope Selection Adaptive Card** mounts cleanly in the top container.
  2. A system synchronization event is immediately posted in the chat:  
     `📋 [Copilot Action] Scope Selection Adaptive Card mounted above.`

### 💡 Tech Interjection #2: Why Host-Rendered Adaptive Cards (v1.5)?
> *"Why did we choose Adaptive Cards over embedding custom React IFrames?  
> 1. **Zero Downstream Code Bundling:** The Domain API emits pure, declarative JSON schemas. No React or Angular bundles are shipped over the wire.  
> 2. **Native Host Styling & WCAG Accessibility:** The host container compiles the JSON into native HTML elements that inherit the host's CSS theme tokens, high-contrast dark mode, and screen-reader accessibility out of the box.  
> 3. **Ambient Security:** The card runs within the host's security context—no `postMessage` attack vectors or iframe credential proxying required."*

---

### Step-by-Step HITL Interaction Walkthrough

#### Step 1: Scope Selection Card
### 🖥️ UI Action
* Point out the dropdowns:
  - **Target Organization Unit:** Shows `Global Operations (US-East) — Code: 894-GL`, `EMEA Strategic Unit`, etc.
  - **Source Template / Baseline:** Shows `FY25 Strategic Expansion Template (18 Entities · Standard GAAP v4)`.
* Select `Global Operations (US-East)`.
* Click **`Next: Review Plan & Constraints →`**.

### 🗣️ Speaker Script
> *"Look at the user experience difference. No typing cryptic IDs. Validated dropdowns populated directly from our PostgreSQL database. Keystrokes required: **Zero**.*
>
> *When I click 'Next', the card emits a strongly typed `Action.Execute` event to our MCP adapter, which asks the Domain Platform API to construct the plan. And notice below: the chat thread logs the state transition in real-time."*

---

#### Step 2: Plan Review & The "Soft-Validation" Teaching Moment
### 🖥️ UI Action
* The card transitions to **`📋 Review Project Configuration Plan`**.
* Point out the itemized FactSet:
  - `Target Workspace: FY26-Strategic-Expansion-NorthAmerica`
  - `Included Entities: 18 Legal Entities`
  - `Accounting Standard: Standard GAAP v4`
  - `Budget Buffer: 12% Enforced (Rule BUD-04)`
* **Trigger the Soft-Validation Demo:**
  - Change the `Target Fiscal Year` field to **`2024`**.
  - Click **`🔍 Soft-Validate Inputs`** (or click the quick-test chip `💥 Test Period Overlap (2024)`).

### 🖥️ UI Observation
* A vibrant yellow **`⚠️ Validation Policy Failure`** banner replaces the plan, displaying:
  `Rule Violation: VAL-PRV-204 (Closed Historical Period)`
  `Fiscal year '2024' conflicts with closed historical financial ledger...`
  Inline input fields appear with **Remediation Guidance**.

### 🗣️ Speaker Script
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

#### Step 3: Atomic Authorization & Background REST Polling
### 🖥️ UI Action
* Click **`🛡️ Authorize & Execute Provisioning`**.

### 🗣️ Speaker Script
> *"Now the plan is validated. I click 'Authorize & Execute Provisioning'.*
>
> *Unlike clicking 'Yes' in chat, clicking this button emits a cryptographically verifiable `Action.Execute` payload with an `Idempotency-Key`.*
>
> *The Domain Platform API immediately responds with HTTP `202 Accepted` and issues a unique tracking `requestId`.*
>
> *Watch the card transition to live progress polling..."*

### 🖥️ UI Observation
* The card turns to **`⚙️ Provisioning in Progress`**.
* Real-time progress advances through discrete steps:
  - `12%`: *Allocating PostgreSQL multi-tenant schema partitions*
  - `42%`: *Cloning 18 legal entity balance sheets & GL ledgers*
  - `78%`: *Configuring Entra ID security scopes & audit telemetry*
  - `100%`: *🎉 Provisioning Completed Successfully*

### 💡 Tech Interjection #3: Why REST Polling over WebSockets?
> *"Why does the agent adapter poll REST endpoints rather than holding open heavy WebSockets?  
> In modern enterprise cloud architectures (AWS ECS, Azure Container Apps, Kubernetes), agent runtimes scale horizontally and restart frequently.  
> Stateful WebSockets require sticky load balancers and complex connection draining. REST polling against a cached status endpoint is lightweight, stateless, cloud-native, and immune to container restarts."*

---

#### Step 4: Completion & Downloadable Audit Package
### 🖥️ UI Action
* Click the button: **`📦 Download Audit Package (.json)`**.
* Browser downloads `diagnostics-req-XXXXX.json`. Open or mention its contents.

### 🗣️ Speaker Script
> *"At completion, the user can click 'Download Audit Package'. This JSON file contains the complete tamper-evident audit record: the initiating user identity, the exact plan reviewed, the soft-validation checksum, and the execution timestamps—everything an internal auditor needs."*

---

## 🎬 ACT IV: The Architecture & PostgreSQL Inspector (0:23 – 0:30)

### 🖥️ UI Action
* Click the top-right button: **`🔍 Protocol & Audit Inspector`**.
* The dark drawer slides in smoothly from the right.

### 🗣️ Speaker Script
> *"Let's pop open the hood and see the distributed systems engineering that makes this possible."*

### 1. The Distributed Correlation Triad
### 🖥️ UI Action
* Point to the **Correlation Triad box** in the inspector:
  - `jobId`: e.g. `job-78072`
  - `appId`: `app-hitl-01`
  - `requestId`: e.g. `req-2L42KBI`

### 🗣️ Speaker Script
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

### 🗣️ Speaker Script
> *"Notice this table: these are real, live records queried directly from our PostgreSQL database's `audit_logs` table:  
> - `GENERATE_SCOPE_CARD` with HTTP `200`  
> - `SOFT_VALIDATION_FAILED` with HTTP `422`  
> - `PLAN_VALIDATED` with HTTP `200`  
> - `EXECUTE_PROVISIONING_AUTHORIZED` with HTTP `202`  
> Every transition in the state machine is logged with actor ID, IP address, and payload parameters. This is what transforms an AI experiment into production-grade enterprise software."*

---

### 3. Raw Adaptive Card JSON
### 🖥️ UI Action
* Scroll down to **`Active Adaptive Card JSON Payload (Spec 1.5)`**.

### 🗣️ Speaker Script
> *"And finally, look at the payload: pure declarative Adaptive Card JSON. The Domain API controls the business rules and card content; the host controls the rendering. Neither depends on the other's internal framework."*

---

## 🎬 ACT V: The Scorecard Wrap-Up & Q&A (0:30 – 0:35)

### 🖥️ UI Action
* Close the inspector.
* Point to the **Live User-Friendliness Scorecard** bar across the top.

### 🗣️ Speaker Script
> *"To wrap up, let's look at the numbers on our live scorecard:  
> - **Keystrokes:** 226 manual characters in prompt mode vs **0 characters** in HITL mode.  
> - **Interaction Turns:** 6 frustrating conversational turns vs **2 structured clicks**.  
> - **Error Recovery:** Manually retyping a full paragraph vs **instant inline field correction**.  
> - **Compliance:** Ambiguous conversational consent vs **100% deterministic, audit-ready PostgreSQL records**.  
>  
> *The conclusion is clear: **Chat is for discovery; structured UI is for execution.** By combining the Model Context Protocol with host-rendered Adaptive Cards, we bridge the gap between AI agility and enterprise governance.*
>  
> *Thank you everyone, and I'd love to open the floor for any questions!"*

---

## 🛡️ Audience Q&A Defense Sheet (Presenter Cheat Sheet)

### Q1: "What prevents the agent from doing something the user isn't allowed to do?"
> **Answer:** *"The architecture uses **Delegated Token Pass-Through**. The agent does not run as a super-admin service principal. The user's Entra ID bearer token is forwarded verbatim to the Domain Platform API. If an unauthorized user attempts to select a scope or execute, the backend immediately throws an HTTP `403 FORBIDDEN`."*

### Q2: "Can Adaptive Cards work on Microsoft Teams, Slack, or mobile apps?"
> **Answer:** *"Yes! Adaptive Cards is an open Microsoft specification (adaptivecards.io). The identical declarative JSON generated by our Domain API can be rendered natively in Microsoft Teams, Webex, iOS, Android, and Flutter without changing a single line of backend logic."*

### Q3: "What if the user clicks Execute twice during network latency?"
> **Answer:** *"Every card action includes an `Idempotency-Key` header with correlation GUIDs. The Domain API caches the key with a distributed Redis lease; a second click returns the existing `202 Accepted` and tracking `requestId` without spawning duplicate background jobs."*
