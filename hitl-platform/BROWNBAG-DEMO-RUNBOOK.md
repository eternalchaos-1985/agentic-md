# 🎤 Brownbag Demo Runbook: Prompt vs HITL Adaptive Cards
## Live Presentation Guide for Architects & Engineering Leads

---

## 🎯 Core Narrative & Objective

Conversational LLMs are exceptional for open-ended discovery, brainstorming, and search. However, when an agent must execute consequential, high-stakes enterprise actions (e.g. provisioning financial ledgers, allocating compute clusters, or modifying permissions), **free-form chat alone breaks down**:

1. **Typing Fatigue:** Users are forced to manually type 15 parameters across 6 back-and-forth turns.
2. **Ambiguous Consent:** An LLM inferring permission from *"Looks good, go ahead"* does not satisfy regulatory or compliance standards.
3. **Validation Friction:** When a rule fails (e.g. historical fiscal year overlap), standard chat prompts force the user to re-type sentences rather than correcting a single field inline.
4. **Audit Deadlock:** Compliance officers cannot audit conversational text logs. They require cryptographic `requestId` correlation and immutable PostgreSQL audit records.

---

## 🚀 Live Demo Execution Steps (10–12 Minutes)

### Phase 1: Open the Application & Frame the Problem (2 mins)
1. Open Google Chrome to `http://localhost:3000`.
2. Notice the top bar displaying active services:
   - **PostgreSQL Database**
   - **Model Context Protocol (MCP Streamable HTTP)**
   - **LLM Engine Status** (Gemini / OpenAI or High-Fidelity Simulator)
3. Point out the **Live User-Friendliness Scorecard** at the top.
4. Highlight that we are in **Side-by-Side Comparison Mode**: Left is traditional unstructured chat, Right is governed Human-in-the-Loop Adaptive Cards.

---

### Phase 2: Demonstrate the Prompt-Based Pain Points (3 mins)
1. On the left panel ("Unstructured Prompt-Based Chat"), click prompt chip:
   - `1. "Provision project for FY26"`
2. **Speaker Point:** *"Notice how the LLM interrogates the user with a wall of text: requiring manual input for Org Code, Template Code, and Fiscal Year."*
3. Click the second chip with an invalid year:
   - `2. "US-East, template BASE, 2024" (Test Error)`
4. **Speaker Point:** *"The business rule fails because 2024 is an archived period. But notice the user experience: the bot requires me to manually re-type everything from scratch. Notice the keystrokes counter climbing on our scorecard!"*
5. Click chip 3 and chip 4 to show the final friction point:
   - Prompt bot demands: *"Please type 'I AUTHORIZE PROVISIONING PRJ-FY26' exactly as written to proceed."*
6. **Key Takeaway:** 145+ keystrokes, 5 turns, frustrating validation, and high risk of user drop-off.

---

### Phase 3: Demonstrate the Governed HITL Flow (4 mins)
1. Turn to the right panel ("Governed HITL Control Surface").
2. Click **⚡ Launch Governed Provisioning (FY26)** or click prompt chip `⚡ Provision Project for FY26`.
3. **Step 1: Scope Selection Card Mounted via MCP Tool Call:**
   - Instead of typing codes, the host renders a clean Microsoft Adaptive Card with pre-validated organization dropdowns (`Global Operations US-East`, `EMEA Strategic Unit`).
   - Click **Next: Review Plan & Constraints →**.
4. **Step 2: Plan Review & Soft-Validation:**
   - The Domain API returns an itemized plan factsheet (18 legal entities, Standard GAAP v4).
   - Test soft-validation: Change Fiscal Year to `2024` and click **🔍 Soft-Validate Inputs** (or click `💥 Test Period Overlap (2024)`).
   - *Teaching Moment:* A non-blocking yellow `validationFailure` card appears inline citing rule `VAL-PRV-204`. Notice that **no database rows were created** and the user **did not lose context**!
   - Change the field back to `2026` and click **🔄 Re-Validate & Return to Plan**. The card turns green (`Pre-flight validation passed`).
5. **Step 3: Atomic Authorization & Execution:**
   - Click **🛡️ Authorize & Execute Provisioning**.
   - The card immediately transitions into **jobProgress**, displaying real-time REST polling of PostgreSQL queue steps (12% -> 42% -> 78% -> 100%).
   - Card displays terminal green success: `🎉 Provisioning Completed Successfully`.
   - Click **📦 Download Audit Package (.json)** to show the auditor-ready evidence file.

---

### Phase 4: Inspect the Architecture & Database (2 mins)
1. Click **🔍 Protocol & Audit Inspector** in the top header.
2. In the slide-out drawer:
   - **Correlation Triad:** Show `jobId` (host chat), `appId` (UI card instance), and `requestId` (PostgreSQL job GUID).
   - **PostgreSQL Audit Trail:** Show real rows from the `audit_logs` table (`GENERATE_SCOPE_CARD`, `SOFT_VALIDATION_FAILED`, `PLAN_VALIDATED`, `EXECUTE_PROVISIONING_AUTHORIZED`).
   - **Active Adaptive Card JSON:** Show that cards are pure declarative JSON from the Domain API—the host never touches database credentials!

---

## 📊 Summary Comparison Scorecard

| Dimension | Unstructured Prompting | Governed HITL Adaptive Cards |
|---|---|---|
| **User Inputs** | 145+ manual keystrokes | 0 keystrokes (dropdowns & buttons) |
| **Interaction Turns** | 5–7 conversational turns | 2 structured clicks |
| **Validation Feedback** | Conversational retry loop | Instant inline schema banner (`VAL-PRV-204`) |
| **Audit Traceability** | ❌ None (unstructured text) | ✅ Immutable PostgreSQL log & `requestId` lease |
| **Execution Safety** | Ambiguous text consent | Strongly typed `Action.Execute` payload |
| **User Rating** | 38% (High cognitive load) | 98% (Frictionless enterprise UX) |
