# Microsoft Exam GH-300: GitHub Copilot Exam Simulator & Randomized Suite

An interactive, responsive practice exam application designed for candidates preparing for the **Microsoft Exam GH-300: GitHub Copilot** certification.

## 🚀 Key Features

1. **443-Question Deduplicated Master Bank**:
   - **59 Unique Core Scenario Questions** (`GH300-Q01` to `GH300-Q65`, deduplicated & verbatim-upgraded) covering CertLibrary and community study scenarios.
   - **227 Unique Detailed Practice Questions** (`ELM-Q001` to `ELM-Q300`, deduplicated across tests) integrated from all 10 **ElmentorProgram GH-300 Detailed Practice Tests (`01`–`10`)**, complete with official Microsoft Learn & GitHub Docs references, exam takeaways, and study tips.
   - **10 Unique ITExams Public Questions** (`ITX-Q001` to `ITX-Q015`, deduplicated) extracted from the public ITExams GH-300 question bank.
   - **20 Unique Braindump2go (Aug 2025) Questions** (`BD2G-Q001` to `BD2G-Q025`, deduplicated & fact-checked) extracted from the 26-question August 2025 Braindump2go GH-300 dump.
   - **65 Unique ExamHeist Questions** (`EH-Q016` to `EH-Q180`, deduplicated & fact-checked) extracted from the 180-question ExamHeist GH-300 PDF.
   - **62 Unique 2026 Practice Exam Questions** (`L26-Q001` to `L26-Q065`, deduplicated & fact-checked) covering the latest 2026 GH-300 topics including **Copilot Spaces**, **Copilot cloud/coding agent**, **standalone `@github/copilot` CLI (Node.js 22)**, **`.prompt.md` prompt files**, **BYOK fine-tuned models**, **multi-model hosting**, **Secret Scanning `Generic` AI alerts**, **Copilot Free / Pro / Pro+**, and **GitHub Generative AI Services Terms**.
   - Complete coverage across 6 Objective Domains:
     - **Responsible AI & Ethical Governance**
     - **Prompt Engineering & Context Crafting**
     - **GitHub Copilot Plans, Features & Agent Mode**
     - **GitHub Copilot CLI & Terminal Integration**
     - **Testing, Security & Developer Productivity**
     - **Enterprise Governance, Privacy & Architecture**

2. **Randomized Questionnaire Engine**:
   - **Cryptographic Fisher-Yates Shuffling** randomizes both **question order** and **answer choices (`A`, `B`, `C`, `D`...)** on every session so you test real understanding rather than memorizing positions.
   - **Flexible Questionnaire Selector**:
     - `🎲 Standard Exam — 65 Random Qs` (90-minute timed simulation drawn from all 443 unique questions)
     - `🎲 Quick Sprint — 30 Random Qs` (45-minute rapid simulation)
     - `🎲 Full Master Bank — All 443 Unique Qs (Shuffled)`
     - `📋 Individual Practice Tests 01–10, 2026 Practice Exam, Core, ITExams, Braindump2go & ExamHeist Banks` (each independently selectable and shuffled)
   - One-click **🔀 Randomize** button across Exam, Practice, Flashcard, and Explorer modes, plus an option-shuffling toggle (`Shuffle Options: ON/OFF`).

3. **Multiple Study & Simulation Modes**:
   - ⏱️ **Exam Simulator Mode**: Timed exam simulation, question matrix navigator, flag-for-review, and scaled scorecard (passing cutoff: 700/1000).
   - 💡 **Practice Mode**: Instant answer verification with structured rationales, exam key takeaways, and official documentation references.
   - ⚡ **Flashcard Mode**: Rapid 3D flip cards filterable by questionnaire set and domain with deck shuffling.
   - 🔍 **Question Explorer**: Full-text search across all 443 unique questions with questionnaire, domain, and difficulty filters.

## 💻 How to Run

Open `index.html` directly in any modern web browser:

```powershell
Start-Process "C:\Users\jpang\Dev\agentic-md\GH-300_review\index.html"
```
