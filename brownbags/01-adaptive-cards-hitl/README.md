# Brownbag Session 1: Beyond Chat — Building Enterprise Human-in-the-Loop (HITL) Agents with Adaptive Cards & MCP

**Focus Topic:** Human-in-the-Loop (HITL) Control Model for Enterprise Conversational Agents  
**Duration:** 35–45 minutes (15 min talk, 15 min live demo, 10 min Q&A)  
**Target Audience:** AI Engineers, Full-Stack Developers, Solution Architects, Product Managers, UX Designers  
**Reference Architecture:** [Adaptive Cards HITL PoC](file:///c:/Users/jpang/Dev/agentic-md/Adaptive-Card-HITL-POC.md) · [Provisioning MCP App Architecture](file:///c:/Users/jpang/Dev/agentic-md/Provisioning-MCP-App-Communication-Architecture.md)

---

## 1. Executive Summary & Why This Matters

Enterprises are rushing to build generative AI agents into platforms like Microsoft Teams, Slack, or proprietary Enterprise AI Hosts. However, pure conversational text interfaces fail in high-stakes enterprise workflows:
1. **Hallucination of Consent:** A user typing *"Sure, go ahead and do it"* lacks deterministic validation of exact parameters.
2. **Multi-turn Prompt Fatigue:** Typing 15 structured parameters (fiscal years, entity codes, org hierarchies) across 10 chat turns causes frustration and input errors.
3. **Audit & Compliance Inability:** Compliance teams cannot certify non-deterministic natural language as an authorized business approval.

**The Solution:** Combine free-form chat discovery with **host-rendered structured Adaptive Cards** mounted directly in the conversational stream or panel. High-stakes operations (scope selection, plan reviews, soft-validations, approvals, and job monitoring) are handled by deterministic JSON schemas, while conversational explanations remain in chat.

---

## 2. Session Outline & Flow (Slide-by-Slide)

### Segment 1: The Enterprise AI Problem (00:00 - 07:00)
* **Slide 1:** Title & Abstract: *Beyond Chat — Deterministic Agent Governance*.
* **Slide 2: The Chat Trap:** Why "Chatting with your ERP/Database" leads to failed compliance audits, dangerous writes, and user fatigue.
* **Slide 3: The Hybrid Surface Model:** The separation of concerns:
  * **Free-Form Chat:** Discovery, summarization, conversational Q&A, smart composer chips.
  * **Structured UI (Adaptive Cards):** Scope selection, parameter review, soft-validation gates, one-click authorization (`Action.Execute`), and real-time polling.
* **Slide 4: Technology Evaluation:** Why Host-Rendered Adaptive Cards won over embedded iframe MCP Apps for core interactions (native styling, inherited auth, zero-bundle overhead).

### Segment 2: Interactive Architecture & Data Flow (07:00 - 15:00)
* **Slide 5: The 3-Tier Landscape:** Host (AI Platform) $\leftrightarrow$ Adapter (MCP App) $\leftrightarrow$ Domain API $\leftrightarrow$ Core Backend API.
* **Slide 6: The State Machine:**
  $$\text{Scope Selection} \rightarrow \text{Source Selection} \rightarrow \text{Plan Review} \rightarrow \text{Validation Check} \rightarrow \text{Execution} \rightarrow \text{Polling} \rightarrow \text{Completion}$$
* **Slide 7: Soft-Validation vs Hard Commit:** Why validation must run the exact execution command model without committing a database write.
* **Slide 8: The Correlation Triad:** How `jobId` (Host context), `appId` (Micro-UI session), and `requestId` (Backend Job GUID) bind the entire transaction together.

### Segment 3: Live Interactive Demonstration (15:00 - 30:00)
*(Follow the step-by-step demo script in Section 4)*

### Segment 4: Discussion & Audience Q&A (30:00 - 40:00)
*(Use the prepared discussion questions in Section 3)*

---

## 3. Discussion Questions & Speaking Points

### Q1: "Why not just ask the user 'Are you sure? Yes/No' in chat?"
> **Key Talking Point:** Free-text confirmation has zero semantic guarantee. If the model interprets *"Yeah, but wait, check US first"* as an approval, catastrophic unauthorized side-effects occur. Adaptive Cards provide an atomic `Action.Execute` payload containing the cryptographic hash or exact snapshot of the parameters reviewed by the user.

### Q2: "Why host-rendered Adaptive Cards instead of a custom React/Angular iframe for everything?"
> **Key Talking Point:** Embedded web apps require custom bundling, host postMessage bridges, and complex cross-origin credential passing. Adaptive Cards are pure JSON payloads. The Domain API outputs JSON; the host renders it natively using its existing design tokens, accessibility compliance, and ambient session auth.

### Q3: "What happens if downstream validation fails?"
> **Key Talking Point:** We use a non-blocking `validationFailure` card state. The user remains on the plan review screen with inline field errors, rather than getting an opaque conversational error that forces them to start the entire conversation over.

---

## 4. Live Demo Guide & Presenter Script

### Demo App Location:
Open [`brownbags/01-adaptive-cards-hitl/index.html`](file:///c:/Users/jpang/Dev/agentic-md/brownbags/01-adaptive-cards-hitl/index.html) in your browser.

### Step-by-Step Script:

1. **Step 1: Initiation via Natural Language**
   * **Action:** Click the composer chip: *"Provision Project for FY26"* or type it into the chat input.
   * **Narrate:** *"Notice how the user starts with intent. Instead of the LLM asking 8 sequential questions, the agent responds with a structured Scope Selection card generated directly by the Domain Platform API."*

2. **Step 2: Scope & Source Selection**
   * **Action:** Select Organization: `Global Operations (US-EAST)`. Click `Next: Select Source`. Select Source Template: `FY25 Strategic Expansion Template`. Click `Generate Plan`.
   * **Narrate:** *"The choices are dynamically populated from authorized domain endpoints. The user cannot hallucinate an invalid organization ID."*

3. **Step 3: Triggering Soft-Validation (The 'Aha!' Moment)**
   * **Action:** In the Plan Review card, change the Target Fiscal Year to `2024` (or leave the pre-configured conflict). Click `Validate Plan`.
   * **Narrate:** *"Watch what happens here. The system doesn't commit anything to the database. It triggers a dry-run soft-validation against our domain business rules. It instantly detects a fiscal overlap error and renders a non-blocking validation warning with an action to resolve it."*

4. **Step 4: Correction & Deterministic Authorization**
   * **Action:** Correct the Fiscal Year to `2026`. Click `Re-validate`. The green check badge appears: *"Plan Verified · Zero Conflicts"*. Click the prominent blue button: `Authorize & Execute Provisioning`.
   * **Narrate:** *"This is the Human-in-the-Loop boundary. Notice we do not prompt 'Please type Yes to confirm'. The button click emits a strongly typed `Action.Execute` event containing the verified plan snapshot."*

5. **Step 5: Active Job Progress Polling**
   * **Action:** Watch the card transition to `jobProgress`. The progress bar advances: `25% Schema Creation` $\rightarrow$ `50% Entity Hierarchy Copy` $\rightarrow$ `75% Access Role Mapping` $\rightarrow$ `100% Finalize`.
   * **Narrate:** *"The AI host doesn't listen to internal queues or heavy WebSockets. The MCP adapter conducts REST status polling against the Domain API using the correlation triad (`jobId`, `appId`, `requestId`)."*

6. **Step 6: Terminal Completion & Diagnostics Export**
   * **Action:** Inspect the final success card. Click `Download Diagnostics Package`.
   * **Narrate:** *"The workflow ends with an audit-ready findings package and a permanent link to the provisioned resource, closing the loop with a conversational summary."*
