# Brownbag Session 4: From Manual Workflow to Autonomous Agent — The 7-Stage Delivery Blueprint

**Focus Topic:** Engineering Governance, Step Redesign Taxonomy, and Production Gates  
**Duration:** 35–45 minutes (15 min talk, 15 min live demo, 10 min Q&A)  
**Target Audience:** Delivery Leads, Engineering Managers, Product Owners, Solution Architects, Business Analysts  
**Reference Architecture:** [AgentBase Client Workflow-to-Agent Delivery Pattern](file:///c:/Users/jpang/Dev/agentic-md/AgentBase%20Client%20Workflow-to-Agent.md) · [Agentic Delivery Map Canvas](file:///c:/Users/jpang/Dev/agentic-md/Agentic-Delivery-Map.canvas)

---

## 1. Executive Summary & Why This Matters

Most enterprise generative AI projects stall out at the "Proof of Concept" phase. Why?
1. **Automating Bad Processes:** Teams attempt to turn a 25-step, spreadsheet-heavy legacy process into an agent prompt without redesigning the workflow first.
2. **Missing Production Gates:** Prompts are tuned ad-hoc without formal contract reviews, security threat models, or quantitative evaluation baselines.
3. **The "Last Mile" Trap:** Building an agent demo takes 3 days; hardening identity, correlation, idempotency, rate limiting, and observability takes 3 months.

**The Solution:** The **7-Stage Delivery Blueprint** and the **Step Redesign Taxonomy** (*Automate, Assist, Approve, Escalate, Remove*). By enforcing explicit stage gates from qualification through early-life operation, delivery teams ship reliable agents that pass enterprise security, compliance, and legal reviews on the first attempt.

---

## 2. Session Outline & Flow (Slide-by-Slide)

### Segment 1: The Lifecycle Methodology (00:00 - 08:00)
* **Slide 1:** Title: *From Idea to Production — The 7-Stage Agentic Blueprint*.
* **Slide 2: Stage 0 & 1 (Qualify & Discover):**
  * When to say NO to an AI use case (missing owner, unreviewable regulated decision, inaccessible data).
  * Building the current-state service blueprint (touch time, cycle time, failure rates).
* **Slide 3: Stage 2 (Redesign before Automating):**
  * The 5-way taxonomy: **Automate** (deterministic tasks), **Assist** (drafting/summarizing), **Approve** (human authorization), **Escalate** (policy exceptions), and **Remove** (waste).
* **Slide 4: Stage 3 (Contracts & Evaluation):**
  * Define TypeSpec contracts and pass criteria **before** tuning prompts.
  * The canonical lifecycle: `discover -> select -> review -> validate -> approve -> execute -> monitor -> complete`.

### Segment 2: Thin Slice & Production Hardening (08:00 - 15:00)
* **Slide 5: Stage 4 (The Thin Vertical Slice):** One real user, one real integration, one real approval, one durable result. Fixture demos do not satisfy the gate.
* **Slide 6: Stage 5 & 6 (Harden, Deploy & Release):**
  * Idempotency, token forwarding, circuit breaking, telemetry.
* **Slide 7: Definition of Done & Gap Analysis:**
  * Auditing live projects against DoD gaps using the visual Canvas map.

### Segment 3: Live Workflow Redesign Studio Demo (15:00 - 30:00)
*(Follow the step-by-step demo script in Section 4)*

### Segment 4: Discussion & Audience Q&A (30:00 - 40:00)
*(Use the prepared discussion questions in Section 3)*

---

## 3. Discussion Questions & Speaking Points

### Q1: "Why should we redesign a workflow before giving it to an LLM?"
> **Key Talking Point:** If an existing workflow requires 4 manual copy-paste handoffs between 3 different departments simply because legacy systems didn't talk to each other, automating those manual steps with an agent just creates an expensive, fragile AI Rube Goldberg machine. Step 2 redesign removes wasteful steps and converts manual lookups into deterministic API calls.

### Q2: "What is the difference between a prototype and a 'Thin Vertical Slice'?"
> **Key Talking Point:** A prototype frequently mocks backend databases, runs locally with an admin API key, and skips authentication. A **Thin Vertical Slice** exercises the *entire real path*: real user identity from the host, real domain API authorization, real backend database commit, real worker message queue, and real OpenTelemetry correlation.

### Q3: "What are the common Definition of Done gaps teams overlook?"
> **Key Talking Point:** Replay protection (ignoring `Idempotency-Key`), accessibility (WCAG compliance on card micro-frontends), automated container promotion pipelines, and regression evaluation datasets.

---

## 4. Live Demo Guide & Presenter Script

### Demo App Location:
Open [`brownbags/04-agentic-delivery-blueprint/index.html`](file:///c:/Users/jpang/Dev/agentic-md/brownbags/04-agentic-delivery-blueprint/index.html) in your browser.

### Step-by-Step Script:

1. **Step 1: The Interactive Redesign Board**
   * **Action:** Direct attention to the legacy 5-step Project Provisioning workflow cards.
   * **Narrate:** *"Here is a typical legacy project provisioning process: manual emails, manual spreadsheet lookups, duplicate approvals, and manual ERP data entry. Watch how we categorize them using the 5-way taxonomy."*

2. **Step 2: Classify Tasks via the 5-Way Taxonomy**
   * **Action:** Click `Auto-Classify Workflow`:
     - *Check org chart:* $\rightarrow$ **Automate** (Domain API lookup).
     - *Draft project parameters:* $\rightarrow$ **Assist** (LLM recommendation).
     - *Sign-off financial budget:* $\rightarrow$ **Approve** (Human-in-the-Loop Adaptive Card).
     - *Duplicate finance email notification:* $\rightarrow$ **Remove** (Waste).
     - *Unbudgeted currency risk:* $\rightarrow$ **Escalate** (Human exception queue).
   * **Narrate:** *"Notice that we removed 30% of unnecessary manual touchpoints and assigned clear boundaries: deterministic code automates lookups, the model assists with drafting, and the human retains exclusive sign-off authority."*

3. **Step 3: The 7-Stage Gate Auditor**
   * **Action:** Click the **Stage Gate Auditor** tab. Click through Stages 0 to 6.
   * **Narrate:** *"Notice the formal gates: Stage 3 requires contract review and threat modeling before prompt tuning; Stage 4 requires a real vertical slice through real databases."*

4. **Step 4: Definition of Done Gap Analysis**
   * **Action:** Inspect the **Open Gaps vs DoD** panel (derived directly from `Agentic-Delivery-Map.canvas`).
   * **Narrate:** *"Here is our project readiness health-check: we highlight that while the core execution ADR is implemented, card accessibility and automated container promotion pipelines remain open before general availability."*
