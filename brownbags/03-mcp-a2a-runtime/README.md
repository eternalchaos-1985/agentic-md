# Brownbag Session 3: Model Context Protocol (MCP) & A2A in Action — Inside an Enterprise Agent Runtime

**Focus Topic:** Protocols, Tool Streaming, and Sandboxed UI Extensions for Enterprise Multi-Agent Systems  
**Duration:** 35–45 minutes (15 min talk, 15 min live demo, 10 min Q&A)  
**Target Audience:** Platform Engineers, Distributed Systems Engineers, Protocol Implementers, AI Infrastructure Engineers  
**Reference Architecture:** [Provisioning MCP App Communication Architecture](file:///c:/Users/jpang/Dev/agentic-md/Provisioning-MCP-App-Communication-Architecture.md) · [System Landscape & Architecture](file:///c:/Users/jpang/Dev/agentic-md/System-Landscape.md)

---

## 1. Executive Summary & Why This Matters

Standard LLM tool calling is often demonstrated using command-line scripts or simple Python dictionaries. But in an enterprise host environment (like Microsoft Teams, AgentBase, or custom AI Copilots), agents must adhere to strict enterprise protocols:
1. **Agent Discovery (A2A):** How does the host know what agents exist, what tools they offer, and what UI surfaces they support?
2. **MCP Streamable HTTP:** Why stateless HTTP MCP is replacing standard IO/stdio pipes for scalable containerized agent microservices.
3. **Correlation Tracking (The Triad):** How to track an asynchronous, multi-minute business process across conversation turns, UI sessions, and backend worker jobs without losing state.
4. **Iframe Sandboxing:** How to render a domain UI inside an AI host without leaking downstream credentials or tokens.

---

## 2. Session Outline & Flow (Slide-by-Slide)

### Segment 1: The Protocol Stack (00:00 - 08:00)
* **Slide 1:** Title: *Inside the Engine Room — A2A, MCP, and Secure Micro-Frontends*.
* **Slide 2: Beyond stdio:** Why desktop MCP (`stdio`) doesn't work in Kubernetes/cloud clusters; introducing MCP Streamable HTTP.
* **Slide 3: Agent Discovery (A2A Specification):**
  * `/.well-known/agent-card.json` schema.
  * Agent metadata, security schemes, tool definitions, and conversational capabilities.
* **Slide 4: The 4 Routes of an MCP App Server:**
  * `POST /`: A2A JSON-RPC conversational requests.
  * `POST /mcp`: Stateless Streamable HTTP MCP tools.
  * `GET /jobs/{jobId}/iframe/{appId}`: Sandboxed UI extension.
  * `GET /health` & `/ready`: Microservice lifecycle probes.

### Segment 2: State Correlation & Security (08:00 - 15:00)
* **Slide 5: The Correlation Triad (`jobId` / `appId` / `requestId`):**
  * `jobId`: Conversation turn / task ID assigned by Enterprise AI Host.
  * `appId`: Mounted UI panel / iframe session ID.
  * `requestId`: Backend worker job GUID in Core system of record.
* **Slide 6: Distributed Session Storage (Redis):** Storing correlation hashes and lease expirations—**never** storing user passwords or raw tokens.
* **Slide 7: Sandbox Security & Same-Origin Panel Bridge:** The iframe postMessage security perimeter.

### Segment 3: Live Protocol Workbench Demonstration (15:00 - 30:00)
*(Follow the step-by-step demo script in Section 4)*

### Segment 4: Discussion & Audience Q&A (30:00 - 40:00)
*(Use the prepared discussion questions in Section 3)*

---

## 3. Discussion Questions & Speaking Points

### Q1: "What is the difference between A2A and MCP?"
> **Key Talking Point:** **A2A (Agent-to-Agent)** is a high-level orchestration protocol used between the conversational host and specialized agents (discovering capabilities, managing user interaction turns, task handoffs, and feedback callbacks). **MCP (Model Context Protocol)** is a standardized protocol for exposing tools, prompts, and resources (like HTML micro-frontends) directly to an LLM runtime. In our architecture, the agent implements both!

### Q2: "Why use stateless MCP Streamable HTTP instead of persistent WebSockets?"
> **Key Talking Point:** Cloud container environments (Kubernetes, Azure Container Apps, Cloud Run) scale horizontally by spinning up instances and load balancing HTTP traffic. Sticky WebSockets or stdio pipes break autoscaling, cause zero-downtime deployment headaches, and complicate ingress controllers. Stateless Streamable HTTP allows every request to initialize a lightweight server context, run the tool, and return instantly.

### Q3: "Does the host iframe have direct access to our enterprise database?"
> **Key Talking Point:** Absolutely not. The iframe is mounted with restrictive sandbox flags. It communicates strictly via a same-origin proxy back to the MCP adapter. It never receives database connection strings, master secrets, or administrative API keys.

---

## 4. Live Demo Guide & Presenter Script

### Demo App Location:
Open [`brownbags/03-mcp-a2a-runtime/index.html`](file:///c:/Users/jpang/Dev/agentic-md/brownbags/03-mcp-a2a-runtime/index.html) in your browser.

### Step-by-Step Script:

1. **Step 1: Inspect Agent Discovery (`/.well-known/agent-card.json`)**
   * **Action:** Click the **A2A Discovery** tab. Click `Fetch Agent Card`.
   * **Narrate:** *"When an AI host connects to an agent service, it checks standard discovery endpoints. Here you see our `agent-card.json` exposing agent metadata, supported input schemas, authentication scopes, and UI panel contracts."*

2. **Step 2: Execute an MCP Streamable HTTP Tool**
   * **Action:** Click the **MCP Tool Console** tab. Select tool `execute_provisioning_plan`. Click `Send MCP Tool Call`.
   * **Narrate:** *"Watch the stream. The host sends an MCP `tools/call` JSON-RPC payload over HTTP. The server returns structured status chunks, ending with an embedded UI attachment reference."*

3. **Step 3: Track the Correlation Triad in Redis**
   * **Action:** Click the **Correlation Triad & Session** tab. Click `Simulate Provisioning Lifecycle`.
   * **Narrate:** *"Observe how the triad updates in real-time: `jobId` arrives from the host, `appId` mounts in the iframe, and `requestId` is issued by the backend queue. Even if the user refreshes their browser or changes devices, Redis reconnects the session instantly using this triad."*

4. **Step 4: Test Iframe PostMessage Security Bridge**
   * **Action:** Click the **Sandbox Security Bridge** tab. Click `Simulate Card Action Inside Iframe`.
   * **Narrate:** *"Notice the message payload. The iframe emits a typed event to the adapter. Downstream database credentials never touch the iframe, maintaining a zero-trust browser boundary."*
