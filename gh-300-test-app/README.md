# Microsoft Exam GH-300: GitHub Copilot Exam Simulator & Practice Suite

An interactive, responsive practice exam application designed for candidates preparing for the **Microsoft Exam GH-300: GitHub Copilot** certification.

## 🚀 Key Features

1. **Authentic User-Sourced Question Bank**:
   - **Full 65 Scenario-based Questions** scouted from authentic community discussions, ExamTopics, ITExams, CertLibrary, and GitHub community study groups.
   - Complete coverage of all 5 official Microsoft GH-300 Objective Domains:
     - **Domain 1**: Responsible AI Principles & Ethical Governance (13 questions)
     - **Domain 2**: Prompt Engineering & Context Crafting (`@workspace`, `#selection`, `copilot-instructions.md`) (13 questions)
     - **Domain 3**: GitHub Copilot Feature Mastery (`Ctrl+Enter`, `Alt+]`, `Ctrl+I`, `/tests`, `/fix`, `/doc`, `/optimize`, multi-model) (14 questions)
     - **Domain 4**: GitHub Copilot CLI & Terminal Integration (`gh copilot suggest`, `gh copilot explain`, `ghcs`, `ghce`, `@terminal`) (10 questions)
     - **Domain 5**: Enterprise Governance, Privacy & Architecture (Content exclusions vs `.gitignore`, Public code filter, Data retention, Knowledge bases, Copilot for Azure DevOps) (15 questions)
   - Detailed answers, rationale breakdowns, and official Microsoft/GitHub documentation citations for every question.

2. **Multiple Study & Simulation Modes**:
   - ⏱️ **Exam Simulator Mode**: Timed 90-minute exam simulation with 65 questions, question matrix navigator, flag-for-review, and scaled scorecard (passing cutoff: 700/1000).
   - 💡 **Practice Mode**: Instant question evaluation with comprehensive explanations and community consensus stats.
   - ⚡ **Flashcard Mode**: Rapid drill with 3D card flips for memorizing key shortcuts, slash commands, and policies.
   - 🔍 **Question Explorer**: Instant full-text search across all questions, answers, and tags with domain and difficulty filters.

3. **Performance Diagnostics & Export**:
   - Visual competency breakdown by domain.
   - Tailored study recommendations targeting weak domains.
   - One-click export of exam performance summary to Markdown report.
   - LocalStorage auto-save to resume sessions anytime.

## 📂 File Structure

```
gh-300-test-app/
├── index.html       # Single-page web application layout
├── styles.css       # GitHub Copilot dark mode theme, glassmorphic UI, animations
├── questions.js     # Curated 30-question dataset with official citations
├── app.js           # Exam engine, state management, timer, and modal logic
└── README.md        # Documentation and study guide
```

## 💻 How to Run

Simply open `index.html` in any modern web browser:

```bash
# Windows PowerShell
Start-Process "c:\Users\jpang\Dev\agentic-md\gh-300-test-app\index.html"
```
Or double-click `index.html` in Windows File Explorer. No Node.js build step or web server required!
