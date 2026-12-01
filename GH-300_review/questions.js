// =========================================================================
// GH-300: Microsoft GitHub Copilot Certification Exam - 443-Question Deduplicated Master Bank
// Sources:
//   - Core CertLibrary / Community Set (Deduplicated & Verbatim-Upgraded)
//   - ITExams GH-300 Public Question Set (Deduplicated)
//   - Braindump2go GH-300 August 2025 Dump Q1–Q26 (Deduplicated & Fact-Checked)
//   - ExamHeist Microsoft GH-300 180-Question PDF (Deduplicated & Fact-Checked)
//   - 2026 Practice Exam 65-Question Assessment (Deduplicated & Fact-Checked)
//   - ElmentorProgram GH-300 Detailed Practice Tests 01–10 (Deduplicated)
// =========================================================================

const GH300_DOMAINS = {
  "RESPONSIBLE_AI": "Responsible AI & Ethical Governance",
  "PROMPT_ENGINEERING": "Prompt Engineering & Context Crafting",
  "IDE_FEATURES": "GitHub Copilot Plans, Features & Agent Mode",
  "CLI_TOOLS": "GitHub Copilot CLI & Terminal Integration",
  "TESTING_SECURITY": "Testing, Security & Developer Productivity",
  "ENTERPRISE_GOVERNANCE": "Enterprise Governance, Privacy & Architecture"
};

const GH300_PRACTICE_SETS = {
  "CORE": "Core Exam Bank",
  "PT01": "Practice Test 01",
  "PT02": "Practice Test 02",
  "PT03": "Practice Test 03",
  "PT04": "Practice Test 04",
  "PT05": "Practice Test 05",
  "PT06": "Practice Test 06",
  "PT07": "Practice Test 07",
  "PT08": "Practice Test 08",
  "PT09": "Practice Test 09",
  "PT10": "Practice Test 10",
  "ITEXAMS": "ITExams Bank",
  "BD2G": "Braindump2go (Aug 2025)",
  "EXAMHEIST": "ExamHeist Bank",
  "LIVE2026": "2026 Practice Exam"
};

const GH300_QUESTIONS = [
  {
    "id": "GH300-Q01",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Fill-In-the-Middle (FIM) Technique",
    "difficulty": "Medium",
    "question": "What is the impact of the \"Fill-In-the-Middle\" (FIM) technique on GitHub Copilot's code suggestions?",
    "options": [
      "Improves suggestions by considering both the prefix and suffix of the code, filling in the middle part more accurately.",
      "Restricts Copilot to use only external databases for generating code suggestions.",
      "Allows Copilot to generate suggestions based only on the prefix of the code.",
      "Ignores both the prefix and suffix of the code, focusing only on user comments for context."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "The Fill-In-the-Middle (FIM) technique allows generative code models like GitHub Copilot to analyze both the prefix (preceding code) and suffix (following code) around the cursor. This dual-context evaluation enables Copilot to insert code into existing functions or logic blocks with substantially higher accuracy.",
    "reference": "CertLibrary GH-300 Question 1 / GitHub Copilot Research: Fill-in-the-Middle Architecture",
    "communityStats": "100% Verified Match (CertLibrary Source)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Individual Data Usage",
    "difficulty": "Hard",
    "question": "Which of the following statements correctly describes how GitHub Copilot Individual uses prompt data? Each correct answer presents part of the solution. (Choose two.)",
    "options": [
      "Real-time user input helps generate context-aware code suggestions.",
      "Prompt data is used internally by GitHub for improving the search engine.",
      "Prompt data is used to train machine learning models for better code suggestions.",
      "Prompt data is stored unencrypted for faster processing."
    ],
    "correctAnswer": [
      0,
      2
    ],
    "isMultiSelect": true,
    "explanation": "For GitHub Copilot Individual accounts (unless explicitly opted out in telemetry settings), real-time user prompts are transmitted to synthesize context-aware code suggestions, and GitHub/OpenAI may use prompt and suggestion data to train and fine-tune future machine learning models. Prompts are never used for general search engine indexing nor stored unencrypted.",
    "reference": "CertLibrary GH-300 Question 2 / GitHub Copilot Individual Privacy Statement",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer AC)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q03",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "IDE Prompt Context Determination",
    "difficulty": "Easy",
    "question": "What is used by GitHub Copilot in the IDE to determine the prompt context?",
    "options": [
      "Information from the IDE like open tabs, cursor location, selected code.",
      "All the code visible in the current IDE.",
      "All the code in the current repository and any git submodules.",
      "The open tabs in the IDE and the current folder of the terminal."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Inside the IDE, GitHub Copilot dynamically extracts contextual signals including the active file cursor position, code selections, active tabs, and recently viewed sibling files (neighboring tabs) using semantic similarity matching.",
    "reference": "CertLibrary GH-300 Question 3 / GitHub Docs: How Copilot generates suggestions",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer A)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q04",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "LLM Context Derivation",
    "difficulty": "Medium",
    "question": "Which of the following does GitHub Copilot's LLM derive context from when producing a response?",
    "options": [
      "Version control system integrated with the IDE",
      "Syntax highlighting scheme of the code in the IDE",
      "Frequency of commits to the repository",
      "Neighboring or related files within a project"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "Copilot's LLM relies on local file context and neighboring or related files within open tabs to construct the prompt sent to the model. Git commit frequency, syntax theme schemes, and VCS metadata are not incorporated into code completion prompts.",
    "reference": "CertLibrary GH-300 Question 4 / GitHub Docs: Context algorithms",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer D)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Custom Models Benefit",
    "difficulty": "Medium",
    "question": "What is a benefit of using custom models in GitHub Copilot?",
    "options": [
      "Responses use the organization's LLM engine",
      "Responses are faster to produce and appear sooner",
      "Responses are guaranteed to be correct",
      "Responses use practices and patterns in your repositories"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "Custom fine-tuned models in GitHub Copilot Enterprise are trained on an organization's private repositories, enabling Copilot to tailor suggestions to adhere specifically to the enterprise's internal libraries, conventions, and architectural patterns.",
    "reference": "CertLibrary GH-300 Question 5 / GitHub Copilot Enterprise Custom Models",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer D)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Public Code Matching & Handling",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot identify matching code and ensure that public code is appropriately handled or blocked? Each correct answer presents part of the solution. (Choose two.)",
    "options": [
      "Implementing safeguards to detect and avoid suggesting verbatim snippets from public code",
      "Filtering out suggestions that match code from public repositories",
      "Using machine learning models trained only on private repositories",
      "Reviewing and storing user-specific private repository data for future suggestions"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "GitHub Copilot enforces public code governance through two mechanisms: (1) internal safeguards that detect verbatim snippets from public code, and (2) a duplication filter that suppresses suggestions matching public repositories on GitHub when the 'Suggestions matching public code' policy is set to Blocked.",
    "reference": "CertLibrary GH-300 Question 6 / GitHub Copilot Public Code Matching Guide",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer AB)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q07",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Chat History in Code Completion",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot utilize chat history to enhance its code completion capabilities?",
    "options": [
      "By sharing chat history with third-party services to improve integration and functionality.",
      "By analyzing past chat interactions to identify common programming patterns and errors.",
      "By logging chat history to monitor user activity and ensure compliance with coding standards.",
      "By using chat history to offer personalized code snippets based on previous prompts."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "Copilot leverages the active conversation history within a chat thread to retain conversational context, allowing it to provide personalized, cumulative code completions that reference prior requests and iterations in the session.",
    "reference": "CertLibrary GH-300 Question 7 / GitHub Copilot Chat Architecture",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer D)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q08",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Duplication Detection Filter (150 chars)",
    "difficulty": "Medium",
    "question": "What is the main purpose of the duplication detection filter in GitHub Copilot?",
    "options": [
      "To compare user-generated code against a private repository for potential matches.",
      "To encourage the user to follow coding best practices preventing code duplication.",
      "To allow administrators to control which suggestions are visible to developers based on custom criteria.",
      "To detect and block suggestions that match public code snippets on GitHub if they contain about 150 characters."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "The duplication detection filter scans potential completions in real time against an index of public code on GitHub. When a match of approximately 150 characters or more is detected, the suggestion is suppressed, protecting users against inadvertent copyright or license infringements.",
    "reference": "CertLibrary GH-300 Question 8 / GitHub Copilot Trust Center",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer D)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q09",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Prompt Crafting Strategies - Examples",
    "difficulty": "Easy",
    "question": "When crafting prompts for GitHub Copilot, what is a recommended strategy to enhance the relevance of the generated code?",
    "options": [
      "Keep the prompt as short as possible, using single words or brief phrases.",
      "Provide examples of expected input and output within the prompt.",
      "Avoid mentioning the programming language to allow for more flexible suggestions.",
      "Write the prompt in natural language without any programming language."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Providing concrete examples of expected input and desired output formats (few-shot prompting) grounds the model's generation, leading to significantly higher accuracy and relevance compared to vague or overly brief prompts.",
    "reference": "CertLibrary GH-300 Question 9 / Microsoft Prompt Crafting Guidelines",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer B)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q10",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Zero-Shot Prompting Definition",
    "difficulty": "Easy",
    "question": "What is zero-shot prompting?",
    "options": [
      "Giving GitHub Copilot examples of the algorithm and outcome you want to use",
      "Only giving GitHub Copilot a question as a prompt and no examples",
      "Giving GitHub Copilot examples of the problem you want to solve",
      "Giving as little context to GitHub Copilot as possible",
      "Telling GitHub Copilot it needs to show only the correct answer"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Zero-shot prompting refers to posing a task or query directly to the language model without providing any accompanying input-output demonstration examples.",
    "reference": "CertLibrary GH-300 Question 10 / Microsoft AI Fundamentals",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer B)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q11",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Context Methods: Participants & Variables",
    "difficulty": "Medium",
    "question": "What are the different ways to give context to GitHub Copilot to get more precise responses? Each correct answer presents part of the solution. (Choose two.)",
    "options": [
      "Engage with chat participants such as @workspace to incorporate collaborative context into the responses.",
      "Access developer's previous projects and code repositories to understand their coding style without explicit permission.",
      "Utilize to interpret developer's thoughts and intentions without any code or comments.",
      "Utilize chat variables like #file and #editors to anchor the conversation within the specific context of the files or editors in use."
    ],
    "correctAnswer": [
      0,
      3
    ],
    "isMultiSelect": true,
    "explanation": "GitHub Copilot Chat allows users to explicitly scope context using (1) chat participants such as `@workspace` to explore project-wide symbols, and (2) chat variables like `#file` and `#editor` to target specific files or active editor buffers.",
    "reference": "CertLibrary GH-300 Question 11 / GitHub Copilot Chat Context Reference",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer AD)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q12",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Increasing Chat Performance",
    "difficulty": "Medium",
    "question": "Select a strategy to increase the performance of GitHub Copilot Chat.",
    "options": [
      "Use a single GitHub Copilot Chat query to find resolutions for the collection of technical requirements",
      "Optimize the usage of memory-intensive operations within generated code",
      "Apply prompt engineering techniques to be more specific",
      "Limit the number of concurrent users accessing GitHub Copilot Chat"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "Applying prompt engineering best practices—such as being specific, providing constraints, breaking down complex tasks into smaller iterative steps, and declaring types—yields substantially higher quality and more accurate responses from Copilot Chat.",
    "reference": "CertLibrary GH-300 Question 12 / Microsoft Learn GH-300 Study Guide",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer C)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q13",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Few-Shot Prompting Mechanism",
    "difficulty": "Medium",
    "question": "What is few-shot prompting?",
    "options": [
      "Telling GitHub Copilot to try multiple times to answer the prompt",
      "Telling GitHub Copilot to iterate several times on the answer before returning it to you",
      "Telling GitHub Copilot from which sources it should base the response on",
      "Telling GitHub Copilot about the mechanism you want it to use and how to incorporate that into the response"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "In the context of the GH-300 curriculum, few-shot prompting involves illustrating the expected mechanics and transformations through demonstrations/examples, guiding the model on how to incorporate those patterns into its generation.",
    "reference": "CertLibrary GH-300 Question 13 / Prompt Engineering Principles",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer D)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q14",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Code Refactoring Support",
    "difficulty": "Medium",
    "question": "In what ways can GitHub Copilot support a developer during the code refactoring process? Each correct answer presents part of the solution. (Choose two.)",
    "options": [
      "By providing suggestions for improving code readability and maintainability based on best practices.",
      "By offering code transformation examples that enhance performance and reduce complexity.",
      "By independently ensuring compliance with regulatory standards across industries.",
      "By autonomously refactoring entire codebases to the latest programming language."
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "Copilot supports refactoring by suggesting clearer naming, modular structure, and simplified logic for maintainability, and providing concrete code transformations that simplify algorithmic complexity or enhance performance. It does not autonomously refactor entire codebases without human intervention.",
    "reference": "CertLibrary GH-300 Question 14 / Refactoring with GitHub Copilot",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer AB)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q15",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Code Quality & Human Review",
    "difficulty": "Easy",
    "question": "What is one of the recommended practices when using GitHub Copilot Chat to enhance code quality?",
    "options": [
      "Rely solely on Copilot's suggestions without reviewing them.",
      "Regularly review and refactor the code suggested by Copilot.",
      "Disable Copilot's inline suggestions.",
      "Avoid using Copilot for complex tasks."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Best practices mandate that developers continuously review, test, and refactor AI-suggested code rather than blindly accepting it, ensuring high code quality, security, and logical correctness.",
    "reference": "CertLibrary GH-300 Question 15 / Responsible AI in Software Engineering",
    "communityStats": "100% Verified Match (CertLibrary Source: Answer B)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q18",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Transparency in Content Filtering",
    "difficulty": "Medium",
    "question": "A social media manager wants to use AI to filter content. How can they promote transparency in the platform’s AI operations?",
    "options": [
      "By providing clear explanations about the types of content the AI is designed to filter and how it arrives at its conclusion.",
      "By relying on a well-regarded AI development company.",
      "By regularly updating the AI filtering algorithm.",
      "By focusing on user satisfaction with the content filtering."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> requires providing clear, understandable explanations to users and stakeholders about what content an AI system filters, its intended capabilities and limitations, and how it reaches filtering conclusions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Vendor reputation, silent algorithm updates, or user satisfaction metrics do not make an AI system's decision-making intelligible—only clear disclosures and explainability satisfy <strong>Transparency</strong>.</div>",
    "reference": "ITExams GH-300 Question #4 • Microsoft Responsible AI Principles: Transparency",
    "communityStats": "Verified • ITExams #4",
    "practiceSet": "ITExams Bank"
  },
  {
    "id": "GH300-Q19",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Chat Knowledge Sources",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot Chat utilize its training data and external sources to generate responses when answering coding questions in enterprise environments?",
    "options": [
      "It relies exclusively on its pre-trained model weights and cannot access repository files.",
      "It combines its foundational training dataset, code and context in user repositories, and external sources like Bing (when enabled).",
      "It uses user-provided Markdown documentation exclusively.",
      "It queries public Stack Overflow posts in real time for every query."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Copilot Chat blends multiple information channels: foundational model training data, active workspace repository context (via semantic search/indexing), and optional external web search grounding (Bing search in Copilot Enterprise) to formulate accurate responses.",
    "reference": "ExamTopics GH-300 Topic 1 Q5 / Copilot Enterprise Architecture",
    "communityStats": "96% Community Consensus (ExamTopics Topic 1 Q5)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q21",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Bug Fixing Slash Command (/fix)",
    "difficulty": "Easy",
    "question": "When compiler errors or syntax warnings are flagged by your IDE on a highlighted code snippet, which built-in slash command asks Copilot to propose a targeted fix?",
    "options": [
      "/debug",
      "/resolve",
      "/fix",
      "/patch"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "The `/fix` command instructs Copilot Chat to analyze the active selection, diagnose errors, and propose an inline fix with an interactive diff view.",
    "reference": "ExamTopics GH-300 Topic 2 Q6 / GitHub Copilot Chat Commands: /fix",
    "communityStats": "99% Community Consensus (ExamTopics Topic 2 Q6)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q22",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Generating Shell Commands via CLI",
    "difficulty": "Medium",
    "question": "Which command in the GitHub Copilot CLI extension is used to generate shell, git, or gh commands from natural language descriptions in your terminal?",
    "options": [
      "gh copilot suggest",
      "gh ai prompt",
      "gh cli terminal-run",
      "gh copilot execute"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "The `gh copilot suggest` command translates natural language questions into executable shell, git, or gh CLI commands with an interactive review prompt.",
    "reference": "ExamTopics GH-300 Topic 2 Q12 / GitHub Copilot in the CLI",
    "communityStats": "98% Community Consensus (ExamTopics Topic 2 Q12)",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q23",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot for Azure DevOps without GitHub Enterprise",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan could an Azure DevOps organization use without requiring a GitHub Enterprise license?",
    "options": [
      "GitHub Copilot Enterprise",
      "GitHub Copilot for Azure DevOps",
      "Copilot Teams",
      "GitHub Copilot Individual"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Historically marketed as <strong>GitHub Copilot for Azure DevOps</strong> (and provisioned today via <strong>GitHub Copilot Business for non-GHE customers</strong>), this offering allows Azure DevOps organizations to license and manage Copilot seats without purchasing full GitHub Enterprise Cloud repository licenses.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <em>GitHub Copilot Enterprise</em> requires GitHub Enterprise Cloud, <em>Copilot Teams</em> is not a real plan, and <em>Copilot Individual</em> cannot be centrally managed by an organization.</div>",
    "reference": "ExamHeist GH-300 Q14 • GitHub Docs: GitHub Copilot Business for non-GHE customers",
    "communityStats": "Verified • ExamHeist #14 / ExamTopics",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q24",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Visual Studio /optimize Slash Command",
    "difficulty": "Easy",
    "question": "What is the primary role of the '/optimize' slash command in Visual Studio?",
    "options": [
      "Translates code into a more performant language.",
      "Automatically formats the code according to the selected style guide.",
      "Summarizes your documentation into more maintainable and readable formats.",
      "Enhances the performance of the selected code by analyzing its runtime complexity."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>In <strong>Visual Studio</strong>, the <code>/optimize</code> slash command in Copilot Chat analyzes the <strong>runtime and algorithmic complexity</strong> of the selected code and proposes concrete refactoring changes to improve execution speed and resource efficiency.</p>",
    "reference": "ExamHeist GH-300 Q13 • Microsoft Learn: GitHub Copilot Chat slash commands in Visual Studio",
    "communityStats": "Verified • ExamHeist #13 / ExamTopics",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q25",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Repository Custom Instructions (.github)",
    "difficulty": "Medium",
    "question": "An engineering team wants all developers in a specific repository to receive GitHub Copilot Chat suggestions formatted strictly in TypeScript with snake_case naming for database models and Jest test syntax. Where should they configure these persistent repository-level instructions?",
    "options": [
      "Inside the root `.vscode/settings.json` file under `copilot.customRules`.",
      "In a file named `.github/copilot-instructions.md` located at the root of the repository.",
      "Inside `.github/workflows/copilot-governance.yml`.",
      "Inside the project `README.md` under an `## AI Guidelines` header."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "GitHub Copilot natively reads `.github/copilot-instructions.md` at the repository root and automatically prepends these guidelines as system context for Copilot Chat sessions.",
    "reference": "GitHub Docs: Adding repository custom instructions for GitHub Copilot",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q26",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Content Exclusions vs .gitignore",
    "difficulty": "Hard",
    "question": "A security compliance auditor discovers that developers have private encryption keys stored in `.env.vault`. The `.gitignore` file already includes `.env.vault`. Does `.gitignore` automatically prevent GitHub Copilot from reading the file if a developer opens it in their IDE?",
    "options": [
      "Yes, GitHub Copilot automatically honors `.gitignore` and ignores any excluded files in active editor buffers.",
      "No, `.gitignore` only instructs git which files not to track. You must configure 'Content Exclusions' in GitHub organization/repository settings to block Copilot from accessing the file content.",
      "Yes, but only if the file size is under 50 KB.",
      "No, because Copilot bypasses all security rules when running locally."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "`.gitignore` controls Git tracking, not editor extension buffer inspection. To prevent Copilot from reading sensitive files opened in IDE buffers, organization administrators must configure Content Exclusions.",
    "reference": "GitHub Docs: Excluding content from GitHub Copilot",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q27",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Completions Panel (10 Suggestions)",
    "difficulty": "Hard",
    "question": "While coding in VS Code, GitHub Copilot suggests a single inline completion (ghost text). The developer wants to inspect up to 10 alternative synthesis completions generated by Copilot in a dedicated panel. Which key binding triggers this panel?",
    "options": [
      "Ctrl + Enter (Windows/Linux) or Cmd + Enter (macOS)",
      "Alt + ] (Windows/Linux) or Option + ] (macOS)",
      "Ctrl + Shift + P -> 'Copilot: Refresh'",
      "Shift + Tab"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Pressing `Ctrl + Enter` (or `Cmd + Enter`) opens the GitHub Copilot completions panel, displaying up to 10 synthesized suggestions for comparison.",
    "reference": "GitHub Docs: Viewing multiple suggestions in the Copilot pane",
    "communityStats": "94% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q28",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Cycling Inline Suggestions",
    "difficulty": "Easy",
    "question": "What shortcut allows a developer on Windows to cycle forward through alternative inline ghost text suggestions directly in the editor buffer?",
    "options": [
      "Alt + ]",
      "Ctrl + Space",
      "Ctrl + Shift + Down",
      "F12"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "`Alt + ]` cycles forward to the next inline suggestion on Windows/Linux (`Option + ]` on macOS), while `Alt + [` cycles backward.",
    "reference": "GitHub Copilot Keyboard Shortcuts Reference",
    "communityStats": "99% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q29",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Copilot Chat /tests Slash Command",
    "difficulty": "Easy",
    "question": "When using GitHub Copilot Chat to generate unit tests, which slash command would you use?",
    "options": [
      "/create-tests",
      "/generate-tests",
      "/tests",
      "/init-tests"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>The built-in <code>/tests</code> slash command in GitHub Copilot Chat generates unit tests for the currently selected code or active file using your project's testing framework conventions.</p>",
    "reference": "ExamHeist GH-300 Q94 • GitHub Docs: Copilot Chat slash commands (/tests)",
    "communityStats": "Verified • ExamHeist #94",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q30",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Inline Chat Invocation",
    "difficulty": "Easy",
    "question": "Which keyboard shortcut invokes the Inline Chat bar directly within the active editor editor canvas in VS Code?",
    "options": [
      "Ctrl + I (Windows/Linux) or Cmd + I (macOS)",
      "Ctrl + Shift + C",
      "Alt + Enter",
      "F2"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "`Ctrl + I` (or `Cmd + I` on macOS) launches Inline Chat directly at the cursor position for rapid targeted edits and refactoring.",
    "reference": "VS Code Copilot Documentation: Inline Chat",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q31",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Explaining Terminal Commands",
    "difficulty": "Easy",
    "question": "A developer encounters an enigmatic command: `find . -type f -name '*.log' -mtime +30 -exec rm -f {} +`. What Copilot CLI command can explain each flag and safeguard against accidental deletion?",
    "options": [
      "gh copilot explain \"find . -type f -name '*.log' -mtime +30 -exec rm -f {} +\"",
      "gh copilot inspect --verbose",
      "gh ai debug-command",
      "gh copilot decode"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "`gh copilot explain` breaks down terminal commands and flags in plain language to prevent operational errors.",
    "reference": "GitHub Docs: gh copilot explain",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q32",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Copilot CLI Shell Aliases",
    "difficulty": "Hard",
    "question": "To improve terminal productivity, GitHub Copilot CLI setup documentation suggests configuring shell aliases. Which standard aliases are recommended for `gh copilot suggest` and `gh copilot explain` respectively?",
    "options": [
      "`ghcs` for suggest, and `ghce` for explain",
      "`cps` for suggest, and `cpx` for explain",
      "`copilot-s` and `copilot-e`",
      "`ai-gen` and `ai-doc`"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "The official GitHub Copilot CLI documentation recommends creating `ghcs` for `gh copilot suggest` and `ghce` for `gh copilot explain`.",
    "reference": "GitHub Copilot in the CLI: Shell aliases setup",
    "communityStats": "95% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q33",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Terminal Participant in Copilot Chat",
    "difficulty": "Medium",
    "question": "Inside the VS Code integrated terminal, a build script fails with an unfamiliar stack trace. How can you query Copilot Chat with the terminal error buffer directly attached as context?",
    "options": [
      "Use the `@terminal` chat participant in Copilot Chat.",
      "Run `git push --copilot-fix`.",
      "Pipe the terminal output to `gh copilot --stdin`.",
      "Add `copilot.debug = true` into `.bashrc`."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "The `@terminal` participant enables Copilot Chat to access the integrated terminal's active buffer, exit codes, and recent commands.",
    "reference": "VS Code Copilot Documentation: @terminal participant",
    "communityStats": "96% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q34",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Knowledge Bases",
    "difficulty": "Medium",
    "question": "In GitHub Copilot Enterprise, what is the primary function of creating a 'Knowledge Base'?",
    "options": [
      "To generate automated weekly PDF reports on developer productivity metrics.",
      "To index and ground Copilot Chat answers against curated collections of internal Markdown documentation and repository content across the enterprise.",
      "To replace standard unit test suites with machine learning validators.",
      "To store encrypted copies of developer private SSH keys."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Knowledge Bases in Copilot Enterprise let organizations bundle internal docs and repositories so Copilot Chat answers are grounded in proprietary enterprise standards and APIs.",
    "reference": "GitHub Copilot Enterprise Documentation: Knowledge Bases",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q35",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Pull Request Summaries",
    "difficulty": "Easy",
    "question": "Which feature on GitHub.com allows engineers to automatically generate an overview and breakdown of changes for a newly opened pull request using Copilot?",
    "options": [
      "Copilot Pull Request Summaries ('Summary' button in the PR description editor)",
      "Copilot Auto-Merge Bot",
      "GitHub Actions `gh pr review --ai`",
      "Copilot CodeQL Security Scanner"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Copilot Pull Request Summaries allows developers to generate an overview of PR changes and impacted files with a single click in the PR description editor.",
    "reference": "GitHub Docs: Using Copilot to write pull request descriptions",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q36",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Customer Copyright Commitment (IP Indemnification)",
    "difficulty": "Hard",
    "question": "A financial institution has strict compliance rules prohibiting commercial AI tools that do not offer intellectual property (IP) indemnification. Does GitHub provide IP indemnification for Copilot Business and Enterprise customers who keep public code matching set to Blocked?",
    "options": [
      "No, AI-generated code is always as-is without legal defense from Microsoft.",
      "Yes, Microsoft extends its Customer Copyright Commitment (IP indemnification) to Copilot commercial customers, provided the public code matching filter is enabled.",
      "Only if the customer pays an additional monthly insurance premium per seat.",
      "Only for code written in C# and TypeScript."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Microsoft's Customer Copyright Commitment defends commercial customers against third-party copyright claims arising from Copilot output, provided the public code filter is enabled.",
    "reference": "Microsoft Customer Copyright Commitment / GitHub Copilot Trust Center",
    "communityStats": "94% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q38",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Content Exclusion Path Syntax",
    "difficulty": "Medium",
    "question": "Which syntax pattern in Content Exclusions will prevent Copilot from reading any files inside any `credentials` folder across all repositories in an organization?",
    "options": [
      "**/credentials/**",
      "$credentials$",
      "--ignore credentials",
      "git:credentials:all"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Copilot Content Exclusions support glob expressions. The pattern `**/credentials/**` matches any folder named `credentials` and all files within it across all repositories in the scope.",
    "reference": "GitHub Docs: Content Exclusion Pattern Syntax",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q39",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Content Exclusion Propagation Delay",
    "difficulty": "Medium",
    "question": "How long does it take content exclusion to add or be updated?",
    "options": [
      "Up to 30 minutes",
      "60-90 minutes",
      "45-60 minutes",
      "24 hours"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>After an organization owner or repository administrator adds or updates a <strong>content exclusion</strong> rule, it takes <strong>up to 30 minutes</strong> for the updated policy to propagate to active IDE extensions (reloading or restarting the IDE fetches the policy immediately).</p>",
    "reference": "ExamHeist GH-300 Q113 • GitHub Docs: Excluding content from GitHub Copilot",
    "communityStats": "Verified • ExamHeist #113",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q40",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Seat Assignment Management",
    "difficulty": "Medium",
    "question": "In GitHub Copilot Business, what are the three supported methods an organization owner can use to assign Copilot seats to developers?",
    "options": [
      "Assign to all existing and future members, assign to specific teams, or assign to selected individual users.",
      "Assign by IP subnet, assign by GitHub star count, or assign by pull request volume.",
      "Assign only to repository owners; other users cannot be licensed.",
      "Assign via Windows Active Directory GPO exclusively."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Organizations can assign seats to: (1) All members (auto-assigns seats to current and future members), (2) Specific teams, or (3) Selected individual members.",
    "reference": "GitHub Docs: Managing Copilot seat assignment in your organization",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q41",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Seat Revocation Behavior",
    "difficulty": "Medium",
    "question": "When a developer's Copilot seat is unassigned or revoked by an administrator, what happens to their active IDE session?",
    "options": [
      "Their local IDE is uninstalled automatically.",
      "Their next completion request fails authentication with an unauthorized (401/403) status, and Copilot suggestions stop appearing.",
      "They can continue using Copilot offline indefinitely.",
      "All previously committed code by that developer is deleted from GitHub."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Revoking a license causes subsequent token validation calls to fail with 401/403 errors, and Copilot ceases generating suggestions immediately.",
    "reference": "GitHub Enterprise Licensing Administration",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q42",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Enterprise Audit Log Verification",
    "difficulty": "Medium",
    "question": "Where can an enterprise security administrator review which organization owners modified the public code filter policy or updated content exclusion paths?",
    "options": [
      "The GitHub Enterprise Audit Log",
      "The Copilot telemetry CSV download from Azure Monitor",
      "The Git commit history of the `.github` repository",
      "The local developer machine's `%APPDATA%/GitHub/Copilot/audit.json`"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Administrative configuration events (such as changing public code filters or content exclusions) are logged in the GitHub Enterprise Audit Log (`copilot.configuration_changed`).",
    "reference": "GitHub Docs: Auditing GitHub Copilot events",
    "communityStats": "96% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q43",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Prompt Drift & Context Window Reset",
    "difficulty": "Hard",
    "question": "You have been troubleshooting a backend bug in a long GitHub Copilot Chat session for over 30 minutes. Copilot starts hallucinating obsolete variables and repeatedly recommends a deprecated library that you previously discarded earlier in the chat. What is the recommended best practice to resolve this?",
    "options": [
      "Repeat the original prompt with `DO NOT USE DEPRECATED LIBRARY` in all capital letters.",
      "Clear the chat context and start a brand-new conversation thread with a concise summary of the current task.",
      "Restart the IDE to wipe the Copilot language server binary cache.",
      "Increase the timeout setting in `.vscode/extensions.json`."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Long chat threads suffer from context window saturation and prompt drift. Clearing the thread and starting a fresh session with a focused prompt restores optimal output quality.",
    "reference": "Microsoft GH-300 Study Guide: Managing Context and Prompt Quality",
    "communityStats": "93% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q44",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Slash Commands - /clear",
    "difficulty": "Easy",
    "question": "Which slash command resets the current Copilot Chat conversation thread and wipes the active context history in VS Code?",
    "options": [
      "/reset",
      "/clear",
      "/wipe",
      "/restart"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Typing `/clear` in Copilot Chat wipes the ongoing conversation history and clears the token context buffer.",
    "reference": "GitHub Copilot Chat Slash Commands: /clear",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q45",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Persona and Role Prompting",
    "difficulty": "Medium",
    "question": "A developer formats a prompt: 'You are an expert DevOps engineer specializing in secure Kubernetes ingress configurations. Audit the following YAML file for security flaws.' What prompting strategy is being applied?",
    "options": [
      "Persona / Role Prompting",
      "Zero-shot Chain of Verification",
      "Self-Consistency Sampling",
      "Tree-of-Thought Search"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Role/Persona Prompting instructs the LLM to adopt a specific persona, focusing its vocabulary, depth, and domain expertise on the requested subject.",
    "reference": "Microsoft GH-300: Advanced Prompt Engineering Strategies",
    "communityStats": "96% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q46",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Negative Constraints in Prompting",
    "difficulty": "Medium",
    "question": "When prompting Copilot to create a data-fetching function, you specify: 'Write a data fetcher in vanilla JavaScript. Do not use jQuery or external Axios libraries. Use the native fetch API.' Why is defining negative constraints helpful?",
    "options": [
      "It limits the token budget and eliminates unwanted library dependencies from the suggested output.",
      "It disables Copilot's network connections.",
      "It forces Copilot to generate assembly code.",
      "It causes Copilot to run the code in a sandbox."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Negative constraints explicitly eliminate unwanted libraries, patterns, or frameworks from the suggestion search space.",
    "reference": "Prompt Engineering Best Practices for GitHub Copilot",
    "communityStats": "95% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q47",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Chain-of-Thought Prompting",
    "difficulty": "Hard",
    "question": "Which prompting technique involves instructing Copilot to 'think step by step' or outline its reasoning process before writing the final code block?",
    "options": [
      "Chain-of-Thought (CoT) Prompting",
      "One-shot Priming",
      "Syntactic Masking",
      "Stochastic Gradient Descent"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Chain-of-Thought (CoT) prompting encourages the model to generate intermediate steps, significantly enhancing accuracy on complex algorithmic tasks.",
    "reference": "Microsoft Learn: Prompt Engineering for Generative AI",
    "communityStats": "95% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q48",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Chat Variables - #terminalSelection",
    "difficulty": "Medium",
    "question": "You run a command in the integrated terminal that outputs a compilation error stack trace. How can you directly pass only the highlighted lines of terminal text into Copilot Chat?",
    "options": [
      "Use the `#terminalSelection` context variable in your prompt.",
      "Run `copilot attach --selection`.",
      "Use `#console:active`.",
      "Type `cat terminal.log | copilot`."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "`#terminalSelection` inserts the highlighted terminal text directly into the Copilot Chat prompt context.",
    "reference": "GitHub Copilot Chat Reference Guide: Chat Variables",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q49",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Documentation Generation (/doc)",
    "difficulty": "Easy",
    "question": "A developer wants to add JSDoc/docstring comments conforming to language standards for an undocumented API handler. Which slash command in Copilot Chat or Inline Chat is specifically designed for this?",
    "options": [
      "/doc",
      "/comment",
      "/markdown",
      "/annotate"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "The `/doc` slash command generates documentation comments (JSDoc, Docstrings, XML docs) tailored to the selected function or class.",
    "reference": "GitHub Copilot Chat Slash Commands: /doc",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q50",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Dismissing Ghost Text Suggestions",
    "difficulty": "Easy",
    "question": "What key can a developer press in the editor to immediately dismiss an active inline ghost text suggestion without accepting it?",
    "options": [
      "Esc",
      "Backspace",
      "Ctrl + Z",
      "Delete"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Pressing `Esc` immediately dismisses pending inline ghost text suggestions without modifying editor contents.",
    "reference": "GitHub Copilot Keyboard Reference",
    "communityStats": "99% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q51",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Partial Word-by-Word Acceptance",
    "difficulty": "Hard",
    "question": "In VS Code, Copilot suggests a multi-line function completion, but you only want to accept the next word of the suggestion rather than the entire block. Which shortcut allows word-by-word acceptance?",
    "options": [
      "Ctrl + Right Arrow (Windows/Linux) or Cmd + Right Arrow (macOS)",
      "Shift + Tab",
      "Alt + Enter",
      "Ctrl + Space"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Pressing `Ctrl + Right Arrow` (`Cmd + Right Arrow` on macOS) accepts the next word of an inline suggestion.",
    "reference": "VS Code Copilot: Accepting partial suggestions",
    "communityStats": "94% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q52",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Slash Commands - /setupTests",
    "difficulty": "Medium",
    "question": "In a repository that does not yet have a testing harness configured, which slash command can Copilot Chat execute to discover and scaffold testing framework configurations?",
    "options": [
      "/setupTests",
      "/install-jest",
      "/init-unit",
      "/config-testing"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "`/setupTests` detects the project language and framework and scaffolds test runner dependencies and configuration files.",
    "reference": "GitHub Copilot Chat Slash Commands: /setupTests",
    "communityStats": "93% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q53",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot in JetBrains IDEs",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot operate within JetBrains IDEs (such as IntelliJ IDEA, PyCharm, and WebStorm)?",
    "options": [
      "JetBrains does not support GitHub Copilot.",
      "Through the official GitHub Copilot plugin available in the JetBrains Marketplace, supporting inline completions and Copilot Chat.",
      "Only through external web browser tabs.",
      "Only via local Docker containers."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "The official GitHub Copilot extension for JetBrains IDEs integrates ghost text completions, completions pane, and Chat tool windows directly in IntelliJ IDEA, PyCharm, and WebStorm.",
    "reference": "GitHub Docs: Installing GitHub Copilot in JetBrains IDEs",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q54",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Visual Studio 2022 Integration",
    "difficulty": "Medium",
    "question": "Which Visual Studio 2022 component must be enabled to configure GitHub Copilot features enterprise-wide?",
    "options": [
      "The GitHub Copilot extension included directly in the Visual Studio Installer workloads.",
      "Visual Studio 6.0 compatibility pack.",
      "Direct X Graphics Diagnostic SDK.",
      "Silverlight Tools."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Visual Studio 2022 (version 17.10+) includes GitHub Copilot and Copilot Chat as unified built-in workloads managed via the Visual Studio Installer.",
    "reference": "Microsoft Learn: Visual Studio Copilot integration",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q55",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Multi-Model Selection in Copilot",
    "difficulty": "Hard",
    "question": "GitHub Copilot supports model switching in Copilot Chat for supported enterprise tiers. Which models are available as selectable reasoning engines in Copilot Chat?",
    "options": [
      "OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, and Google Gemini 1.5 Pro",
      "Only Llama 1 7B",
      "Only GPT-2",
      "DeepSeek-V1 only"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "GitHub Copilot's multi-model architecture allows developers to switch between frontier models in Copilot Chat, including Claude 3.5 Sonnet, GPT-4o, and Gemini 1.5 Pro.",
    "reference": "GitHub Universe / Copilot Multi-Model Architecture",
    "communityStats": "96% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q56",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Executing CLI Suggestions Safely",
    "difficulty": "Medium",
    "question": "When `gh copilot suggest` proposes a command, what interactive safety prompt does it present before the command runs on your machine?",
    "options": [
      "It requires user confirmation with options to Execute command, Copy to clipboard, or Revise query before execution.",
      "It automatically runs the command immediately without user confirmation.",
      "It sends an email to the enterprise security team.",
      "It reboots the operating system in safe mode."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "The CLI never automatically runs commands blindly. It provides an interactive prompt allowing users to execute, copy to clipboard, or revise the query.",
    "reference": "GitHub Copilot CLI User Guide",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q57",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Targeting Shell Environments in CLI",
    "difficulty": "Medium",
    "question": "When running `gh copilot suggest`, you are prompted to specify the command target type. Which three target command types are supported?",
    "options": [
      "Generic Shell command, `gh` command, or `git` command",
      "Assembly, Rust, or Fortran",
      "PostgreSQL, MySQL, or Oracle",
      "Kubernetes, Docker, or Terraform only"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "`gh copilot suggest` allows users to target generic shell commands, GitHub CLI (`gh`) commands, or `git` commands.",
    "reference": "GitHub Docs: Target selection in gh copilot suggest",
    "communityStats": "96% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q58",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Prerequisites for Copilot CLI",
    "difficulty": "Easy",
    "question": "Which prerequisites are required to use GitHub Copilot in the CLI?",
    "options": [
      "GitHub CLI (`gh`) installed, authenticated with a GitHub account having an active Copilot subscription, and the `gh-copilot` extension installed.",
      "Visual Studio Enterprise installed on Windows.",
      "A local GPU with 16GB of VRAM.",
      "An active Azure Kubernetes cluster."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Requirements: GitHub CLI (`gh`), authenticated GitHub credentials with Copilot access, and the `gh extension install github/gh-copilot` extension.",
    "reference": "GitHub Docs: Installing GitHub Copilot in the CLI",
    "communityStats": "99% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q59",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "PowerShell Integration in Windows",
    "difficulty": "Medium",
    "question": "How can a Windows PowerShell user configure the `ghcs` and `ghce` aliases to persist across all new PowerShell sessions?",
    "options": [
      "Add `Invoke-Expression (gh copilot alias -- powershell | Out-String)` to the PowerShell profile script `$PROFILE`.",
      "Create a batch script in `C:\\Windows\\System32`.",
      "Re-type the function manually every time a console is launched.",
      "Change the BIOS boot order."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Adding `Invoke-Expression (gh copilot alias -- powershell | Out-String)` to your PowerShell `$PROFILE` ensures aliases load in every session.",
    "reference": "GitHub Docs: PowerShell alias configuration",
    "communityStats": "95% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q61",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Responsible AI Principles - Inclusiveness",
    "difficulty": "Easy",
    "question": "Ensuring that GitHub Copilot extensions comply with screen reader accessibility, high-contrast themes, and keyboard-only navigation aligns directly with which Responsible AI principle?",
    "options": [
      "Inclusiveness",
      "Fairness",
      "Privacy",
      "Accountability"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "'Inclusiveness' requires AI systems to empower everyone, ensuring accessibility for developers with physical, sensory, or cognitive differences.",
    "reference": "Microsoft Responsible AI Principles: Inclusiveness",
    "communityStats": "98% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q62",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Managing AI Hallucinations",
    "difficulty": "Hard",
    "question": "When writing code with GitHub Copilot, you notice it suggests invoking a nonexistent method `crypto.generateQuantumKey()`. What is this phenomenon called, and what is the proper engineering remedy?",
    "options": [
      "Prompt Drift; remedy by increasing the GPU clock speed.",
      "Hallucination; remedy by verifying APIs against official package documentation and writing automated compiler tests.",
      "Overfitting; remedy by clearing the IDE workspace cache.",
      "Context Poisoning; remedy by converting code to plain JavaScript."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "Hallucinations occur when generative models produce plausible-sounding but non-existent code. Developers must verify APIs against official documentation and unit tests.",
    "reference": "Exam GH-300: Copilot Capabilities and Hallucination Mitigation",
    "communityStats": "96% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q63",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Vulnerability Scanning of AI Output",
    "difficulty": "Medium",
    "question": "Which integrated GitHub capability can automatically scan Copilot suggestions for known vulnerabilities and provide automated security remediation suggestions?",
    "options": [
      "GitHub Advanced Security (GHAS) with CodeQL code scanning and Copilot Autofix",
      "GitHub Pages",
      "GitHub Sponsors",
      "Git LFS (Large File Storage)"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "GitHub Advanced Security with CodeQL and Copilot Autofix scans code and PRs for vulnerabilities, proposing verified code fixes automatically.",
    "reference": "GitHub Docs: About Copilot autofix for CodeQL code scanning",
    "communityStats": "97% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q64",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Preventing Model Contamination",
    "difficulty": "Hard",
    "question": "Under GitHub's Enterprise terms, are customer private repository code and prompts ever used to train the global foundational language models serving other customers?",
    "options": [
      "Yes, all suggestions are continually fed back into public model training.",
      "No, for GitHub Copilot Business and Enterprise, customer prompts and suggestions are never used as training data for public models.",
      "Only if the developer has fewer than 5 commits per month.",
      "Yes, but code is anonymized after 90 days."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "GitHub commits in its enterprise privacy terms that customer code and prompts are never used to train public foundation models.",
    "reference": "GitHub Copilot Trust Center Privacy Policy",
    "communityStats": "99% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "GH300-Q65",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Fine-Tuned Custom Models",
    "difficulty": "Hard",
    "question": "What is the primary advantage of utilizing Fine-Tuned Custom Models in GitHub Copilot Enterprise?",
    "options": [
      "It allows Copilot to generate suggestions customized to an enterprise's proprietary internal frameworks, legacy APIs, and private libraries with higher relevance.",
      "It guarantees 100% bug-free code generation with formal verification.",
      "It makes code compile 10x faster in CI/CD pipelines.",
      "It eliminates the need for software licenses across all third-party software."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "Fine-tuned models adapt Copilot to an enterprise's private codebases, generating suggestions aligned with internal frameworks, patterns, and conventions.",
    "reference": "GitHub Copilot Enterprise: Custom Models Architecture",
    "communityStats": "95% Community Consensus",
    "practiceSet": "Core Exam Bank"
  },
  {
    "id": "ELM-Q001",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Fairness",
    "difficulty": "Easy",
    "question": "Which Microsoft ethical AI principle is aimed at ensuring AI systems treat all people equally?",
    "options": [
      "Inclusiveness",
      "Privacy and Security",
      "Fairness",
      "Reliability and Safety"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Fairness</strong> requires AI systems to treat people equitably, avoid discriminatory outcomes, and minimize bias in data, modeling, and evaluation. Microsoft guidance stresses diverse datasets, bias measurement, mitigation techniques, and continuous monitoring to uphold <strong>Fairness</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Fairness</strong> addresses harms from <strong>biased data</strong> and <strong>uneven model performance</strong> across groups, use practices like <strong>dataset balance checks</strong>, <strong>bias metrics</strong> (for example, demographic parity, equal opportunity), and <strong>mitigation</strong> (for example, rebalancing, threshold tuning), combined with <strong>human review</strong> and ongoing <strong>monitoring</strong> in production.</div><ul class=\"exp-tips-list\"><li>If the stem mentions <strong>equal treatment</strong>, <strong>bias mitigation</strong>, or <strong>equitable outcomes</strong>, choose <strong>Fairness</strong>.</li><li><strong>Inclusiveness</strong> focuses on accessible design, <strong>Reliability and Safety</strong> on dependable operation, <strong>Privacy and Security</strong> on protecting data.</li></ul>",
    "reference": "Responsible AI principles, overview • Fairness in machine learning • Responsible AI in Azure workloads (Practice Test 01 #001)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q002",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "content filters",
    "difficulty": "Hard",
    "question": "Which types of prompts or code snippets might be flagged by the GitHub Copilot toxicity filter? (Choose two)",
    "options": [
      "Sexually explicit content",
      "Code with logical errors",
      "Hate speech or discriminatory language",
      "Strong personal opinions in comments"
    ],
    "correctAnswer": [
      0,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>Copilot applies <strong>content filters</strong> to reduce harmful or inappropriate material. Prompts or completions containing <strong>sexually explicit content</strong> or <strong>hate speech/discriminatory language</strong> may be blocked, while <strong>logical errors</strong> and <strong>personal opinions</strong> are not toxicity categories.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Content filters focus on blocking <strong>harmful language</strong> categories, they are separate from <strong>content exclusion</strong>, code scanning, or license policy, and they do not correct <strong>logic</strong> or <strong>style</strong>.</div><ul class=\"exp-tips-list\"><li>Map <strong>toxicity</strong> to <strong>sexual content</strong> and <strong>hate speech</strong>, not to <strong>code quality issues</strong> or <strong>opinions</strong>.</li><li>Filters apply to both <strong>input</strong> and <strong>output</strong>, they complement other governance controls.</li></ul>",
    "reference": "Responsible use of GitHub Copilot inline suggestions • Responsible use of GitHub Copilot Chat in GitHub • How we evaluate models for GitHub Copilot (Practice Test 01 #002)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q003",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Accountability",
    "difficulty": "Medium",
    "question": "Which Responsible AI principle is focused on ensuring people remain accountable for the deployment and impact of AI systems?",
    "options": [
      "Transparency",
      "Accountability",
      "Inclusiveness",
      "Reliability and Safety"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Accountability</strong> keeps <strong>humans and organizations</strong> responsible for AI outcomes, with <strong>governance</strong>, <strong>oversight</strong>, and <strong>escalation</strong> so people can intervene, correct errors, and own decisions rather than shifting responsibility to technology.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Put <strong>Accountability</strong> into practice with <strong>clear ownership</strong>, <strong>review boards</strong>, <strong>audit trails</strong>, and <strong>incident response</strong> procedures that enable people to <strong>override</strong> or <strong>roll back</strong> harmful AI behavior.</div><ul class=\"exp-tips-list\"><li>If a stem mentions <strong>governance</strong>, <strong>human oversight</strong>, <strong>escalation</strong>, or <strong>responsibility for outcomes</strong>, choose <strong>Accountability</strong>.</li><li><strong>Transparency</strong> covers <strong>explainability and disclosures</strong>, <strong>Reliability and Safety</strong> covers <strong>dependable operation</strong>, <strong>Inclusiveness</strong> covers <strong>accessible experiences</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Apply responsible AI principles, module • Responsible AI in Azure workloads (Practice Test 01 #003)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q004",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Reliability and Safety",
    "difficulty": "Medium",
    "question": "Which principle requires AI systems to be dependable, consistent, and work as intended under expected conditions?",
    "options": [
      "Inclusiveness",
      "Privacy and Security",
      "Reliability and Safety",
      "Fairness"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Reliability and Safety</strong> requires AI systems to <strong>perform as intended</strong>, be <strong>dependable and consistent</strong>, and <strong>operate safely</strong> under expected and challenging conditions. Microsoft guidance emphasizes <strong>rigorous testing</strong>, <strong>validation</strong>, <strong>monitoring</strong>, and <strong>risk mitigation</strong> to prevent harmful or unstable behavior.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Operationalizing <strong>Reliability and Safety</strong> involves <strong>evaluation before deployment</strong>, <strong>guardrails and fallback behaviors</strong>, <strong>live monitoring</strong>, and <strong>incident response</strong> to handle failures without causing harm.</div><ul class=\"exp-tips-list\"><li>If a stem highlights <strong>robust performance</strong>, <strong>testing and validation</strong>, or <strong>safe operation</strong>, choose <strong>Reliability and Safety</strong>.</li><li><strong>Fairness</strong> targets <strong>bias</strong>, <strong>Privacy and Security</strong> targets <strong>data protection</strong>, <strong>Inclusiveness</strong> targets <strong>accessible experiences</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Reliability and safety guidance in Responsible AI • Apply responsible AI principles, module (Practice Test 01 #004)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q005",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Fairness",
    "difficulty": "Easy",
    "question": "Which of the following is not a Microsoft Responsible AI principle?",
    "options": [
      "Fairness",
      "Reliability and Safety",
      "Transparency",
      "Maximizing Profit"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Microsoft’s framework centers on six principles, <strong>Fairness</strong>, <strong>Reliability and Safety</strong>, <strong>Privacy and Security</strong>, <strong>Inclusiveness</strong>, <strong>Transparency</strong>, and <strong>Accountability</strong>. <strong>Maximizing Profit</strong> is not part of the Responsible AI principles.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Remember the six, <strong>Fairness</strong>, <strong>Reliability and Safety</strong>, <strong>Privacy and Security</strong>, <strong>Inclusiveness</strong>, <strong>Transparency</strong>, <strong>Accountability</strong>. Any answer outside these is incorrect.</div><ul class=\"exp-tips-list\"><li>If an option lists a business goal like <strong>Maximizing Profit</strong>, it is not a Responsible AI principle.</li><li>The six principles focus on <strong>people</strong>, <strong>society</strong>, and <strong>trust</strong>, not financial objectives.</li></ul>",
    "reference": "Responsible AI principles, overview • Apply responsible AI principles, module • Responsible AI in Azure workloads (Practice Test 01 #005)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q006",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Privacy and Security",
    "difficulty": "Medium",
    "question": "Which principle emphasizes protecting data, ensuring confidentiality, and maintaining security in AI systems?",
    "options": [
      "Reliability and Safety",
      "Privacy and Security",
      "Fairness",
      "Accountability"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Privacy and Security</strong> focuses on <strong>protecting data</strong>, <strong>preserving confidentiality</strong>, and <strong>preventing unauthorized access or misuse</strong>. Guidance includes <strong>data minimization</strong>, <strong>access controls</strong>, <strong>encryption</strong>, <strong>secure development practices</strong>, and compliance with relevant <strong>privacy regulations</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Operationalizing <strong>Privacy and Security</strong> typically involves <strong>privacy-by-design</strong>, <strong>threat modeling</strong>, <strong>role-based access</strong>, <strong>key management and encryption in transit/at rest</strong>, <strong>logging and monitoring</strong>, and <strong>data retention/deletion policies</strong>.</div><ul class=\"exp-tips-list\"><li>If the stem stresses <strong>data protection</strong>, <strong>confidentiality</strong>, <strong>security controls</strong>, or <strong>regulatory compliance</strong>, choose <strong>Privacy and Security</strong>.</li><li>Contrast with <strong>Reliability and Safety</strong> (robust, safe operation) and <strong>Fairness</strong> (mitigating bias).</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads • Apply responsible AI principles, module (Practice Test 01 #006)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q007",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Inclusiveness",
    "difficulty": "Easy",
    "question": "What is the primary goal of the Inclusiveness principle?",
    "options": [
      "Ensure AI systems are reliable under stress",
      "Ensure AI systems are only used in enterprise settings",
      "Ensure AI systems are accessible and usable by diverse groups of people",
      "Ensure AI systems provide maximum profit"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Inclusiveness</strong> focuses on designing AI so that <strong>people of diverse abilities, backgrounds, and cultures</strong> can access and use it. Guidance emphasizes <strong>accessible experiences</strong>, <strong>representative data</strong>, and <strong>feedback from diverse users</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Operationalizing <strong>Inclusiveness</strong> typically involves <strong>accessibility-by-design</strong>, <strong>inclusive user research</strong>, and <strong>localization</strong> to support different contexts and needs.</div><ul class=\"exp-tips-list\"><li>If the stem mentions <strong>accessibility</strong>, <strong>barrier reduction</strong>, or <strong>broad participation</strong>, choose <strong>Inclusiveness</strong>.</li><li>Contrast with <strong>Fairness</strong> which targets <strong>equitable outcomes</strong>, and <strong>Reliability and Safety</strong> which targets <strong>dependable operation</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads • Apply responsible AI principles, module (Practice Test 01 #007)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q008",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Transparency",
    "difficulty": "Easy",
    "question": "What is a key responsibility under the Transparency principle?",
    "options": [
      "Allowing unrestricted public access to AI data",
      "Making AI system operations understandable to people",
      "Guaranteeing AI systems never malfunction",
      "Ensuring AI systems produce open-source code"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> means providing <strong>clear, understandable information</strong> about how an AI system works, the <strong>data</strong> it uses, and its <strong>limitations and risks</strong>, so stakeholders can assess appropriateness and trustworthiness.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Good practice includes <strong>model cards or documentation</strong>, <strong>user-facing explanations</strong>, and <strong>disclosure</strong> when users are interacting with AI.</div><ul class=\"exp-tips-list\"><li>Look for cues like <strong>explanations</strong>, <strong>disclosures</strong>, <strong>model limits</strong>, or <strong>rationale</strong> for outputs, these map to <strong>Transparency</strong>.</li><li>Transparency <strong>enables</strong> accountability and oversight, it does not guarantee perfect performance.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads • Apply responsible AI principles, module (Practice Test 01 #008)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q009",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "biased or unrepresentative training data",
    "difficulty": "Easy",
    "question": "Which principle addresses the risk of biased or unrepresentative training data?",
    "options": [
      "Accountability",
      "Transparency",
      "Reliability and Safety",
      "Fairness"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Fairness</strong> targets <strong>bias in data and models</strong>, requiring <strong>representative datasets</strong>, <strong>bias measurement</strong>, and <strong>mitigation</strong> to avoid discriminatory outcomes across groups.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Common practices include <strong>dataset balance checks</strong>, <strong>fairness metrics</strong> such as <strong>equal opportunity</strong>, <strong>threshold tuning</strong>, and <strong>human review</strong>.</div><ul class=\"exp-tips-list\"><li>If the stem stresses <strong>bias</strong>, <strong>representativeness</strong>, or <strong>equitable outcomes</strong>, select <strong>Fairness</strong>.</li><li><strong>Reliability and Safety</strong> concerns robustness, <strong>Transparency</strong> concerns explainability, <strong>Accountability</strong> concerns human responsibility.</li></ul>",
    "reference": "Fairness in machine learning • Responsible AI principles, overview • Responsible AI in Azure workloads (Practice Test 01 #009)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q010",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "human oversight",
    "difficulty": "Easy",
    "question": "Why is human oversight critical under the Accountability principle?",
    "options": [
      "To maintain responsibility for outcomes and correct harmful results",
      "To replace organizational governance with automated systems",
      "To ensure AI systems run without any human involvement",
      "To guarantee all AI code is bug-free"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Accountability</strong> requires <strong>people</strong> to own outcomes and <strong>intervene</strong> when AI behaves harmfully or unexpectedly, using <strong>governance</strong>, <strong>escalation</strong>, and <strong>remediation</strong> processes.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Implement with <strong>clear ownership</strong>, <strong>review boards</strong>, <strong>audit logs</strong>, <strong>incident response</strong>, and <strong>kill switches</strong> to pause or roll back problematic behavior.</div><ul class=\"exp-tips-list\"><li>Keywords like <strong>oversight</strong>, <strong>escalation</strong>, <strong>ownership</strong>, <strong>auditability</strong> point to <strong>Accountability</strong>.</li><li>Accountability frameworks <strong>complement</strong> other principles by ensuring actions are taken when risks materialize.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads • Apply responsible AI principles, module (Practice Test 01 #010)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q011",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Transparency",
    "difficulty": "Medium",
    "question": "Which principle requires proactively informing users when AI systems are making decisions that affect them?",
    "options": [
      "Transparency",
      "Inclusiveness",
      "Accountability",
      "Privacy and Security"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> requires that users are <strong>informed</strong> when AI influences decisions that affect them, and that they receive <strong>clear information</strong> about how the system works and its <strong>limitations and risks</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Good practice includes <strong>clear user notifications</strong> when AI assists decisions, <strong>plain language explanations</strong>, and <strong>routes to question or contest</strong> outcomes.</div><ul class=\"exp-tips-list\"><li>Clues like <strong>disclosure</strong>, <strong>explanation</strong>, <strong>AI involvement</strong>, <strong>limitations</strong> point to <strong>Transparency</strong>.</li><li>Distinguish from <strong>Accountability</strong> which is about <strong>human responsibility</strong>, and <strong>Privacy and Security</strong> which is about <strong>protecting data</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, transparency • Apply responsible AI principles, module (Practice Test 01 #011)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q012",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Privacy and Security",
    "difficulty": "Hard",
    "question": "A team wants to deploy GitHub Copilot but needs assurance that personal data will not be exposed in completions. Which principle directly addresses this concern?",
    "options": [
      "Transparency",
      "Privacy and Security",
      "Reliability and Safety",
      "Accountability"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Privacy and Security</strong> focuses on <strong>protecting personal and sensitive data</strong>, including <strong>confidentiality</strong>, <strong>access controls</strong>, and <strong>secure handling</strong> to prevent exposure in AI outputs.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Implement <strong>privacy-by-design</strong>, <strong>role-based access</strong>, and <strong>monitoring</strong> to reduce risks of <strong>data leakage</strong> in generated content.</div><ul class=\"exp-tips-list\"><li>If the stem stresses <strong>data protection</strong>, <strong>confidentiality</strong>, <strong>leak prevention</strong>, choose <strong>Privacy and Security</strong>.</li><li>Pair with practices like <strong>data minimization</strong>, <strong>anonymization</strong>, and <strong>encryption</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, privacy and security • Apply responsible AI principles, module (Practice Test 01 #012)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q013",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "limitations",
    "difficulty": "Medium",
    "question": "Which principle requires that AI systems clearly communicate their limitations and potential risks?",
    "options": [
      "Inclusiveness",
      "Transparency",
      "Reliability and Safety",
      "Accountability"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> includes explaining <strong>how the AI works</strong>, what <strong>data</strong> it uses, and its <strong>limitations and risks</strong>, so people can make informed decisions about reliance and additional <strong>human verification</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Provide <strong>user facing explanations</strong>, <strong>known failure modes</strong>, and <strong>uncertainty cues</strong> to avoid overconfidence and enable <strong>informed adoption</strong>.</div><ul class=\"exp-tips-list\"><li>Phrases like <strong>limitations</strong>, <strong>risks</strong>, <strong>explanations</strong>, <strong>disclosures</strong> signal <strong>Transparency</strong>.</li><li><strong>Reliability and Safety</strong> is about <strong>robust performance</strong>, <strong>Accountability</strong> is about <strong>human responsibility</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, transparency • Apply responsible AI principles, module (Practice Test 01 #013)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q014",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Inclusiveness",
    "difficulty": "Hard",
    "question": "Which principle helps ensure AI solutions do not unintentionally exclude people with disabilities?",
    "options": [
      "Reliability and Safety",
      "Privacy and Security",
      "Accountability",
      "Inclusiveness"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Inclusiveness</strong> ensures AI technologies are designed to support <strong>accessibility</strong> and the needs of <strong>people with disabilities</strong>, using inclusive design, accessible interfaces, and feedback from diverse users.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Apply <strong>accessibility-by-design</strong>, <strong>inclusive user research</strong>, <strong>alternative input and output methods</strong>, and <strong>WCAG-aligned</strong> practices to reduce exclusion risk.</div><ul class=\"exp-tips-list\"><li>If the stem mentions <strong>accessibility</strong>, <strong>assistive needs</strong>, or <strong>barrier removal</strong>, choose <strong>Inclusiveness</strong>.</li><li>Contrast with <strong>Fairness</strong> which targets <strong>bias</strong> and equitable outcomes, while <strong>Reliability and Safety</strong> targets <strong>dependable operation</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, inclusiveness • Inclusive design, overview (Practice Test 01 #014)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q015",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Reliability and Safety",
    "difficulty": "Medium",
    "question": "Which principle requires organizations to establish processes for identifying, assessing, and mitigating risks before AI deployment?",
    "options": [
      "Accountability",
      "Privacy and Security",
      "Fairness",
      "Reliability and Safety"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Reliability and Safety</strong> calls for <strong>risk assessment</strong>, <strong>testing</strong>, and <strong>validation</strong> prior to deployment to ensure safe, consistent performance and to minimize potential harm.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use <strong>pre-deployment evaluations</strong>, <strong>guardrails</strong>, <strong>fallback behaviors</strong>, and <strong>live monitoring</strong> to mitigate risks across expected conditions.</div><ul class=\"exp-tips-list\"><li>Words like <strong>testing</strong>, <strong>validation</strong>, <strong>risk assessment</strong>, <strong>safe operation</strong> map to <strong>Reliability and Safety</strong>.</li><li><strong>Accountability</strong> is about <strong>ownership and oversight</strong>, <strong>Privacy and Security</strong> is about <strong>data protection</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Reliability and Safety guidance • Apply responsible AI principles, module (Practice Test 01 #015)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q016",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Accountability",
    "difficulty": "Hard",
    "question": "Which Microsoft Responsible AI principle emphasizes that people, not machines, are ultimately answerable for AI outcomes?",
    "options": [
      "Transparency",
      "Fairness",
      "Accountability",
      "Privacy and Security"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Accountability</strong> states that <strong>people and organizations</strong> remain responsible for AI outcomes, with governance, oversight, and escalation processes to correct issues and own decisions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Put <strong>Accountability</strong> into practice with <strong>clear ownership</strong>, <strong>review boards</strong>, <strong>audit logs</strong>, <strong>incident response</strong>, and mechanisms to <strong>pause or roll back</strong> harmful behavior.</div><ul class=\"exp-tips-list\"><li>Cues like <strong>ownership</strong>, <strong>governance</strong>, <strong>human oversight</strong>, <strong>escalation</strong> indicate <strong>Accountability</strong>.</li><li><strong>Transparency</strong> focuses on <strong>explanations and disclosures</strong>, <strong>Fairness</strong> on <strong>bias mitigation</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, accountability • Apply responsible AI principles, module (Practice Test 01 #016)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q017",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "accuracy",
    "difficulty": "Medium",
    "question": "Which principle requires that AI systems are tested for accuracy, security, and reliability before widespread release?",
    "options": [
      "Transparency",
      "Accountability",
      "Reliability and Safety",
      "Inclusiveness"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Reliability and Safety</strong> demands <strong>pre-release testing</strong>, <strong>validation</strong>, and <strong>risk assessment</strong> so systems perform <strong>consistently and safely</strong>, including <strong>security</strong> checks to reduce vulnerabilities.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use <strong>evaluation before deployment</strong>, <strong>guardrails</strong>, <strong>fallback behaviors</strong>, and <strong>live monitoring</strong> to maintain dependable operation.</div><ul class=\"exp-tips-list\"><li>Cues like <strong>testing</strong>, <strong>validation</strong>, <strong>accuracy</strong>, <strong>security</strong>, <strong>safe operation</strong> point to <strong>Reliability and Safety</strong>.</li><li><strong>Transparency</strong> is about <strong>explanations and disclosures</strong>, <strong>Accountability</strong> is about <strong>human responsibility</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Reliability and Safety guidance • Apply responsible AI principles, module (Practice Test 01 #017)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q018",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "GitHub Copilot",
    "difficulty": "Medium",
    "question": "A development team wants to explain to users when GitHub Copilot is generating suggestions in their IDE. Which principle supports this communication?",
    "options": [
      "Privacy and Security",
      "Inclusiveness",
      "Accountability",
      "Transparency"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> requires <strong>informing users</strong> about when and how AI influences their work, including <strong>disclosure</strong> that <strong>Copilot</strong> is generating or assisting with suggestions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Provide <strong>clear prompts or indicators</strong> in the IDE that suggestions are <strong>AI-assisted</strong>, and link to <strong>explanations</strong> of capabilities and limits.</div><ul class=\"exp-tips-list\"><li>Look for <strong>AI involvement notices</strong>, <strong>disclosures</strong>, <strong>user-facing explanations</strong>, these map to <strong>Transparency</strong>.</li><li><strong>Privacy and Security</strong> is about <strong>protecting data</strong>, not disclosure of AI usage.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, transparency • Apply responsible AI principles, module (Practice Test 01 #018)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q019",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "discrimination",
    "difficulty": "Medium",
    "question": "Which principle focuses on preventing discrimination by ensuring AI systems are trained and evaluated with representative datasets?",
    "options": [
      "Transparency",
      "Privacy and Security",
      "Inclusiveness",
      "Fairness"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Fairness</strong> emphasizes <strong>representative, diverse, and unbiased</strong> training and evaluation data, plus <strong>bias measurement</strong> and <strong>mitigation</strong> to prevent discriminatory outcomes.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Practices include <strong>dataset balance checks</strong>, <strong>fairness metrics</strong> such as <strong>equal opportunity</strong>, <strong>threshold tuning</strong>, and <strong>human review</strong>.</div><ul class=\"exp-tips-list\"><li>If the stem centers on <strong>bias</strong>, <strong>representativeness</strong>, <strong>equitable outcomes</strong>, choose <strong>Fairness</strong>.</li><li><strong>Inclusiveness</strong> focuses on <strong>accessible experiences</strong>, <strong>Transparency</strong> on <strong>explainability</strong>.</li></ul>",
    "reference": "Fairness in machine learning • Responsible AI principles, overview • Responsible AI in Azure workloads, fairness (Practice Test 01 #019)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q020",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "violated",
    "difficulty": "Medium",
    "question": "Which Responsible AI principle is violated if an AI system provides recommendations with no way for users to understand its decision-making process?",
    "options": [
      "Reliability and Safety",
      "Privacy and Security",
      "Fairness",
      "Transparency"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> is violated when users <strong>cannot understand</strong> how AI produces outputs, which undermines <strong>trust</strong>, <strong>accountability</strong>, and appropriate <strong>reliance</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Provide <strong>user-facing explanations</strong>, disclose <strong>limitations and risks</strong>, and document <strong>rationale</strong> so users can evaluate and contest outcomes when needed.</div><ul class=\"exp-tips-list\"><li>Phrases like <strong>no explanation</strong>, <strong>cannot understand</strong>, <strong>opaque decision-making</strong> point to <strong>Transparency</strong>.</li><li>Transparency enables <strong>accountability</strong> and <strong>informed adoption</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, transparency • Apply responsible AI principles, module (Practice Test 01 #020)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q021",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "English",
    "difficulty": "Hard",
    "question": "A team notices two issues with their AI tools: GitHub Copilot suggestions work much better for English comments than for non-English ones, and an AI system that auto-assigns code reviews is overloading a few developers while others get very few. Which approach and principles best address both problems?",
    "options": [
      "Apply Fairness and Inclusiveness by expanding non-English training data, testing performance across languages, and adjusting the assignment logic so review workloads are more evenly distributed.",
      "Focus only on Transparency by documenting that English and certain developers are favored.",
      "Rely solely on Reliability and Safety by adding more automated tests, without changing data or assignment logic.",
      "Use Accountability only, by asking managers to manually fix any unfair assignments when they notice them."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Fairness</strong> addresses performance gaps and uneven outcomes, and <strong>Inclusiveness</strong> ensures systems work for diverse languages and users. Expanding non-English examples, validating parity across languages, and rebalancing assignment logic reduce bias in functionality and workload distribution.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use <strong>group-wise evaluation</strong>, <strong>bias metrics</strong>, <strong>data augmentation</strong> for under-served groups, and <strong>algorithmic constraints</strong> to avoid <strong>workload skew</strong>.</div><ul class=\"exp-tips-list\"><li>Look for <strong>parity testing</strong> across <strong>languages</strong> and <strong>users</strong>, plus <strong>systemic fixes</strong> like rebalancing logic, these map to <strong>Fairness</strong> and <strong>Inclusiveness</strong>.</li><li>Documentation alone is <strong>Transparency</strong>, it does not correct <strong>unequal outcomes</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Fairness in machine learning • Responsible AI in Azure workloads, inclusiveness (Practice Test 01 #021)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q022",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "GitHub Copilot",
    "difficulty": "Hard",
    "question": "A team is building an internal GitHub Copilot extension. They want to publish transparency documentation for internal users and enable later audits to understand data sources, model scope, and validation tests. Which option best aligns with the Transparency principle?",
    "options": [
      "Providing a detailed revenue forecast and exact run-costs of the AI system.",
      "Publishing how the AI system works, its intended use, known limitations, and high-level information about data sources and validation methods, while protecting sensitive or proprietary details.",
      "Listing every user’s personal data and identifiers to be “fully transparent.”",
      "Releasing all source code and full training datasets, even if this exposes private data or trade secrets."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> means clear information about <strong>purpose</strong>, <strong>operation</strong>, <strong>limitations</strong>, and high-level <strong>data</strong> and <strong>testing</strong> details that support trust and auditing, while <strong>protecting sensitive data and IP</strong>. It does not require exposing personal data or proprietary assets.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Provide <strong>user-facing docs</strong>, <strong>model card style summaries</strong> of data and evaluation at a high level, and <strong>change logs</strong> for updates.</div><ul class=\"exp-tips-list\"><li>Keywords like <strong>intended use</strong>, <strong>limitations</strong>, <strong>data sources</strong>, <strong>validation approach</strong> point to <strong>Transparency</strong>.</li><li>Transparency enables <strong>Accountability</strong> and audits, it does not require revealing <strong>personal</strong> or <strong>proprietary</strong> details.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, transparency • Apply responsible AI principles, module (Practice Test 01 #022)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q023",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Copilot",
    "difficulty": "Hard",
    "question": "During a project, a developer uses Copilot and generated code accidentally includes personal identifiers from a public dataset, and later an audit reveals a custom Copilot extension was trained on real customer data without consent. Which actions best demonstrate Accountability while addressing the Privacy and Security violation? Choose two.",
    "options": [
      "Ignore the issues because the data was public or eventually anonymized.",
      "Remove personal identifiers from the codebase, report the incident, and document technical and process changes to prevent recurrence.",
      "Quietly retrain the model on a different dataset without recording what happened.",
      "Escalate the misuse of customer data, document transparently what went wrong, enforce or update policies to require consent before using real customer data, and maintain an auditable record."
    ],
    "correctAnswer": [
      1,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Accountability</strong> requires owning outcomes, escalating incidents, and documenting corrective actions. <strong>Privacy and Security</strong> is violated when real customer data is used without consent, remediation includes removing sensitive data, reporting, and policy enforcement to prevent recurrence.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Enforce <strong>consent</strong> and <strong>data minimization</strong> policies, maintain <strong>incident logs</strong>, and use <strong>privacy-preserving</strong> approaches for future training.</div><ul class=\"exp-tips-list\"><li>Combine <strong>immediate remediation</strong> with <strong>policy-level fixes</strong> such as consent requirements and audit trails.</li><li>“Public” or “later anonymized” does not excuse <strong>consent violations</strong> in training.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, privacy and security • Apply responsible AI principles, module (Practice Test 01 #023)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q024",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "private repositories",
    "difficulty": "Hard",
    "question": "A Copilot for Business customer wants to ensure employees’ private repositories, prompts, and completions are not used to train the Copilot model. A developer proposes adding sensitive user attributes to training data to improve fairness, but this would exceed user consent. Which statement best reflects the correct Responsible AI priority and product behavior?",
    "options": [
      "Privacy and Security should take precedence, private repositories, prompts, and completions in Copilot Business/Enterprise are not used to retrain the base models, and fairness should be improved using synthetic or privacy-preserving methods that respect consent.",
      "Fairness should take precedence, equal performance matters more than consent about data use.",
      "Transparency is most important, documenting the data use is sufficient.",
      "Inclusiveness should override privacy so more groups can be represented in training."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Privacy and Security</strong> requires using data only for <strong>consented, legitimate</strong> purposes and protecting confidentiality. With <strong>Copilot Business/Enterprise</strong>, <strong>private code, prompts, and completions</strong> are <strong>not used</strong> to train the base models, preserving IP and privacy. When privacy and fairness goals are in tension, pursue <strong>fairness</strong> via <strong>privacy-preserving</strong> techniques rather than expanding sensitive data without consent.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Prioritize <strong>consent</strong> and <strong>data minimization</strong>, then address <strong>fairness</strong> with techniques that <strong>do not</strong> expand access to sensitive attributes.</div><ul class=\"exp-tips-list\"><li>If the stem emphasizes <strong>consent, data use limits, and confidentiality</strong>, choose <strong>Privacy and Security</strong>.</li><li>Improve fairness using <strong>synthetic data</strong>, <strong>aggregation</strong>, or <strong>privacy-preserving learning</strong>, not by violating <strong>consent</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, privacy and security • Apply responsible AI principles, module (Practice Test 01 #024)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q025",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Copilot-generated code",
    "difficulty": "Hard",
    "question": "A company adopts GitHub Copilot with two strict policies, all Copilot-generated code must pass secure-coding review and validation tests before merge, and developers must fix accessibility issues in generated UI code and document that they have done so. Which combination of principles is most clearly reflected?",
    "options": [
      "Reliability and Safety, Inclusiveness, and Accountability",
      "Fairness only",
      "Privacy and Security only",
      "Transparency only"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Reliability and Safety</strong>, secure-coding reviews and tests ensure robust, <strong>safe</strong> code before deployment. <strong>Inclusiveness</strong>, addressing <strong>accessibility</strong> ensures diverse users can use the UI. <strong>Accountability</strong>, developers are <strong>responsible</strong> for reviewing AI outputs, fixing issues, and <strong>documenting</strong> actions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat AI outputs like third party code, require <strong>review</strong>, <strong>security checks</strong>, <strong>accessibility conformance</strong>, and <strong>recorded sign off</strong>.</div><ul class=\"exp-tips-list\"><li><strong>Security tests</strong> and <strong>validation</strong> map to <strong>Reliability and Safety</strong>.</li><li><strong>Accessibility</strong> cues map to <strong>Inclusiveness</strong>.</li><li><strong>Explicit ownership</strong> and <strong>documentation</strong> map to <strong>Accountability</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, inclusiveness • Reliability and safety guidance (Practice Test 01 #025)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q026",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "confidentiality",
    "difficulty": "Medium",
    "question": "Which principle requires systems to maintain confidentiality of personal information and prevent misuse of data?",
    "options": [
      "Privacy and Security",
      "Fairness",
      "Transparency",
      "Accountability"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Privacy and Security</strong> mandates strong protections for <strong>personal and sensitive data</strong>, including <strong>secure storage</strong>, <strong>access controls</strong>, and compliance with <strong>privacy laws</strong> to prevent exposure or misuse.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use <strong>encryption</strong>, <strong>least privilege access</strong>, <strong>monitoring</strong>, and <strong>clear consent policies</strong> to uphold <strong>Privacy and Security</strong> in AI systems.</div><ul class=\"exp-tips-list\"><li>If the stem stresses <strong>confidentiality</strong>, <strong>data protection</strong>, or <strong>misuse prevention</strong>, choose <strong>Privacy and Security</strong>.</li><li>Contrast with <strong>Fairness</strong> which targets <strong>equity and bias</strong>, <strong>Transparency</strong> which targets <strong>explanations and disclosures</strong>, <strong>Accountability</strong> which targets <strong>human responsibility</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, privacy and security • Apply responsible AI principles, module (Practice Test 01 #026)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q027",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "offensive or unsafe content",
    "difficulty": "Medium",
    "question": "An AI model generates offensive or unsafe content during testing. Which principle is most directly violated?",
    "options": [
      "Reliability and Safety",
      "Transparency",
      "Inclusiveness",
      "Privacy and Security"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Reliability and Safety</strong> requires AI systems to <strong>avoid harmful or unsafe outputs</strong> and to behave <strong>predictably</strong> under expected conditions. Offensive or unsafe content indicates insufficient <strong>safeguards</strong>, <strong>evaluation</strong>, or <strong>risk mitigation</strong> before release.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Address with <strong>pre-deployment evaluations</strong>, <strong>safety guardrails</strong>, <strong>content filters</strong>, and <strong>live monitoring</strong> to reduce risk in production.</div><ul class=\"exp-tips-list\"><li>Cues like <strong>harmful outputs</strong>, <strong>unsafe behavior</strong>, <strong>robustness testing</strong> point to <strong>Reliability and Safety</strong>.</li><li><strong>Transparency</strong> is about explanations, <strong>Inclusiveness</strong> about accessibility, <strong>Privacy and Security</strong> about data protection.</li></ul>",
    "reference": "Responsible AI principles, overview • Reliability and Safety guidance • Apply responsible AI principles, module (Practice Test 01 #027)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q028",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Inclusiveness",
    "difficulty": "Easy",
    "question": "Why is Inclusiveness critical in AI adoption across global teams?",
    "options": [
      "It guarantees AI will never malfunction",
      "It eliminates the need for transparency",
      "It allows AI systems to serve people of different cultures, abilities, and languages",
      "It ensures consistent profitability"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Inclusiveness</strong> ensures AI is <strong>accessible and usable</strong> by people with <strong>diverse abilities, languages, and cultural contexts</strong>, reducing exclusion and enabling broad adoption.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Implement with <strong>accessibility-by-design</strong>, <strong>inclusive research</strong>, <strong>localized UX</strong>, and <strong>assistive technology support</strong>.</div><ul class=\"exp-tips-list\"><li>Keywords like <strong>accessibility</strong>, <strong>localization</strong>, <strong>barrier reduction</strong> map to <strong>Inclusiveness</strong>.</li><li>Distinguish from <strong>Fairness</strong> which targets <strong>equitable outcomes</strong> and <strong>Reliability and Safety</strong> which targets <strong>dependable operation</strong>.</li></ul>",
    "reference": "Responsible AI principles, overview • Responsible AI in Azure workloads, inclusiveness • Apply responsible AI principles, module (Practice Test 01 #028)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q029",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "GitHub Copilot",
    "difficulty": "Medium",
    "question": "A team discovers that GitHub Copilot occasionally generates outdated or insecure code patterns. Which Responsible AI principle should guide their response?",
    "options": [
      "Reliability and Safety",
      "Fairness",
      "Inclusiveness",
      "Accountability"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Reliability and Safety</strong> requires ensuring outputs are <strong>safe and robust</strong>. Teams should <strong>validate Copilot suggestions</strong>, enforce <strong>secure-coding checks</strong>, and <strong>update review processes</strong> to prevent unsafe recommendations.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use <strong>policy gates</strong>, <strong>security tooling</strong>, and <strong>fallback behaviors</strong> to block unsafe patterns and maintain dependable operation.</div><ul class=\"exp-tips-list\"><li>Words like <strong>secure-coding</strong>, <strong>testing and validation</strong>, <strong>guardrails</strong> point to <strong>Reliability and Safety</strong>.</li><li>Pair with <strong>code reviews</strong>, <strong>automation tests</strong>, and <strong>dependency vulnerability</strong> checks.</li></ul>",
    "reference": "Responsible AI principles, overview • Reliability and Safety guidance • Apply responsible AI principles, module (Practice Test 01 #029)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q030",
    "practiceSet": "Practice Test 01",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "encrypted API keys",
    "difficulty": "Medium",
    "question": "An organization plans to store encrypted API keys used by its AI assistant. Which approach aligns best with Privacy and Security?",
    "options": [
      "Use a local text file accessible to all developers",
      "Store keys in Azure Key Vault or Managed HSMs with controlled access",
      "Share keys through email with the development team",
      "Keep keys in plaintext within version control for easy access"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Privacy and Security</strong> emphasizes protecting <strong>sensitive credentials</strong> with <strong>encryption</strong> and <strong>least-privilege access</strong>. <strong>Azure Key Vault</strong> and <strong>Managed HSM</strong> provide <strong>key management</strong>, <strong>access policies</strong>, and <strong>auditability</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Enforce <strong>role-based access</strong>, <strong>key rotation</strong>, <strong>secrets scanning</strong>, and <strong>monitoring</strong> to prevent credential exposure.</div><ul class=\"exp-tips-list\"><li>Look for <strong>vaults or HSMs</strong>, <strong>RBAC</strong>, <strong>encryption at rest and in transit</strong> as signals for <strong>Privacy and Security</strong>.</li><li>Avoid <strong>email</strong>, <strong>plaintext</strong>, or <strong>broad-access</strong> storage.</li></ul>",
    "reference": "Azure Key Vault overview • Azure Managed HSM overview • Responsible AI principles, overview (Practice Test 01 #030)",
    "communityStats": "Verified • Practice Test 01"
  },
  {
    "id": "ELM-Q031",
    "practiceSet": "Practice Test 02",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "verified",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan is available at no cost to verified students, teachers, and maintainers of popular open-source projects?",
    "options": [
      "GitHub Copilot Free",
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub states that <strong>verified</strong> <strong>students</strong>, <strong>teachers</strong>, and <strong>open-source maintainers</strong> can get <strong>Copilot Pro</strong> for free. This is documented on the Copilot plans and licensing pages and the “Get free access” how-to. <strong>The no-cost benefit grants Copilot Pro after verification as a student, teacher, or eligible open-source maintainer; activation is done from Account, then Billing.</strong> <strong>Copilot Free</strong> is a separate, limited tier and is <strong>not</strong> the education/maintainer benefit.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> GH-300 items often check whether you can separate <strong>Copilot Pro’s free eligibility</strong> from other plans. The free offer applies only to <strong>verified</strong> <strong>students</strong>, <strong>teachers</strong>, and <strong>maintainers</strong> of popular open-source projects. Confusing it with <strong>Copilot Free</strong> or organizational plans like <strong>Business/Enterprise</strong> is a common mistake.</div><ul class=\"exp-tips-list\"><li>If <strong>license</strong> is needed for a <strong>verified</strong> <strong>student/teacher/maintainer</strong>, choose <strong>Copilot Pro</strong> (not <strong>Free</strong>). If the stem mentions <strong>org controls</strong>, <strong>SSO</strong>, or <strong>audit logs</strong>, that points to <strong>Business/Enterprise</strong>, not this question.</li><li>When a question contrasts <strong>Copilot Free</strong> and <strong>Copilot Pro</strong>, remember the <strong>verification</strong> requirement aligns with <strong>Pro at no cost</strong>; without verification, users remain on <strong>Free</strong> with <strong>limited features</strong>.</li></ul>",
    "reference": "Getting free access to GitHub Copilot Pro • Plans for GitHub Copilot • Getting started with a Copilot plan (Practice Test 02 #031)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q032",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "license management",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan is designed for organizations that require license management, policy controls, and usage reporting but do not need enterprise integrations?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>The <strong>GitHub Copilot Business</strong> plan targets organizations that need <strong>centralized license management</strong>, <strong>policy control</strong>, and <strong>usage reporting</strong>. It is positioned below <strong>Copilot Enterprise</strong> for teams that do <strong>not</strong> require <strong>enterprise integrations</strong>. <strong>Note:</strong> Copilot <strong>Business includes audit logs</strong> for organizational visibility; “do not need enterprise integrations” refers to features beyond Business, not to the absence of audit logs.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Copilot Business</strong> provides <strong>policy controls</strong>, <strong>content exclusion</strong>, <strong>usage reporting</strong>, and <strong>audit logs</strong> for organizations. Choose <strong>Enterprise</strong> only when the scenario requires <strong>enterprise-level integrations</strong> and broader governance beyond an individual organization.</div><ul class=\"exp-tips-list\"><li>Look for keywords like <strong>organization</strong>, <strong>licenses</strong>, <strong>policies</strong>, <strong>usage reporting</strong>  these align with <strong>Copilot Business</strong>.</li><li>If the stem highlights <strong>SSO</strong>, <strong>enterprise-wide integrations</strong>, or <strong>advanced governance</strong> across multiple orgs, that indicates <strong>Copilot Enterprise</strong> instead.</li></ul>",
    "reference": "Plans for GitHub Copilot • Reviewing audit logs for GitHub Copilot Business • GitHub Copilot policies to control availability of features and models (Practice Test 02 #032)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q033",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "GitHub Copilot Enterprise",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan provides enterprise features like audit logs, SSO integration, and advanced compliance capabilities?",
    "options": [
      "GitHub Copilot Free",
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Enterprise</strong> includes <strong>enterprise-grade integrations</strong>, <strong>SSO</strong> via your organization’s or enterprise account’s identity provider, and <strong>advanced policy and compliance controls</strong> across organizations. <strong>Copilot Business</strong> also has <strong>audit logs</strong>, the Enterprise tier adds broader governance and enterprise-level capabilities.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Pick <strong>Copilot Enterprise</strong> when the scenario requires <strong>enterprise-wide identity integration (SSO)</strong> and <strong>advanced governance</strong>. <strong>Audit logs</strong> exist in <strong>Business</strong> too, so look for <strong>SSO</strong> and <strong>enterprise compliance</strong> to distinguish <strong>Enterprise</strong> from <strong>Business</strong>.</div><ul class=\"exp-tips-list\"><li>If the stem highlights <strong>SSO with an IdP</strong>, <strong>enterprise compliance reporting</strong>, or <strong>centralized enterprise policies</strong>, choose <strong>Copilot Enterprise</strong>.</li><li>If the stem focuses only on <strong>license management</strong>, <strong>policy controls</strong>, and <strong>usage reporting</strong> at the org level, that fits <strong>Copilot Business</strong>, not Enterprise.</li><li><strong>SSO is a GitHub Enterprise or organization capability, not exclusive to any Copilot plan</strong>, in exams, SSO plus enterprise-wide governance usually implies <strong>Copilot Enterprise</strong>, but SSO itself belongs to the GitHub Enterprise layer.</li></ul>",
    "reference": "Plans for GitHub Copilot • Choosing your enterprise's plan for GitHub Copilot • Managing policies and features for GitHub Copilot in your enterprise (Practice Test 02 #033)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q034",
    "practiceSet": "Practice Test 02",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "natural-language",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot feature lets developers ask natural-language questions about code, get explanations, and generate suggestions directly within supported IDEs?",
    "options": [
      "GitHub Copilot Chat",
      "GitHub Copilot coding agent",
      "Context exclusions",
      "GitHub Copilot Enterprise"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Chat</strong> is the conversational interface for <strong>natural-language</strong> Q&amp;A about code, <strong>explanations</strong>, troubleshooting, and task guidance inside <strong>supported IDEs</strong> and on GitHub. It supports prompts such as <strong>“explain this code,” “generate unit tests,” “why is this failing,”</strong> and suggests relevant fixes and examples.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Copilot Chat</strong> spans multiple surfaces including <strong>VS Code</strong>, <strong>Visual Studio</strong>, <strong>JetBrains IDEs</strong>, and <strong>GitHub.com</strong>. If the scenario is interactive Q&amp;A about code in a developer environment, select <strong>Copilot Chat</strong>.</div><ul class=\"exp-tips-list\"><li>Prompts about <strong>explaining code</strong>, <strong>writing tests</strong>, or <strong>fixing errors in the IDE</strong> indicate <strong>Copilot Chat</strong>, not the <strong>coding agent</strong> which focuses on multi step task execution, not <strong>Enterprise</strong> which is a plan, and not <strong>context exclusions</strong> which are policy controls.</li><li>Think surfaces, when interaction happens <strong>in the IDE or on GitHub</strong>, choose <strong>Copilot Chat</strong>.</li></ul>",
    "reference": "About GitHub Copilot Chat • Ask GitHub Copilot questions in your IDE • GitHub Copilot features (Practice Test 02 #034)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q035",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "sensitive data",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot feature helps organizations prevent sensitive data such as secrets, credentials, or proprietary code from being used as context in AI suggestions, available on Copilot Business and Copilot Enterprise?",
    "options": [
      "GitHub Copilot Chat",
      "Content exclusion",
      "GitHub Copilot Pro",
      "Coding agent"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> lets administrators define files, repositories, or patterns that Copilot must not use as context during generation, protecting <strong>secrets</strong>, <strong>credentials</strong>, and <strong>proprietary code</strong>. It is available for <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Content exclusion</strong> controls <strong>what Copilot can see</strong>, not the general ability to generate code. Use it with <strong>organization or enterprise policies</strong> to reduce inadvertent data exposure.</div><ul class=\"exp-tips-list\"><li>Map <strong>policy control that limits model context</strong> to <strong>Content exclusion</strong>, not <strong>Chat</strong>, not <strong>Pro</strong>, not <strong>coding agent</strong>.</li><li>If the stem emphasizes <strong>preventing internal code or secrets from influencing suggestions</strong>, choose <strong>Content exclusion</strong>.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Configure content exclusion for your organization • GitHub Copilot policies to control availability of features and models (Practice Test 02 #035)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q036",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "GitHub Copilot Enterprise",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan is most suitable for enterprises that need centralized management, audit logs, SSO, and advanced compliance reporting?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Enterprise</strong> is designed for organizations requiring enterprise-grade <strong>compliance</strong>, <strong>governance</strong>, and <strong>security</strong>. For <strong>GitHub Enterprise Cloud</strong> organizations with <strong>SSO</strong> configured, Copilot Enterprise <strong>uses your org’s SSO</strong> for access control, and surfaces <strong>Copilot events in audit activity</strong>, while adding <strong>enterprise integrations</strong> and <strong>centralized management</strong>. <strong>Premium Support</strong> with <strong>SLAs</strong> is a <strong>separate, paid</strong> offering for GitHub Enterprise customers, it is <strong>not bundled</strong> with Copilot Enterprise.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Map cues like <strong>enterprise integrations</strong>, <strong>SSO in an Enterprise Cloud org</strong>, <strong>advanced compliance and governance</strong>, and <strong>centralized enterprise control</strong> to <strong>Copilot Enterprise</strong>. Distinguish tiers by noting that <strong>audit logs exist in Business</strong>, while <strong>Enterprise</strong> layers on <strong>enterprise-only integrations</strong> and <strong>GitHub.com context features</strong>.</div><ul class=\"exp-tips-list\"><li><strong>Business</strong> includes <strong>policy controls</strong>, <strong>usage reporting</strong>, and <strong>audit logs</strong>, choose <strong>Enterprise</strong> when scenarios require <strong>enterprise integrations</strong>, <strong>GitHub.com repository-aware chat</strong>, or <strong>organization-wide governance</strong>.</li><li>Treat <strong>SSO</strong> as a <strong>GitHub Enterprise Cloud organization capability</strong> that Copilot Enterprise <strong>relies on</strong>, not a Copilot-plan-exclusive feature.</li><li>Remember that <strong>Premium Support with SLAs</strong> is <strong>purchased separately</strong> for Enterprise customers, not included in any Copilot plan.</li></ul>",
    "reference": "Plans for GitHub Copilot • Reviewing audit logs for GitHub Copilot Business • Choose a Copilot plan for your enterprise (Practice Test 02 #036)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q037",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "licenses",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan allows organization administrators to manage licenses, configure content (context) exclusion policies, and view usage reporting?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Business</strong> provides <strong>organization-level administration</strong> including <strong>license assignments</strong>, <strong>content exclusion</strong> policies to control what Copilot can use as context, and <strong>usage reporting</strong> for visibility across the org. Relevant <strong>Copilot events appear in the organization audit log</strong>, and Business does <strong>not</strong> include Enterprise-only integrations such as <strong>SSO configuration</strong> (an Enterprise Cloud org capability that Copilot Enterprise uses).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Map <strong>policy enforcement + org reporting</strong> to <strong>Business</strong>. Escalate to <strong>Enterprise</strong> only when the stem requires <strong>enterprise integrations</strong> and <strong>organization-level identity (SSO) usage</strong> in <strong>Enterprise Cloud</strong>.</div><ul class=\"exp-tips-list\"><li>“<strong>Org admin controls</strong>,” “<strong>license management</strong>,” “<strong>usage reporting</strong>,” and “<strong>content exclusion</strong>” point to <strong>Copilot Business</strong>.</li><li><strong>Audit logs</strong> exist for <strong>Business</strong>; choose <strong>Enterprise</strong> when scenarios add <strong>enterprise-only integrations</strong> (for example, SSO used by Enterprise Cloud orgs) and <strong>GitHub.com repository-aware Chat</strong>.</li></ul>",
    "reference": "Plans for GitHub Copilot • Reviewing audit logs for GitHub Copilot Business • Configure content exclusion for Copilot (Practice Test 02 #037)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q039",
    "practiceSet": "Practice Test 02",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Enterprise",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan provides repository-level context awareness on GitHub.com, allowing Copilot Chat to reference and understand repository files directly?",
    "options": [
      "GitHub Copilot Business",
      "GitHub Copilot Pro",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> enables <strong>repo-aware Chat on GitHub.com</strong>, so it can <strong>summarize, explain, and reference</strong> your organization’s repository code and docs beyond IDE-only context.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Repo-aware Copilot Chat</strong> is an <strong>Enterprise-only</strong> differentiator, separate from administrative controls already present in <strong>Business</strong>.</div><ul class=\"exp-tips-list\"><li>Phrases like <strong>“Chat with repository files on GitHub.com”</strong> or <strong>“org-level repo context”</strong> map to <strong>Enterprise</strong>.</li><li><strong>Pro</strong> and <strong>Business</strong> focus on <strong>IDE</strong> surfaces without <strong>GitHub.com repo-aware</strong> context.</li></ul>",
    "reference": "Choose a Copilot plan for your enterprise • What is GitHub Copilot? • GitHub Copilot Enterprise is now generally available (Practice Test 02 #039)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q040",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "integrations",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan includes enterprise-grade integrations and compliance capabilities, while GitHub Premium Support with SLAs can be purchased separately if needed?",
    "options": [
      "GitHub Copilot Business",
      "GitHub Copilot Pro",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Enterprise</strong> adds <strong>enterprise integrations</strong>, <strong>audit/compliance features</strong>, and <strong>organization-wide governance</strong> for GitHub Enterprise Cloud orgs. Note that <strong>GitHub Premium Support with SLAs</strong> is a <strong>separate, paid</strong> offering for Enterprise customers and is <strong>not bundled</strong> with any Copilot plan.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat <strong>Premium Support (SLAs)</strong> as an <strong>org-level support purchase</strong>, independent of Copilot plans. Use <strong>Copilot Enterprise</strong> for enterprise integrations and GitHub.com <strong>repository-aware</strong> Chat, and layer <strong>Premium Support</strong> only if your org requires SLA-backed response targets.</div><ul class=\"exp-tips-list\"><li>Cues like <strong>enterprise integrations</strong>, <strong>compliance</strong>, <strong>governance</strong>, or <strong>GitHub.com repo-aware Chat</strong> point to <strong>Copilot Enterprise</strong>.</li><li><strong>Business</strong> covers <strong>org controls, usage reporting, and audit logs</strong>; <strong>Pro</strong> is <strong>individual</strong> only.</li></ul>",
    "reference": "Plans for GitHub Copilot • Choose a Copilot plan for your enterprise • GitHub Copilot licenses (Practice Test 02 #040)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q041",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "usage reporting",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan provides usage reporting and organizational policy controls without enterprise-only integrations?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Business</strong> offers <strong>usage reporting</strong>, <strong>policy enforcement</strong>, <strong>license management</strong>, and <strong>audit logs</strong> at the organization level, but <strong>does not</strong> include Enterprise-only integrations (for example, GitHub.com <strong>repo-aware</strong> Chat).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use <strong>Business</strong> to standardize Copilot controls across teams (<strong>policies, usage insights, audit events</strong>) without introducing enterprise integration complexity. Reserve <strong>Enterprise</strong> for orgs that need <strong>GitHub.com context features</strong> and broader integration surfaces.</div><ul class=\"exp-tips-list\"><li>Phrases like <strong>admin controls</strong>, <strong>policy/usage governance</strong>, <strong>license assignments</strong>, and <strong>audit visibility</strong> align with <strong>Business</strong>.</li><li>Choose <strong>Enterprise</strong> when scenarios add <strong>enterprise integrations</strong> or <strong>GitHub.com repository-aware</strong> Chat.</li></ul>",
    "reference": "Plans for GitHub Copilot • Reviewing audit logs for GitHub Copilot Business • GitHub Copilot licenses (Practice Test 02 #041)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q042",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Single Sign-On (SSO)",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan integrates with enterprise identity providers to support Single Sign-On (SSO)?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> works with a <strong>GitHub Enterprise Cloud</strong> organization’s configured <strong>IdP/SSO</strong> for centralized access control and adds broader enterprise governance features.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat <strong>SSO</strong> as an <strong>organization capability</strong> of <strong>Enterprise Cloud</strong>. <strong>Copilot Enterprise relies on your org’s SSO</strong>, it does not “include” SSO as a Copilot plan feature. This distinction prevents over-attributing identity features to Copilot itself.</div><ul class=\"exp-tips-list\"><li><strong>SSO + enterprise governance</strong> → <strong>Copilot Enterprise</strong>.</li><li><strong>Business</strong> focuses on org controls and reporting for Team or Enterprise Cloud orgs; <strong>Pro</strong> is individual.</li></ul>",
    "reference": "Plans for GitHub Copilot • Choose a Copilot plan for your enterprise • GitHub Copilot Enterprise is now generally available (Practice Test 02 #042)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q043",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "individual developers",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan is best suited for individual developers who want AI-assisted coding features without organizational controls or policy management?",
    "options": [
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Pro",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Pro</strong> is the <strong>individual</strong> plan, providing AI-assisted coding (including <strong>Copilot Chat</strong>) for a single user and <strong>no</strong> organization-level features like <strong>policy controls</strong>, <strong>usage reporting</strong>, or <strong>license administration</strong> (these exist in <strong>Business/Enterprise</strong>).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Keep <strong>plan scope</strong> straight: <strong>Pro</strong> = powerful AI for one developer; <strong>Business/Enterprise</strong> = admin/governance for organizations (policies, reporting, identity, audit).</div><ul class=\"exp-tips-list\"><li>Stems with <strong>“single developer,” “personal subscription,” “no org controls”</strong> → <strong>Copilot Pro</strong>.</li><li>Any mention of <strong>org policy</strong>, <strong>license management</strong>, <strong>SSO/audit integrations</strong>, or <strong>usage reporting</strong> shifts the answer to <strong>Business</strong>/<strong>Enterprise</strong>.</li></ul>",
    "reference": "Plans for GitHub Copilot • GitHub Copilot licenses • What is GitHub Copilot? (Practice Test 02 #043)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q044",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "organization-level usage reporting",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan(s) provide organization-level usage reporting? (Choose all that apply.)",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Usage reporting</strong> is an <strong>organization</strong> capability available with <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong>. <strong>Pro</strong> and <strong>Free</strong> do not expose org-wide metrics.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Org features live at org tiers.</strong> Map <strong>usage reporting</strong> to <strong>Business/Enterprise</strong>; individuals won’t have admin dashboards.</div><ul class=\"exp-tips-list\"><li>Cues like <strong>“admin visibility,” “org metrics,” “reporting”</strong> point to <strong>Business/Enterprise</strong>, not <strong>Pro/Free</strong>.</li><li>Use reporting to monitor <strong>adoption</strong>, <strong>policy impact</strong>, and guide <strong>enablement</strong>.</li></ul>",
    "reference": "Plans for GitHub Copilot • GitHub Copilot licenses • What is GitHub Copilot? (Practice Test 02 #044)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q045",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "content (context) exclusion",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan introduces content (context) exclusion policies for admins without requiring enterprise-only integrations?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> lets admins set <strong>content/context exclusions</strong> (for example, block specific repos or file paths from being used as context) and combines this with <strong>policy</strong> and <strong>usage reporting</strong>—all <strong>without</strong> enterprise-only integrations.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use exclusions to reduce <strong>sensitive data exposure</strong> in suggestions by constraining what Copilot can <strong>see</strong> during generation.</div><ul class=\"exp-tips-list\"><li>Think <strong>“policy controls + exclusions + reporting”</strong> → <strong>Business</strong>.</li><li><strong>Enterprise</strong> also supports exclusions, but adds <strong>enterprise integrations</strong> and <strong>GitHub.com repo-aware Chat</strong>.</li></ul>",
    "reference": "Configure content exclusion for Copilot • Plans for GitHub Copilot • What is GitHub Copilot? (Practice Test 02 #045)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q046",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "GitHub Team",
    "difficulty": "Hard",
    "question": "Your organization is on the GitHub Team plan and needs license management, policy controls, and usage reporting, but no enterprise integrations. Which Copilot plan fits?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> is available to orgs on <strong>GitHub Team</strong> <strong>and</strong> <strong>Enterprise Cloud</strong>. It provides <strong>license assignment</strong>, <strong>policy enforcement</strong>, <strong>content exclusions</strong>, <strong>usage reporting</strong>, and <strong>audit logs</strong>—without the enterprise-only integrations of <strong>Copilot Enterprise</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Match the <strong>base org plan</strong> first: <strong>Team/Enterprise Cloud → Business</strong>, <strong>Enterprise Cloud with enterprise integrations → Enterprise</strong>.</div><ul class=\"exp-tips-list\"><li><strong>Team or Enterprise Cloud org + admin controls (no enterprise integrations)</strong> → <strong>Business</strong>.</li><li>If the stem mentions <strong>GitHub.com repo-aware Chat</strong> or <strong>enterprise integrations</strong>, move to <strong>Enterprise</strong>.</li></ul>",
    "reference": "Choose a Copilot plan for your enterprise • Plans for GitHub Copilot • Reviewing audit logs for GitHub Copilot Business (Practice Test 02 #046)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q047",
    "practiceSet": "Practice Test 02",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "content/context exclusion",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan(s) provide content/context exclusion to prevent specific files or repositories from being used as suggestion context? (Choose all that apply.)",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Content/context exclusion</strong> is available at the <strong>organization/enterprise</strong> tiers—<strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong>—to govern what Copilot can see when generating suggestions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Configure and <strong>audit</strong> exclusions centrally so changes are tracked in your org/enterprise logs.</div><ul class=\"exp-tips-list\"><li>Think <strong>data governance</strong> features (exclusions, policies, audit) → <strong>org/enterprise</strong> tiers, not <strong>individual</strong>.</li><li>Use exclusions to reduce <strong>sensitive data exposure</strong> by constraining model context.</li></ul>",
    "reference": "Content exclusion for Copilot (availability) • Configure & audit content exclusion • Changelog: content exclusion GA for Business/Enterprise (Practice Test 02 #047)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q048",
    "practiceSet": "Practice Test 02",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "support SLAs",
    "difficulty": "Easy",
    "question": "Which statement about support SLAs and Copilot plans is accurate?",
    "options": [
      "Copilot Enterprise includes Premium Support SLAs by default",
      "GitHub Premium Support (with SLAs) is a separate, paid offering for Enterprise customers and can be paired with Copilot Enterprise",
      "Copilot Business includes 24/7 SLA-backed support by default",
      "Copilot Pro includes SLA-backed support for individuals"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Premium Support with SLAs</strong> is <strong>not bundled</strong> with any Copilot plan; it is a <strong>separate, paid</strong> support tier for GitHub Enterprise customers that can be added alongside Copilot Enterprise.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Align <strong>enterprise governance</strong> needs with <strong>Copilot Enterprise</strong>, and add <strong>Premium Support SLAs</strong> only if your operational model requires contractual response times.</div><ul class=\"exp-tips-list\"><li>When stems mention <strong>SLA targets/response times</strong>, think <strong>Premium Support add-on</strong>, not a Copilot plan feature.</li><li>Keep <strong>plan features</strong> (Copilot) distinct from <strong>support entitlements</strong> (Premium Support).</li></ul>",
    "reference": "**About GitHub Premium Support** (paid add-on) • GitHub Support tiers overview • Premium Support offering page (Practice Test 02 #048)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q049",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "SSO",
    "difficulty": "Easy",
    "question": "Which statement about SSO and Copilot plans is correct?",
    "options": [
      "SSO is bundled with Copilot Enterprise as a plan feature",
      "SSO is an Enterprise Cloud organization capability; Copilot Enterprise uses your org’s SSO if configured",
      "Copilot Business enables SSO for GitHub Team orgs",
      "Copilot Pro enables SSO for individuals"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>SSO</strong> is configured at the <strong>GitHub Enterprise Cloud organization/enterprise</strong> level. <strong>Copilot Enterprise relies on the org’s existing SSO</strong>, it doesn’t include SSO as a Copilot-specific feature.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use Copilot Enterprise <strong>with</strong> your org’s SAML/IdP setup; configure SSO in <strong>Enterprise Cloud</strong> (not within Copilot plan settings).</div><ul class=\"exp-tips-list\"><li>Evaluate <strong>identity</strong> at the <strong>org/enterprise</strong> layer first; then choose the Copilot plan.</li><li>This avoids over-attributing <strong>identity features</strong> to Copilot itself.</li></ul>",
    "reference": "Managing SAML SSO for your organization (Enterprise Cloud) • About SAML for enterprise IAM • Choosing your enterprise’s Copilot plan (Practice Test 02 #049)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q050",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": ", which GitHub Copilot plan is",
    "difficulty": "Medium",
    "question": "When you start a free 30-day trial of GitHub Enterprise Cloud, which GitHub Copilot plan is included with the trial?",
    "options": [
      "GitHub Copilot Free",
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "None, Copilot always requires a separate purchase"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>The <strong>GitHub Enterprise Cloud trial includes GitHub Copilot Business</strong> so enterprises can evaluate <strong>org-level controls</strong>, <strong>policies</strong>, and <strong>reporting</strong> during the trial period.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> During the trial you can enable <strong>Copilot Business</strong>. GitHub notes you may need to <strong>add a card</strong>, but <strong>no charge occurs during the trial</strong>. <strong>Copilot Enterprise</strong> is available to Enterprise Cloud orgs, but <strong>not included by default</strong>.</div><ul class=\"exp-tips-list\"><li>“<strong>Trial includes</strong>” maps to <strong>Copilot Business</strong>, not Pro, not Enterprise.</li><li>After the trial, ongoing Copilot usage requires <strong>paid licensing</strong>.</li></ul>",
    "reference": "Subscribing to GitHub Copilot for your enterprise • Setting up a trial of GitHub Enterprise Cloud • Plans for GitHub Copilot (Practice Test 02 #050)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q051",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "manage",
    "difficulty": "Hard",
    "question": "Who can manage (create or edit) content exclusion settings for GitHub Copilot? (Choose all that apply.)",
    "options": [
      "Repository administrators",
      "Organization owners",
      "Enterprise owners",
      "People with the Maintain role for a repository",
      "Outside collaborators"
    ],
    "correctAnswer": [
      0,
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Repository administrators</strong>, <strong>organization owners</strong>, and <strong>enterprise owners</strong> can <strong>configure content exclusion</strong>. <strong>Maintain</strong> can <strong>view</strong> but <strong>not edit</strong>. <strong>Outside collaborators</strong> cannot manage exclusions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Content exclusion</strong> controls <strong>what Copilot can see</strong>. It is distinct from <strong>duplication detection or code referencing</strong>, which governs <strong>what Copilot may suggest or show</strong>.</div><ul class=\"exp-tips-list\"><li><strong>Manage</strong> is not <strong>view</strong>, <strong>Maintain = view only</strong>.</li><li>Content exclusion is available for <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong> orgs.</li></ul>",
    "reference": "Excluding content from GitHub Copilot • Content exclusion, concept and roles (Practice Test 02 #051)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q052",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "check a suggestion",
    "difficulty": "Medium",
    "question": "What is the purpose of GitHub Copilot’s duplication detection or code-referencing controls?",
    "options": [
      "To compress prompts for faster latency",
      "To block or identify suggestions that match public code on GitHub",
      "To disable Copilot Chat history",
      "To auto-attribute licenses in your repository"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can <strong>check a suggestion</strong> (including about <strong>~150 surrounding characters</strong>) against <strong>public GitHub code</strong>. You can <strong>block</strong> matching suggestions or <strong>allow with references</strong> that show the <strong>origin repository and license</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Pair <strong>code referencing</strong> with <strong>content exclusion</strong>. Exclusion limits <strong>context visibility</strong>, referencing limits or labels <strong>suggested output</strong>. Together they reduce <strong>IP and license risk</strong>.</div><ul class=\"exp-tips-list\"><li><strong>Block</strong> suppresses the suggestion. <strong>Allow with references</strong> shows the source for legal or engineering review.</li><li>Configure at <strong>organization</strong> or <strong>individual</strong> level, depending on plan and surface.</li></ul>",
    "reference": "Finding public code that matches suggestions • Copilot code referencing, concept (Practice Test 02 #052)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q053",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "GitHub Enterprise Cloud",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan is available to enterprises using GitHub Enterprise Cloud, providing advanced compliance, audit, and identity features?",
    "options": [
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Pro",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Enterprise</strong> is available to <strong>GitHub Enterprise Cloud</strong> organizations and adds <strong>enterprise-grade governance</strong> (for example, <strong>audit visibility</strong>, <strong>enterprise integrations</strong>, and <strong>GitHub.com repository-aware Copilot Chat</strong>). Identity such as <strong>SSO</strong> is configured at the <strong>Enterprise Cloud organization</strong> level; Copilot Enterprise <strong>uses your org’s SSO</strong> rather than bundling SSO in the plan.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat <strong>SSO</strong> as an <strong>Enterprise Cloud organization capability</strong> that <strong>Copilot Enterprise relies on</strong>. Distinguish <strong>Business (admin controls + audit logs)</strong> from <strong>Enterprise (adds enterprise-only integrations and GitHub.com context)</strong>.</div><ul class=\"exp-tips-list\"><li>Mentions of <strong>Enterprise Cloud</strong>, <strong>enterprise integrations</strong>, <strong>advanced compliance/audit</strong>, or <strong>GitHub.com repo-aware Chat</strong> point to <strong>Copilot Enterprise</strong>.</li><li><strong>Copilot Business</strong> gives org-level controls (policies, usage, <strong>audit logs</strong>) for <strong>Team</strong> and <strong>Enterprise Cloud</strong> orgs, but not the <strong>Enterprise-only</strong> GitHub.com context features.</li></ul>",
    "reference": "Plans for GitHub Copilot • Choose a Copilot plan for your enterprise • What is GitHub Copilot? (Practice Test 02 #053)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q054",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise proxy support",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan provides enterprise proxy support and advanced compliance features, and can be paired with GitHub Premium Support (SLAs) as a separate purchase?",
    "options": [
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Pro",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Enterprise</strong> supports <strong>enterprise network/proxy configurations</strong> and provides <strong>enterprise-grade compliance and audit capabilities</strong> for <strong>GitHub Enterprise Cloud</strong> organizations. If SLA-backed response targets are required, <strong>GitHub Premium Support</strong> can be purchased <strong>separately</strong> (it is <strong>not bundled</strong> with any Copilot plan).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat <strong>identity (SSO)</strong> and <strong>network/proxy</strong> as <strong>Enterprise Cloud org capabilities</strong> that <strong>Copilot Enterprise relies on</strong>. Use <strong>Copilot Enterprise</strong> for <strong>enterprise integrations</strong>, <strong>GitHub.com repository-aware Chat</strong>, and <strong>governance</strong>; add <strong>Premium Support</strong> only if your operations require SLA-backed response times.</div><ul class=\"exp-tips-list\"><li><strong>Proxy/network controls + enterprise compliance/audit</strong> are strong signals for <strong>Copilot Enterprise</strong>.</li><li>Keep <strong>support entitlements</strong> (for example, <strong>Premium Support with SLAs</strong>) <strong>separate</strong> from <strong>Copilot plan features</strong>.</li></ul>",
    "reference": "Plans for GitHub Copilot • Choose a Copilot plan for your enterprise • About GitHub Premium Support (Practice Test 02 #054)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q055",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "organization administrators",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan enables organization administrators to define and enforce policy settings for how code suggestions are generated?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Business</strong> provides <strong>org-level policy controls</strong> (for example, enabling or disabling features and models, <strong>public code filtering</strong>, and <strong>content/context exclusions</strong>) so administrators can govern how suggestions are generated across the organization. Enterprise Cloud customers can also manage these policies at the <strong>enterprise</strong> scope.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Standardize Copilot behavior with <strong>central policies</strong> first, then extend to the <strong>enterprise level</strong> if you operate multiple orgs under Enterprise Cloud.</div><ul class=\"exp-tips-list\"><li>Cues like <strong>admin policies</strong>, <strong>model/feature availability</strong>, <strong>exclusions</strong>, <strong>public code filtering</strong> map to <strong>Business</strong>.</li><li><strong>Pro</strong> and <strong>Free</strong> have <strong>no</strong> org governance; <strong>Enterprise</strong> orchestrates policies at enterprise scope but the controls originate at the org tier.</li></ul>",
    "reference": "Managing policies for Copilot in your organization • Copilot policies, concepts • Manage enterprise policies for Copilot (Practice Test 02 #055)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q056",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "organization administrators",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan provides organization administrators with usage metrics and reports for members’ Copilot activity?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>Both <strong>Business</strong> and <strong>Enterprise</strong> expose <strong>usage reporting</strong> so admins can monitor <strong>adoption</strong>, <strong>entitlements</strong>, and <strong>usage trends</strong> (including downloadable activity reports) across teams and organizations.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Pair <strong>usage reports</strong> with <strong>policy controls</strong> to drive enablement, governance, and cost oversight.</div><ul class=\"exp-tips-list\"><li>Phrases like <strong>org usage</strong>, <strong>metrics</strong>, <strong>reporting</strong>, <strong>activity report</strong> point to <strong>Business/Enterprise</strong>.</li><li><strong>Pro</strong> is individual only; <strong>Free</strong> has no org reporting.</li></ul>",
    "reference": "Review user activity data (organization) • Download Copilot activity report • Monitor usage and entitlements (Practice Test 02 #056)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q057",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "advanced governance",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan provides advanced governance for enterprise-scale organizations (for example, enterprise integrations and GitHub.com repository-aware Copilot Chat) alongside audit visibility and compliance support?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> adds <strong>enterprise-only integrations</strong> and <strong>GitHub.com repo-aware Copilot Chat</strong> for Enterprise Cloud orgs, on top of org admin features (including <strong>audit logs</strong>) available in Business. This combination supports <strong>enterprise governance</strong> and compliance workflows.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat <strong>audit visibility</strong> as an <strong>org capability</strong> present in both Business and Enterprise; choose <strong>Enterprise</strong> when scenarios explicitly require <strong>GitHub.com context</strong> or <strong>enterprise integrations</strong>.</div><ul class=\"exp-tips-list\"><li>“<strong>Enterprise integrations</strong>,” “<strong>GitHub.com repo-aware Chat</strong>,” or “<strong>enterprise governance</strong>” point to <strong>Enterprise</strong>.</li><li>Remember: <strong>Business also has audit logs</strong>; Enterprise distinguishes itself with <strong>GitHub.com context</strong> and broader integration surfaces.</li></ul>",
    "reference": "Choose a Copilot plan for your enterprise • Copilot features overview • Review audit logs for Copilot (Business/Enterprise) (Practice Test 02 #057)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q058",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise-grade integrations",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan offers enterprise-grade integrations with systems such as audit visibility, SSO (org-configured), and compliance features?",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Enterprise</strong> adds <strong>enterprise integrations</strong> and <strong>GitHub.com repository-aware Copilot Chat</strong> for <strong>Enterprise Cloud</strong> orgs, on top of org-level admin features. <strong>SSO</strong> is configured at the <strong>Enterprise Cloud organization</strong> level; Copilot Enterprise <strong>uses your org’s SSO</strong> rather than bundling SSO in the plan.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat <strong>identity (SSO)</strong> as an <strong>Enterprise Cloud org capability</strong>. Distinguish <strong>Business</strong> (admin controls + audit logs) from <strong>Enterprise</strong> (adds <strong>enterprise integrations</strong> and <strong>repo-aware Chat</strong> on GitHub.com).</div><ul class=\"exp-tips-list\"><li>If you see <strong>enterprise integrations</strong>, <strong>GitHub.com repo-aware Chat</strong>, or <strong>enterprise governance</strong>, select <strong>Copilot Enterprise</strong>.</li><li><strong>Business</strong> includes <strong>policy controls</strong>, <strong>usage reporting</strong>, and <strong>audit logs</strong>; <strong>Enterprise</strong> extends this with <strong>enterprise-only integrations</strong> and <strong>GitHub.com context</strong>.</li></ul>",
    "reference": "Plans for GitHub Copilot • Choose a Copilot plan for your enterprise • What is GitHub Copilot? (Practice Test 02 #058)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q060",
    "practiceSet": "Practice Test 02",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "at the",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan(s) support centralized seat (license) assignment and management at the organization level? (Choose all that apply.)",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free",
      "GitHub Team (non-Copilot plan)"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong> are <strong>organization-managed</strong> plans that allow admins to <strong>assign and manage seats</strong>. <strong>Pro</strong> is an <strong>individual</strong> subscription and <strong>cannot</strong> be centrally managed. <strong>Free</strong> has no org licensing.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Seat management is an <strong>org capability</strong> that starts at <strong>Copilot Business</strong> and continues in <strong>Copilot Enterprise</strong>.</div><ul class=\"exp-tips-list\"><li>Any mention of <strong>org seat assignment</strong>, <strong>centralized licensing</strong>, or <strong>admin-managed provisioning</strong> means <strong>Business</strong> or <strong>Enterprise</strong>.</li><li><strong>GitHub Team</strong> is a base org plan, <strong>not</strong> a Copilot plan.</li></ul>",
    "reference": "GitHub Copilot licenses • Plans for GitHub Copilot (Practice Test 02 #060)",
    "communityStats": "Verified • Practice Test 02"
  },
  {
    "id": "ELM-Q061",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Audit visibility",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan(s) surface Copilot activity in the organization audit log so admins can review who used Copilot features and when? (Choose all that apply.)",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Audit visibility</strong> for Copilot is an <strong>organization/enterprise</strong> capability. <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong> record Copilot-related events (for example, seat grants, policy changes, content-exclusion edits) in the <strong>organization or enterprise audit log</strong> so admins can trace <strong>who</strong>, <strong>what</strong>, and <strong>when</strong> for governance and incident response.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Business already includes audit events</strong> for Copilot. Choose <strong>Enterprise</strong> when you also need <strong>GitHub.com repository-aware Chat</strong> and <strong>enterprise-only integrations</strong>; do not over-attribute “audit” as Enterprise-only.</div><ul class=\"exp-tips-list\"><li>Ask: “Is this an <strong>org-level</strong> trail I can query?” If yes, you are in <strong>Business/Enterprise</strong> territory, not <strong>Pro/Free</strong>.</li><li>Combine <strong>audit logs</strong> with <strong>usage reports</strong> and <strong>policy controls</strong> to close the loop: observe, measure, enforce.</li></ul>",
    "reference": "Review activity and audit logs for Copilot • Audit log events for your enterprise • Reviewing the audit log for your organization (Practice Test 03 #061)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q062",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "organization-wide policy controls",
    "difficulty": "Hard",
    "question": "Which GitHub Copilot plan(s) provide organization-wide policy controls such as content/context exclusions and enforced public code filtering? (Choose all that apply.)",
    "options": [
      "GitHub Copilot Pro",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Free"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong> expose <strong>admin policy controls</strong> that shape how suggestions are generated and governed. These include <strong>content/context exclusions</strong> (limit what Copilot can see) and <strong>public-code filtering</strong> (govern what Copilot may suggest or flag with references). Policies can be enforced at <strong>org</strong> scope and, for Enterprise Cloud customers, orchestrated at <strong>enterprise</strong> scope.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Keep controls straight: <strong>Content/Context Exclusion = visibility control</strong>; <strong>Public-Code Filtering/Code Referencing = output control</strong>. Use both for defense-in-depth.</div><ul class=\"exp-tips-list\"><li>Map <strong>“governance knobs”</strong> (exclusions, public-code filter, model/feature availability) to <strong>Business/Enterprise</strong>.</li><li><strong>Exclusions</strong> reduce <strong>context exposure</strong>; <strong>public-code filtering / code referencing</strong> reduces <strong>IP and license risk</strong> in outputs.</li></ul>",
    "reference": "Exclude content from Copilot • Managing policies for Copilot in your organization • Responsible use of Copilot code completion (Practice Test 03 #062)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q066",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "telemetry/usage data",
    "difficulty": "Medium",
    "question": "Which statement best describes telemetry/usage data for GitHub Copilot?",
    "options": [
      "Copilot collects no usage metrics",
      "Telemetry includes activity and feature usage (for example, completions, chat, agents) for reporting",
      "Telemetry always includes your source code contents",
      "Telemetry is only available to Enterprise customers"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub documents <strong>Copilot usage metrics</strong> (properties, retention, and exports) that summarize <strong>activity and feature usage</strong> for <strong>reporting</strong> (for example, completions accepted, chat activity). The metrics are designed for <strong>adoption and governance</strong> they are <strong>not</strong> a raw dump of repository code.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Usage metrics</strong> are for <strong>visibility and governance</strong>, not model learning. They help admins <strong>monitor adoption</strong> and <strong>optimize enablement</strong> without exposing source code contents.</div><ul class=\"exp-tips-list\"><li>Use org/enterprise <strong>usage reports</strong> + <strong>audit logs</strong> to correlate <strong>who</strong>, <strong>what</strong>, <strong>when</strong> with <strong>policy outcomes</strong>.</li><li>Check the <strong>metrics reference</strong> for exact fields and retention windows.</li></ul>",
    "reference": "Copilot metrics data properties • Copilot usage metrics (what’s included) • Get started with GitHub Copilot (overview) (Practice Test 03 #066)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q067",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "AI models in GitHub Copilot",
    "difficulty": "Medium",
    "question": "Which statement about AI models in GitHub Copilot is accurate?",
    "options": [
      "Copilot uses a single fixed model for all features",
      "Copilot supports multiple AI models with different capabilities and trade-offs",
      "Copilot models are limited to natural language, not code",
      "Model choice never affects latency or quality"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub provides a <strong>model comparison</strong> showing that Copilot supports <strong>multiple AI models</strong>. Choosing a model affects <strong>quality, relevance, latency, and cost controls</strong> across chat and inline completions. Teams can align the model to task needs (for example, faster feedback loops vs. deeper reasoning).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Governance controls</strong> (for example, public code filtering, content/context exclusion, and code referencing) apply <strong>regardless of the model</strong>, separate <strong>model choice</strong> from <strong>policy enforcement</strong>.</div><ul class=\"exp-tips-list\"><li>Start with the <strong>recommended defaults</strong>, then <strong>benchmark</strong> for your codebase (accept rates, error fixes, test coverage).</li><li>Document <strong>model-to-use-case</strong> guidance (e.g., rapid prototyping vs. complex refactors) for consistent team outcomes.</li></ul>",
    "reference": "AI model comparison • Copilot features overview • Get started with GitHub Copilot (Practice Test 03 #067)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q068",
    "practiceSet": "Practice Test 03",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "primary benefit of prompt engineering",
    "difficulty": "Medium",
    "question": "What is a primary benefit of prompt engineering when using Copilot?",
    "options": [
      "It guarantees license-compliant output",
      "It reduces IDE CPU usage",
      "It improves clarity and specificity, leading to better, more relevant suggestions",
      "It disables duplication detection"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Clear, structured prompts (problem, constraints, inputs/outputs, examples) <strong>raise suggestion quality</strong> and reduce rework. Iterating, refine, add acceptance criteria, request alternatives, guides Copilot toward the target.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Prompt engineering <strong>improves output quality</strong> but does <strong>not change policy</strong>: duplication detection, code referencing, and content/context exclusions still apply.</div><ul class=\"exp-tips-list\"><li>Use <strong>role + task + constraints + examples</strong> (“You are a reviewer… Generate parameterized tests… Must handle nulls…”).</li><li>Ask for <strong>rationales</strong> or <strong>stepwise plans</strong> in Chat to expose assumptions before generating code.</li></ul>",
    "reference": "Prompt engineering for Copilot Chat • Introduction to prompt engineering with GitHub Copilot (Practice Test 03 #068)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q069",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "common developer use case",
    "difficulty": "Medium",
    "question": "Which is a common developer use case for GitHub Copilot?",
    "options": [
      "Replacing your SCM server",
      "Explaining code or generating unit tests inside your IDE",
      "Running your CI pipelines",
      "Hosting container registries"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot (Chat and inline completions) assists with <strong>code explanation</strong>, <strong>test generation</strong>, and <strong>error fixing</strong> directly in supported IDEs and on GitHub.com, accelerating comprehension and feedback cycles.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot <strong>augments</strong> development; it doesn’t replace <strong>code review</strong>, <strong>unit/integration tests</strong>, or <strong>security scanning</strong>, keep your engineering gates.</div><ul class=\"exp-tips-list\"><li>For tests, provide <strong>function signatures, edge cases, and expected behaviors</strong> to get higher-coverage scaffolds.</li><li>Use Chat prompts like <strong>“Explain this function’s complexity”</strong> or <strong>“Generate table-driven tests with boundary cases.”</strong></li></ul>",
    "reference": "About GitHub Copilot Chat • Copilot features overview • Introduction to GitHub Copilot (Practice Test 03 #069)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q070",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "included by default",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan is included by default with GitHub Enterprise Cloud (GHEC)?",
    "options": [
      "Copilot Enterprise",
      "Copilot Business",
      "None, Copilot plans are separate add-ons",
      "Copilot Pro"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot plans are <strong>not bundled</strong> with GHEC by default. During a <strong>GHEC 30-day trial</strong>, enterprises can <strong>enable Copilot Business</strong> for evaluation, then decide on paid licensing afterward.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use the trial to validate <strong>policy controls, usage reporting, and exclusions</strong> with <strong>Copilot Business</strong>, then size licensing based on adoption and governance needs.</div><ul class=\"exp-tips-list\"><li>Separate <strong>availability</strong> from <strong>entitlement</strong>. GHEC can use <strong>Copilot Enterprise</strong>, however it still requires a <strong>separate subscription</strong>.</li><li>Trial language matters, “included during trial” does <strong>not</strong> mean “permanently included.”</li></ul>",
    "reference": "Plans for GitHub Copilot • Subscribing to Copilot for your enterprise, trial details • Setting up a GHEC trial (Practice Test 03 #070)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q071",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "GitHub Copilot Free",
    "difficulty": "Medium",
    "question": "Who benefits most from GitHub Copilot Free?",
    "options": [
      "Enterprises that need audit logs and policy controls",
      "Individuals getting started with Copilot for personal use",
      "Organization admins who need usage reporting",
      "Students or teachers who need Copilot Pro at no cost"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Free</strong> targets <strong>individual developers</strong> for <strong>personal use</strong> with limited features and no org governance. Education or maintainer benefits unlock <strong>Copilot Pro</strong>, not Free.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Verified <strong>students, teachers, and qualified maintainers</strong> receive <strong>Copilot Pro</strong> at no cost, which is distinct from <strong>Copilot Free</strong>.</div><ul class=\"exp-tips-list\"><li>Match plan to scope, <strong>Free and Pro</strong> are <strong>individual</strong>. <strong>Business and Enterprise</strong> are <strong>organization</strong>.</li><li>If the scenario mentions <strong>admin controls</strong>, <strong>usage reporting</strong>, or <strong>exclusions</strong>, you are <strong>not</strong> in Copilot Free.</li></ul>",
    "reference": "Individual Copilot plans, Free and Pro • What is GitHub Copilot • Get started with GitHub Copilot (Practice Test 03 #071)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q072",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot’s context awareness",
    "difficulty": "Medium",
    "question": "Which statement best describes Copilot’s context awareness when generating suggestions?",
    "options": [
      "Copilot always uses the entire repository history",
      "Copilot considers only the file name and comments",
      "Copilot uses surrounding code, current file contents, and comments to shape suggestions",
      "Copilot only considers public code"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Inline suggestions rely on <strong>local editor context</strong>: nearby code, the active file, and your comments or docstrings. On GitHub.com, <strong>repository-aware Chat</strong> for <strong>Copilot Enterprise</strong> can reference broader repo content, improved by <strong>repository indexing</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Distinguish <strong>context visibility</strong> from <strong>output controls</strong>. <strong>Exclusions</strong> limit what Copilot can see, <strong>code referencing/public-code filters</strong> govern what Copilot may suggest or flag.</div><ul class=\"exp-tips-list\"><li>Think <strong>local first</strong> for inline completions, then add <strong>Enterprise repo context</strong> for Chat on GitHub.com when needed.</li><li>Keep indexes <strong>fresh</strong> for active repositories to improve Chat answers.</li></ul>",
    "reference": "Code suggestions, how context is used • Repository indexing for Copilot Chat • Introduction to GitHub Copilot (Practice Test 03 #072)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q073",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "guarantee",
    "difficulty": "Medium",
    "question": "Does GitHub Copilot guarantee that generated code is always correct and secure?",
    "options": [
      "Yes, Copilot guarantees security",
      "Yes, Copilot guarantees correctness",
      "No, developers must review and test suggestions",
      "No, but Copilot automatically fixes insecure code"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot provides <strong>non-deterministic suggestions</strong> that can be <strong>incomplete, incorrect, or insecure</strong>. GitHub explicitly expects developers to <strong>review, test, lint, scan, and validate</strong> outputs. Copilot augments development but offers <strong>no guarantee</strong> of correctness or security.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Compliance-ready workflows keep <strong>human accountability</strong>: enforce <strong>branch protections</strong>, require <strong>reviews</strong>, run <strong>security checks</strong> (e.g., CodeQL, secret scanning), and <strong>track</strong> results in the audit log.</div><ul class=\"exp-tips-list\"><li>Treat Copilot like a <strong>junior pair</strong>, use <strong>code review</strong>, <strong>unit/integration tests</strong>, <strong>SAST/DAST</strong>, and <strong>dependency scanning</strong> before merge.</li><li>Ask Chat to <strong>explain risks</strong>, <strong>propose tests</strong>, or <strong>refactor</strong>; still verify with your tooling.</li></ul>",
    "reference": "Code suggestions (capabilities and limitations) • Refactor with GitHub Copilot • Get started with GitHub Copilot (Practice Test 03 #073)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q074",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "safety filters",
    "difficulty": "Hard",
    "question": "What types of prompts or code can be blocked by Copilot’s safety filters? (Choose all that apply.)",
    "options": [
      "Hate speech or discriminatory language",
      "Sexually explicit content",
      "Code with logical errors",
      "Strong personal opinions in comments"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>Copilot requests and responses pass through <strong>content safety filters</strong> designed to block <strong>harmful categories</strong> such as <strong>toxicity (hate/discrimination)</strong> and <strong>sexually explicit content</strong>. These protections target <strong>safety and harm</strong>, not general <strong>code correctness</strong> or <strong>style</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Safety filters protect against <strong>harmful categories</strong>. Separately, <strong>public code filtering / code referencing</strong> governs output <strong>similarity</strong> to public code and licensing review; it does not replace safety filtering.</div><ul class=\"exp-tips-list\"><li>If an option names <strong>harmful/explicit</strong> content, it aligns with <strong>safety filtering</strong>.</li><li><strong>Logic, style, or quality</strong> issues are addressed by <strong>reviews, tests, linters, and scanners</strong>, not safety filters.</li></ul>",
    "reference": "What is GitHub Copilot? • Responsible use of Copilot code completion • Get started with GitHub Copilot (Practice Test 03 #074)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q075",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "VS Code",
    "difficulty": "Medium",
    "question": "In VS Code, which built-in action helps you gather logs and diagnostics for Copilot issues?",
    "options": [
      "GitHub Copilot: Export Telemetry",
      "Developer: Open Runtime Console",
      "GitHub Copilot: Collect Diagnostics",
      "GitHub Copilot: Reset Extension Cache"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Use the Command Palette action <strong>“GitHub Copilot: Collect Diagnostics”</strong> to gather <strong>environment details and Copilot extension logs</strong> for troubleshooting connectivity, auth, or extension behavior in VS Code. This is the standard first step before escalating.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> In enterprise environments, confirm that <strong>network egress</strong> to Copilot endpoints is <strong>allowed</strong>; most connection issues trace back to <strong>proxy or firewall</strong> policy.</div><ul class=\"exp-tips-list\"><li>After collecting diagnostics, verify <strong>sign-in</strong>, <strong>proxy/SSL/allowlisting</strong>, and check the <strong>Output → GitHub Copilot</strong> channel for errors.</li><li>Disable conflicting extensions if symptoms persist.</li></ul>",
    "reference": "Introduction to GitHub Copilot (VS Code setup and troubleshooting) • About GitHub Copilot Chat (surfaces and setup) (Practice Test 03 #075)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q076",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot plan name",
    "difficulty": "Hard",
    "question": "Which of the following is not a valid, current Copilot plan name?",
    "options": [
      "Copilot Free",
      "Copilot Pro+",
      "Copilot Premium",
      "Copilot Enterprise"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Official plan names include <strong>Copilot Free</strong>, <strong>Copilot Pro / Pro+</strong> (individual), <strong>Copilot Business</strong> (organization), and <strong>Copilot Enterprise</strong> (enterprise). <strong>“Copilot Premium”</strong> is <strong>not</strong> an official plan name.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Map by <strong>scope</strong>: <strong>Free/Pro/Pro+ = individual</strong>, <strong>Business/Enterprise = organization</strong>. If a name does not fit this taxonomy, treat it as a distractor.</div><ul class=\"exp-tips-list\"><li>Always verify plan names on the <strong>Plans</strong> page and <strong>individual plans</strong> pages before answering.</li><li>Distractors often use <strong>legacy- or enterprise-sounding</strong> labels that are not in GitHub’s taxonomy.</li></ul>",
    "reference": "Plans for GitHub Copilot • Individual Copilot plans (Free, Pro, Pro+) • Introduction to GitHub Copilot for Business (Practice Test 03 #076)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q077",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "not available",
    "difficulty": "Hard",
    "question": "Where is GitHub Copilot not available?",
    "options": [
      "GitHub Enterprise Cloud",
      "GitHub.com",
      "GitHub Enterprise Server (GHES)",
      "Visual Studio Code"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub documents that <strong>Copilot is not available for self-hosted GitHub Enterprise Server (GHES)</strong>. Copilot is provided as a <strong>cloud service</strong> for <strong>GitHub Enterprise Cloud (GHEC)</strong> organizations, <strong>GitHub.com</strong>, and <strong>supported IDEs</strong> such as <strong>VS Code</strong>, <strong>Visual Studio</strong>, and <strong>JetBrains</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Self-hosted GHES ≠ supported</strong> for Copilot. To use Copilot with enterprise controls, choose <strong>GHEC</strong> and the appropriate Copilot plan.</div><ul class=\"exp-tips-list\"><li>If a scenario mentions <strong>GHES</strong> or <strong>self-hosted Enterprise Server</strong>, the safe mapping is <strong>not supported</strong>.</li><li>If you need private network controls, evaluate <strong>Copilot Enterprise</strong> on <strong>GHEC</strong> with <strong>enterprise proxy</strong> configuration, not GHES.</li></ul>",
    "reference": "Plans for GitHub Copilot • GitHub Copilot features, availability • Introduction to GitHub Copilot for Business (Practice Test 03 #077)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q078",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "admin control",
    "difficulty": "Medium",
    "question": "Which Copilot admin control limits what content the models can access as input context?",
    "options": [
      "Code referencing",
      "Content exclusion",
      "Prompt engineering",
      "Telemetry retention"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> lets <strong>enterprise owners</strong>, <strong>organization owners</strong>, and <strong>repository administrators</strong> prevent specific <strong>repositories, paths, file types, or patterns</strong> from being used as <strong>context</strong> by Copilot. It is available on <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong>. Users with <strong>Maintain</strong> can typically <strong>view</strong> but not <strong>edit</strong> these settings.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Map controls cleanly. <strong>Visibility control = Content exclusion</strong> (inputs). <strong>Similarity or attribution control = Code referencing / public-code filter</strong> (outputs). Use both for defense-in-depth.</div><ul class=\"exp-tips-list\"><li>Think <strong>“what Copilot can see”</strong> equals <strong>Content exclusion</strong>.</li><li>Think <strong>“what Copilot may show”</strong> equals <strong>Code referencing</strong> or <strong>public-code filtering</strong>.</li></ul>",
    "reference": "Exclude content from GitHub Copilot • Managing policies for Copilot in your organization • Introduction to GitHub Copilot for Business (Practice Test 03 #078)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q079",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "matching public code",
    "difficulty": "Medium",
    "question": "When matching public code controls are enabled, about how much surrounding code does Copilot compare to detect matches?",
    "options": [
      "~50 characters",
      "~150 characters",
      "~300 characters",
      "The entire file"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Code referencing</strong> checks a suggestion and <strong>about 150 characters of surrounding code</strong> against public GitHub code to detect close matches. Admins or users can <strong>block</strong> matched suggestions entirely, or <strong>allow</strong> them while <strong>showing references</strong> to the public source for review.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Enterprise policy enforcement</strong> can make code-referencing settings <strong>mandatory</strong> across organizations. <strong>Enterprise-enforced</strong> rules <strong>override</strong> org or user preferences.</div><ul class=\"exp-tips-list\"><li>Use <strong>block</strong> for stricter IP posture, or <strong>allow + references</strong> for informed review and attribution.</li><li>Pair with <strong>Content exclusion</strong> to control <strong>inputs</strong>, then use <strong>Code referencing</strong> to govern <strong>outputs</strong>.</li></ul>",
    "reference": "Find matching public code in suggestions • Copilot code referencing, concept • Manage Copilot policies (account, org, enterprise) (Practice Test 03 #079)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q081",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot CLI",
    "difficulty": "Medium",
    "question": "Is GitHub Copilot available in the command line, and what does it help with?",
    "options": [
      "No, Copilot is IDE-only",
      "Yes, via Copilot in the CLI for drafting/explaining commands",
      "Yes, only for Enterprise plans",
      "Yes, if GHES is enabled"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot CLI</strong> brings Copilot to the <strong>terminal</strong>, helping you <strong>draft/explain shell and Git commands</strong>, refine flags, and learn usage interactively. Availability depends on your <strong>Copilot plan</strong> and <strong>org policy</strong>; <strong>GHES</strong> is <strong>not supported</strong> for Copilot.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot surfaces (IDE, GitHub.com, <strong>CLI</strong>) are <strong>policy-controllable</strong>. Ensure <strong>CLI is enabled</strong> at your org/enterprise level if access is restricted.</div><ul class=\"exp-tips-list\"><li>If CLI access fails in enterprises, check <strong>org/enterprise Copilot CLI policy</strong>, <strong>auth</strong>, and <strong>proxy/allowlisting</strong>.</li><li>Use CLI for quick command scaffolds; use IDE Chat for <strong>code reasoning</strong> and inline for <strong>cursor-near edits</strong>.</li></ul>",
    "reference": "Using GitHub Copilot CLI • GitHub Copilot CLI (feature page) • Copilot CLI 101: how to use it from the terminal (Practice Test 03 #081)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q082",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Content exclusion",
    "difficulty": "Medium",
    "question": "How does Content exclusion differ from a .gitignore file?",
    "options": [
      "Both prevent files from being pushed to GitHub",
      "Content exclusion limits what Copilot can use as input context; .gitignore controls what Git tracks",
      "Content exclusion blocks outputs similar to excluded files",
      ".gitignore disables Copilot on ignored files"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> is a <strong>Copilot governance control</strong> that <strong>prevents specified repos/paths/file types/patterns from being used as context</strong>. It does <strong>not</strong> change Git behavior. <strong>.gitignore</strong> is a <strong>Git setting</strong> that influences <strong>what files Git tracks/commits</strong> and has <strong>no direct effect</strong> on Copilot context.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Memorize the mapping: <strong>Context boundary = Content exclusion</strong>; <strong>SCM tracking = .gitignore</strong>; <strong>Output similarity = Code referencing</strong>. Use <strong>both</strong> exclusion and referencing for defense-in-depth.</div><ul class=\"exp-tips-list\"><li>For <strong>inputs</strong>, use <strong>Content exclusion</strong> (and audit its changes).</li><li>For <strong>outputs</strong>, use <strong>code referencing/public-code filter</strong> to block or reference matches to public code.</li></ul>",
    "reference": "Exclude content from Copilot • Content exclusion (concepts and limitations) • Git .gitignore documentation (Practice Test 03 #082)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q084",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise policy",
    "difficulty": "Medium",
    "question": "If an enterprise policy restricts Copilot to a specific set of AI models/surfaces, what can organizations do?",
    "options": [
      "Choose any model/surface regardless of enterprise policy",
      "Configure org settings only within the enterprise-allowed set",
      "Override enterprise policy at the repo level",
      "Disable enterprise policy from the org settings page"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Enterprise owners</strong> can <strong>enforce</strong> or <strong>preset</strong> Copilot policies (for example, allowed <strong>models</strong> and <strong>surfaces</strong> like Chat/Edits/CLI). When <strong>enforced</strong>, organizations may only configure <strong>within the allowed set</strong>; repositories inherit and <strong>cannot weaken</strong> enterprise posture.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Hierarchy wins:</strong> <strong>Enterprise</strong> (enforced/defaults) → <strong>Organization</strong> (configure within bounds) → <strong>Repository</strong> (granular controls such as <strong>Content exclusion</strong>). Enforced enterprise policy <strong>takes precedence</strong>.</div><ul class=\"exp-tips-list\"><li>Read verbs carefully: <strong>enforce = no override</strong>, <strong>default = orgs may refine</strong> within bounds.</li><li>Keep a short policy matrix (enterprise vs. org vs. repo) to avoid accidental misconfiguration.</li></ul>",
    "reference": "Manage enterprise policies for Copilot • Administer Copilot for your organization • Introduction to GitHub Copilot Enterprise (Practice Test 03 #084)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q088",
    "practiceSet": "Practice Test 03",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "targets",
    "difficulty": "Medium",
    "question": "Which targets can be specified in Content exclusion rules?",
    "options": [
      "Only repositories",
      "Repositories and branches",
      "Repositories, paths/directories, file types, and pattern-based rules",
      "Only file extensions"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> supports <strong>multiple target types</strong>: entire <strong>repositories</strong>, specific <strong>paths/directories</strong>, <strong>file types</strong> (extensions), and <strong>pattern/glob-based</strong> selectors. This lets admins draw precise <strong>context boundaries</strong> without disabling Copilot for the whole codebase.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Exclusion limits <strong>inputs</strong>; combine with <strong>code referencing/public-code filtering</strong> to govern <strong>outputs</strong> and reduce IP/licensing risk.</div><ul class=\"exp-tips-list\"><li>Start <strong>narrow</strong> (secrets, credentials folders, regulated data paths), then widen if needed.</li><li>Keep an auditable change log for exclusion rules to aid incident response.</li></ul>",
    "reference": "Exclude content from Copilot • Content exclusion (concepts and limitations) • Introduction to GitHub Copilot for Business (Practice Test 03 #088)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q090",
    "practiceSet": "Practice Test 03",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "VS Code",
    "difficulty": "Medium",
    "question": "In VS Code, where do you enable or disable Copilot inline suggestions globally or per language?",
    "options": [
      "File → Preferences → Keyboard Shortcuts → GitHub",
      "Settings → Extensions → GitHub Copilot (Inline Suggest: Enable / Enable for [Language])",
      "Source Control → Git → Copilot",
      "Terminal → Integrated → Copilot"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>In VS Code, Copilot’s inline behavior is controlled in <strong>Settings → Extensions → GitHub Copilot</strong>. You can toggle <strong>Inline Suggest: Enable</strong> globally and configure <strong>per-language</strong> enablement, letting teams keep Copilot active generally while restricting specific stacks.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Editor settings optimize ergonomics; <strong>enterprise/org policies</strong> still set the guardrails (features/models, exclusions, public code filter).</div><ul class=\"exp-tips-list\"><li>Pair <strong>global on + targeted per-language off</strong> for sensitive templates (for example, <strong>IaC</strong>, policy code).</li><li>If suggestions don’t appear, confirm <strong>sign-in</strong>, <strong>workspace trust</strong>, and check <strong>Output → GitHub Copilot</strong> for errors.</li></ul>",
    "reference": "Set up GitHub Copilot in VS Code • Code suggestions (inline) • Get started with GitHub Copilot (Practice Test 03 #090)",
    "communityStats": "Verified • Practice Test 03"
  },
  {
    "id": "ELM-Q091",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot/extension logs",
    "difficulty": "Medium",
    "question": "Where can you find Copilot/extension logs and deeper Electron logs in VS Code?",
    "options": [
      "Only in GitHub.com → Your profile → Logs",
      "Output panel / Extensions logs folder for Copilot; Developer Tools for Electron logs",
      "Git → Show Git Output (only)",
      "Copilot Chat → /logs command"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>VS Code writes Copilot/extension diagnostics to the <strong>Output</strong> view and the <strong>Extensions logs folder</strong>. You can open logs via <strong>View → Output → “GitHub Copilot”</strong>, and open the extension log files using the Command Palette command <strong>“Developer: Open Extension Logs Folder”</strong>. Platform-level details live under <strong>Developer: Toggle Developer Tools → Console</strong> (Electron DevTools). Use these alongside <strong>“GitHub Copilot: Collect Diagnostics”</strong> for complete troubleshooting artifacts.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For support, use <strong>“GitHub Copilot: Collect Diagnostics”</strong> together with <strong>Output logs</strong>, <strong>extension log files</strong>, and <strong>Electron DevTools Console</strong>. This combination gives a complete view of connectivity, configuration, and runtime errors, which significantly accelerates triage.</div><ul class=\"exp-tips-list\"><li>Snapshot <strong>Output → GitHub Copilot</strong>, then open the <strong>extension logs folder</strong> and <strong>Developer Tools → Console</strong> for deeper network/runtime traces, especially for <strong>proxy</strong>, <strong>firewall</strong>, or <strong>certificate</strong> issues.</li><li>When preparing a support ticket, capture <strong>Output logs</strong>, <strong>extension log files</strong>, and relevant <strong>Console</strong> entries together.</li></ul>",
    "reference": "Viewing logs for GitHub Copilot in your environment • Troubleshoot GitHub Copilot • Introduction to GitHub Copilot (Practice Test 04 #091)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q092",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "“GitHub Copilot: Collect Diagnostics”",
    "difficulty": "Medium",
    "question": "How do you run “GitHub Copilot: Collect Diagnostics” from the Command Palette in VS Code?",
    "options": [
      "Ctrl/Cmd+` → type “diagnostics copilot”",
      "View → Explorer → Diagnostics",
      "Ctrl/Cmd+Shift+P → type “Collect Diagnostics” → select “GitHub Copilot: Collect Diagnostics”",
      "F1 → “Open Logs” (only)"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Use the <strong>Command Palette</strong> (Windows/Linux <strong>Ctrl+Shift+P</strong>, macOS <strong>Cmd+Shift+P</strong>) and run <strong>“GitHub Copilot: Collect Diagnostics.”</strong> From the Command Palette, type <strong>“Diagnostics”</strong> or <strong>“Collect Diagnostics”</strong>, then select <strong>“GitHub Copilot: Collect Diagnostics”</strong>. The command packages Copilot logs, environment details, versions, and connectivity information into an editor tab that you can inspect or share with support to help identify <strong>connectivity/extension issues</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> The diagnostics report includes a <strong>Reachability</strong> section showing whether Copilot can access required services. Attach this report together with <strong>Output logs</strong> and <strong>extension log files</strong> to accelerate firewall/proxy troubleshooting and reduce back-and-forth with support.</div><ul class=\"exp-tips-list\"><li>Run diagnostics <strong>before</strong> changing settings; attach the generated bundle to tickets for faster resolution, especially for <strong>network/proxy/certificate</strong> issues.</li><li>Pair the diagnostics report with <strong>Output → GitHub Copilot</strong> and the <strong>extension logs folder</strong> so support receives both high-level environment info and detailed log data in one go.</li></ul>",
    "reference": "Viewing logs for GitHub Copilot in your environment • Troubleshoot GitHub Copilot • Troubleshooting network errors for GitHub Copilot (Practice Test 04 #092)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q096",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "individuals",
    "difficulty": "Medium",
    "question": "For individuals, which statements about access and eligibility are correct?",
    "options": [
      "Copilot Free is for personal use; Pro is paid but may be free for verified students/teachers/maintainers",
      "Pro is only for organizations",
      "Business is required for single developers",
      "Enterprise includes Pro seats for free"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Free</strong> targets individuals getting started with a <strong>personal-use, limited-quota</strong> plan. <strong>Copilot Pro</strong> (and <strong>Pro+</strong>) are paid individual subscriptions and <strong>Copilot Pro</strong> can be <strong>free</strong> for <strong>verified students, teachers, and maintainers of popular open-source projects</strong>. You do <strong>not</strong> need <strong>Business</strong> or <strong>Enterprise</strong> plans for a single developer using a personal GitHub account.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Copilot Free</strong> has <strong>limited completions and premium requests</strong> and is not designed for organization-managed users. <strong>Copilot Pro / Pro+</strong> unlock higher limits and premium models, while <strong>education/maintainer benefits specifically grant Pro</strong>, not Business or Enterprise seats.</div><ul class=\"exp-tips-list\"><li>Education/maintainer benefits unlock <strong>Pro</strong>, not <strong>Free</strong>, and not <strong>Business/Enterprise</strong>.</li><li>Remember that eligibility for <strong>free Pro</strong> is <strong>re-evaluated regularly</strong>, so access can change if your student/teacher/maintainer status changes.</li></ul>",
    "reference": "About individual GitHub Copilot plans and benefits • GitHub Copilot billing • Getting free access to GitHub Copilot Pro (Practice Test 04 #096)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q098",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot plan taxonomy",
    "difficulty": "Medium",
    "question": "Which answer best captures the Copilot plan taxonomy and key highlights?",
    "options": [
      "Free, Team, Premium",
      "Free / Pro (individual), Pro+ (individual), Business (org), Enterprise (org)",
      "Pro, Business, Enterprise only",
      "Free, Team, Enterprise Server"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s current plan taxonomy distinguishes <strong>individual</strong> plans (<strong>Copilot Free, Copilot Pro, Copilot Pro+</strong>) and <strong>organization/enterprise</strong> plans (<strong>Copilot Business, Copilot Enterprise</strong>). As you move up tiers, you gain <strong>governance and policy controls</strong> (such as usage reporting and content exclusion) and then <strong>enterprise capabilities</strong> (for example, <strong>SSO integrations, audit logs, repo-aware chat, and advanced data controls</strong>).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Exam questions often test <strong>naming</strong>: the current taxonomy is <strong>Free, Pro, Pro+ for individuals</strong> and <strong>Business, Enterprise for organizations</strong>. Ignore legacy labels and base your answers on what the official <strong>GitHub Copilot Plans</strong> page shows today.</div><ul class=\"exp-tips-list\"><li>First separate <strong>individual</strong> (Free/Pro/Pro+) from <strong>org/enterprise</strong> (Business/Enterprise), then look for signals like <strong>content exclusion, usage metrics, audit logs</strong> (Business/Enterprise) or <strong>repository-aware chat and enterprise-wide integrations</strong> (Enterprise) to pick the right tier.</li><li>When you see outdated names like <strong>“Team”</strong> or <strong>“Premium”</strong>, treat them as distractors and anchor on the official <strong>Plans</strong> page.</li></ul>",
    "reference": "Plans for GitHub Copilot • GitHub Copilot billing • Getting started with a GitHub Copilot plan (Practice Test 04 #098)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q099",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "how developers invoke",
    "difficulty": "Medium",
    "question": "What’s the practical contrast in how developers invoke Copilot features?",
    "options": [
      "Inline suggestions: appear near the cursor (accept with Tab/Enter). Chat: open a chat panel and prompt (supports selections).",
      "Both are automatically applied without user action",
      "Only chat can generate code; inline cannot",
      "Inline runs in the browser; chat runs only in IDEs"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Inline</strong> is a lightweight completion experience that appears as ghost text near the cursor and is accepted via keys such as <strong>Tab/Enter</strong>. <strong>Chat</strong> is invoked by opening a chat view or inline chat, then typing prompts that can use <strong>selected code or files as context</strong>. Both experiences run in supported IDEs, while <strong>Copilot Chat</strong> is also available on <strong>GitHub.com</strong> and <strong>Windows Terminal</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Invocation mode does <strong>not</strong> change trust level: both inline and Chat suggestions are <strong>candidates</strong> that still require compilation, testing, and review. The exam distinction is mainly about <strong>how you start them</strong> (accept inline vs open chat), not different governance.</div><ul class=\"exp-tips-list\"><li>Think <strong>“type and accept near cursor”</strong> for inline when you want fast completions.</li><li>Think <strong>“open chat panel and converse”</strong> for Chat when you need explanations, multi-step reasoning, or repo-aware help; many IDEs support <strong>select code → ask in Chat</strong> to bootstrap prompts from real code.</li></ul>",
    "reference": "Code suggestions with GitHub Copilot • Get IDE code suggestions with GitHub Copilot • Chat with GitHub Copilot in your IDE (Practice Test 04 #099)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q100",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "generate unit tests",
    "difficulty": "Medium",
    "question": "Can Copilot help generate unit tests in supported IDEs?",
    "options": [
      "No, only refactors are supported",
      "Yes, use Copilot Chat or context prompts to generate tests for selected code",
      "Only on Enterprise plans",
      "Only in JetBrains IDEs"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot Chat and prompt patterns support <strong>test generation</strong> for selected code. In supported IDEs you can <strong>select a function or file and ask Copilot to generate unit (or integration) tests</strong>, and Copilot will propose <strong>test cases, scaffolds, and assertions</strong> based on the surrounding context. Guides such as <strong>“Writing tests with GitHub Copilot”</strong> also describe using prompts or commands (for example, <strong>/tests</strong>) to generate tests.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot-generated tests may <strong>not cover all scenarios</strong> or match project style perfectly. Treat them as <strong>accelerators</strong>, not replacements, for human-designed test strategy, coverage analysis, and code review.</div><ul class=\"exp-tips-list\"><li>When prompting, specify the <strong>testing framework</strong>, <strong>style</strong> (for example, xUnit, Jest, table-driven), and <strong>edge-case expectations</strong>.</li><li>Always <strong>review and extend</strong> generated tests so they match your team’s conventions, coverage targets, and flakiness standards.</li></ul>",
    "reference": "Write tests with GitHub Copilot • Chat with GitHub Copilot in your IDE • Getting started with prompts for GitHub Copilot Chat (Practice Test 04 #100)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q101",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Windows Terminal",
    "difficulty": "Medium",
    "question": "Is Windows Terminal a supported surface for Copilot Chat?",
    "options": [
      "No, terminal isn’t supported",
      "Yes, Windows Terminal is listed among supported Copilot Chat surfaces",
      "Yes, but only on GHES",
      "Only if you disable inline suggestions"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub includes <strong>Windows Terminal</strong> among the supported surfaces for Copilot Chat. With <strong>Terminal Chat</strong> in <strong>Windows Terminal</strong>, you can ask Copilot for <strong>command suggestions, explanations, and one-off shell scripts</strong> directly in the terminal, alongside GitHub.com, IDEs, and GitHub Mobile.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot in Windows Terminal is available to <strong>eligible Copilot customers</strong> and still respects <strong>plan limits</strong> and <strong>enterprise policies</strong>. You must have Copilot access and configure <strong>Windows Terminal (Canary) → Terminal Chat</strong> to use <strong>GitHub Copilot</strong> as the provider.</div><ul class=\"exp-tips-list\"><li>Use Windows Terminal chat for <strong>shell tasks</strong> such as command help, flags, and short scripts.</li><li>Use IDE or GitHub.com chat for <strong>deeper code reasoning, multi-file changes, and repo-aware workflows</strong>.</li></ul>",
    "reference": "Chat with GitHub Copilot in Windows Terminal • Quickstart for GitHub Copilot in Windows Terminal • GitHub Copilot Chat (Practice Test 04 #101)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q102",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "documentation tasks",
    "difficulty": "Medium",
    "question": "How can Copilot help with documentation tasks such as docstrings, README sections, and code comments?",
    "options": [
      "It can only generate code, not docs",
      "Use Copilot Chat and selection-based prompts to draft docstrings, comments, and README snippets",
      "Docs are generated automatically on every commit",
      "Only Enterprise plans can generate documentation"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot supports <strong>documentation workflows</strong>. You can select code and ask Copilot Chat to <strong>“write docstrings,” “explain this function,” or “draft a README section”</strong>, and include <strong>style constraints</strong> such as tone, audience, and format. Inline suggestions also surface comment completions near the cursor. Copilot can iteratively refine these drafts based on follow up prompts, for example “shorter,” “more beginner friendly,” or “add examples.”</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Documentation assistance is available across <strong>supported surfaces</strong> such as IDEs and GitHub.com, but Copilot’s output is a <strong>draft</strong>. Always <strong>review for accuracy, confidentiality, and tone</strong>, especially for public READMEs or customer facing documentation.</div><ul class=\"exp-tips-list\"><li>Highlight the <strong>relevant code</strong> before prompting, then give Copilot a <strong>target style</strong>, for example “NumPy style docstrings” or “API style README section for new contributors.”</li><li>Guide output with <strong>examples</strong>, <strong>constraints</strong> such as audience and brevity, and <strong>structure</strong> such as headings or bullets, then refine with follow up prompts like “simplify” or “make more concise.”</li></ul>",
    "reference": "Getting started with prompts for GitHub Copilot Chat • Prompt engineering for GitHub Copilot Chat • Asking GitHub Copilot questions in your IDE (Practice Test 04 #102)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q103",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "debugging and fixing errors",
    "difficulty": "Medium",
    "question": "How can Copilot assist with debugging and fixing errors?",
    "options": [
      "It automatically fixes all errors at build time",
      "Use Copilot Chat to explain error messages/stack traces and propose fixes or refactors",
      "Errors must be fixed manually; Copilot doesn’t help",
      "Only Enterprise users can use Chat for debugging"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot Chat can analyze <strong>error messages, stack traces, and selected code</strong>, then propose <strong>root cause hypotheses</strong>, <strong>fixes</strong>, and <strong>refactors</strong>. You can paste error messages or stack traces into Chat, or invoke Copilot from debugging contexts, and ask it to <strong>explain the error, identify likely causes, and propose code changes</strong>. You remain in control, review the rationale, apply suggested changes via inline edits or Copilot Edits, and retest.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot <strong>augments</strong> debugging, it does <strong>not</strong> replace debuggers, tests, or reviews. Use it to <strong>reason about issues and propose fixes</strong>, while you still step through code, run tests, and perform code review before accepting changes.</div><ul class=\"exp-tips-list\"><li>Paste the <strong>exact error or stack trace</strong>, add <strong>context</strong> such as environment and repro steps, and request <strong>specific outcomes</strong>, for example “fix without changing the public API.”</li><li>Include <strong>environment details, repro steps, and relevant code snippets</strong> in your prompt, then treat Copilot’s suggestions as <strong>starting points</strong> that you adapt and validate with your normal debugging workflow.</li></ul>",
    "reference": "Learning to debug with GitHub Copilot • Debug errors with GitHub Copilot Chat • Debug with GitHub Copilot in Visual Studio (Practice Test 04 #103)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q105",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "accept an inline suggestion",
    "difficulty": "Medium",
    "question": "What actually happens when you accept an inline suggestion?",
    "options": [
      "The code is auto-committed and pushed",
      "The suggestion is inserted into your editor; you decide whether to keep, edit, or discard",
      "The change is merged to main if CI passes",
      "An audit log entry is always generated"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Inline suggestions appear <strong>near the cursor</strong> as ghost text and are accepted via <strong>Tab/Enter</strong> or editor-specific key bindings. When you accept an inline suggestion, the <strong>ghost text becomes real code in your editor buffer</strong>, just as if you had typed it yourself. The code is <strong>not automatically staged, committed, or pushed</strong>, and there is no auto-merge. You retain full control over further edits, staging, commits, and pushes through your normal Git workflow.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Acceptance == <strong>insert into the editor</strong>, not <strong>approve or merge</strong>. Exams may try to confuse “accepting a suggestion” with “approving a change,” but <strong>branch protection rules, required reviews, and CI checks</strong> are still the gates that control what gets merged.</div><ul class=\"exp-tips-list\"><li>Treat accepted suggestions like any code you or a teammate wrote: <strong>compile, test, lint, scan</strong>, and review in a <strong>diff view</strong> before committing.</li><li>Use your usual <strong>branching strategy, code review, and CI</strong> processes to decide what actually lands in main.</li></ul>",
    "reference": "Code suggestions with GitHub Copilot • Get IDE code suggestions with GitHub Copilot • Getting code suggestions in your IDE with GitHub Copilot (Practice Test 04 #105)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q106",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "understand an unfamiliar file or component",
    "difficulty": "Medium",
    "question": "How can Copilot help you understand an unfamiliar file or component in your codebase?",
    "options": [
      "It can’t, Copilot only writes code",
      "Use selection/file prompts in Copilot Chat to summarize purpose, dependencies, and risks",
      "Only repository-aware chat in Enterprise can explain files",
      "You must upload files to a third-party site"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>In supported IDEs, you can <strong>select a file or key regions of code</strong> and ask Copilot Chat to <strong>summarize the purpose</strong>, <strong>describe dependencies</strong>, and <strong>highlight potential risks or edge cases</strong>. On GitHub.com, you can open a file or repository and use Copilot to <strong>explain what the component does</strong> and how it fits into the project. You can chain prompts such as “explain this module,” then “list external dependencies and side effects,” then “suggest tests for critical paths” to move from a high-level overview to deeper analysis.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> IDE Chat handles <strong>selection/file context</strong> in your editor, while <strong>repository-aware chat on GitHub.com (Enterprise)</strong> can reason over an indexed view of the <strong>entire repo</strong>. Both help you understand unfamiliar code, but Enterprise repo-aware chat scales better to large, multi-folder systems.</div><ul class=\"exp-tips-list\"><li>Start with <strong>“Explain this file”</strong> or <strong>“Summarize this component”</strong>, then follow up with prompts like <strong>“list external calls,” “enumerate invariants,” or “what assumptions does this make?”</strong></li><li>Use subsequent prompts like <strong>“suggest integration tests”</strong> or <strong>“identify potential failure points”</strong> to go from understanding to concrete action items.</li></ul>",
    "reference": "Asking GitHub Copilot questions in your IDE • Using GitHub Copilot to explore projects • Quickstart for GitHub Copilot (Practice Test 04 #106)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q107",
    "practiceSet": "Practice Test 04",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "best-crafted prompt",
    "difficulty": "Medium",
    "question": "Which is the best-crafted prompt?",
    "options": [
      "Write a function",
      "Write a Python function to reverse a string using slicing",
      "Function in code",
      "Suggest some code"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Effective prompts specify <strong>language</strong>, <strong>task</strong>, and <strong>method/constraints</strong>. Stating <strong>“Python”</strong> + <strong>“reverse a string”</strong> + <strong>“using slicing”</strong> removes ambiguity and guides the model to the intended pattern. A well-crafted prompt usually names the <strong>language</strong>, the <strong>action</strong>, the <strong>object</strong>, and any <strong>key constraint</strong> in a single concise sentence, so Copilot does less guessing and more targeted completion.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Prompt quality is about <strong>signal density</strong>, not verbosity. Pack <strong>intent, scope, and constraints</strong> into a short prompt. In exams, the best answer is usually the one that explicitly names the <strong>language</strong>, <strong>task</strong>, and <strong>technique</strong>, instead of a generic “do something” request.</div><ul class=\"exp-tips-list\"><li>Use a simple checklist: <strong>Language + Action + Object + Constraint</strong>, for example, “<strong>Python: write a function to reverse a string using slicing</strong>.”</li><li>Name the <strong>language/tooling</strong> and the <strong>desired approach</strong> (“using regex,” “with recursion,” “O(n) space”).</li><li>Add the <strong>target signature/output format</strong> if you care about it, and avoid vague prompts like “write a function” that leave everything unspecified.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • Getting started with prompts for GitHub Copilot Chat (Practice Test 04 #107)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q108",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "ambiguous prompts",
    "difficulty": "Medium",
    "question": "How do you improve ambiguous prompts?",
    "options": [
      "Use shorter prompts",
      "Provide more context and details",
      "Avoid specifying language",
      "Retry without changes"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Ambiguous prompts force the model to guess. Adding <strong>specific context</strong> (file or selection, domain facts), <strong>clear intent</strong> (what to build or change), and <strong>constraints</strong> (language, framework, format, performance or style requirements) reliably improves accuracy. Define <strong>inputs/outputs</strong> and minimal <strong>acceptance criteria</strong> so the model follows instead of guessing, matching the guidance to <strong>avoid ambiguity by adding project context, clear goals, and specific requirements</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Ambiguity is resolved by <strong>specificity</strong>, not by brevity. High-signal prompts align on <strong>intent, constraints, and available context</strong>; low-signal prompts make the model infer too much. In multi-language or multi-framework repos, explicitly name the <strong>language/framework</strong> and <strong>exact output format</strong> (pytest test, JSON schema, SQL) instead of hoping Copilot will guess correctly.</div><ul class=\"exp-tips-list\"><li>Apply a refinement loop: <strong>add context (where), add intent (what), add constraints (how/limits)</strong> when suggestions are off target.</li><li>Scope to a <strong>selection/file</strong>, pin <strong>language/tooling/version</strong>, and ask for a <strong>specific output format</strong> (for example, “pytest tests,” “JSON schema,” “SQL query”).</li><li>Add <strong>constraints</strong> (complexity, security, style) and <strong>edge cases</strong> to reduce variance; “shorter prompt,” “no language,” or “retry unchanged” rarely fixes ambiguity.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • Getting started with prompts for GitHub Copilot Chat (Practice Test 04 #108)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q109",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "explicit instructions",
    "difficulty": "Medium",
    "question": "Which technique most reliably boosts output quality?",
    "options": [
      "Use vague prompts",
      "Use detailed instructions with examples",
      "Avoid comments in code",
      "Skip specifying input or output"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Combining <strong>explicit instructions</strong> with <strong>small, concrete examples</strong> anchors the format, tone, and structure the model should match, reducing guesswork. The prompt-engineering guidance explicitly encourages <strong>“give examples”</strong> so Copilot can see the pattern you want and apply it to new cases, instead of inventing style and structure on its own.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Examples act as <strong>pattern anchors</strong>. Even a very small, high-quality example can constrain structure and tone better than multiple paragraphs of prose, raising <strong>signal density</strong> without bloat. Exam answers that mention <strong>instructions + examples</strong> usually reflect this best-practice guidance.</div><ul class=\"exp-tips-list\"><li>Provide a <strong>2–3 line exemplar</strong> that shows naming, error handling, and docstring or comment style, then ask Copilot to <strong>“match this style”</strong> for new code.</li><li>State <strong>steps/constraints</strong> (algorithms, libraries, complexity limits) and include <strong>inputs/outputs</strong> plus a brief <strong>acceptance check</strong> (for example, “handle empty input and timeouts”).</li><li>Prefer <strong>tiny but high-fidelity examples</strong> over long descriptions: they give Copilot a concrete pattern to follow.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • GitHub Copilot Chat Cookbook (Practice Test 04 #109)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q110",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "examples",
    "difficulty": "Medium",
    "question": "Why does adding examples help?",
    "options": [
      "Examples distract the AI",
      "They align output with the desired style/pattern",
      "They reduce Copilot’s ability to generate code",
      "They slow completions"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Short <strong>few-shot examples</strong> show the model the <strong>shape</strong> you want (naming, layout, docstrings, tests), so generated output conforms to your pattern. Examples effectively <strong>“show, not tell”</strong> the desired <strong>style, structure, and tone</strong>, which is why prompt-engineering guidance recommends <strong>“give examples”</strong> so Copilot can generalize from patterns instead of guessing.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Examples increase <strong>signal</strong> by demonstrating format and tone. One precise, project-idiomatic example often outperforms multiple paragraphs of general guidance. Treat examples as <strong>pattern anchors</strong> that pull Copilot toward the structure and style you actually want.</div><ul class=\"exp-tips-list\"><li>Prefer <strong>tiny but high-fidelity</strong> examples over long descriptions.</li><li>Use a <strong>good vs. bad</strong> pair when style distinctions are subtle.</li><li>Keep examples <strong>project-realistic</strong> (imports, assertions, error styles), and ask Copilot to <strong>“follow this pattern for the next case”</strong> rather than relying on prose-only style descriptions.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • GitHub Copilot Chat cookbook (Practice Test 04 #110)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q111",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "context",
    "difficulty": "Medium",
    "question": "Why is context crucial in prompts?",
    "options": [
      "It slows responses",
      "It helps Copilot generate relevant and accurate suggestions",
      "It prevents completions",
      "It reduces security"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot conditions on the <strong>surrounding code, the current file, and your prompt</strong>. Because Copilot does <strong>prediction, not execution</strong>, the closer and richer the context around the prompt, the more <strong>relevant and accurate</strong> the suggestions. Prompts that reference the right file/selection, types, interfaces, and data shapes give Copilot a much clearer target than generic, repo-agnostic requests.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Context is one of the <strong>highest-impact signals</strong>. <strong>Context + constraints</strong> consistently outperform global prompts with no local code. Exam-wise, prefer answers that mention <strong>nearby code, selections, or file context</strong> over those that suggest asking Copilot “from scratch” with no context.</div><ul class=\"exp-tips-list\"><li>Work from a <strong>selection or file near the change</strong> instead of an empty buffer.</li><li>Include <strong>domain facts</strong>, <strong>interfaces</strong>, <strong>data shapes</strong>, and any <strong>non-obvious constraints</strong> (performance, style, APIs) in the prompt.</li><li>Build a habit of <strong>selecting the relevant code or opening the right file</strong> before asking a question, especially for complex refactors or bug fixes.</li></ul>",
    "reference": "Code suggestions with GitHub Copilot • Concepts for prompting GitHub Copilot • Asking GitHub Copilot questions in your IDE (Practice Test 04 #111)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q112",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "irrelevant suggestions",
    "difficulty": "Medium",
    "question": "What should you do if Copilot generates irrelevant suggestions?",
    "options": [
      "Stop using Copilot",
      "Refine or rephrase the prompt with more context",
      "Use shorter prompts",
      "Disable duplication detection"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Irrelevance usually means <strong>missing or misaligned signals</strong>. Instead of giving up or just retrying, you improve quality by <strong>refining the prompt with more context and clearer intent</strong>: add a selection/file, specify <strong>inputs/outputs</strong>, name the <strong>language/tooling</strong>, and set <strong>constraints</strong> so Copilot has less room to guess.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Each refinement should intentionally <strong>remove a known ambiguity</strong>. You’re not just “trying again”; you’re <strong>adding intent, context, and constraints</strong> so the next suggestion has less room to drift. Shorter prompts alone rarely fix irrelevance—<strong>better, richer prompts</strong> do.</div><ul class=\"exp-tips-list\"><li>When output is off, tighten scope: <strong>selection/file</strong>, clarify goal (<strong>what you want</strong>), and add <strong>constraints</strong> (<strong>how/limits</strong>).</li><li>Constrain the <strong>scope</strong> and <strong>format</strong> of the output (for example, “one function + one pytest test”).</li><li>Provide a <strong>mini spec</strong> or <strong>tiny example</strong> and iterate; for multi-step tasks, ask for <strong>“plan → code”</strong> to structure the work.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • GitHub Copilot Chat cookbook (Practice Test 04 #112)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q113",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "project style",
    "difficulty": "Medium",
    "question": "Which practice helps Copilot match project style?",
    "options": [
      "Avoid adding comments",
      "Add snippets and style examples",
      "Use vague instructions",
      "Skip output format"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Supplying <strong>style exemplars</strong> (naming, error handling, test layout, docstrings) guides Copilot to mirror your project’s conventions. Prompt-engineering guidance explicitly recommends providing <strong>project-idiomatic examples</strong> so Copilot can follow your patterns instead of inventing its own style.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Style is best taught with <strong>code</strong>, not prose. A small, accurate snippet sets stronger constraints than a long paragraph describing conventions. For exams, answers that mention <strong>snippets and style examples</strong> are aligned with GitHub’s official prompt-engineering guidance.</div><ul class=\"exp-tips-list\"><li>Paste a <strong>short, realistic snippet</strong> from your codebase (imports, naming, assertions, logging) and ask Copilot to <strong>“match this style”</strong> for new functions or tests.</li><li>Call out <strong>linting and testing expectations</strong> (for example, ESLint rules, pytest layout) so structure and formatting align with your toolchain.</li><li>Use code, not prose, to teach style: examples of real code carry much stronger signals than abstract “clean code” descriptions.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • GitHub Copilot Chat Cookbook (Practice Test 04 #113)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q114",
    "practiceSet": "Practice Test 04",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "what Copilot relies on during inference",
    "difficulty": "Medium",
    "question": "Which statement best describes what Copilot relies on during inference?",
    "options": [
      "Runtime execution of your code",
      "Your prompts, file contents, and surrounding code context",
      "Web searches via Bing",
      "Pre-stored templates"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot performs <strong>contextual prediction</strong>, not execution. It uses your <strong>prompt</strong>, the <strong>current file and surrounding code</strong>, and other allowed context (for example, chat history or repo index) to generate suggestions. It does <strong>not</strong> run your program or call external web search at inference time; quality depends on how good the <strong>available context</strong> is.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot doesn’t execute your program or browse the web; it <strong>infers from available context</strong> (prompts + code). Exam answers that mention <strong>prompts, file contents, and surrounding code context</strong> are correct; options that mention <strong>runtime execution</strong> or <strong>Bing/web search</strong> are distractors.</div><ul class=\"exp-tips-list\"><li>Open the <strong>relevant files</strong> and use <strong>selection or file context</strong> when prompting so Copilot sees the right code.</li><li>Provide <strong>type information, interfaces, and data shapes</strong> in the code or prompt to reduce ambiguity.</li><li>For broader reasoning, use <strong>Chat with selection/file context</strong> instead of asking about a repo in the abstract with no nearby code.</li></ul>",
    "reference": "Code suggestions with GitHub Copilot • Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot (Practice Test 04 #114)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q115",
    "practiceSet": "Practice Test 04",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "content exclusion",
    "difficulty": "Medium",
    "question": "What does content exclusion let organizations do (and why is it relevant to prompting)?",
    "options": [
      "Speed up Copilot",
      "Prevent specified repos/paths/file types/patterns from being used as input context",
      "Disable Copilot entirely",
      "Publish private code"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> lets organizations with <strong>Copilot Business or Enterprise</strong> define what <strong>input context</strong> Copilot can see. Admins can exclude specific <strong>repositories, directories/paths, file types, or pattern-based rules</strong>, preventing that content from being used as context for suggestions in IDEs and on GitHub.com, even if users prompt near it. This keeps secrets and sensitive code out of Copilot’s prompt context.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Think <strong>inputs vs outputs</strong>: <strong>Content exclusion</strong> is an <strong>org/enterprise governance control</strong> that limits the <strong>inputs</strong> Copilot can see, starting at <strong>Business</strong>. <strong>Code referencing</strong> governs <strong>outputs</strong> and their similarity to public code. Exams frequently test this split, so map questions about “what Copilot can see” to <strong>content exclusion</strong> on Business/Enterprise plans.</div><ul class=\"exp-tips-list\"><li>Use content exclusion to protect <strong>secrets, regulated data, and “crown-jewel” services</strong>, scoping rules by <strong>repo, path, file type, or pattern</strong>.</li><li>Pair content exclusion (governing <strong>inputs</strong>) with <strong>code referencing/public-code filtering</strong> (governing <strong>outputs</strong>) for a complete governance posture.</li><li>Remember that exclusion shapes <strong>what Copilot can read</strong>, not how similar its outputs are to public code; that’s handled by code referencing and related policies.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Configure content exclusion for GitHub Copilot • Plans for GitHub Copilot (Practice Test 04 #115)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q116",
    "practiceSet": "Practice Test 04",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot plans",
    "difficulty": "Medium",
    "question": "Which Copilot plans include content exclusion?",
    "options": [
      "Free and Individual",
      "Business and Enterprise",
      "Individual only",
      "Free only"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> is an <strong>organization-level</strong> control available on <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong>. It lets org and enterprise admins define which <strong>repositories, directories/paths, file types, or patterns</strong> Copilot can use as <strong>input context</strong> in IDEs and on GitHub.com. Individual plans do <strong>not</strong> expose these admin governance features.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Scope boundary: <strong>Content exclusion</strong> starts at <strong>Copilot Business</strong> and extends to <strong>Copilot Enterprise</strong>. It is an <strong>org/enterprise capability</strong>, not an individual plan feature, and it governs <strong>what Copilot can read</strong> as context, not whether outputs are similar to public code.</div><ul class=\"exp-tips-list\"><li>When a scenario says an <strong>org admin defines which code Copilot can see</strong>, think <strong>Business/Enterprise with content exclusion</strong>, not individual plans.</li><li>Use content exclusion to keep <strong>secrets, regulated data, and “crown-jewel” repos</strong> out of Copilot’s context, even if users prompt near them.</li><li>Combine <strong>content exclusion (inputs)</strong> with <strong>enterprise policies and code referencing/public-code filtering (outputs)</strong> for end-to-end governance.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Configure content exclusion for GitHub Copilot • Plans for GitHub Copilot (Practice Test 04 #116)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q117",
    "practiceSet": "Practice Test 04",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "clearest output target",
    "difficulty": "Medium",
    "question": "Which prompt gives Copilot the clearest output target?",
    "options": [
      "“Summarize this.”",
      "“Summarize this function in 3 bullets for junior devs; include inputs, outputs, and one caveat.”",
      "“Explain code.”",
      "“Write notes.”"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Stating the <strong>audience</strong>, <strong>length/structure</strong>, and <strong>must-include items</strong> creates a concrete target. A prompt like “summarize this function in 3 bullets for junior devs; include inputs, outputs, and one caveat” defines <strong>format (bullets)</strong>, <strong>length (3)</strong>, <strong>audience (junior devs)</strong>, and <strong>required content (inputs/outputs/caveat)</strong>, so Copilot has a very clear output shape and less room to guess.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Prompt quality is about <strong>signal density</strong>, not verbosity. The best exam answer is the one that explicitly defines <strong>structure, length, audience, and required fields</strong>, giving Copilot a clear, exam-ready target instead of an open-ended “summarize” or “explain” request.</div><ul class=\"exp-tips-list\"><li>Use the pattern: <strong>do X, in Y format, for Z audience, include fields A/B/C</strong>.</li><li>Always specify <strong>format</strong> (bullets, table, code block), <strong>length</strong> (3 bullets, 1 paragraph), and <strong>audience/tone</strong> (junior devs, SREs, product managers).</li><li>Call out <strong>must-include fields</strong> such as inputs, outputs, risks, or caveats to make results consistent and comparable.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • Getting started with prompts for GitHub Copilot Chat (Practice Test 04 #117)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q118",
    "practiceSet": "Practice Test 04",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "style",
    "difficulty": "Medium",
    "question": "When asking Copilot to refactor code, which prompt is best?",
    "options": [
      "“Improve this.”",
      "“Refactor to pure functions; no side effects; keep same public API; add docstrings; return early on invalid input.”",
      "“Make it cleaner.”",
      "“Rewrite completely.”"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Refactor prompts work best when constraints are explicit: <strong>style</strong> (pure functions, no side effects), <strong>compatibility</strong> (keep the same public API and behavior), <strong>non-functional requirements</strong> (add docstrings), and <strong>guardrails</strong> (return early on invalid input). This matches refactoring guidance that structure should change but <strong>observable behavior must remain the same</strong> and tests should continue to pass.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Make the target <strong>unambiguous</strong>: name what must <strong>change</strong> (structure, style) and what must <strong>not change</strong> (contract, behavior). Exam questions favor prompts that clearly protect API/behavior while guiding structural changes; options that say “rewrite completely” or omit compatibility constraints are usually wrong for refactor scenarios.</div><ul class=\"exp-tips-list\"><li>Always lock <strong>compatibility</strong>: “keep signatures and behavior unchanged; existing tests must still pass.”</li><li>State <strong>style goals</strong> (immutability, dependency injection, early returns) and non-functional requirements (docstrings, logging, error handling).</li><li>Use vague prompts like “improve this” or “make it cleaner” only as a starting point; for safe refactoring, spell out what may change and what must not.</li></ul>",
    "reference": "Refactor code with GitHub Copilot • Develop unit tests using GitHub Copilot tools • Refactor existing code using GitHub Copilot (lab) (Practice Test 04 #118)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q119",
    "practiceSet": "Practice Test 04",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "hallucinations",
    "difficulty": "Medium",
    "question": "Which prompt best reduces hallucinations when generating API code?",
    "options": [
      "“Use the Foo API.”",
      "“Use Foo API v3; only endpoints /users/{id}, /users/search; TypeScript; fetch; no undocumented fields; include error handling for 4xx/5xx.”",
      "“Write users code.”",
      "“Guess the latest endpoints.”"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Hallucinations drop when you <strong>fix the API version</strong>, <strong>restrict which endpoints can be used</strong>, and <strong>specify language and tooling</strong>. A prompt like “Use Foo API v3; only endpoints /users/{id}, /users/search; TypeScript; fetch; no undocumented fields; include error handling for 4xx/5xx” defines a <strong>constrained, testable contract</strong> instead of an open-ended request, and “no undocumented fields” explicitly discourages Copilot from inventing properties or methods.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For hallucination questions, look for prompts that <strong>lock down version and endpoints and forbid undocumented fields</strong>. Vague prompts like “use the Foo API” or “guess the latest endpoints” actively encourage speculative behavior, while constrained prompts turn Copilot’s output into <strong>verifiable stubs</strong> you can test immediately.</div><ul class=\"exp-tips-list\"><li>Always <strong>pin the API version</strong> (for example, “Foo API v3”) and, where possible, link to or reference the <strong>official docs</strong>.</li><li>List <strong>allowed endpoints</strong> and explicitly <strong>forbid undocumented fields or endpoints</strong>, then require <strong>error/timeout handling</strong> for 4xx/5xx responses.</li><li>Ask for <strong>types/interfaces</strong> (for example, TypeScript interfaces) so any hallucinated fields are surfaced quickly by the type system or tests rather than slipping into production.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • How to write better prompts for GitHub Copilot (Practice Test 04 #119)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q120",
    "practiceSet": "Practice Test 04",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "language",
    "difficulty": "Medium",
    "question": "You want table-driven unit tests. Which prompt is best?",
    "options": [
      "“Write tests.”",
      "“Generate table-driven tests in Go for Parse(), covering empty, invalid, edge lengths; include names and wantErr.”",
      "“Test everything.”",
      "“Add some asserts.”"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Specifying <strong>language</strong> (Go), <strong>test style</strong> (“table-driven tests”), the <strong>target function</strong> (<code>Parse()</code>), and <strong>cases/fields</strong> (“covering empty, invalid, edge lengths; include names and wantErr”) gives Copilot a concrete, idiomatic template to expand. This matches common Go patterns where tests use a <code>[]struct{ name string; input …; want …; wantErr bool }</code> table and iterate over named cases.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Tests are <strong>format-sensitive</strong>: the more you constrain <strong>layout, style, and cases</strong> in the prompt (language, table-driven structure, edge cases, fields), the higher the chance Copilot matches your project’s testing standards on the first try. Exam answers that pin <strong>language + test style + edge cases + fields</strong> are usually the correct choice.</div><ul class=\"exp-tips-list\"><li>Name the <strong>testing framework/style</strong> explicitly, for example, “table-driven tests in Go using the standard <code>testing</code> package.”</li><li>Enumerate <strong>edge cases and inputs/outputs</strong> (empty, invalid, boundary values) and ask for fields like <code>name</code>, <code>input</code>, <code>want</code>, and <code>wantErr</code> so readability and diagnostics are built in.</li><li>Once you have a good canonical table, ask Copilot to <strong>“add more table-driven cases matching this style”</strong> instead of starting from a generic “write tests” prompt.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Asking GitHub Copilot questions in your IDE • GitHub for Beginners: Test-driven development with GitHub Copilot (Practice Test 04 #120)",
    "communityStats": "Verified • Practice Test 04"
  },
  {
    "id": "ELM-Q121",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "SQL",
    "difficulty": "Medium",
    "question": "Which instruction most improves SQL prompts?",
    "options": [
      "“PostgreSQL 14; given schema (tables/columns below); return top 5 customers by revenue last 30 days; output columns: id, name, revenue.”",
      "“Given schema (tables/columns below); return top 5 customers by revenue last 30 days; include window fn for rank; output columns: id, name, revenue, rank.”",
      "“Write a SQL query using the schema below to return the top 5 customers by revenue in the last 30 days; choose any appropriate columns.”",
      "“PostgreSQL 14; given schema (tables/columns below); return top 5 customers by revenue last 30 days; include window fn for rank; output columns: id, name, revenue, rank.”"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Pinning <strong>dialect/version</strong>, <strong>schema</strong>, <strong>time window</strong>, and <strong>required columns</strong> steers Copilot away from generic or wrong SQL and toward a verifiable, project-ready query. High-quality SQL prompts should explicitly name the <strong>SQL dialect and version</strong>, provide the <strong>relevant tables/columns</strong>, describe the <strong>business question and filters</strong>, and specify the <strong>output shape and ordering</strong>, so Copilot generates syntactically correct, planner-friendly SQL for that engine instead of generic guesses.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> SQL varies by dialect: nail the <strong>dialect + schema + output</strong> or you’ll invite <strong>syntax drift</strong>, wrong date handling, or mismatched columns. In exams, prefer prompts that lock in these details over vague “write a query” options.</div><ul class=\"exp-tips-list\"><li>Paste <strong>schema fragments</strong> (tables/columns) into the prompt; avoid making Copilot guess.</li><li>Use a repeatable pattern: <strong>dialect + schema + business question + constraints (windowing/grouping) + output columns</strong>, for example, “PostgreSQL 14; schema below; top 5 customers by revenue in last 30 days; use a window function for rank; return id, name, revenue, rank ordered by revenue desc.”</li><li>Specify <strong>filters, aggregations, and window functions</strong> you expect, and only ask for <strong>EXPLAIN</strong> when you plan to act on it.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • Prompt engineering with GitHub Copilot in VS Code (Practice Test 05 #121)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q122",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "safe code",
    "difficulty": "Medium",
    "question": "Which prompt best directs Copilot to produce safe code for secrets?",
    "options": [
      "“Use an API key from an environment variable; if it’s missing, fall back to a default test key and log the value for debugging.”",
      "“Get the API key from a secrets manager or environment variable; if unavailable, continue with limited functionality and log configuration details.”",
      "“Read API key from env var; do not hardcode; fail fast if missing; log-safe (no secrets in logs); show minimal example.”",
      "“Store the API key in a configuration file checked into the repo; document that it should not be shared publicly.”"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Security-sensitive prompts should <strong>forbid hardcoding</strong>, require <strong>environment-based or secret-manager configuration</strong>, and mandate <strong>safe logging</strong> and <strong>fail-fast</strong> behavior if configuration is missing. A prompt like “read API key from env var; do not hardcode; fail fast if missing; log-safe (no secrets in logs)” turns security rules into explicit constraints so Copilot proposes patterns that align with secure coding practices instead of convenient but unsafe shortcuts.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Security posture is <strong>promptable</strong>: state <strong>non-negotiables</strong> (no hardcoding, env/secret-store usage, safe logs, explicit failure behavior) so Copilot can’t take risky shortcuts. For exam questions, prefer prompts that spell out these rules, not vague “use an API key” or obviously unsafe “store key in source.”</div><ul class=\"exp-tips-list\"><li>Say <strong>“no hardcoded secrets”</strong> and require reading from <strong>environment variables or a secrets manager</strong>.</li><li>Specify <strong>fail-fast</strong> behavior (clear error or exit if the secret is missing or invalid).</li><li>Add <strong>logging constraints</strong> such as “no secrets in logs” and “redact tokens” and ask for a <strong>minimal, complete example</strong> you can adapt into real code.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • How to write better prompts for GitHub Copilot (Practice Test 05 #122)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q123",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "explain",
    "difficulty": "Hard",
    "question": "You want Copilot to explain a complex file to a new teammate. Best prompt?",
    "options": [
      "“Explain this file in detail: what it does, how it works, and any important parts.”",
      "“Summarize this file for engineers: main purpose, data flows, and dependencies.”",
      "“Create a thorough explanation of this file, including architecture, flows, and risks, with no strict length limit.”",
      "“Explain this file for a new backend hire: purpose, key data flows, external dependencies, risks; 5 bullets max.”"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Defining the <strong>audience</strong>, <strong>sections</strong>, and <strong>length</strong> focuses the explanation on onboarding value rather than arbitrary detail. A prompt like “explain this file for a new backend hire: purpose, key data flows, external dependencies, risks; 5 bullets max” tells Copilot who the explanation is for, which topics to cover, and how concise to be, so the result is structured, skimmable, and useful for ramp-up.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Explanations should be <strong>scoped and structured</strong>: the prompt should read like the <strong>outline of the answer</strong> you want. Exam answers that define audience, sections, and length are preferable to vague “explain this” or “long explanation” prompts.</div><ul class=\"exp-tips-list\"><li>Name the <strong>audience level</strong> (for example, “new backend hire,” “SRE on-call,” “product manager”).</li><li>Specify <strong>sections</strong> (purpose, data flows, external dependencies, risks) and <strong>cap the length</strong> (“5 bullets,” “1 short paragraph”) to force prioritization.</li><li>Use follow-up prompts like <strong>“now show a sequence diagram of the main flow”</strong> or <strong>“list main failure modes”</strong> if you need deeper dives.</li></ul>",
    "reference": "Chat with GitHub Copilot in your IDE • Prompt engineering for GitHub Copilot Chat • Getting started with prompts for GitHub Copilot Chat (Practice Test 05 #123)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q124",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "performance-aware",
    "difficulty": "Medium",
    "question": "Which prompt targets a performance-aware implementation?",
    "options": [
      "“Write a streaming JSON parser in Node.js; O(1) extra space; handle 10MB+ inputs; backpressure with streams; include benchmarks stub.”",
      "“Write a streaming JSON parser in Node.js that can handle 10MB+ inputs and include a simple benchmark.”",
      "“Write a fast JSON parser in Node.js; it should parse 10MB+ inputs and be efficient.”",
      "“Write a JSON parser in any language; prioritize performance and document how to test its speed.”"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Performance prompts must specify <strong>language/runtime</strong>, <strong>space/time constraints</strong>, <strong>workload size</strong>, and <strong>mechanisms</strong> (for example, streaming and backpressure) to avoid naive, all-in-memory solutions. A prompt like “Write a streaming JSON parser in Node.js; O(1) extra space; handle 10MB+ inputs; backpressure with streams; include benchmarks stub” fixes the runtime, sets <strong>memory/complexity goals</strong>, describes the <strong>input size</strong>, and names <strong>streaming/backpressure</strong> so Copilot is pushed toward an implementation that can realistically handle large payloads.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Non-functional goals are <strong>first-class prompt constraints</strong>. If you don’t name them, Copilot will optimize for convenience, not performance. In exams, the “performance-aware” option is the one that spells out <strong>runtime, input size, complexity, and mechanisms</strong>, not vague prompts like “fast parser please.”</div><ul class=\"exp-tips-list\"><li>Declare <strong>complexity targets</strong> (for example, <strong>O(1) extra space</strong> or clear latency goals) and <strong>workload characteristics</strong> (10MB+ inputs, concurrency level).</li><li>Name the <strong>mechanisms</strong> you want (streams, pooling, batching, backpressure) instead of just saying “fast.”</li><li>Ask for a <strong>benchmark or test stub</strong> so you can validate performance assumptions with real measurements.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Refactoring for performance optimization with GitHub Copilot Chat • Prompt engineering with GitHub Copilot in VS Code (Practice Test 05 #124)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q125",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "constrains the output format",
    "difficulty": "Medium",
    "question": "Which prompt best constrains the output format so it can be pasted into CI?",
    "options": [
      "“List failing tests with their names and error messages in any readable format.”",
      "“Output JSON array of failing tests with fields: name, file, line, message no prose.”",
      "“Return failing tests as JSON with test name and message, plus a short explanation of likely causes.”",
      "“Output a human-readable report of failing tests, grouped by file, suitable for pasting into chat or email.”"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Specifying a <strong>serialization format</strong>, the <strong>schema</strong> (field names), and <strong>forbidding extra prose</strong> yields machine-consumable output that CI/CD can parse without post-processing. A prompt like “Output JSON array of failing tests with fields: name, file, line, message no prose” defines the format (<strong>JSON array</strong>), the <strong>fields</strong>, and the constraint <strong>“no prose”</strong>, so you can drop the result directly into a script or pipeline.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Format constraints convert free-form text into <strong>structured artifacts</strong> you can pipe to tools. More structure and an explicit schema mean <strong>less ambiguity and fewer manual edits</strong>. For CI-ready outputs, exam answers should lock down <strong>format + schema + “no prose”</strong>.</div><ul class=\"exp-tips-list\"><li>Name the <strong>format</strong> (JSON/YAML/CSV) and <strong>schema</strong> (exact field names and, if needed, types).</li><li>Forbid prose explicitly: <strong>“Return ONLY JSON, no explanations or comments.”</strong></li><li>If the schema is subtle, include a <strong>tiny example object</strong> in the prompt to lock field names and structure before generating larger outputs.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • GitHub Copilot Chat cookbook • GitHub Copilot Chat cheat sheet (Practice Test 05 #125)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q126",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "migration plan",
    "difficulty": "Hard",
    "question": "You need a migration plan before code. Best prompt?",
    "options": [
      "“Create a short plan to migrate this service from Flask to FastAPI, focusing on the main steps required to complete the migration.”",
      "“Outline the tasks to move this service from Flask to FastAPI and then implement the new routes in FastAPI.”",
      "“Create a 5-step plan to migrate Flask → FastAPI; list risks, roll-back steps, and how to keep routes backward-compatible.”",
      "“Provide FastAPI code that replicates the current Flask service’s behavior, assuming breaking changes are acceptable if they simplify the migration.”"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Requesting a <strong>short, ordered plan</strong> with <strong>risks</strong> and <strong>backward-compatibility</strong> constraints clarifies the path and surfaces blockers before coding. A prompt like “Create a 5-step plan to migrate Flask → FastAPI; list risks, roll-back steps, and how to keep routes backward-compatible” separates <strong>planning</strong> from <strong>implementation</strong>, forces prioritization (5 steps), and ensures you consider <strong>risk and rollback</strong> before touching code.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Planning prompts reduce rework: define <strong>sequence, risks, and guardrails</strong> so the follow-up code prompt has a stable target. In migration questions, favor prompts that explicitly mention <strong>steps, risks, rollback, and compatibility</strong> over “rewrite the service” or “just give me FastAPI code.”</div><ul class=\"exp-tips-list\"><li>Use a <strong>plan → code</strong> pattern for multi-step work: first ask for an <strong>N-step plan with risks and rollbacks</strong>, then follow with “implement step 1.”</li><li>Include <strong>compatibility guarantees</strong> (“keep routes backward-compatible,” “no breaking API changes”) and <strong>rollback</strong> expectations (how to revert safely).</li><li>Limit the number of steps (for example, 5) so Copilot focuses on the <strong>most critical phases</strong> instead of an unstructured checklist.</li></ul>",
    "reference": "Using GitHub Copilot to migrate a project • Plan a project with GitHub Copilot • Prompt engineering for GitHub Copilot Chat (Practice Test 05 #126)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q127",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "overbroad refactors",
    "difficulty": "Medium",
    "question": "Which prompt reduces overbroad refactors in large files?",
    "options": [
      "“Refactor the `parseHeader` logic to make it clearer and more robust across the parser code.”",
      "“Update the parser to handle invalid headers better and improve error messages throughout the file.”",
      "“Tidy up `parseHeader` and related helpers, improving structure and naming wherever it seems useful.”",
      "“Modify only function `parseHeader`; keep public behavior; add bounds checks; return detailed errors.”"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Limiting the <strong>edit scope</strong> to a <strong>named function</strong>, maintaining <strong>behavioral contracts</strong>, and listing <strong>specific changes</strong> helps prevent Copilot from refactoring unrelated parts of a large file. This aligns with refactoring guidance, where the goal is to <strong>change structure without changing behavior</strong>: a prompt like “modify only function <code>parseHeader</code>; keep public behavior; add bounds checks; return detailed errors” tells Copilot <em>where</em> to work, <em>what must not change</em> (public behavior), and <em>what to improve</em> (validation and error reporting).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Tight scopes are the best guardrail: <strong>smaller edit surface + explicit invariants (API/behavior)</strong> = safer refactors. In exams, prefer the option that names a specific function/class, preserves behavior, and lists targeted edits over broad “improve/clean up/rewrite” prompts.</div><ul class=\"exp-tips-list\"><li>Use a pattern like: <strong>“Edit only <code>&lt;symbol&gt;</code>; keep its public API and behavior unchanged; apply these specific improvements: …”</strong></li><li>Follow up with prompts such as <strong>“show me just the updated <code>parseHeader</code> function”</strong> or <strong>“show only the diff for <code>parseHeader</code>”</strong> to keep review focused.</li><li>Avoid vague module-level prompts (“clean up the parser module”) when you only want targeted, low-risk changes.</li></ul>",
    "reference": "Refactor code with GitHub Copilot • Refactor to implement a design pattern • Best practices for using GitHub Copilot (Practice Test 05 #127)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q128",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "secure HTTP handling",
    "difficulty": "Medium",
    "question": "How do you prompt for secure HTTP handling?",
    "options": [
      "“Use HTTPS; validate TLS certs; set timeouts and retries; redact secrets in logs; handle 429/5xx with backoff.”",
      "“Call the API over HTTPS and log the full request and response body for debugging if something goes wrong.”",
      "“Use HTTPS with a reasonable timeout and retry a few times on failure.”",
      "“Call the API with HTTPS but skip strict certificate validation to avoid connection issues.”"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Security and reliability require explicit <strong>protocol and validation</strong> (<strong>HTTPS</strong> and <strong>TLS cert validation</strong>), <strong>timeouts and retry/backoff behavior</strong>, and <strong>safe logging</strong> that avoids exposing secrets. A prompt like “Use HTTPS; validate TLS certs; set timeouts and retries; redact secrets in logs; handle 429/5xx with backoff” turns these into concrete requirements so Copilot generates code that is both safer and more resilient than a simple “call the API” or “fetch data fast” request.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Non-functional requirements like <strong>security</strong> and <strong>reliability</strong> must be <strong>prompted</strong>, or the model will optimize for convenience over safety. Exam-wise, pick prompts that treat HTTPS, cert validation, timeouts, backoff, and log redaction as <strong>must-haves</strong>, not optional details.</div><ul class=\"exp-tips-list\"><li>State <strong>non-negotiables</strong> clearly: “<strong>must use HTTPS and validate TLS certificates</strong>.”</li><li>Require <strong>timeouts</strong>, <strong>retry policy</strong>, and <strong>backoff</strong> for <strong>429/5xx</strong> responses, not just a single HTTP call.</li><li>Forbid secret logging explicitly: “<strong>never log tokens or secrets; redact sensitive fields</strong>,” and request a <strong>small, focused example</strong> you can adapt to your real HTTP client.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Network and certificate requirements for GitHub Copilot • Best practices for using GitHub Copilot (Practice Test 05 #128)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q129",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "unsupported library calls",
    "difficulty": "Medium",
    "question": "Which prompt best avoids unsupported library calls?",
    "options": [
      "“Use Redis with a standard client library and configure basic connection settings for your environment.”",
      "“Initialize Redis in Python using redis-py and show how to set and get a key for caching.”",
      "“Use Redis for caching in your service and choose any compatible client version that works with your stack.”",
      "“Python 3.11; redis-py v5 only; use `Redis.from_url`; no deprecated APIs; include connection timeout and health check.”"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Pinning the <strong>runtime</strong> (Python 3.11), <strong>library and version</strong> (<strong>redis-py v5</strong>), and <strong>allowed constructor</strong> (<code>Redis.from_url</code>), plus disallowing deprecated APIs and requiring <strong>timeouts/health checks</strong>, reduces the chance that Copilot will suggest methods that don’t exist or have changed in your chosen version. This turns a vague “use Redis” request into a <strong>version-locked, verifiable stub</strong> that should compile cleanly against your dependency set.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> To avoid unsupported calls, <strong>version-lock + allowlist</strong> your dependencies in the prompt. In exam questions, the correct answer is the one that <strong>pins runtime, library version, and constructor</strong> and forbids deprecated APIs, not “use Redis” or “any version is fine,” which invite Copilot to guess from mixed-version training data.</div><ul class=\"exp-tips-list\"><li>Lock <strong>language/runtime</strong> and <strong>library version</strong>, for example, “Python 3.11; redis-py v5 only.”</li><li>Allowlist specific APIs: “<strong>use <code>Redis.from_url</code>; do not use deprecated methods</strong>,” and ask for a <strong>minimal init + usage example</strong> with <strong>connection timeout</strong> and a simple <strong>health check</strong>.</li><li>Compile immediately after generating code so any hallucinated or deprecated symbols are caught early.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Concepts for prompting GitHub Copilot • Best practices for using GitHub Copilot (Practice Test 05 #129)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q130",
    "practiceSet": "Practice Test 05",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "configurable CLI tool",
    "difficulty": "Medium",
    "question": "Best way to ask for a configurable CLI tool?",
    "options": [
      "“Create a Python CLI with `argparse`; flags: `--input`, `--format (json|csv)`, `--verbose`; validate files; exit codes 0/2; examples.”",
      "“Write a Python CLI that accepts some arguments and prints a result based on the input.”",
      "“Create a CLI script in any language that processes an input file and prints output to the console.”",
      "“Set up a simple command-line entry point without worrying about validation, exit codes, or detailed help text.”"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Specifying <strong>language/library</strong> (<code>argparse</code>), <strong>flags and types</strong>, <strong>validation rules</strong>, and <strong>exit codes</strong>, plus asking for <strong>usage examples</strong>, turns a vague “write a CLI” request into a concrete UX and behavior spec that Copilot can implement consistently. The prompt locks in <strong>Python + <code>argparse</code></strong>, enumerates flags and allowed values, requires validation, and defines exit codes and examples, matching guidance to treat <strong>CLI UX and behavior as part of the prompt spec</strong>, not something Copilot invents.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> UX is part of the spec: a <strong>configurable CLI</strong> prompt should read like a mini-spec, covering <strong>language + library + flags/types + validation + exit codes + examples</strong>. That structure distinguishes the correct exam answer from vague “write a CLI” distractors.</div><ul class=\"exp-tips-list\"><li>Use a template like: <strong>“Create a \\&lt;language\\&gt; CLI with \\&lt;library\\&gt;; flags: …; validate …; exit codes …; include usage examples/help text.”</strong></li><li>List <strong>flags</strong>, their <strong>types</strong>, and any <strong>allowed values</strong> (for example, <code>--format (json|csv)</code>), and define when to return <strong>exit code 0 vs 2</strong>.</li><li>Ask for <strong>help/usage examples</strong> so you can reuse them in <code>--help</code> output or documentation.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Prompt engineering with GitHub Copilot in VS Code • Getting started with prompts for GitHub Copilot Chat (Practice Test 05 #130)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q131",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "safe database migration",
    "difficulty": "Medium",
    "question": "How to prompt for a safe database migration?",
    "options": [
      "“Add a new `status` column and update the application to start using it, then remove old fields later if needed.”",
      "“Update the schema and data to support a `status` field in a way that works for your database engine.”",
      "“Add column `status` (ENUM) with default ‘new’; backfill from `state`; online migration (no downtime); include rollback SQL.”",
      "“Redesign the schema to better model status and deploy the changes during a low-traffic window, accepting some downtime.”"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Migrations need <strong>exact DDL</strong>, <strong>backfill rules</strong>, an <strong>online strategy</strong> (no downtime), and a clear <strong>rollback</strong> path so changes can ship safely without blocking deploys or corrupting data. A prompt like “Add column <code>status</code> (ENUM) with default ‘new’; backfill from <code>state</code>; online migration (no downtime); include rollback SQL” describes the schema change, how to derive values from existing data, and how to <strong>roll back</strong> if needed.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Operational prompts should include <strong>safety rails</strong>: explicit <strong>defaults</strong>, <strong>backfill</strong>, <strong>online/no-downtime requirements</strong>, and <strong>rollback</strong>. In exam questions, prefer prompts that treat migrations as production operations with guardrails, not “make DB updates” or “rewrite tables.”</div><ul class=\"exp-tips-list\"><li>Name the <strong>DDL</strong> precisely (new columns, types, defaults), not just “change the schema.”</li><li>Define <strong>backfill/derivation</strong> rules from existing data (for example, derive <code>status</code> from <code>state</code>).</li><li>Require an <strong>online migration strategy</strong> (no downtime) and <strong>rollback SQL</strong> so you have a safe escape hatch in case of issues.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Plan a project with GitHub Copilot • Using GitHub Copilot to migrate a project (Practice Test 05 #131)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q132",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "logging",
    "difficulty": "Medium",
    "question": "Which prompt best constrains logging for privacy?",
    "options": [
      "“Add JSON logs with level and message, and include full request and response bodies to simplify debugging.”",
      "“Add structured logs with level, event, and user details; include tokens in debug mode to help trace issues.”",
      "“Add structured JSON logs: level, event, requestId; no PII; redact tokens; include error stack; single line per event.”",
      "“Enable verbose logging across the service, capturing all available fields by default and filtering sensitive data later if needed.”"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Privacy-aware logging specifies <strong>structure</strong>, <strong>fields</strong>, and <strong>redaction rules</strong> so logs stay machine-parsable and do not leak secrets or PII. A prompt like “Add structured JSON logs: level, event, requestId; no PII; redact tokens; include error stack; single line per event” defines the log <strong>schema</strong>, <strong>correlation IDs</strong>, <strong>redaction behavior</strong>, and <strong>one-event-per-line</strong> constraint.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Structured, redacted logs are both <strong>safer</strong> and <strong>easier to analyze</strong>. Make privacy constraints explicit in the prompt (“no PII; redact tokens; structured JSON”) so Copilot doesn’t default to dumping raw objects or secrets. Exam questions favor prompts that encode <strong>structure + privacy rules</strong>, not “verbose logs” or “log everything.”</div><ul class=\"exp-tips-list\"><li>Define a <strong>schema</strong> (fields like <code>level</code>, <code>event</code>, <code>requestId</code>, <code>error</code>) and require <strong>single-line events</strong> for log shipping.</li><li>Forbid <strong>PII and secrets</strong> explicitly (“no PII; redact tokens”) and require <strong>redaction</strong> or omission of sensitive fields.</li><li>Include <strong>correlation IDs</strong> (for example, <code>requestId</code>, <code>traceId</code>) so you can follow a request through distributed systems.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Best practices for using GitHub Copilot • HTTP logging in ASP.NET Core (Practice Test 05 #132)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q133",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise proxy support",
    "difficulty": "Medium",
    "question": "Which plan offers enterprise proxy support and integration with advanced compliance capabilities?",
    "options": [
      "Copilot Free, for individuals without governance or compliance controls",
      "Copilot Individual (Pro/Pro+), with premium personal features only",
      "Copilot Enterprise",
      "Copilot Business, with org-level license management and policies but not full enterprise compliance integrations"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> is the <strong>enterprise-tier</strong> plan for GitHub Enterprise Cloud organizations. It includes all <strong>Copilot Business</strong> capabilities (centralized management, org policies, content exclusion, Copilot audit logs) and adds <strong>enterprise-grade features</strong> such as deeper integration with <strong>enterprise identity and governance</strong>, <strong>advanced compliance support</strong>, and enterprise-level network controls like subscription-based routing and <strong>proxy/allowlisting</strong> configuration at the enterprise scope.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Copilot Enterprise</strong> builds on <strong>Copilot Business</strong> by combining org-level controls (policies, content exclusion, audit logs) with <strong>enterprise integrations</strong> for identity, compliance, and <strong>network access controls</strong> (for example, subscription-based network routing and proxy/allowlisting), which are not available on Individual/Free tiers.</div><ul class=\"exp-tips-list\"><li>Treat <strong>Business</strong> as providing <strong>org governance</strong> (seat management, policies, content exclusion, Copilot audit logs), and <strong>Enterprise</strong> as extending this with <strong>enterprise identity, compliance, and advanced network routing controls</strong>.</li><li>If the stem mentions <strong>enterprise-wide proxy or network routing controls</strong> plus <strong>advanced compliance/audit posture</strong>, choose <strong>Copilot Enterprise</strong> over Business or Individual tiers.</li></ul>",
    "reference": "Plans for GitHub Copilot • Setting up GitHub Copilot for your enterprise • Manage Copilot access to your enterprise’s network (Practice Test 05 #133)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q134",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "organization-level",
    "difficulty": "Medium",
    "question": "Which plan includes organization-level controls like content exclusion and usage visibility?",
    "options": [
      "Copilot Free",
      "Copilot Individual (Pro/Pro+)",
      "Copilot Business",
      "Copilot Enterprise"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> is the first <strong>organization-level</strong> Copilot plan that introduces <strong>admin controls</strong> such as <strong>content exclusion</strong> and <strong>usage visibility/reporting</strong>. Org and enterprise admins on Business can configure content exclusion to prevent Copilot from accessing specific repositories or paths, and they can review activity and usage data for members who have Business seats. <strong>Copilot Enterprise</strong> includes all Copilot Business capabilities (so it also has these controls) but adds extra enterprise-grade features; however, when an exam question asks which plan includes <strong>org-level controls like content exclusion and usage visibility</strong>, the intended “nearest” answer is the <strong>Business</strong> plan, not Free or Individual.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Org-level governance features (content exclusion, usage visibility, license management) start with Copilot Business and carry into Copilot Enterprise.</strong> These features let admins restrict which repositories/paths Copilot can use as context and review how Copilot is being used across the org. When exam stems emphasize <strong>“organization-level controls,” “content exclusion,” or “usage reports for members,”</strong> they are pointing you away from Free/Individual and toward <strong>Copilot Business as the baseline plan</strong>.</div><ul class=\"exp-tips-list\"><li>Treat <strong>“content exclusion + org usage/entitlement visibility + license/seat management”</strong> as a strong signal for <strong>Copilot Business</strong> (and remember that <strong>Enterprise inherits these</strong>).</li><li>If a question mentions <strong>organization admins</strong>, <strong>org-wide policies</strong>, or <strong>reviewing Copilot usage for members</strong>, think <strong>Business/Enterprise</strong>, not Free or Individual.</li><li>Remember: <strong>Free</strong> and <strong>Individual (Pro/Pro+)</strong> are <strong>developer-focused</strong> plans with no shared admin governance—no org content exclusion, no org usage reports, and no org policy surface.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Configure and audit content exclusion • Monitoring your GitHub Copilot usage and entitlements (Practice Test 05 #134)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q135",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "audit logs",
    "difficulty": "Medium",
    "question": "Which plan includes audit logs and advanced compliance controls?",
    "options": [
      "Copilot Free",
      "Copilot Individual (Pro/Pro+)",
      "Copilot Business",
      "Copilot Enterprise"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> is designed for <strong>GitHub Enterprise Cloud</strong> customers who need <strong>advanced compliance and governance</strong> on top of org-level controls. It includes all <strong>Copilot Business</strong> capabilities (centralized license management, policies, content exclusion, and Copilot audit logs) and adds <strong>enterprise-grade features</strong> such as deeper integration with <strong>enterprise identity and governance</strong>, <strong>advanced compliance support</strong>, and <strong>enterprise-level network controls</strong> like proxy/allowlisting and network routing.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Audit logs alone are not exclusive to Copilot Enterprise</strong>, Copilot Business also exposes Copilot-specific audit events. Exam questions that stress <strong>advanced compliance, enterprise identity, or enterprise network controls</strong> are pointing you to <strong>Copilot Enterprise</strong>, not just any plan with basic auditing.</div><ul class=\"exp-tips-list\"><li>Treat <strong>audit logs + enterprise identity + advanced compliance</strong> as strong signals for <strong>Copilot Enterprise</strong> rather than Business.</li><li>Remember that <strong>Copilot Business</strong> already provides <strong>org governance</strong> (content exclusion, license management, usage visibility) but not the same depth of <strong>enterprise compliance integrations</strong>.</li><li>If a stem explicitly calls out <strong>enterprise-wide governance, compliance posture, or enterprise network controls</strong>, choose <strong>Copilot Enterprise</strong> over Business, Individual, or Free.</li></ul>",
    "reference": "Reviewing audit logs for GitHub Copilot Business • Plans for GitHub Copilot • Choosing your enterprise's plan for GitHub Copilot (Practice Test 05 #135)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q136",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Copilot Edits – Edit mode",
    "difficulty": "Medium",
    "question": "What’s the practical difference between Copilot Edits – Edit mode and Agent mode?",
    "options": [
      "Edit auto-merges; Agent requires reviews",
      "Edit = user-scoped diffs; Agent = autonomous, multi-step execution that may culminate in a PR",
      "Edit is IDE-only; Agent is GitHub.com only",
      "Edit reads the repo; Agent can’t"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>With <strong>Copilot Edits – Edit mode</strong>, you keep tight control: you pick which files Copilot may change, review the proposed diffs, and apply them incrementally. With <strong>Agent mode</strong>, Copilot can <strong>plan and execute a multi-step workflow</strong>—it can inspect the broader project, choose relevant files, run tools or commands, and iterate until the task is complete. The practical difference is <strong>scope and autonomy</strong>: Edit mode is <strong>user-scoped diffs</strong>, while Agent mode is <strong>autonomous orchestration</strong> across files and tools, which in practice often feeds into changes that eventually end up in a pull request for review.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Think <strong>control vs autonomy</strong>: <strong>Edit mode</strong> = you pick files and apply diffs; <strong>Agent mode</strong> = Copilot picks files, runs tools, and orchestrates multi-step work. Exams usually reward answers that highlight this difference in <strong>scope and autonomy</strong>, not claims about auto-merging or GitHub.com vs IDE.</div><ul class=\"exp-tips-list\"><li>Use <strong>Edit mode</strong> for <strong>surgical changes</strong> where you want to tightly control which files are touched and inspect every diff.</li><li>Use <strong>Agent mode</strong> when you need <strong>multi-step automation</strong> across files, tests, and tooling (for example, refactors plus test updates plus build fixes).</li><li>Keep <strong>branch protections and code reviews</strong> in place; even with Agent mode, Copilot does not auto-merge or bypass your approval process.</li></ul>",
    "reference": "GitHub Copilot features (Edits & modes) • Copilot ask, edit, and agent modes: what they do and when to use them • Agent mode 101: all about GitHub Copilot’s powerful mode (Practice Test 05 #136)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q137",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "minimum length",
    "difficulty": "Medium",
    "question": "What is the minimum length Copilot’s duplication-detection filter considers when blocking exact matches?",
    "options": [
      "50 characters",
      "150 characters",
      "500 characters",
      "1,000 characters"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot’s duplication-detection behavior (surfaced through <strong>“suggestions matching public code”</strong> and code referencing) uses a window of about <strong>150 characters</strong> of surrounding code to detect matches against public GitHub repositories. When suggestions of roughly <strong>150 characters or more</strong> match public code and blocking is enabled, Copilot can suppress those suggestions instead of showing them. This threshold helps avoid generating long verbatim sequences while still allowing shorter or more original suggestions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For exam purposes, associate <strong>“long exact match”</strong> and <strong>“≈150 characters or more”</strong> with Copilot’s public-code matching safeguards. If a stem asks for the <strong>minimum length</strong> at which Copilot starts treating an exact match as “long,” the expected answer is <strong>150 characters</strong>, not larger thresholds like 500 or 1,000.</div><ul class=\"exp-tips-list\"><li>Remember <strong>150 characters</strong> as the key length where Copilot’s public-code matching starts treating suggestions as “long segments” that may be blocked.</li><li>The mechanism is <strong>pattern/length-based</strong>, not a legal engine; it doesn’t interpret licenses, it just detects and handles long matches to public repositories.</li><li>Use <strong>code referencing</strong> to allow similar code with references, and use the <strong>block</strong> posture when your policy forbids matching public code at all.</li></ul>",
    "reference": "Introducing code referencing for GitHub Copilot • Code referencing now GA in GitHub Copilot with Azure AI • Managing GitHub Copilot policies as an individual subscriber (Practice Test 05 #137)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q138",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "organizational license management",
    "difficulty": "Medium",
    "question": "Which plan provides organizational license management and usage reporting without enterprise integrations (like audit logs/SSO)?",
    "options": [
      "Copilot Free",
      "Copilot Individual (Pro/Pro+)",
      "Copilot Business",
      "Copilot Enterprise"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> is the first plan that provides <strong>organization-level license management and usage reporting</strong>, along with policy controls such as content exclusion. Organization and enterprise owners on Business can assign Copilot seats, download detailed <strong>activity and usage reports</strong>, and configure policies for their members. <strong>Copilot Enterprise</strong> includes all of these capabilities and adds deeper <strong>enterprise-grade integrations</strong> for identity, compliance, and governance. For exam purposes, when a stem asks for organizational license management and usage reporting <strong>without</strong> the full set of enterprise compliance and identity integrations, <strong>Copilot Business</strong> is the intended answer.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Think in terms of a <strong>governance staircase</strong>: Free/Individual have no org governance, <strong>Business</strong> adds organizational seat management, usage reporting, and policies, and <strong>Enterprise</strong> layers on additional <strong>enterprise identity, compliance, and network controls</strong>. When the question highlights <strong>license management and usage reporting</strong> but not advanced enterprise compliance integrations, <strong>Copilot Business</strong> is the closest fit.</div><ul class=\"exp-tips-list\"><li>Map <strong>“license management + usage/activity reporting + content exclusion”</strong> to <strong>Copilot Business</strong> as the baseline org-governance plan.</li><li>Reach for <strong>Copilot Enterprise</strong> when the stem stresses <strong>enterprise identity, advanced compliance posture, or enterprise-level network controls</strong>, not just license/usage.</li><li><strong>Free</strong> and <strong>Individual (Pro/Pro+)</strong> subscriptions are <strong>self-managed</strong>; they do not expose an org admin surface for central seat assignment, org usage reporting, or content exclusion.</li></ul>",
    "reference": "Plans for GitHub Copilot • Downloading a GitHub Copilot activity report • Reviewing audit logs for GitHub Copilot Business (Practice Test 05 #138)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q139",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "advanced developer use case",
    "difficulty": "Medium",
    "question": "Which of the following is an advanced developer use case for Copilot?",
    "options": [
      "Helping explore unfamiliar APIs and libraries",
      "Automating end-to-end payroll and compliance processing for HR teams",
      "Drafting legally binding corporate contracts without human review",
      "Managing calendar invites, meeting rooms, and company-wide scheduling"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot and Copilot Chat are designed to act as an <strong>AI pair programmer</strong>, helping you understand and use <strong>new APIs and libraries</strong> by generating example calls, scaffolding common patterns, and explaining code and errors in natural language. When working with an unfamiliar SDK or framework, you can ask Copilot Chat to propose usage examples, explain parameters, and even generate tests, turning exploration of new APIs into an iterative, guided workflow.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Exploring new APIs and libraries is a <strong>prime developer use case</strong> for Copilot, unlike automating sensitive business workflows such as payroll or legal contracts. Exams will reward answers that focus on <strong>developer-centric assistance</strong> code, tests, explanations, and scaffolds rather than non-technical business operations.</div><ul class=\"exp-tips-list\"><li>Use Copilot Chat with <strong>selected code</strong> (for example, using explain/fix-style prompts) to understand what unfamiliar API calls are doing.</li><li>Ask for <strong>minimal runnable examples</strong> and <strong>unit tests</strong> that exercise specific endpoints or methods, then run them locally to validate behavior.</li><li>Always cross-check Copilot’s examples against the <strong>official API documentation</strong> and the versions you actually use; include the correct version or package name in your prompts to reduce hallucinations.</li></ul>",
    "reference": "About GitHub Copilot Chat • GitHub Copilot code suggestions in your IDE • GitHub Copilot Chat cookbook (Practice Test 05 #139)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q140",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "license management",
    "difficulty": "Medium",
    "question": "Which plan provides features like license management and content exclusion for organizations?",
    "options": [
      "Copilot Individual (Pro/Pro+)",
      "Copilot Business",
      "Copilot Enterprise",
      "Copilot Free"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> is the first <strong>organization-level</strong> Copilot plan that enables <strong>centralized license management</strong>, <strong>usage visibility</strong>, and <strong>content exclusion</strong>. Organization owners can assign Copilot seats, download activity and usage reports, and configure content exclusion rules so Copilot cannot use specific repositories, paths, file types, or patterns as context. <strong>Copilot Enterprise</strong> also includes these capabilities, but adds further enterprise-level identity, compliance, and network controls. For stems that mention <strong>license management and content exclusion for organizations</strong>, <strong>Business</strong> is the closest fit beyond Free or Individual.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Think of <strong>Copilot Business</strong> as the <strong>org governance starter pack</strong>: license management, usage visibility, and content exclusion. <strong>Copilot Enterprise</strong> adds <strong>enterprise identity, compliance, and network controls</strong>, but does not replace Business for these basics. If a question mentions <strong>“license management + content exclusion for organizations”</strong> without enterprise-specific requirements, <strong>Copilot Business</strong> is the intended answer.</div><ul class=\"exp-tips-list\"><li>Associate <strong>“license/seat management + usage visibility + content exclusion”</strong> with <strong>Copilot Business</strong> (and remember <strong>Enterprise inherits</strong> these).</li><li>If the stem only mentions <strong>org-admin controls</strong> like seats, usage, and exclusions, choose <strong>Business</strong> unless it explicitly adds <strong>enterprise identity/compliance/network</strong> requirements.</li><li><strong>Free/Individual</strong> plans are <strong>developer-focused</strong> and don’t expose any org-level admin layer for seat assignment, usage reporting, or content exclusion.</li></ul>",
    "reference": "Excluding content from GitHub Copilot • Configure and audit content exclusion • Managing policies and features for GitHub Copilot in your enterprise (Practice Test 05 #140)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q141",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "similar-but-not-exact",
    "difficulty": "Hard",
    "question": "Which setting governs similar-but-not-exact suggestions that resemble public code?",
    "options": [
      "Content exclusion",
      "Code referencing (matching public code)",
      "Duplication-detection filter",
      "Usage reporting"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Code referencing</strong> is the mechanism Copilot uses when you allow suggestions that <strong>match or resemble public code</strong>. The policy for suggestions that match public code can be set to <strong>block</strong> these suggestions entirely, or <strong>allow them and show references</strong>, in which case Copilot surfaces links to the public repositories where similar code was found. This setting governs how Copilot handles <strong>similar-but-not-exact</strong> public-code matches, whereas long exact matches are controlled by duplication-detection filters, and content exclusion only controls which inputs Copilot can see.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When a stem focuses on <strong>“similar-but-not-exact suggestions that resemble public code”</strong>, it is pointing to <strong>code referencing</strong> and the <strong>suggestions matching public code</strong> policy. Duplication filters handle <strong>long exact matches</strong>, and content exclusion sets <strong>input boundaries</strong>, not output similarity.</div><ul class=\"exp-tips-list\"><li>Map <strong>“similar public code behavior”</strong> to <strong>code referencing</strong>, configured via the <strong>suggestions matching public code</strong> policies.</li><li>Reserve <strong>duplication-detection filters</strong> for <strong>long exact or near-exact</strong> matches, and <strong>content exclusion</strong> for limiting the repositories and paths Copilot can use as context.</li><li>Remember that code referencing policies can be governed at <strong>user, organization, or enterprise</strong> level, with higher-level policies overriding lower ones.</li></ul>",
    "reference": "About Copilot code referencing • Finding public code that matches GitHub Copilot suggestions • Managing policies and features for GitHub Copilot in your enterprise (Practice Test 05 #141)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q142",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "code referencing",
    "difficulty": "Medium",
    "question": "When code referencing is set to “Allow + show references”, what should you expect?",
    "options": [
      "Copilot blocks all similar suggestions",
      "Copilot may show the suggestion with links to public sources",
      "Duplication filter is disabled",
      "Content exclusion is ignored"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>When <strong>code referencing</strong> is configured to <strong>“Allow + show references”</strong>, Copilot can surface suggestions that <strong>match or resemble public code</strong> and attach <strong>references to public repositories</strong> where similar code appears. This lets developers review the origin of the code and make informed decisions about attribution and licensing before accepting the suggestion. The <strong>duplication-detection filter</strong> still applies to long exact matches, and <strong>content exclusion</strong> still controls which repositories and paths Copilot can use as context.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> “<strong>Allow + show references</strong>” is about <strong>visibility</strong>, not automatic legal approval. It helps you see where similar public code comes from, but you still need your normal <strong>review, approval, and licensing checks</strong> in place.</div><ul class=\"exp-tips-list\"><li>Use <strong>Allow + show references</strong> when your workflow requires <strong>transparency and due diligence</strong> on public-code matches rather than outright blocking.</li><li>Switch the policy to <strong>Block</strong> if organizational rules prohibit suggestions that match public code.</li><li>These settings do <strong>not</strong> disable the duplication filter or content exclusion; those mechanisms continue to enforce <strong>long exact-match blocking</strong> and <strong>input boundaries</strong>, respectively.</li></ul>",
    "reference": "Finding public code that matches GitHub Copilot suggestions • About Copilot code referencing • Managing policies and features for GitHub Copilot (Practice Test 05 #142)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q144",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "content exclusion",
    "difficulty": "Medium",
    "question": "Which statement about content exclusion is accurate?",
    "options": [
      "It censors outputs that resemble excluded files",
      "It prevents excluded repos/paths/types/patterns from being used as input context",
      "It disables Copilot in the repository",
      "It removes excluded files from Git history"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> lets admins specify <strong>which repositories, directories, file types, or patterns Copilot is allowed to access as input context</strong>. For excluded content, Copilot will not provide inline suggestions in those files, and that content will not be used to inform suggestions in other files or in Copilot Chat responses. Content exclusion does <strong>not</strong> modify your Git history, disable Copilot entirely in a repo, or automatically censor outputs that merely resemble excluded code; output similarity is governed separately by <strong>code referencing</strong> and suggestions-matching policies.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Draw a clear mental line: <strong>content exclusion</strong> defines <strong>what Copilot can see</strong>, not what it can possibly output. For output similarity, you must use <strong>code referencing</strong> and <strong>duplication filters</strong>. Exams often test this <strong>input vs. output</strong> distinction.</div><ul class=\"exp-tips-list\"><li>Use content exclusion to protect <strong>sensitive areas</strong> such as secrets, proprietary algorithms, or regulated data from being used as context.</li><li>Combine <strong>content exclusion</strong> (input control) with <strong>code referencing/duplication filters</strong> (output control) to build a stronger governance posture.</li><li>Remember that content exclusion affects suggestions in IDE, GitHub.com, and Chat surfaces where supported, but it doesn’t delete files or rewrite history.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Excluding content from GitHub Copilot • Configure and audit content exclusion (Practice Test 05 #144)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q145",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "manage",
    "difficulty": "Medium",
    "question": "Which roles can manage content exclusion policies?",
    "options": [
      "Outside collaborators only",
      "People with Maintain role",
      "Repository administrators, organization owners, and enterprise owners",
      "Any repository contributor"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> is an <strong>administrative control</strong>. GitHub Docs state that <strong>repository administrators, organization owners, and enterprise owners</strong> can manage content exclusion settings, while users with the <strong>Maintain</strong> role can only view the configuration for a repository and cannot edit it. Outside collaborators and general contributors do not have permission to change content exclusion settings.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Editing content exclusion is intentionally limited to <strong>repository admins</strong> and <strong>owners at org/enterprise level</strong> to keep control of sensitive-context boundaries in the hands of administrators, while the <strong>Maintain</strong> role provides visibility without configuration power.</div><ul class=\"exp-tips-list\"><li>Think of content exclusion as controlled by <strong>admins/owners</strong> at repo, org, and enterprise scopes, not by general contributors.</li><li>Use <strong>enterprise and organization</strong> policies for broad defaults, and <strong>repository admins</strong> for more granular, repo-specific exclusions.</li><li>Remember: the <strong>Maintain</strong> role is <strong>view-only</strong> for content exclusion; they can inspect but not change the rules.</li></ul>",
    "reference": "Excluding content from GitHub Copilot • Configuring content exclusions for GitHub Copilot (Enterprise Cloud) • Configure and audit content exclusion (Practice Test 05 #145)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q146",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "exactly matches",
    "difficulty": "Medium",
    "question": "A suggestion exactly matches ~200 characters from a public repo. What happens?",
    "options": [
      "It’s allowed as long as the public code uses a permissive license.",
      "It is blocked by duplication-detection filters",
      "It always shows with references instead of being blocked.",
      "It shows or is blocked based solely on the repository’s license file."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>When a Copilot suggestion <strong>exactly matches</strong> a long segment of public code (around <strong>150+ characters</strong>), the <strong>duplication-detection / suggestions matching public code</strong> filter can block that suggestion from being shown if blocking is enabled. This safeguard is based on <strong>exactness and length</strong>, not on the license of the public code, and it exists to reduce the risk of emitting large verbatim segments from public repositories. Similar-but-not-exact suggestions are controlled separately via <strong>code referencing</strong> policies.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For exam purposes, when you see “<strong>exactly matches a long (~200 character) segment of public code</strong>,” think <strong>duplication-detection filter blocks it</strong>, regardless of whether the license is permissive and regardless of any “Allow + show references” setting.</div><ul class=\"exp-tips-list\"><li>Treat <strong>“≈150+ characters and exact match to public code”</strong> as a strong signal that the <strong>duplication-detection filter</strong> will block the suggestion when blocking is configured.</li><li>Remember the filter does <strong>not</strong> perform license analysis; it only detects and handles long exact (or near-exact) matches to public code.</li><li>Use <strong>code referencing</strong> for <strong>similar-but-not-exact</strong> suggestions and configure it to <strong>Block</strong> if your org forbids matching public code entirely.</li></ul>",
    "reference": "Finding public code that matches GitHub Copilot suggestions • Managing GitHub Copilot policies as an individual subscriber • Responsible AI with GitHub Copilot (Practice Test 05 #146)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q147",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Copilot Enterprise",
    "difficulty": "Medium",
    "question": "Which plan enables repository-aware Copilot Chat on GitHub.com (chat that can reference repo files and docs)?",
    "options": [
      "Copilot Individual (Pro/Pro+)",
      "Copilot Business",
      "Copilot Enterprise",
      "Copilot Free"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> unlocks <strong>repository-aware Copilot Chat on GitHub.com</strong> for <strong>GitHub Enterprise Cloud</strong> organizations. With repo-aware chat, Copilot can use the repository’s files, documentation, and code structure as context when answering questions directly on GitHub.com. This capability is <strong>not</strong> included in Copilot Free, Individual, or Business plans, which focus on IDE chat and more limited GitHub.com experiences. When a stem mentions <strong>chat on GitHub.com that can reference repo files and docs</strong>, the intended answer is <strong>Copilot Enterprise</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>Copilot Enterprise = repo-aware GitHub.com chat for GHEC orgs.</strong> If the question talks about chat on GitHub.com with full repository context (not just IDE chat), that’s your <strong>Enterprise</strong> signal.</div><ul class=\"exp-tips-list\"><li>Distinguish <strong>IDE chat</strong> (available in more plans) from <strong>repo-aware chat on GitHub.com</strong>, which is tied to <strong>Copilot Enterprise</strong>.</li><li>Remember that repo-aware chat follows <strong>repository permissions</strong>: Copilot only has access to what the user can see in that org/repo.</li><li>If the stem explicitly says <strong>“Copilot Chat on GitHub.com that can read repository files/docs,”</strong> choose <strong>Copilot Enterprise</strong>, not Individual or Business.</li></ul>",
    "reference": "About GitHub Copilot Enterprise • Plans for GitHub Copilot • GitHub Copilot features (Practice Test 05 #147)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q148",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Copilot Knowledge Bases",
    "difficulty": "Medium",
    "question": "Which statement about Copilot Knowledge Bases is accurate?",
    "options": [
      "Available on all plans",
      "Available on Business & Enterprise",
      "Enterprise-only curated sources for chat grounding (GitHub.com/VS Code)",
      "Available on Individual Pro/Pro+ only"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Knowledge Bases</strong> are an <strong>Enterprise-only</strong> capability for GitHub Enterprise Cloud organizations using <strong>Copilot Enterprise</strong>. They allow admins to curate <strong>trusted, org-approved sources</strong> (such as internal docs, runbooks, and policies) and use them to <strong>ground Copilot Chat responses</strong> on GitHub.com and in VS Code. This is distinct from generic repo context: you explicitly choose what content to include in the Knowledge Base, giving you tighter control over what Copilot cites and how it answers questions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Knowledge Bases are part of the <strong>Copilot Enterprise</strong> stack for <strong>GHEC</strong> customers, and they’re specifically about <strong>grounding chat on curated internal content</strong>, not just letting chat see any repo.</div><ul class=\"exp-tips-list\"><li>Use Knowledge Bases for <strong>repeatable, auditable guidance</strong>, such as security policies, onboarding guides, and operational runbooks.</li><li>Remember that Knowledge Bases are <strong>curated</strong>; you decide which repositories, folders, or docs are used as grounding sources.</li><li>If a stem mentions <strong>“Knowledge Bases,” “curated org-approved sources,” or “grounded answers on GitHub.com/VS Code,”</strong> the answer is <strong>Copilot Enterprise</strong>, not Individual or Business.</li></ul>",
    "reference": "GitHub Copilot features • About GitHub Copilot Enterprise • GitHub Copilot Enterprise overview (Practice Test 05 #148)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q149",
    "practiceSet": "Practice Test 05",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "seat assignment",
    "difficulty": "Medium",
    "question": "Who manages purchasing and seat assignment for Business vs. Enterprise?",
    "options": [
      "Developers in the IDE",
      "Org owners (Business); Enterprise owners (Enterprise)",
      "Repository admins for both",
      "Any organization member"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>For <strong>Copilot Business</strong>, <strong>organization owners</strong> subscribe to the plan for their organization and manage access by assigning seats to members. For <strong>Copilot Enterprise</strong>, <strong>enterprise owners</strong> subscribe at the <strong>enterprise level</strong>, enable Copilot for one or more organizations, and can grant licenses across the enterprise. While org owners typically handle day-to-day seat assignment, enterprise owners control <strong>enterprise-scope purchasing and enablement</strong>, which is what the stem is contrasting for Business vs Enterprise.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For exam questions, remember: <strong>Business → org owners</strong>, <strong>Enterprise → enterprise owners</strong>. Licensing and plan enablement follow this hierarchy, not repo admins or “any member.”</div><ul class=\"exp-tips-list\"><li>Map <strong>Copilot Business</strong> to <strong>organization-level</strong> subscription and seat assignment by <strong>org owners</strong>.</li><li>Map <strong>Copilot Enterprise</strong> to <strong>enterprise-level</strong> subscription and enablement by <strong>enterprise owners</strong>, who then let org owners assign seats within orgs.</li><li>Repository admins don’t manage Copilot licensing; they manage repo settings, not plan purchase or seat assignment.</li></ul>",
    "reference": "Manage the GitHub Copilot plan for your organization • Granting access to GitHub Copilot for members of your organization • Subscribe to GitHub Copilot for your enterprise (Practice Test 05 #149)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q150",
    "practiceSet": "Practice Test 05",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "multi-step changes",
    "difficulty": "Medium",
    "question": "Which capability allows Copilot to perform multi-step changes and open a pull request for review?",
    "options": [
      "Inline suggestions",
      "Copilot coding agent (Agent mode)",
      "Content exclusion",
      "Code referencing"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>The <strong>Copilot coding agent</strong> is the capability that can take a <strong>high-level task</strong>, plan <strong>multi-step changes</strong> across files, run tools or tests, and then <strong>open or update a pull request</strong> for review when it’s done. This is different from <strong>inline suggestions</strong>, which only complete code at the cursor, and from basic <strong>Copilot Edits</strong>, which apply scoped diffs that you approve in the editor. While “Agent mode” in the editor also plans and runs multi-step actions, the PR-centric workflow described in the stem best matches the <strong>Copilot coding agent</strong> behavior.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> On exams, phrases like <strong>“multi-step changes”</strong> plus <strong>“opens a pull request for review”</strong> point to the <strong>Copilot coding agent</strong>, not to inline completions or governance features like content exclusion or code referencing.</div><ul class=\"exp-tips-list\"><li>Use the <strong>Copilot coding agent</strong> when you want an <strong>autonomous workflow</strong> that can implement changes and raise a <strong>draft PR</strong> for review.</li><li>Use <strong>Copilot Edits / Edit mode</strong> when you want <strong>fine-grained, user-approved diffs</strong> directly in your editor.</li><li>Inline suggestions are for <strong>small, local completions</strong> and do not plan multi-step work or open pull requests.</li></ul>",
    "reference": "About GitHub Copilot coding agent • Ask GitHub Copilot coding agent to create a pull request • Using GitHub Copilot coding agent (Practice Test 05 #150)",
    "communityStats": "Verified • Practice Test 05"
  },
  {
    "id": "ELM-Q151",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot code reviews",
    "difficulty": "Medium",
    "question": "On GitHub.com, what do Copilot code reviews and PR summaries provide?",
    "options": [
      "Automatically approves and merges pull requests without human review.",
      "AI review suggestions and natural-language summaries of changes",
      "Formal license validation and legal sign-off for all dependencies.",
      "Only low-level static analysis warnings without any natural-language context."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>On GitHub.com, <strong>Copilot code reviews and PR summaries</strong> provide <strong>AI-generated natural-language summaries of the changes</strong> in a pull request and <strong>suggested review comments</strong> that highlight potential issues or discussion points. These features are designed to help reviewers quickly understand what changed and where to focus their attention. They do <strong>not</strong> auto-approve or merge PRs, perform legal or licensing validation, or replace branch protections and required checks your existing review and governance mechanisms remain in full control.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot on GitHub.com is a <strong>review assistant</strong>, not an auto-approver. It can summarize changes and propose comments, but <strong>human reviewers and branch protections remain the gatekeepers</strong> for code quality, compliance, and merge decisions.</div><ul class=\"exp-tips-list\"><li>Use PR summaries to quickly <strong>orient yourself to large or complex pull requests</strong> before drilling into individual files.</li><li>Treat Copilot’s suggested comments as <strong>drafts or starting points</strong>, and always read the diff and run tests as needed before approving.</li><li>Keep <strong>branch protections, required reviewers, and CI checks</strong> enabled; Copilot’s suggestions are there to <strong>augment</strong> your process, not replace it.</li></ul>",
    "reference": "GitHub Copilot features • About code review with GitHub • Improve your pull requests with GitHub Copilot (Practice Test 06 #151)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q153",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "generating test functions and scaffolds",
    "difficulty": "Medium",
    "question": "How can Copilot assist with unit testing?",
    "options": [
      "By automatically generating test functions from code definitions",
      "By running your unit test suite automatically in your CI/CD pipeline",
      "By replacing QA engineers and manual testing processes",
      "By creating and managing isolated test environments in the cloud"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Copilot assists with unit testing primarily by <strong>generating test functions and scaffolds</strong> from your existing code and prompts. In supported IDEs and Copilot Chat, you can ask it to <strong>generate unit tests for a function, file, or selection</strong>, and it will propose test methods, assertions, and edge cases that you then review, refine, and run using your normal test runner and CI/CD pipeline. Copilot does <strong>not</strong> execute tests, manage test runs, or provision environments, it focuses on <strong>producing test code</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot helps you <strong>write tests faster</strong>, but you are still responsible for <strong>reviewing</strong>, <strong>running</strong>, and <strong>maintaining</strong> them. Exams will emphasize that Copilot generates <strong>test code</strong>, not that it runs or replaces your testing pipeline.</div><ul class=\"exp-tips-list\"><li>Use explicit prompts like “Generate unit tests for this function using \\&lt;framework\\&gt;” and target the relevant file or selection.</li><li>Specify framework, assertion style, and important edge cases (nulls, boundaries, error paths) to improve test quality.</li><li>Treat generated tests as a starting point: refactor, deduplicate, and run them locally or in CI to validate behavior.</li></ul>",
    "reference": "Generating unit tests with GitHub Copilot Chat • Test with GitHub Copilot in VS Code • Develop unit tests using GitHub Copilot tools (Practice Test 06 #153)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q154",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise proxy support",
    "difficulty": "Medium",
    "question": "Which Copilot plan provides enterprise proxy support for secure environments?",
    "options": [
      "Copilot Free",
      "Copilot Individual",
      "Copilot Business",
      "Copilot Enterprise"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> is the <strong>enterprise-tier</strong> plan for GitHub Enterprise Cloud organizations. Enterprise owners can configure <strong>subscription-based network routing and proxy/allowlisting</strong> so that only approved Copilot endpoints are reachable, and combine this with Enterprise features such as <strong>audit logs, identity integration, and compliance controls</strong>. While enterprise network access controls can govern traffic to both Copilot Business and Copilot Enterprise, exam stems that highlight <strong>“enterprise proxy support for secure environments”</strong> are targeting <strong>Copilot Enterprise</strong> as the correct plan.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For exams, “<strong>enterprise proxy/allowlisting + advanced compliance</strong>” is your <strong>Copilot Enterprise</strong> signal. Business covers <strong>org governance</strong>, but Enterprise is where you combine those network controls with <strong>enterprise-grade identity, audit, and compliance</strong>.</div><ul class=\"exp-tips-list\"><li>Think of <strong>Copilot Business</strong> as providing <strong>org-level governance</strong> (seats, policies, content exclusion, usage), and <strong>Copilot Enterprise</strong> as adding <strong>enterprise identity, compliance, and advanced network routing/proxy scenarios</strong>.</li><li>When a question mentions <strong>corporate proxy/allowlisting plus enterprise governance or compliance</strong>, choose <strong>Copilot Enterprise</strong> rather than Business or Individual/Free.</li><li>Remember that proxy and firewall configuration is handled at the <strong>enterprise/network layer</strong>, not inside the Individual/Free plans themselves.</li></ul>",
    "reference": "Plans for GitHub Copilot • Network settings for GitHub Copilot • Manage GitHub Copilot access to your enterprise’s network (Practice Test 06 #154)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q155",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "surfaces",
    "difficulty": "Hard",
    "question": "On which surfaces is Copilot Chat available today? (Choose all that apply.)",
    "options": [
      "GitHub.com",
      "Visual Studio Code",
      "Visual Studio",
      "JetBrains IDEs",
      "Eclipse",
      "Xcode",
      "GitHub Mobile",
      "Windows Terminal",
      "GitHub Desktop"
    ],
    "correctAnswer": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>Copilot Chat</strong> runs on multiple surfaces: the <strong>GitHub website</strong>, <strong>GitHub Mobile</strong>, major <strong>IDEs</strong> (including <strong>Visual Studio Code</strong>, <strong>Visual Studio</strong>, <strong>JetBrains IDEs</strong>, <strong>Eclipse</strong>, and <strong>Xcode</strong>), and <strong>Windows Terminal</strong>. These experiences share the same Copilot service but are optimized for different workflows (browser, IDE, mobile, CLI). <strong>GitHub Desktop</strong> is not listed as a supported Copilot Chat surface in official documentation and should be treated as a distractor.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Separate <strong>“Where can Chat run?”</strong> (GitHub.com, supported IDEs, GitHub Mobile, Windows Terminal) from <strong>“Which plan unlocks which enhancement?”</strong>. The list of surfaces stays stable; features per surface can change by <strong>plan</strong> and <strong>org policy</strong>.</div><ul class=\"exp-tips-list\"><li>Map <strong>browser</strong> scenarios to <strong>GitHub.com</strong>, <strong>editor integration</strong> to the listed IDEs, <strong>on-the-go usage</strong> to <strong>GitHub Mobile</strong>, and <strong>CLI workflows</strong> to <strong>Windows Terminal</strong>.</li><li>Remember that <strong>GitHub Desktop</strong> is commonly used as a distractor; it does not host Copilot Chat.</li><li>Plan and policy still matter: some <strong>Enterprise-only enhancements</strong> (like repository-aware chat on GitHub.com) require <strong>Copilot Enterprise</strong>, but the core <strong>Chat surfaces</strong> remain the same.</li></ul>",
    "reference": "GitHub Copilot features • About GitHub Copilot Chat • Chat with GitHub Copilot in your IDE (Practice Test 06 #155)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q157",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Copilot Chat in the CLI",
    "difficulty": "Medium",
    "question": "What can Copilot Chat in the CLI help you do?",
    "options": [
      "Draft and explain shell and Git commands and their flags",
      "Execute terminal commands automatically without your confirmation",
      "Completely replace the need for shell help and man pages",
      "Automatically provision and configure cloud environments from the CLI"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Chat in the CLI</strong> (for example, in Windows Terminal) can <strong>suggest, draft, and explain shell and Git commands</strong>, including what the flags and options do. It helps you design and understand commands before you run them. Copilot does <strong>not</strong> automatically execute these commands, replace traditional documentation, or orchestrate cloud environment provisioning; you remain responsible for <strong>validating and running</strong> commands yourself.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot in the CLI is about <strong>command guidance</strong>, not <strong>unattended execution</strong>. You must still <strong>inspect, approve, and run</strong> commands using your normal safety practices.</div><ul class=\"exp-tips-list\"><li>Ask questions like <strong>“What command would do X?”</strong> or <strong>“Explain this git command”</strong> and then carefully review the answer before executing anything.</li><li>Prefer <strong>non-destructive</strong> examples (for example, adding <code>--dry-run</code> or echoing the command) when trying suggestions from Copilot.</li><li>For deeper reasoning about code, tests, or multi-file context, switch to <strong>IDE Copilot Chat</strong>, where file and selection context is richer.</li></ul>",
    "reference": "About GitHub Copilot Chat • GitHub Copilot features (Practice Test 06 #157)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q158",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "inline suggestions vs. Chat",
    "difficulty": "Medium",
    "question": "Across environments, what’s the right way to think about inline suggestions vs. Chat?",
    "options": [
      "Inline runs only in browsers, while Chat runs only inside IDEs.",
      "Inline = cursor-local completions; Chat = multi-turn reasoning with selectable context (files/regions)",
      "Chat always writes code straight to the repository without user review.",
      "Inline is deprecated and disabled once Chat is turned on."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Inline suggestions</strong> are <strong>cursor-local completions</strong> that appear directly in your editor as you type, offering single-line or small block suggestions you can accept, reject, or modify. <strong>Copilot Chat</strong> is a <strong>multi-turn conversational interface</strong> on GitHub.com and in supported IDEs where you can ask for explanations, refactors, tests, or new code using <strong>file, selection, or repository context</strong>. In both cases, generated code only affects your working copy until you explicitly add, commit, and push it.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Think <strong>“inline = quick completion, Chat = structured reasoning.”</strong> Neither bypasses your <strong>version control, tests, or review policies</strong>, you stay in control of what actually lands in the repository.</div><ul class=\"exp-tips-list\"><li>Use <strong>inline suggestions</strong> for quick, local edits like completing lines, small functions, or obvious boilerplate.</li><li>Use <strong>Chat</strong> for <strong>deeper reasoning tasks</strong>: explaining code, planning refactors, generating tests, or designing new modules across multiple files.</li><li>Remember that accepting code from either inline or Chat still goes through your normal <strong>git add/commit/PR</strong> process, including tests and reviews.</li></ul>",
    "reference": "GitHub Copilot code suggestions in your IDE • About GitHub Copilot Chat • Chat with GitHub Copilot in your IDE (Practice Test 06 #158)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q160",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Free",
    "difficulty": "Medium",
    "question": "What Copilot plan offers AI-powered code completions for free, but with limited features compared to paid plans?",
    "options": [
      "Copilot Free",
      "Copilot Individual (Pro/Pro+), with full paid features for one developer",
      "Copilot Business, with org-level governance and reporting",
      "Copilot Enterprise, with enterprise integrations and network controls"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Free</strong> provides <strong>no-cost access</strong> to core AI-powered code completions for individuals, with <strong>usage limits</strong> and <strong>no organizational governance or enterprise integrations</strong>. Paid plans like <strong>Copilot Individual</strong>, <strong>Copilot Business</strong>, and <strong>Copilot Enterprise</strong> add capabilities such as richer Copilot Chat experiences, org/enterprise policies, usage reporting, and advanced integrations that are not part of the Free tier.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Free ≠ Pro: <strong>Copilot Free</strong> gives basic, personal access with limitations and <strong>no org/enterprise controls</strong>. Any question about governance, reporting, or enterprise integration pushes you to <strong>Business or Enterprise</strong>, not Free.</div><ul class=\"exp-tips-list\"><li>Think of <strong>Copilot Free</strong> as a <strong>limited personal tier</strong> for trying AI completions, not for team or enterprise governance.</li><li>When a stem mentions <strong>org policy, usage reporting, or enterprise features</strong>, the answer cannot be <strong>Copilot Free</strong>.</li><li>Education and maintainer benefits map you to <strong>Pro/Pro+</strong>, which is still a <strong>paid-level feature set</strong>, not the Free plan.</li></ul>",
    "reference": "GitHub Copilot features and plans • Plans for GitHub Copilot (Practice Test 06 #160)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q161",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "usage metrics",
    "difficulty": "Hard",
    "question": "Which Copilot plan provides organizational visibility into usage metrics but does not include enterprise-grade compliance?",
    "options": [
      "Copilot Individual (Pro/Pro+), with no org-wide usage reporting",
      "Copilot Business",
      "Copilot Enterprise, with enterprise-grade compliance integrations",
      "Copilot Free, with no admin visibility"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> gives organization owners <strong>visibility into usage metrics</strong>, along with <strong>seat management</strong> and <strong>policy controls</strong> like content exclusion. It is aimed at organizations that need to manage and understand Copilot usage but do <strong>not</strong> require the full <strong>enterprise identity, compliance, and network integrations</strong> that come with <strong>Copilot Enterprise</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When a stem emphasizes <strong>organizational visibility into usage</strong> but says nothing about <strong>enterprise compliance or identity</strong>, the exam target is <strong>Copilot Business</strong>, not Enterprise.</div><ul class=\"exp-tips-list\"><li>“<strong>Usage metrics / usage reporting / manage seats</strong>” without explicit <strong>SSO or compliance</strong> language ⇒ <strong>Copilot Business</strong>.</li><li>“<strong>SSO, enterprise identity, audit, advanced compliance</strong>” ⇒ <strong>Copilot Enterprise</strong>.</li><li>Individual and Free tiers do <strong>not</strong> offer any org-level usage reporting or centralized management.</li></ul>",
    "reference": "Managing GitHub Copilot in your organization • Plans for GitHub Copilot (Practice Test 06 #161)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q162",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "organizations",
    "difficulty": "Medium",
    "question": "Which Copilot plan gives organizations control over which repositories and code Copilot can access?",
    "options": [
      "Copilot Free, with no org-level repository controls",
      "Copilot Individual (Pro/Pro+), with only personal settings",
      "Copilot Business",
      "Copilot Enterprise, which builds on Business with enterprise integrations"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> introduces <strong>organization-level controls</strong> such as <strong>content exclusion</strong> and Copilot policies that let org owners decide <strong>which repositories, directories, file types, and patterns</strong> Copilot can use as input context. These controls also exist at the <strong>Enterprise</strong> level, but <strong>Business</strong> is the <strong>first plan</strong> where organizations gain centralized control over Copilot’s access to their code. Individual and Free plans only allow personal configuration and do not provide org-wide repository governance.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When a question focuses on <strong>organizations controlling which repositories or code Copilot can access</strong>, start with <strong>Business (or higher)</strong>. Only escalate to <strong>Enterprise</strong> if the stem explicitly adds <strong>enterprise identity or compliance</strong> requirements.</div><ul class=\"exp-tips-list\"><li>Map “<strong>which repos/code can Copilot access?</strong>” to <strong>content exclusion + org policies</strong>, which start at <strong>Copilot Business</strong> and extend to <strong>Enterprise</strong>.</li><li>Understand that <strong>Enterprise</strong> can <strong>enforce or override</strong> org policies, but the baseline org repository control tier is <strong>Business</strong>.</li><li>Individual/Free configuration is confined to <strong>personal scope</strong>; it cannot govern org-wide repository access.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Excluding content from GitHub Copilot • GitHub Copilot policies (Practice Test 06 #162)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q163",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Chat",
    "difficulty": "Hard",
    "question": "Which Copilot plan is most appropriate for developers who want Copilot Chat and code completion but no organizational management features?",
    "options": [
      "Copilot Free, with limited features and no full Chat experience",
      "Copilot Individual (Pro/Pro+)",
      "Copilot Business, which adds org-level management and reporting",
      "Copilot Enterprise, which adds enterprise identity and compliance"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Individual (Pro/Pro+)</strong> is designed for <strong>single developers</strong> who want <strong>Copilot Chat and code completions</strong> but do <strong>not</strong> need organizational management features such as seat assignment, usage reporting, or centralized policies. <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong> target organizations and enterprises that require those governance and management capabilities. <strong>Copilot Free</strong> is more limited and does not provide the full set of features found in the paid Individual plans.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Distinguish between <strong>developer features</strong> (Chat, completions) and <strong>governance features</strong> (policies, reporting). <strong>Individual</strong> covers the former for one person; <strong>Business/Enterprise</strong> add the latter for teams and organizations.</div><ul class=\"exp-tips-list\"><li>If the stem describes a <strong>solo developer</strong> or <strong>personal use</strong> with Chat and completions and explicitly says there is <strong>no need for org management</strong>, the answer is <strong>Copilot Individual (Pro/Pro+)</strong>.</li><li>Any mention of <strong>org policies, admin controls, or usage reporting</strong> means you should look at <strong>Business or Enterprise</strong>, not the Individual plan.</li><li>Education and open-source maintainer benefits that grant <strong>Pro</strong> still map to the <strong>Individual</strong> plan line.</li></ul>",
    "reference": "GitHub Copilot features and plans • Plans for GitHub Copilot (Practice Test 06 #163)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q164",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Enterprise",
    "difficulty": "Medium",
    "question": "Is Copilot Enterprise included with GitHub Enterprise Cloud (GHEC) at no additional cost?",
    "options": [
      "No, Copilot Enterprise is a separate paid subscription available to GHEC orgs",
      "Yes, it’s bundled for free with GHEC"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> is <strong>not automatically included</strong> with GitHub Enterprise Cloud (GHEC). It is a <strong>separate paid subscription</strong> that GHEC organizations can choose to purchase and assign. Enterprise owners decide whether to subscribe each organization to <strong>Copilot Business</strong> or <strong>Copilot Enterprise</strong>, and Copilot Enterprise usage is billed <strong>on top of</strong> the core GHEC subscription. Being a GHEC org means you are <strong>eligible</strong> to buy Copilot Enterprise, not that it is free.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat “<strong>included with GHEC</strong>” as a <strong>trap</strong>. <strong>Copilot Enterprise</strong> is <strong>eligible</strong> for GHEC organizations but is <strong>not bundled at no additional cost</strong>.</div><ul class=\"exp-tips-list\"><li>Read “<strong>available to GHEC orgs</strong>” as <strong>eligibility</strong>, not inclusion.</li><li>Different organizations in the same enterprise can choose <strong>Business or Enterprise</strong> as needed.</li><li>Copilot consumption (including premium requests) is part of your <strong>Copilot plan billing</strong>, not automatically covered by GHEC base pricing.</li></ul>",
    "reference": "Choosing your enterprise’s plan for GitHub Copilot • Plans for GitHub Copilot (Practice Test 06 #164)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q165",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "unfamiliar APIs",
    "difficulty": "Medium",
    "question": "Which Copilot feature is particularly useful for exploring unfamiliar APIs?",
    "options": [
      "Copilot Chat for natural-language questions",
      "Payroll automation workflows",
      "GitHub Actions for CI/CD pipelines",
      "Enterprise proxy configuration for network routing"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Chat</strong> is especially useful when working with <strong>unfamiliar APIs</strong> because you can ask natural-language questions like “Explain how to call this API” or “Generate example code using this client library.” Chat can generate usage examples, explain parameters and responses, and help troubleshoot errors, which accelerates learning compared to reading documentation alone.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot Chat can <strong>accelerate discovery and experimentation</strong> with unfamiliar APIs, but it does <strong>not guarantee correctness</strong> you must still cross-check with official docs and tests.</div><ul class=\"exp-tips-list\"><li>Ask Copilot Chat to <strong>generate example code</strong> for a named API or client library, then refine it with follow-up prompts.</li><li>Include <strong>API version, language, and framework</strong> in your prompt to reduce hallucinations and get more accurate samples.</li><li>Always <strong>validate example code against official API documentation</strong> and test it with real calls before production use.</li></ul>",
    "reference": "GitHub Copilot Chat • Using GitHub Copilot to explore a codebase • Get started with GitHub Copilot Chat (Practice Test 06 #165)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q166",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise authentication and SSO",
    "difficulty": "Medium",
    "question": "Which Copilot plan integrates with enterprise authentication and SSO?",
    "options": [
      "Copilot Free, with no enterprise identity integration",
      "Copilot Individual (Pro/Pro+), with personal GitHub authentication only",
      "Copilot Business, with org governance but no dedicated enterprise identity features",
      "Copilot Enterprise"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> is designed for <strong>GitHub Enterprise Cloud</strong> organizations that use <strong>enterprise authentication (SSO)</strong> and identity providers. While SSO itself is configured at the GitHub Enterprise Cloud / organization level, <strong>Copilot Enterprise</strong> is the Copilot plan that aligns with <strong>enterprise identity, governance, and compliance scenarios</strong>, integrating with those SSO setups to control and audit Copilot usage across the enterprise. Free and Individual plans have no enterprise identity story, and Copilot Business stops at org-level governance without the full enterprise posture.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat <strong>SSO and enterprise identity</strong> as strong <strong>Copilot Enterprise</strong> signals in exam questions, especially when they appear alongside audit or compliance requirements.</div><ul class=\"exp-tips-list\"><li>When a question mentions <strong>SSO, enterprise identity providers, or enterprise-wide authentication</strong>, pick <strong>Copilot Enterprise</strong>.</li><li>Remember that <strong>SSO is a GHEC feature</strong>; <strong>Copilot Enterprise</strong> is the Copilot SKU built to operate in that enterprise identity context.</li><li>Copilot Business provides <strong>org governance</strong> but not the full set of enterprise identity/compliance integrations hinted at by SSO-focused stems.</li></ul>",
    "reference": "Plans for GitHub Copilot • Manage GitHub Copilot for your enterprise • Authenticating with single sign-on (Practice Test 06 #166)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q167",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "organization admins",
    "difficulty": "Medium",
    "question": "Which Copilot plan allows organization admins to set policy for code suggestions?",
    "options": [
      "Copilot Individual (Pro/Pro+), where only personal preferences apply",
      "Copilot Business",
      "Copilot Enterprise, which can enforce or delegate policies across organizations",
      "Copilot Free, with no policy management"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> is the first Copilot plan where <strong>organization admins (org owners)</strong> can configure <strong>Copilot policies</strong> that control feature and model behavior for members, for example, code referencing posture, duplication filtering, and certain privacy settings. <strong>Copilot Enterprise</strong> allows <strong>enterprise owners</strong> to enforce these policies across organizations or delegate them, but the question focuses specifically on “organization admins,” making <strong>Business</strong> the nearest correct answer. Individual and Free plans do not provide any org-level policy management.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Remember the policy hierarchy: <strong>Enterprise (if enforced) → Organization → User</strong>. For questions about <strong>org admins setting policies</strong>, <strong>Copilot Business</strong> is the expected answer unless the stem clearly escalates to enterprise-wide enforcement.</div><ul class=\"exp-tips-list\"><li>When a stem mentions <strong>“organization admins” configuring Copilot policies</strong>, think <strong>Copilot Business (or higher)</strong>.</li><li><strong>Enterprise</strong> adds an extra <strong>enforcement layer</strong> across orgs, but org-level policy configuration begins at <strong>Business</strong>.</li><li>User-level settings on Individual/Free accounts are always overridden by enforced org/enterprise policies.</li></ul>",
    "reference": "GitHub Copilot policies to control availability of features and models • Manage GitHub Copilot policies for your organization • Manage GitHub Copilot policies for your enterprise (Practice Test 06 #167)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q168",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise support SLAs",
    "difficulty": "Medium",
    "question": "Which Copilot plan offers enterprise support SLAs?",
    "options": [
      "Copilot Free, with community-level help only",
      "Copilot Individual (Pro/Pro+), with standard individual support",
      "Copilot Business, with org controls but no enterprise support program",
      "Copilot Enterprise"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Enterprise support SLAs</strong> come from your <strong>GitHub Enterprise support agreement</strong>, not from the Copilot SKU alone. However, in the context of Copilot plans, <strong>Copilot Enterprise</strong> is the plan intended to be used with <strong>GitHub Enterprise Cloud</strong> and its support framework. Free, Individual, and Business plans do not include enterprise-grade support SLAs; those SLA guarantees apply when you are using <strong>Copilot Enterprise</strong> under a GitHub Enterprise account with the appropriate support level.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> SLAs are governed by your <strong>GitHub Enterprise support plan</strong>, but in exam questions, “<strong>enterprise support SLAs</strong>” maps to <strong>Copilot Enterprise</strong>, not to Business or Individual.</div><ul class=\"exp-tips-list\"><li>Treat “<strong>enterprise support SLAs</strong>” as a strong hint that the scenario involves a <strong>GitHub Enterprise account</strong> using <strong>Copilot Enterprise</strong>.</li><li>Remember that the <strong>support SLA</strong> itself is tied to your <strong>Enterprise support contract</strong>, but <strong>Copilot Enterprise</strong> is the Copilot plan that participates in that context.</li><li>Copilot Business and Individual do not carry expectations of <strong>enterprise-grade support SLAs</strong>.</li></ul>",
    "reference": "Understanding support for your enterprise • Plans for GitHub Copilot (Practice Test 06 #168)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q169",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "usage reporting",
    "difficulty": "Hard",
    "question": "Which Copilot plan is intended for teams that need usage reporting and management but not enterprise integrations?",
    "options": [
      "Copilot Free, with no org reporting or management",
      "Copilot Individual (Pro/Pro+), for single users only",
      "Copilot Business",
      "Copilot Enterprise, which adds enterprise identity and compliance integrations"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Business</strong> is designed for <strong>teams and organizations</strong> that need <strong>usage reporting</strong>, <strong>license/seat management</strong>, and <strong>policy controls</strong> (such as content exclusion), but do <strong>not</strong> require <strong>enterprise-level identity, compliance, or network integrations</strong>. It gives org admins the ability to manage access and visibility for their organization without stepping up to the full capabilities of <strong>Copilot Enterprise</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When a stem says <strong>“teams need usage reporting and management but not enterprise integrations,”</strong> the correct choice is <strong>Copilot Business</strong> it’s the governance starter pack without enterprise identity/compliance.</div><ul class=\"exp-tips-list\"><li>“<strong>Usage reporting + manage seats + org policies</strong>” but <strong>no SSO/audit/compliance</strong> ⇒ <strong>Copilot Business</strong>.</li><li>“<strong>Enterprise identity, SSO, audit, advanced compliance, or network routing</strong>” ⇒ <strong>Copilot Enterprise</strong>.</li><li>Free and Individual plans do not offer centralized <strong>team/org-level reporting and management</strong>.</li></ul>",
    "reference": "Manage GitHub Copilot in your organization • Reviewing user activity data for GitHub Copilot in your organization • Plans for GitHub Copilot (Practice Test 06 #169)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q170",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "individual developers",
    "difficulty": "Hard",
    "question": "Which Copilot plan is designed for individual developers who do not need organizational features?",
    "options": [
      "Copilot Free, with limited features and no full Pro experience",
      "Copilot Individual (Pro/Pro+)",
      "Copilot Business, for organizations that need governance and reporting",
      "Copilot Enterprise, for enterprises with identity and compliance requirements"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Individual (Pro/Pro+)</strong> is intended for <strong>single developers</strong> who want Copilot’s <strong>code completions and Chat</strong> but do <strong>not</strong> need organizational capabilities like seat management, usage reporting, or centralized policies. <strong>Copilot Business</strong> and <strong>Copilot Enterprise</strong> are designed for organizations and enterprises, while <strong>Copilot Free</strong> is a more limited personal tier.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Keep the boundary clear: <strong>Individual = developer features</strong>, <strong>Business/Enterprise = governance and management</strong>. If org governance is explicitly out of scope, the correct answer is an Individual plan.</div><ul class=\"exp-tips-list\"><li>Use <strong>Copilot Individual</strong> for personal/dev-box use where you only need developer features.</li><li>Move up to <strong>Business or Enterprise</strong> if you require org-level policies, reporting, or governance.</li><li>Remember that education and maintainer benefits generally grant <strong>Pro</strong>, which is still an <strong>Individual</strong> plan.</li></ul>",
    "reference": "GitHub Copilot features and plans • Plans for GitHub Copilot (Practice Test 06 #170)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q171",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "repository-level content exclusions",
    "difficulty": "Medium",
    "question": "Which Copilot plan allows organizations to configure repository-level content exclusions?",
    "options": [
      "Copilot Free, which has no org-level exclusion controls",
      "Copilot Individual (Pro/Pro+), which only has personal settings",
      "Copilot Business",
      "Copilot Enterprise, which can also enforce exclusions across organizations"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> which lets admins define <strong>repository-level exclusions</strong> (repositories, paths, file types, and patterns) to control what Copilot can use as context is introduced for organizations starting with <strong>Copilot Business</strong> and is also available in <strong>Copilot Enterprise</strong>. Because the stem asks which plan allows <strong>organizations</strong> to configure these exclusions, <strong>Copilot Business</strong> is the first relevant plan and the exam’s expected answer.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For exam questions phrased as <strong>“organizations configuring repository-level content exclusions”</strong>, pick <strong>Copilot Business</strong> unless the stem explicitly adds enterprise-wide enforcement requirements.</div><ul class=\"exp-tips-list\"><li>Associate <strong>“content exclusion”</strong> and <strong>“which repos Copilot can see”</strong> with <strong>Business/Enterprise</strong>, not Free/Individual.</li><li>Use <strong>Business</strong> as the <strong>starting tier</strong> for org-level exclusions; <strong>Enterprise</strong> can enforce or override policies across orgs.</li><li>Combine content exclusion (inputs) with <strong>code referencing</strong> (outputs) for full governance.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Excluding content from GitHub Copilot • Managing GitHub Copilot in your organization (Practice Test 06 #171)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q172",
    "practiceSet": "Practice Test 06",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise identity providers (SSO)",
    "difficulty": "Medium",
    "question": "Which Copilot plan is ideal for enterprises requiring integration with enterprise identity providers (SSO)?",
    "options": [
      "Copilot Free, with no enterprise identity integration",
      "Copilot Individual (Pro/Pro+), with only personal sign-in",
      "Copilot Business, which adds org governance but not enterprise identity providers",
      "Copilot Enterprise"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Enterprise</strong> is tailored for <strong>GitHub Enterprise Cloud organizations</strong> that integrate GitHub with <strong>enterprise identity providers (SSO)</strong>. While SSO is configured at the GitHub Enterprise/organization level, <strong>Copilot Enterprise</strong> is the Copilot plan meant for environments with <strong>enterprise identity, audit, and compliance</strong> requirements, and is the correct choice when SSO and identity providers are central to the scenario.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Whenever a stem highlights <strong>enterprise SSO or identity providers</strong> as a requirement, <strong>Copilot Enterprise</strong> is the Copilot plan that fits that environment.</div><ul class=\"exp-tips-list\"><li>Treat <strong>“SSO”</strong>, <strong>“enterprise identity provider”</strong>, or <strong>“federated identity”</strong> as strong hints toward <strong>Copilot Enterprise</strong>.</li><li>Remember that <strong>Business</strong> focuses on org governance but not the full enterprise identity/compliance stack implied by SSO-focused stems.</li><li>Free and Individual tiers only involve standard GitHub user sign-in, not enterprise identity integrations.</li></ul>",
    "reference": "Plans for GitHub Copilot • Manage GitHub Copilot for your enterprise • Authenticating with single sign-on (Practice Test 06 #172)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q173",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "developer productivity",
    "difficulty": "Medium",
    "question": "How does Copilot help increase developer productivity?",
    "options": [
      "By automating repetitive coding tasks and accelerating prototyping",
      "By managing payroll and HR systems for the organization",
      "By eliminating the need for IDEs and tooling entirely",
      "By automatically generating strategic business plans"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot improves <strong>developer productivity</strong> by <strong>automating repetitive coding tasks</strong>, generating boilerplate, scaffolding tests, and helping with quick <strong>prototyping</strong>. It accelerates common tasks like setting up APIs or wiring routine logic, freeing developers to focus on architecture, design, and higher-value work. It does <strong>not</strong> manage payroll, replace IDEs, or create business plans.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Productivity gains come from <strong>reducing routine work</strong>, not skipping <strong>tests, reviews, or governance</strong>, your usual quality gates still apply.</div><ul class=\"exp-tips-list\"><li>Use Copilot for <strong>boilerplate, scaffolding, and mundane code</strong>, and focus your time on core logic and design decisions.</li><li>Keep Copilot-driven changes <strong>small and testable</strong>, and run automated tests frequently.</li><li>Treat Copilot suggestions as <strong>drafts</strong> that you review, refactor, and integrate into your normal workflow.</li></ul>",
    "reference": "GitHub Copilot features • Introduction to GitHub Copilot (Practice Test 06 #173)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q174",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "unfamiliar APIs",
    "difficulty": "Medium",
    "question": "What can developers use Copilot for when working with unfamiliar APIs?",
    "options": [
      "Generate example code and speed up learning",
      "Automatically produce complete, authoritative documentation for the entire API",
      "Remove or uninstall APIs from existing projects",
      "Handle licensing or contractual agreements for API usage"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>When working with <strong>unfamiliar APIs</strong>, developers can use Copilot especially <strong>Copilot Chat</strong> to <strong>generate example code</strong>, explore usage patterns, and get explanations of parameters, responses, and error handling. This significantly <strong>speeds up learning</strong> and experimentation, but must be validated against the API’s official documentation and real-world testing.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot helps you <strong>learn and experiment</strong> with unfamiliar APIs; it does <strong>not</strong> automatically create official documentation or handle licensing for you.</div><ul class=\"exp-tips-list\"><li>Ask Copilot to <strong>“show example usage of \\&lt;API\\&gt; in \\&lt;language/framework\\&gt;”</strong> and iterate with follow-up questions.</li><li>Include <strong>version info</strong> and <strong>constraints/allowed endpoints</strong> in prompts to reduce hallucinations.</li><li>Cross-check Copilot’s examples with the <strong>vendor’s official docs and samples</strong> before using them in production code.</li></ul>",
    "reference": "GitHub Copilot Chat • Using GitHub Copilot to explore a codebase (Practice Test 06 #174)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q175",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "validate Copilot’s output",
    "difficulty": "Medium",
    "question": "Why is it important to validate Copilot’s output for compliance?",
    "options": [
      "To ensure code meets organizational and legal requirements",
      "Because Copilot guarantees that all generated code is fully compliant by default",
      "To eliminate the need for testing frameworks and quality checks",
      "To stop GitHub from training its models on any of your code"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>It is important to <strong>validate Copilot’s output</strong> because <strong>compliance and governance responsibilities remain with your organization</strong>, not with Copilot. Validation ensures that generated code aligns with your <strong>security, licensing, regulatory, and internal policy</strong> requirements. Copilot does not guarantee compliance or replace your existing controls like code review, testing, or license scanning.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot assists with generation but does <strong>not certify compliance</strong>, your organization must validate outputs through its own <strong>policy, review, and testing processes</strong>.</div><ul class=\"exp-tips-list\"><li>Configure <strong>code referencing</strong>, duplication filters, and content exclusion to align Copilot behavior with your policies, but still <strong>review outputs</strong> for compliance.</li><li>Keep <strong>branch protections, required reviews, security scans, and license checks</strong> in your CI/CD pipeline.</li><li>Train developers to treat Copilot suggestions as <strong>proposals</strong> that must pass the same governance checks as any other code.</li></ul>",
    "reference": "GitHub Copilot policies and responsible use • How GitHub Copilot handles data • Responsible AI with GitHub Copilot (Practice Test 06 #175)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q176",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "infer and generate boilerplate code",
    "difficulty": "Medium",
    "question": "How can Copilot help developers write repetitive boilerplate code?",
    "options": [
      "By automatically generating common patterns and structures",
      "By manually copying boilerplate from documentation into the codebase",
      "By outsourcing repetitive coding tasks to external developers",
      "By skipping the need to write any repetitive code at all"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can <strong>infer and generate boilerplate code</strong> such as constructors, handlers, configuration objects, and simple DTOs based on surrounding context and brief natural-language comments. This reduces the time spent on repetitive setup, while still following patterns that are idiomatic to your codebase or ecosystem. Developers remain responsible for reviewing and adapting this boilerplate before committing.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot is best at <strong>accelerating routine work</strong>, not guaranteeing correctness. Never paste unreviewed boilerplate into production use linters, tests, and code review to validate what it generates.</div><ul class=\"exp-tips-list\"><li>Use a short comment describing <strong>intent, inputs, outputs, and errors</strong> so Copilot can propose the right shape of boilerplate.</li><li>Ask for <strong>minimal, idiomatic examples</strong> rather than large blocks to keep generated code focused and readable.</li><li>Always <strong>compile, run, and test</strong> after accepting boilerplate; treat Copilot’s output as a draft that needs verification.</li></ul>",
    "reference": "Best practices for GitHub Copilot • Getting code suggestions in your IDE • What is GitHub Copilot? (Practice Test 06 #176)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q177",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Capabilities & Workflow",
    "difficulty": "Medium",
    "question": "How does Copilot assist with learning new frameworks or languages?",
    "options": [
      "By providing fully curated tutorials and long-form documentation for every framework",
      "By generating code snippets and examples in real time",
      "By automatically installing and configuring all required dependencies",
      "By blocking unsupported frameworks so you cannot use them"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot assists with learning new languages and frameworks by <strong>generating context-aware code snippets and examples</strong> directly in your editor or via Chat. It can show how to use APIs, follow idiomatic patterns, and respond to natural-language questions with runnable fragments, letting you learn by iterating on real code instead of only reading documentation.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot speeds up <strong>learning and experimentation</strong>, but it does not replace official docs treat generated examples as <strong>starting points</strong>, not authoritative guidance.</div><ul class=\"exp-tips-list\"><li>Include the <strong>language, framework, and version</strong> in your prompt to avoid outdated or deprecated APIs.</li><li>Ask Copilot to include <strong>error handling and simple tests</strong> so that edge cases and failure modes are visible.</li><li>Always <strong>validate examples</strong> against the framework’s <strong>official documentation</strong> and your team’s coding standards before adopting patterns.</li></ul>",
    "reference": "GitHub Copilot Chat • Best practices for GitHub Copilot (Practice Test 06 #177)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q178",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "scaffolding unit tests",
    "difficulty": "Hard",
    "question": "Which scenario demonstrates Copilot helping with testing?",
    "options": [
      "Copilot generates boilerplate unit tests from function definitions or selected code",
      "Copilot deploys application code straight to production environments",
      "Copilot replaces manual QA by executing exploratory tests on its own",
      "Copilot reviews legal contracts for licensing and compliance"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Copilot helps with testing by <strong>scaffolding unit tests</strong> based on a function’s signature, selected code, or a natural-language test description. It can suggest test methods, inputs, and basic assertions, allowing developers to focus on refining logic and adding coverage rather than writing every test from scratch.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot can <strong>speed up test creation</strong>, but you must still review generated tests and integrate them into your <strong>CI and quality gates</strong> to ensure meaningful coverage.</div><ul class=\"exp-tips-list\"><li>Highlight the target function or file and specify the <strong>test framework</strong> (for example, JUnit, pytest, xUnit) in your prompt.</li><li>Ask explicitly for <strong>edge cases, negative scenarios, and boundary conditions</strong> instead of only happy-path tests.</li><li>Keep generated tests <strong>small and focused</strong>, then run them in your normal test runner as part of the red–green–refactor loop.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Chat with GitHub Copilot in your IDE (Practice Test 06 #178)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q179",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "AI pair programmer",
    "difficulty": "Hard",
    "question": "Which of the following is NOT a Copilot developer use case?",
    "options": [
      "Generating code snippets and helper functions in your editor",
      "Writing inline documentation comments and basic explanations for code",
      "Producing marketing slogans and non-technical advertising copy",
      "Assisting with unit tests and simple test scaffolds"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot is positioned as an <strong>AI pair programmer</strong> aimed at <strong>software development workflows</strong> writing and refactoring code, assisting with documentation comments, and helping with tests. Using Copilot to create <strong>marketing slogans or non-technical advertising content</strong> is outside the intended scope for developer-focused Copilot scenarios.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Keep your prompts <strong>development-focused</strong>. Off-scope requests (like marketing copy) tend to produce weaker results and are not part of the intended Copilot exam use cases.</div><ul class=\"exp-tips-list\"><li>Aim Copilot at <strong>code, docs, tests, reviews, and PR workflows</strong>, where it has the most context and value.</li><li>Use <strong>Chat</strong> for explanations, refactors, and design help; use <strong>inline suggestions</strong> for snippets and boilerplate.</li><li>Avoid mixing non-technical or marketing tasks into exam scenarios they are usually distractors.</li></ul>",
    "reference": "What is GitHub Copilot? • Best practices for GitHub Copilot (Practice Test 06 #179)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q180",
    "practiceSet": "Practice Test 06",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Unit Testing & Quality",
    "difficulty": "Medium",
    "question": "Which of the following is a limitation of using Copilot for testing?",
    "options": [
      "Copilot cannot generate any unit test or test-related code at all",
      "Generated tests may require developer review and validation",
      "Copilot always produces perfectly correct tests with complete coverage",
      "Copilot can only write documentation and is unable to assist with tests"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>A key limitation of using Copilot for testing is that <strong>generated tests still require human review and validation</strong>. Copilot can scaffold tests and suggest assertions, but it does not guarantee logical correctness, edge-case coverage, or alignment with organizational standards. Developers must refine these tests, measure coverage, and ensure they meaningfully validate behavior.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot-generated tests are <strong>assistance, not a guarantee</strong> they should pass through the same <strong>reviews, coverage checks, and quality gates</strong> as any other test code.</div><ul class=\"exp-tips-list\"><li>Add or adjust <strong>assertions, fixtures, and test data</strong> so they reflect real business behavior and edge cases.</li><li>Track <strong>coverage and test quality</strong> (for example, mutation testing) in your CI pipeline to avoid a false sense of safety.</li><li>Use code review to spot <strong>weak or superficial tests</strong> that might appear correct but do not really exercise logic.</li></ul>",
    "reference": "Best practices for GitHub Copilot • Writing tests with GitHub Copilot (Practice Test 06 #180)",
    "communityStats": "Verified • Practice Test 06"
  },
  {
    "id": "ELM-Q181",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "test-driven development (TDD)",
    "difficulty": "Medium",
    "question": "How does Copilot help in test-driven development (TDD)?",
    "options": [
      "By generating test templates and stubs before the implementation code is written",
      "By eliminating the need to write or run tests altogether",
      "By deploying unfinished features directly to production environments",
      "By authoring business documentation instead of tests"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>In <strong>test-driven development (TDD)</strong>, you write tests first, then implement code to make them pass. Copilot can help by <strong>drafting test templates and stubs ahead of the implementation</strong>, based on a natural-language description of the desired behavior or on a partial interface. This supports the <strong>red–green–refactor</strong> loop by speeding up the creation of initial failing tests.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot can accelerate TDD by scaffolding tests, but <strong>you</strong> decide the behavior and assertions TDD’s value still depends on <strong>clear intent and tight feedback loops</strong>.</div><ul class=\"exp-tips-list\"><li>Express <strong>acceptance criteria</strong> in your prompt (for example, Given/When/Then) and specify the <strong>test framework</strong> you’re using.</li><li>Start with <strong>small, focused tests</strong> that initially fail, then evolve both tests and implementation as you iterate.</li><li>After tests pass, refactor both code and tests while keeping the test suite green.</li></ul>",
    "reference": "GitHub Copilot Chat • Prompt engineering for GitHub Copilot Chat (Practice Test 07 #181)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q182",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Unit Testing & Quality",
    "difficulty": "Medium",
    "question": "How does Copilot improve developer productivity in testing?",
    "options": [
      "By suggesting boilerplate test structures, fixtures, and assertion scaffolds quickly",
      "By removing the need to create or run any tests at all",
      "By guaranteeing that all tests always pass without failures",
      "By automatically deploying test results and code changes to production"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Copilot improves productivity in testing by <strong>quickly suggesting boilerplate test structures</strong> including test methods, setup/teardown, fixtures, and initial assertions. This allows developers to focus more on meaningful test scenarios and edge cases instead of hand-writing repetitive scaffolding.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot speeds up <strong>test scaffolding</strong>, but you must still enforce <strong>coverage thresholds, code review, and CI checks</strong> to maintain test quality.</div><ul class=\"exp-tips-list\"><li>Ask Copilot for <strong>table-driven or parameterized tests</strong> to cover multiple input/output combinations efficiently.</li><li>Have Copilot generate <strong>mocks and stubs</strong> explicitly to isolate units under test from heavy or external dependencies.</li><li>Keep test-related commits <strong>small and focused</strong> to make pull request reviews easier and more effective.</li></ul>",
    "reference": "Best practices for GitHub Copilot • Writing tests with GitHub Copilot (Practice Test 07 #182)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q183",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "quickly prototype ideas",
    "difficulty": "Hard",
    "question": "Which scenario shows Copilot helping developers quickly prototype ideas?",
    "options": [
      "Generating quick code drafts for new features or experiments",
      "Running payroll operations and financial processing",
      "Writing business contracts and legal agreements",
      "Performing manual QA testing in staging environments"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Copilot helps developers <strong>quickly prototype ideas</strong> by turning high-level descriptions into <strong>small, runnable code drafts</strong> for example, simple routes, handlers, UI components, or scripts. This lets teams explore design options and validate feasibility more quickly before investing in full production-quality implementations.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat Copilot-generated prototypes as <strong>exploratory drafts</strong>, not production-ready code harden them with tests, security checks, and review before merging.</div><ul class=\"exp-tips-list\"><li>Constrain your prompt with the desired <strong>runtime, dependencies, and I/O boundaries</strong> (for example, “single-file Node script using fetch”).</li><li>Ask for <strong>single-file prototypes</strong> to keep the generated code simple and easy to iterate on or discard.</li><li>When a prototype proves useful, follow up with <strong>tests, refactoring, and security reviews</strong> before integrating it into production code.</li></ul>",
    "reference": "Using GitHub Copilot to explore projects • Best practices for GitHub Copilot (Practice Test 07 #183)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q184",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "writing unit test templates and stubs",
    "difficulty": "Medium",
    "question": "Which of the following demonstrates Copilot’s role in boosting developer productivity for testing?",
    "options": [
      "Writing unit test templates",
      "Drafting business proposals and product strategy documents",
      "Running HR payroll and back-office operations",
      "Designing marketing ads and campaign slogans"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Copilot boosts productivity in testing by <strong>writing unit test templates and stubs</strong> based on surrounding code, function signatures, or natural-language prompts. It can propose test method names, inputs, and basic assertions, reducing the manual effort needed to set up tests. Non-technical tasks like business proposals, HR, or marketing are outside Copilot’s role in this context.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot accelerates creation of <strong>test scaffolds</strong>, but you still own correctness and coverage use linters, CI, and code review to validate test templates before relying on them.</div><ul class=\"exp-tips-list\"><li>Use prompts that include the <strong>testing framework</strong> (for example, xUnit, NUnit, MSTest, Jest, pytest) and the <strong>target function or selection</strong>.</li><li>Ask explicitly for <strong>edge cases</strong> and <strong>negative paths</strong>, not just happy-path tests.</li><li>Treat generated tests as <strong>drafts</strong>: refine assertions, fixtures, and data, then run them with your normal test runner or CI pipeline.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Test with GitHub Copilot in Visual Studio Code • Prompt engineering for GitHub Copilot Chat (Practice Test 07 #184)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q185",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "unit tests",
    "difficulty": "Medium",
    "question": "Which kinds of tests can Copilot generate or scaffold?",
    "options": [
      "Only end-to-end tests for full production environments",
      "Only performance and load tests for benchmarking",
      "Unit tests and integration test scaffolding",
      "Legal compliance tests and regulatory assessments"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can generate <strong>unit tests</strong> and provide <strong>scaffolding for integration tests</strong>, including setup/teardown, fixtures, and initial assertions, based on your code and prompts. It does not specialize in end-to-end automation, performance testing, or legal compliance testing; those areas depend on your existing tools and processes.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot is focused on <strong>generating test code</strong> especially unit and integration tests while your existing toolchain remains responsible for <strong>executing, measuring, and enforcing</strong> test quality.</div><ul class=\"exp-tips-list\"><li>Specify the <strong>test framework and runtime</strong> in your prompt (for example, “Write xUnit unit tests for this C# method” or “Jest tests for this React component”).</li><li>Ask for <strong>parameterized or table-driven tests</strong> to cover multiple input/output combinations efficiently.</li><li>Keep integration test scaffolds <strong>minimal and focused</strong>, and wire them to real dependencies or test doubles via your normal CI or local runs.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Test with GitHub Copilot • Generate unit tests (prompt files) (Practice Test 07 #185)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q186",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "after",
    "difficulty": "Medium",
    "question": "What should developers do after Copilot generates test cases?",
    "options": [
      "Deploy the generated tests directly to production without any review",
      "Validate and refine the generated tests",
      "Assume that Copilot has achieved 100% functional and edge-case coverage",
      "Ignore the generated tests entirely and always rewrite them from scratch"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>After Copilot generates test cases, developers should <strong>validate and refine</strong> them. This includes checking that assertions are meaningful, naming and structure follow project conventions, adding missing edge cases, and measuring coverage. Copilot’s tests are <strong>starting points</strong>, not guarantees of correctness or completeness.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot accelerates test authoring, but it does <strong>not certify correctness</strong> apply your normal <strong>review, coverage, and security gates</strong> before relying on its tests.</div><ul class=\"exp-tips-list\"><li>Confirm that generated tests follow your <strong>naming, folder, and framework</strong> conventions.</li><li>Add <strong>boundary, negative, and error-handling</strong> tests where Copilot’s output is too happy-path oriented.</li><li>Run tests locally and in CI and use failures or coverage gaps to iteratively improve the suite.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Best practices for GitHub Copilot • Chat with GitHub Copilot in your IDE (Practice Test 07 #186)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q187",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "generating test templates",
    "difficulty": "Hard",
    "question": "Which of the following is NOT a valid way Copilot helps with testing?",
    "options": [
      "Generating test templates and boilerplate test methods",
      "Suggesting assertions and example inputs for tests",
      "Running test frameworks automatically and reporting pass/fail status",
      "Assisting in TDD by helping you write tests before implementation"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot assists with testing by <strong>generating test templates</strong>, suggesting <strong>assertions</strong>, and supporting <strong>TDD</strong> workflows through test-first prompts. It does <strong>not</strong> run test frameworks or execute test suites; those responsibilities remain with your IDE, CLI, or CI system.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Keep a clear separation of concerns: <strong>Copilot writes and updates test code</strong>, while your <strong>test runners and CI</strong> execute tests and enforce quality gates.</div><ul class=\"exp-tips-list\"><li>Use your <strong>IDE’s test explorer or CLI</strong> (for example, <code>dotnet test</code>, <code>npm test</code>, <code>pytest</code>) to execute and debug tests.</li><li>When tests fail, share the <strong>failing test and error output</strong> with Copilot Chat to request fix suggestions, then review and apply them.</li><li>Keep test-related commits <strong>small and focused</strong> to ease troubleshooting and pull request review.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Test with GitHub Copilot • Getting code suggestions in your IDE (Practice Test 07 #187)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q188",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Copilot Chat",
    "difficulty": "Medium",
    "question": "How can Copilot help speed up debugging?",
    "options": [
      "By rewriting entire projects automatically without developer input",
      "By suggesting potential fixes or alternative implementations",
      "By replacing QA teams and eliminating the need for testing",
      "By automatically executing all test suites and deployment pipelines"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can speed up debugging by using <strong>Copilot Chat</strong> to analyze error messages, stack traces, and problematic code, then suggesting <strong>potential fixes or alternative implementations</strong>. This reduces trial-and-error and gives you concrete options to explore. You still remain responsible for running tests and validating behavior.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot suggests <strong>plausible fixes</strong>, not guaranteed ones always run your <strong>tests, linters, and code review</strong> before merging changes.</div><ul class=\"exp-tips-list\"><li>Share the <strong>failing code snippet plus the exact error message or stack trace</strong> with Copilot Chat and ask why it is happening and how to fix it.</li><li>Ask for <strong>minimal, patch-style changes</strong> so you can review and apply fixes safely.</li><li>Follow up with prompts like <strong>“Explain the risk or side effects of this change”</strong> to identify potential regressions.</li></ul>",
    "reference": "Chat with GitHub Copilot in your IDE • GitHub Copilot tutorial: build, test, review, and ship code faster • Best practices for GitHub Copilot (Practice Test 07 #188)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q189",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "secure coding practices",
    "difficulty": "Medium",
    "question": "What is an example of Copilot supporting secure coding practices?",
    "options": [
      "Suggesting hard-coded passwords, API keys, or secrets directly in source",
      "Generating code that follows best practices like input validation",
      "Writing vague, incomplete, or ambiguous code with no validation",
      "Bypassing established security libraries and controls"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can support <strong>secure coding practices</strong> when you prompt it to include patterns such as <strong>input validation, error handling, and safe secret management</strong>. You can, for example, ask it to validate incoming data, use allowlists, and read secrets from environment variables or secret stores, rather than hard-coding them.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Security posture is <strong>promptable but not automatic</strong> make non-negotiable security requirements explicit and verify them during <strong>review and testing</strong>.</div><ul class=\"exp-tips-list\"><li>Explicitly state <strong>security constraints</strong> in your prompts (for example, “no hard-coded secrets; use environment variables or a secret manager”).</li><li>Ask for <strong>input validation</strong> (length checks, type checks, allowlists) and clear <strong>failure behavior</strong> for invalid input.</li><li>Require <strong>redacted logging</strong> by specifying “no tokens or PII in logs” when asking for error handling and diagnostics.</li></ul>",
    "reference": "Prompt engineering for GitHub Copilot Chat • Best practices for GitHub Copilot • Prompt Engineering with GitHub Copilot and JavaScript (Practice Test 07 #189)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q190",
    "practiceSet": "Practice Test 07",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "workspace context",
    "difficulty": "Medium",
    "question": "How can Copilot support productivity in large projects?",
    "options": [
      "By automatically breaking down all large tasks into perfect sub-tasks with no input",
      "By generating code suggestions across multiple files using workspace context",
      "By running full project deployments and infrastructure changes",
      "By replacing all human developers on the project"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>On large projects, Copilot uses <strong>workspace context</strong> including open files, symbols, and comments to generate <strong>coherent suggestions across multiple files</strong>. It can reference related modules, reuse existing types and helpers, and keep you in flow as you work across different parts of the codebase.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Even in large projects, keep Copilot-driven changes <strong>scoped and test-backed</strong> multi-file suggestions should still pass your <strong>tests and code review</strong> before merging.</div><ul class=\"exp-tips-list\"><li>Provide <strong>file or selection context</strong> and reference related modules, classes, or functions by name so Copilot can connect the dots.</li><li>Ask Copilot for <strong>small, reviewable patches</strong> rather than large, sweeping changes to keep diffs easy to understand.</li><li>Use Copilot Chat to generate <strong>tests</strong> for the areas you are editing, especially when touching shared APIs.</li></ul>",
    "reference": "Getting code suggestions in your IDE • GitHub Copilot tutorial: build, test, review, and ship code faster (Practice Test 07 #190)",
    "communityStats": "Verified • Practice Test 07"
  },
  {
    "id": "ELM-Q211",
    "practiceSet": "Practice Test 08",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Agent Mode",
    "difficulty": "Medium",
    "question": "What is a key difference between Copilot Agent Mode and standard Copilot Chat?",
    "options": [
      "Standard Chat can only answer questions, while Agent Mode is limited to viewing logs and cannot edit code or run commands",
      "Agent Mode can autonomously perform multi-step tasks (edit files, run commands, open PRs) based on a high-level goal",
      "Agent Mode is restricted to Q&A and cannot change files or execute any tools",
      "Agent Mode and standard Chat are identical in capability and differ only in UI"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Standard Copilot Chat focuses on <strong>conversational help</strong> explaining code, answering questions, and suggesting snippets while <strong>Agent Mode / the coding agent</strong> can take a <strong>high-level task</strong> and autonomously plan and execute <strong>multi-step workflows</strong>. These workflows can include editing multiple files, running tools or commands, and preparing a <strong>pull request</strong> for you to review, all within your existing repository permissions and policies.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When you see “<strong>multi-step, edit files, run commands, open a PR</strong>” in a scenario, it is pointing to <strong>Agent Mode / coding agent</strong>, not basic Copilot Chat.</div><ul class=\"exp-tips-list\"><li>Use standard Chat when you need explanations, quick examples, or small edits scoped to what is visible in the editor.</li><li>Use Agent Mode when the task involves multiple coordinated steps across files and tools, such as updating APIs, tests, and build scripts together.</li><li>Always review the agent’s changes and pull requests branch protections, required reviews, and CI checks still apply.</li></ul>",
    "reference": "GitHub Copilot features – Agent mode • About GitHub Copilot coding agent • Build applications with GitHub Copilot agent mode (Practice Test 08 #211)",
    "communityStats": "Verified • Practice Test 08"
  },
  {
    "id": "ELM-Q212",
    "practiceSet": "Practice Test 08",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "best prompt",
    "difficulty": "Hard",
    "question": "Which is the best prompt to give Copilot Agent Mode when building a new feature?",
    "options": [
      "“Fix everything in this repository and change whatever you think is necessary across all services.”",
      "“Implement a new /reports endpoint in this service that returns JSON summaries; update routing, handlers, and add tests. Keep existing APIs unchanged.”",
      "“Write some code for me.”",
      "“Refactor something somewhere in the codebase to make it better.”"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Agent Mode works best with a <strong>high-signal, well-scoped prompt</strong> that describes the feature, its scope, and any constraints. Asking for a <code>/reports</code> endpoint, specifying JSON summaries, naming the areas to update (routing, handlers, tests), and requiring that existing APIs remain unchanged gives the agent enough structure to plan a coherent set of edits. Vague prompts like “fix everything” or “write some code” are far more likely to produce noisy, hard-to-review changes.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Treat Agent Mode prompts like <strong>ticket descriptions</strong>: clear feature, clear scope, explicit constraints, and acceptance criteria including tests and PR output.</div><ul class=\"exp-tips-list\"><li>Include <strong>goal, scope, and constraints</strong> in your Agent Mode prompt: what to build, where to build it, and what must stay stable.</li><li>Mention <strong>tests explicitly</strong> for example, “add or update tests” to make them part of the agent’s plan, not an afterthought.</li><li>Avoid unbounded repo-wide prompts; smaller, well-defined tasks produce cleaner diffs and safer PRs.</li></ul>",
    "reference": "Best practices for using GitHub Copilot to work on tasks • GitHub Copilot features – Agent mode • Build applications with GitHub Copilot agent mode (Practice Test 08 #212)",
    "communityStats": "Verified • Practice Test 08"
  },
  {
    "id": "ELM-Q213",
    "practiceSet": "Practice Test 08",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "TDD-style workflow",
    "difficulty": "Medium",
    "question": "In a TDD-style workflow using Copilot Agent Mode, what is an appropriate sequence?",
    "options": [
      "Write implementation code first, let Agent Mode delete or skip any failing tests, then deploy if the build is green",
      "Use Chat or Agent Mode to scaffold failing tests, then have Agent Mode implement the code to satisfy them, and finally review and refactor with tests passing",
      "Ask Agent Mode to generate both code and tests in one pass and skip manual review as long as tests compile",
      "Turn tests off while Agent Mode works, then enable them again only in production"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>In a TDD-style workflow, you still follow <strong>red–green–refactor</strong>: write tests first (red), implement code to make them pass (green), then refactor with tests as your safety net. Copilot Chat or Agent Mode can help <strong>scaffold tests</strong> and <strong>implement code</strong>, but you remain in control of the sequence, run the tests yourself, and review the resulting changes before merging.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot can <strong>accelerate</strong> TDD but never replaces it: tests still come first, and you still own review, refactoring, and final approval.</div><ul class=\"exp-tips-list\"><li>Start by asking Copilot to generate or refine <strong>tests that initially fail</strong>, validating your understanding of the desired behavior.</li><li>Have Agent Mode implement or adjust code until the tests pass, then refactor while keeping the suite green.</li><li>Keep tasks small and focused so it is obvious which tests correspond to which changes, making reviews and debugging easier.</li></ul>",
    "reference": "Develop unit tests using GitHub Copilot tools • GitHub Copilot features – Agent mode (Practice Test 08 #213)",
    "communityStats": "Verified • Practice Test 08"
  },
  {
    "id": "ELM-Q214",
    "practiceSet": "Practice Test 08",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "best fits",
    "difficulty": "Hard",
    "question": "Which scenario best fits using Copilot Agent Mode instead of a simple edit or inline suggestion?",
    "options": [
      "Renaming a single local variable inside one function in a single file",
      "Correcting a spelling mistake in a comment that appears in one file",
      "Updating a feature that spans multiple files (API contract, data model, and tests), and adjusting a CI script to run new tests as part of the same change",
      "Writing a short, one-line SQL query for a quick check in a scratch file"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Agent Mode is designed for <strong>cross-cutting, multi-step tasks</strong> that touch several parts of your system such as updating an API contract, corresponding data models, related tests, and the CI configuration needed to run those tests together. For small localized edits like a variable rename, typo fix, or one-line query, inline suggestions or simple edits are faster, safer, and more appropriate.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> A good mental shortcut: if the task sounds like a <strong>mini-project</strong> across code, tests, and CI, think <strong>Agent Mode</strong>; if it is a small local tweak, stick with inline or simple edits.</div><ul class=\"exp-tips-list\"><li>Use Agent Mode when changes span <strong>multiple files or layers</strong> (API endpoints, domain models, tests, CI or tooling) and must remain consistent.</li><li>Prefer inline suggestions or Edit mode for <strong>tiny, local changes</strong> where a full autonomous workflow would be unnecessary overhead.</li><li>Keep Agent Mode tasks scoped so the resulting pull requests are understandable and reviewable in a single sitting.</li></ul>",
    "reference": "GitHub Copilot features – Agent mode (Practice Test 08 #214)",
    "communityStats": "Verified • Practice Test 08"
  },
  {
    "id": "ELM-Q247",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot coding agent",
    "difficulty": "Medium",
    "question": "How does Copilot coding agent typically operate on a task assigned from GitHub.com?",
    "options": [
      "It edits files directly and permanently in your local IDE without using branches or pull requests",
      "It connects to a self-hosted GitHub Enterprise Server (GHES) instance and runs entirely on-premises",
      "It initializes a cloud dev environment (GitHub Actions–powered), makes changes in a branch, and drafts a pull request for review",
      "It automatically merges its changes to the default branch as soon as tests pass, bypassing normal review rules"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot coding agent runs in an <strong>ephemeral cloud development environment</strong> backed by <strong>GitHub Actions</strong>, where it clones the repo, works on a <strong>separate branch</strong>, and maintains a <strong>draft pull request</strong> for you to review. It does not run on GHES, does not make direct local edits, and cannot auto-merge; your existing <strong>branch protections, reviews, and status checks</strong> still apply.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Coding agent is <strong>PR-centric</strong>: it works in a <strong>GitHub Actions environment</strong>, pushes to its own branch, and opens a <strong>draft PR</strong>. It never bypasses GitHub’s normal governance (branch protections, reviews, workflows).</div><ul class=\"exp-tips-list\"><li>Think of coding agent as a <strong>GitHub Actions–hosted teammate</strong> that always works via branches and PRs.</li><li>Use it from issues or pull requests when you want <strong>“PR-first” automation</strong> rather than local edits.</li><li>Treat its PRs as <strong>draft contributions</strong> that still need human review and CI.</li></ul>",
    "reference": "GitHub Copilot coding agent • About GitHub Copilot coding agent • GitHub Copilot coding agent 101 (Practice Test 09 #247)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q248",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "developers/teams",
    "difficulty": "Hard",
    "question": "Which responsibilities remain with developers/teams when using Copilot coding agent? (Choose all that apply.)",
    "options": [
      "Reviewing and approving the pull request before merge",
      "Ensuring tests, linters, and security scans pass for the changes",
      "Allowing the agent to auto-merge its pull requests directly into production branches as long as tests pass",
      "Defining safe, well-scoped tasks and issues for the agent to work on"
    ],
    "correctAnswer": [
      0,
      1,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>Copilot coding agent is an <strong>assistive contributor</strong>, not an autonomous release system. Teams still own the work: they must <strong>scope issues clearly</strong>, <strong>review agent-created PRs</strong>, and ensure <strong>tests, linters, security checks, and policies</strong> all pass before merging. The agent cannot approve or merge its own PRs and is treated much like an external contributor.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Coding agent can <strong>propose changes</strong> but cannot approve or merge them; <strong>independent human review and CI</strong> remain mandatory safeguards in both regulated and non-regulated environments.</div><ul class=\"exp-tips-list\"><li>Look for words like <strong>“review,” “CI checks,” “team responsibility”</strong> these are always human roles.</li><li>Keep <strong>branch protections, required reviews, and status checks</strong> enabled for agent-created PRs.</li><li>Write issues with clear <strong>intent, constraints, and acceptance criteria</strong> so the agent doesn’t have to guess.</li></ul>",
    "reference": "About GitHub Copilot coding agent • Piloting GitHub Copilot coding agent in your organization • Leveling up code reviews and pull requests with Copilot (Practice Test 09 #248)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q249",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "environment",
    "difficulty": "Medium",
    "question": "How do you customize the environment that Copilot coding agent uses when working on a repository?",
    "options": [
      "By editing a personal `.copilot-env.json` file in your local home directory, which the agent automatically syncs and executes in the cloud",
      "By updating your local dev container configuration and assuming the agent will mirror that environment without any repository-side config",
      "By adding a `copilot-setup-steps.yaml` file that declares setup steps (tools, commands, environment) for the agent’s cloud environment",
      "By setting environment variables only in the GitHub UI and ignoring any workflow files in the repository"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>To make coding agent runs <strong>reliable and fast</strong>, you define setup instructions in a dedicated <strong><code>copilot-setup-steps</code> workflow</strong> (for example, <code>.github/workflows/copilot-setup-steps.yml</code>) that installs tools, dependencies, and configuration in the agent’s <strong>GitHub Actions–powered environment</strong> before it starts modifying code. Local dev containers and dotfiles are <strong>not</strong> automatically reused by the agent.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Coding agent’s environment is <strong>ephemeral and separate</strong> from your local machine configure it explicitly with <code>copilot-setup-steps</code> so tests and builds behave consistently on every run.</div><ul class=\"exp-tips-list\"><li>Use <code>copilot-setup-steps</code> to install <strong>languages, package managers, build tools, and test dependencies</strong> needed for your repo.</li><li>Keep the setup <strong>minimal but sufficient</strong> to run builds, tests, and linters efficiently.</li><li>Store secrets as <strong>GitHub Actions secrets/variables</strong>, not directly in the workflow file.</li></ul>",
    "reference": "Customizing the development environment for GitHub Copilot coding agent • Best practices for using GitHub Copilot to work on tasks • Copilot coding agent custom setup steps (Practice Test 09 #249)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q251",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "best suited",
    "difficulty": "Medium",
    "question": "Which task is best suited for GitHub Copilot coding agent rather than being handled entirely by a human developer?",
    "options": [
      "Designing a new cross-team architecture that spans several organizations and requires months of stakeholder alignment",
      "Leading an incident call to triage an active production outage and manually applying hotfixes in production",
      "Implementing a backlog item to add pagination to an existing list view, updating the API, UI, and tests, and opening a PR for review",
      "Running a brown-bag training session to teach new hires how the legacy monolith works in detail"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub positions Copilot coding agent for <strong>incremental, code-centric tasks</strong> such as implementing modest new features, fixing bugs, improving test coverage, updating documentation, and addressing technical debt, all within a <strong>branch + tests + PR</strong> workflow. Complex, broad, multi-month architecture decisions, live incident response, or primarily human communication/teaching work are all better suited to humans, not the coding agent.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> If a task looks like a <strong>normal, testable backlog item</strong> that results in a PR, it’s a strong candidate for <strong>Copilot coding agent</strong>. If it looks like <strong>strategy, incident management, or training</strong>, keep it human-led.</div><ul class=\"exp-tips-list\"><li>Think “<strong>incremental feature or bugfix with tests and a PR</strong>” as the agent’s sweet spot.</li><li>Keep <strong>mission-critical, strategic, or strongly human-centred work</strong> (architecture, training, incident command) human-owned.</li><li>Use the agent to clear <strong>backlog items</strong> that are well-scoped but time-consuming.</li></ul>",
    "reference": "About GitHub Copilot coding agent • Best practices for using GitHub Copilot to work on tasks • GitHub Copilot coding agent 101: Getting started with agentic workflows on GitHub (Practice Test 09 #251)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q252",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "GitHub Copilot coding agent",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot coding agent execute builds and tests for a task it’s working on?",
    "options": [
      "It runs directly in your IDE, reusing your local tools and terminal session, and never uses GitHub Actions",
      "It runs only on GitHub Enterprise Server (GHES), inside runners that you manage entirely on-premises",
      "It uses an ephemeral development environment backed by GitHub Actions runners, where it can clone the repo, make changes, and run tests and linters before updating a PR",
      "It edits files in your default branch on GitHub.com but cannot run any builds, tests, or other commands"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>While working on a task, Copilot coding agent has access to its own <strong>ephemeral development environment powered by GitHub Actions</strong>. In that environment, it can <strong>explore your code, make changes, build/compile, and run tests and linters</strong>, then push commits to a branch and open or update a pull request. You can customize this environment (for example, pre-install tools or use larger or ARC-managed runners) via a <code>copilot-setup-steps.yml</code> workflow in your repository.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For Copilot coding agent questions, phrases like <strong>“ephemeral development environment”</strong> or <strong>“powered by GitHub Actions”</strong> plus <strong>tests/linters + PR</strong> are strong signals you’re looking at the <strong>coding agent execution model</strong>.</div><ul class=\"exp-tips-list\"><li>Associate <strong>“ephemeral dev environment + GitHub Actions runners + branch + PR”</strong> with coding agent.</li><li>Use <code>copilot-setup-steps.yml</code> to make builds/tests <strong>fast and reliable</strong> for the agent.</li><li>Remember: coding agent does <strong>not</strong> run purely in your IDE and does <strong>not</strong> bypass branch protections.</li></ul>",
    "reference": "About GitHub Copilot coding agent • Customizing the development environment for GitHub Copilot coding agent • Copilot coding agent now supports self-hosted runners (Practice Test 09 #252)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q253",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "who can use GitHub Copilot coding agent",
    "difficulty": "Medium",
    "question": "Which statement correctly describes who can use GitHub Copilot coding agent?",
    "options": [
      "Coding agent is available only with Copilot Enterprise; Pro, Pro+, Business, and Free users cannot use it",
      "Coding agent is available on all Copilot plans, including Copilot Free",
      "Coding agent is available with Copilot Pro, Copilot Pro+, Copilot Business, and Copilot Enterprise",
      "Coding agent is available only with Copilot Business and Enterprise, and not with any individual plans"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s “Who can use this feature?” sections for coding agent state that <strong>Copilot coding agent is available with Copilot Pro, Copilot Pro+, Copilot Business, and Copilot Enterprise</strong>. Recent GitHub blog updates about the agents panel also describe coding agent as available for <strong>all paid Copilot plans</strong>, which aligns with these four plan types and excludes Copilot Free.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Exam shorthand: <strong>“All paid Copilot plans” = Pro, Pro+, Business, Enterprise → coding agent yes; Free → coding agent no.</strong></div><ul class=\"exp-tips-list\"><li>Memorize the set: <strong>Pro, Pro+, Business, Enterprise</strong> → coding agent is available; <strong>Free</strong> → no coding agent.</li><li>Any answer that claims “Enterprise only” or “Business + Enterprise only” is <strong>too narrow</strong>.</li><li>Any answer that includes <strong>Free</strong> for coding-agent availability is <strong>too broad</strong>.</li></ul>",
    "reference": "About GitHub Copilot coding agent • Managing access to GitHub Copilot coding agent • Agents panel: Launch Copilot coding agent tasks anywhere on GitHub (Practice Test 09 #253)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q254",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "figuring out how to install dependencies",
    "difficulty": "Hard",
    "question": "Your team notices that Copilot coding agent spends a lot of time figuring out how to install dependencies, and sometimes fails to run tests because private packages aren’t available. How should you improve the speed and reliability of the agent’s runs?",
    "options": [
      "Ask each developer to run all installs locally and push `node_modules` or `vendor` directories into the repo so the agent doesn’t need to install anything",
      "Put your usual setup commands into a personal shell script in your home directory; the agent will automatically detect and run it",
      "Create a `.github/workflows/copilot-setup-steps.yml` workflow that pre-installs required tools and dependencies in the agent’s environment",
      "Disable tests in the repository’s CI so Copilot never has to run them and will always “succeed” quickly"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub recommends using a special workflow file, <strong><code>.github/workflows/copilot-setup-steps.yml</code></strong>, containing a single <code>copilot-setup-steps</code> job, to <strong>preinstall tools and dependencies</strong> in Copilot’s <strong>ephemeral GitHub Actions environment</strong> before the agent starts working. This makes builds and tests more <strong>deterministic, faster, and more reliable</strong>, especially when you need to fetch private or custom dependencies that Copilot can’t easily infer or install by trial and error.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When you see “<strong>make the coding agent faster or more reliable in your repo</strong>,” the exam-safe pattern is: <strong>configure <code>copilot-setup-steps.yml</code> to pre-install tools and dependencies in the agent’s GitHub Actions environment</strong>.</div><ul class=\"exp-tips-list\"><li>Use <code>copilot-setup-steps.yml</code> to install <strong>runtimes, package managers, and project dependencies</strong> up front.</li><li>Keep the setup <strong>minimal but sufficient</strong>—only what’s needed for builds/tests/linters.</li><li>Don’t “optimize” by disabling tests; tests are key guardrails for AI-generated PRs.</li></ul>",
    "reference": "Customizing the development environment for GitHub Copilot coding agent • Onboarding your AI peer programmer: Setting up GitHub Copilot coding agent for success • Copilot coding agent now supports self-hosted runners (Practice Test 09 #254)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q255",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "should not",
    "difficulty": "Hard",
    "question": "Which scenario best exemplifies a task that should not be delegated to GitHub Copilot coding agent, according to GitHub’s guidance?",
    "options": [
      "Cleaning up duplicated helper functions in a utility module, with good test coverage in place",
      "Adding accessibility improvements (ARIA attributes) to a few UI components and updating snapshots",
      "Writing missing unit tests for a well-understood service with clear acceptance criteria",
      "Coordinating and implementing fixes for an ongoing production incident involving leaked access tokens and repeated authentication failures"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s best practices list <strong>“sensitive and critical tasks”</strong>—including <strong>production-critical issues, security tasks, PII/authentication repercussions, and incident response</strong>—as work that you should <strong>handle yourself</strong> rather than assigning to Copilot coding agent. Routine refactors, accessibility tweaks, and test improvements are explicitly called out as appropriate tasks for the agent because they are <strong>well-scoped, testable, and non-critical</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Coding agent is for <strong>safe, reviewable, non-critical code changes</strong>. <strong>Active incidents, security/PII/auth problems, and production-critical decisions</strong> should remain human-led, with Copilot only assisting around the edges if at all.</div><ul class=\"exp-tips-list\"><li>Treat <strong>production incidents, auth/PII issues, and security-sensitive changes</strong> as <strong>off-limits</strong> for coding agent.</li><li>Prefer the agent for <strong>non-critical, well-scoped, PR-driven tasks</strong> like refactors, tests, docs, and UI fixes.</li><li>If a stem mentions “<strong>incident response</strong>”, “<strong>leaked tokens</strong>”, or “<strong>auth failures in production</strong>”, it’s almost always a <strong>don’t-use-the-agent</strong> signal.</li></ul>",
    "reference": "Best practices for using GitHub Copilot to work on tasks • About GitHub Copilot coding agent • Responsible use of GitHub Copilot coding agent on GitHub.com (Practice Test 09 #255)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q256",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "standardize error handling",
    "difficulty": "Hard",
    "question": "You want to standardize error handling in a service by: - Updating a shared `handleError` helper in one file - Adding a single new `try/catch` around one call site in another file - Reviewing a small, focused diff before committing You do not need Copilot to run tests, call tools, or discover additional files on its own. Which Copilot capability is the best fit?",
    "options": [
      "Use Copilot coding agent from GitHub.com to autonomously refactor the entire service and open a PR",
      "Use Copilot Edits in Edit mode on just the two relevant files, then review and apply the proposed diff",
      "Use agent mode in your IDE so Copilot can freely edit any file in the workspace and run terminal commands",
      "Ask Copilot Chat in Ask mode for code snippets and paste them into files manually without any diff view"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Edits – Edit mode</strong> is designed for <strong>quick, specific updates to a defined set of files</strong>, where you pick which files Copilot may change, submit a prompt, and then <strong>review per-file diffs before applying or discarding changes</strong>. GitHub documentation and blog guidance recommend Edit mode when you want <strong>granular control</strong> and a tight feedback loop, while <strong>agent mode</strong> (either in IDE or coding agent on GitHub.com) is better for <strong>broader, multi-step workflows</strong> that may touch multiple files and run tools autonomously.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Think <strong>“scope and control”</strong>: - <strong>Edit mode</strong> → <em>targeted, file-scoped changes with explicit diffs</em> - <strong>Agent mode / coding agent</strong> → <em>larger, multi-step workflows across files and tools</em></div><ul class=\"exp-tips-list\"><li>Use <strong>Edit mode</strong> when you can <strong>name the files and change</strong> you want and you care about a small, reviewable diff.</li><li>Use <strong>agent mode</strong> when the task is <strong>larger, multi-step, and may need tools/commands</strong>.</li><li>Ask mode is great for <strong>explanations and snippets</strong>, not for managed multi-file diffs.</li></ul>",
    "reference": "GitHub Copilot features • Asking GitHub Copilot questions in your IDE • Copilot ask, edit, and agent modes: What they do and when to use them (Practice Test 09 #256)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q257",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "new API endpoint",
    "difficulty": "Hard",
    "question": "A product manager opens a GitHub issue describing a new API endpoint. You want Copilot to: 1. Read the issue and existing code 2. Add the new route, handler, and tests across several files 3. Run the project’s tests 4. Open a pull request with a summary of what changed Which Copilot capability is designed for this end-to-end, multi-step workflow?",
    "options": [
      "Inline suggestions at the cursor to manually implement the endpoint and tests in one file at a time.",
      "Copilot Chat in a single IDE conversation to propose patches, then copy and apply them manually.",
      "Copilot coding agent (Agent mode) acting from the issue",
      "Repository-aware chat on GitHub.com to discuss the design without applying any code changes."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>The <strong>Copilot coding agent in Agent mode</strong> is built to handle <strong>multi-step workflows</strong>: it can take context from an issue, modify multiple files, run commands like tests or linters in its environment, and then open a pull request summarizing the changes. Chat and inline suggestions help you write code, but they don’t own the full “issue → edits → tests → PR” lifecycle in the way the coding agent does.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When a question combines <strong>reading an issue, editing multiple files, running tests, and opening a PR</strong>, the intended answer is almost always <strong>Copilot coding agent in Agent mode</strong>.</div><ul class=\"exp-tips-list\"><li>Use <strong>Agent mode</strong> when you want Copilot to manage <strong>edits, tests, and PR creation</strong> from a GitHub issue.</li><li>Keep issues <strong>narrow and well-scoped</strong> with clear acceptance criteria to improve agent output.</li><li>Use Chat/inline when you prefer to <strong>apply patches yourself</strong> and keep Copilot as an assistant.</li></ul>",
    "reference": "GitHub Copilot coding agent • Best practices for using GitHub Copilot to work on tasks • Responsible use of GitHub Copilot coding agent on GitHub.com (Practice Test 09 #257)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q258",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "most appropriate",
    "difficulty": "Hard",
    "question": "Which scenario is most appropriate for using the Copilot coding agent, rather than only using Copilot Chat inside your IDE?",
    "options": [
      "Asking “Why does this function fail?” and pasting a stack trace for Copilot Chat to explain in your IDE.",
      "Implementing a backlog item that requires edits across multiple services, running tests, and opening a PR",
      "Renaming a local variable in a single file, then manually committing the change.",
      "Generating a one-off code snippet for a small helper function you’ll paste into a file."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot coding agent</strong> is designed for <strong>complex, multi-step tasks</strong> that span multiple files and may require running tests or other commands, then creating a PR. A backlog item that touches several services and includes tests and PR creation fits this pattern. Smaller, local tasks debug explanations, tiny refactors, or one-off snippets are faster and safer with Chat, Ask mode, or inline suggestions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When a scenario mentions <strong>multiple services or files, running tests, and opening a PR</strong>, it’s a strong signal that <strong>Copilot coding agent</strong> not just Chat is the best fit.</div><ul class=\"exp-tips-list\"><li>Use the coding agent for <strong>cross-file or cross-service work</strong> that includes edits, tests, and PRs.</li><li>Use Chat/Ask mode for <strong>debugging and explanations</strong> and inline suggestions for small local edits.</li><li>Match the tool to <strong>task complexity</strong>; over-using the agent for tiny changes adds overhead with no benefit.</li></ul>",
    "reference": "GitHub Copilot features • Asking GitHub Copilot questions in your IDE • GitHub Copilot coding agent (Practice Test 09 #258)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q259",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot coding agent",
    "difficulty": "Medium",
    "question": "You want to delegate a task to the Copilot coding agent. Which instruction gives it the most useful guidance?",
    "options": [
      "“Fix everything that’s wrong in this repo and refactor as needed until there are no issues left.”",
      "“From this issue, implement the `order-cancellation` endpoint end-to-end: update the API spec, add handler + routing, write integration tests, and open a PR when tests pass.”",
      "“Refactor as you see fit; you decide what to change and where.”",
      "“Make the code better and faster in general, using your judgment.”"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s guidance for Copilot coding agent emphasizes <strong>clear, well-scoped tasks with acceptance criteria</strong>. Option B names a concrete feature (“<code>order-cancellation</code> endpoint”), lists the steps (spec, handler, routing, tests), and defines a completion condition (tests pass and a PR is opened). The other options are vague and unconstrained, making it hard for the agent to stay focused and for you to verify success.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For Copilot coding agent, <strong>tight scope + explicit acceptance criteria</strong> is the safety net that keeps the agent’s changes focused and PRs reviewable.</div><ul class=\"exp-tips-list\"><li>Frame agent tasks as <strong>bounded work items</strong> (feature/endpoint/bug) with explicit steps.</li><li>Include <strong>acceptance criteria</strong> such as “tests passing,” “docs updated,” or “lint clean” as a stop condition.</li><li>If you wouldn’t accept an issue because it’s too vague, don’t hand that same wording to the agent.</li></ul>",
    "reference": "Best practices for using GitHub Copilot to work on tasks • Concepts for GitHub Copilot agents • GitHub Copilot coding agent (Practice Test 09 #259)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q260",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot coding agent",
    "difficulty": "Medium",
    "question": "After the Copilot coding agent completes a task and opens a pull request, what is the team’s responsibility?",
    "options": [
      "None, the agent’s PR can be merged without human review, because all tests are implicitly guaranteed to pass.",
      "Only check that the PR description is formatted nicely before allowing automatic merge rules to apply.",
      "Review the changes, run or verify tests, and ensure the PR meets security and quality standards before merging",
      "Re-run the agent until it merges the PR on its own without any human approval."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s documentation makes it clear that after Copilot coding agent opens a pull request, the team must still <strong>review the changes, enforce branch protections, and verify tests and checks</strong> before merging. Agent-created PRs behave like any other PRs and remain subject to your normal security, quality, and compliance processes.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot coding agent can open PRs, but it does <strong>not</strong> change your accountability model teams remain responsible for reviewing, testing, and deciding what ships.</div><ul class=\"exp-tips-list\"><li>Treat <strong>agent-created PRs exactly like human-created PRs</strong>: review diffs, verify tests, and check security-impacting changes.</li><li>Remember that <strong>branch protections and required checks still apply</strong> to branches created by Copilot coding agent.</li><li>Use Copilot Chat or code review helpers to explain or refine changes, but do not skip human approval.</li></ul>",
    "reference": "Reviewing a pull request created by GitHub Copilot • About GitHub Copilot coding agent • Best practices for using GitHub Copilot (Practice Test 09 #260)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q261",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "prompts and their allowed context",
    "difficulty": "Medium",
    "question": "Where are Copilot prompts and allowed context processed?",
    "options": [
      "Only on the local IDE; nothing leaves the machine, and no data is sent to any GitHub or model service.",
      "In the Copilot cloud service, which relays requests to the selected AI model per GitHub’s data pipeline",
      "On your company’s GitHub Enterprise Server only, with no Copilot cloud service involved.",
      "Inside your CI runners, where prompts are stored and processed as part of builds."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub describes a data pipeline in which <strong>prompts and their allowed context</strong> are sent from the client (IDE or GitHub.com) to the <strong>GitHub Copilot service</strong>, which then routes the request to the configured AI model to generate suggestions. Content exclusion and enterprise/org policies determine what code and metadata can be included as context in those requests.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For “where is data processed?” questions, the key is: <strong>prompts go to the Copilot cloud service, then to an AI model</strong>, shaped by your content-exclusion and policy settings not only on your local machine or CI.</div><ul class=\"exp-tips-list\"><li>Remember that Copilot is a <strong>cloud-backed service</strong>: prompts do leave the IDE and go to GitHub plus an AI model.</li><li>Use <strong>content exclusion</strong> to control which repositories and paths can be used as context.</li><li>Combine content exclusion with <strong>code referencing and duplication filters</strong> to manage what Copilot is allowed to suggest.</li></ul>",
    "reference": "How to responsibly adopt GitHub Copilot with the GitHub Copilot Trust Center • Content exclusion for GitHub Copilot • Excluding content from GitHub Copilot (Practice Test 09 #261)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q262",
    "practiceSet": "Practice Test 09",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "private code",
    "difficulty": "Medium",
    "question": "Does GitHub Copilot train on your private code?",
    "options": [
      "Yes, always your private code is automatically used to train Copilot models in all plans.",
      "Yes, unless product telemetry is disabled at the enterprise or org level.",
      "No, private code is not used to train Copilot models",
      "Only for Enterprise customers, where private code is always used for training unless they opt out."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s trust and policy materials state that <strong>private code from Copilot for Business and similar enterprise scenarios is not used to train shared Copilot models by default</strong>, and that model training is distinct from telemetry or product-improvement metrics. Custom model training relies on separate, explicit flows rather than automatically including all private repositories.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Key exam message: <strong>Copilot does not use your private code to train shared models by default</strong>; training on private repos is a separate, explicit configuration choice.</div><ul class=\"exp-tips-list\"><li>Separate <strong>telemetry/product analytics</strong> from <strong>model training</strong> in your mental model.</li><li>For enterprise and business plans, answers claiming “always trains on your private code” are usually wrong.</li><li>Use the <strong>Copilot Trust Center</strong> and policy docs to back up statements during audits and regulatory reviews.</li></ul>",
    "reference": "Managing GitHub Copilot policies as an individual subscriber • How to responsibly adopt GitHub Copilot with the GitHub Copilot Trust Center • Creating a custom model for GitHub Copilot (Practice Test 09 #262)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q263",
    "practiceSet": "Practice Test 09",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Content exclusion",
    "difficulty": "Medium",
    "question": "What does Content exclusion actually do?",
    "options": [
      "Censors outputs that are similar to excluded files, but still allows those files to be used as input context.",
      "Prevents specified repositories/paths/file types/patterns from being used as input context",
      "Disables Copilot completely for the repository or organization.",
      "Removes excluded files from Git history so Copilot cannot see prior versions."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s <strong>content exclusion</strong> feature lets admins define <strong>repositories, directories, and patterns that Copilot is not allowed to use as input context</strong>. It limits what Copilot can read when forming suggestions but does not delete code, disable Copilot entirely, or directly govern output similarity that is handled by <strong>code referencing</strong> and duplication filters.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Exam shorthand: <strong>Content exclusion = input control</strong>, <strong>code referencing/duplication filters = output control</strong>; you typically need all of them for a complete risk story.</div><ul class=\"exp-tips-list\"><li>Think of content exclusion as an <strong>input fence</strong> that Copilot cannot look beyond.</li><li>Start by excluding <strong>secret-bearing, regulated, or highly sensitive paths</strong> from Copilot context.</li><li>Use <strong>code referencing and duplication detection</strong> alongside content exclusion to cover the output side.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Excluding content from GitHub Copilot • Configure and audit content exclusion (Practice Test 09 #263)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q264",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "exactly match",
    "difficulty": "Medium",
    "question": "How does Copilot handle suggestions that exactly match long segments of public code?",
    "options": [
      "Always allows long exact matches from public code, but adds a warning about possible licensing issues.",
      "Allows or blocks long exact matches purely based on the original repository’s license.",
      "Uses duplication-detection filters to block long exact matches (≈150+ characters)",
      "Publishes any long exact matches it generates directly back to public GitHub repositories."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>When “block suggestions matching public code” is enabled or enforced, Copilot uses <strong>duplication-detection filters</strong> that compare each suggestion (plus its surrounding context of roughly 150 characters) against public GitHub code. If the system detects a long exact or near-exact match above this threshold, it suppresses the suggestion, independent of license.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Memory hook: <strong>“≈150 characters + exact or near-exact match to public code = blocked suggestion”</strong> when matching-public-code blocking is enabled.</div><ul class=\"exp-tips-list\"><li>Remember the <strong>“about 150 characters”</strong> figure as the duplication-detection threshold.</li><li>Blocking is driven by <strong>length and similarity</strong>, not just by license.</li><li>Pair duplication detection with <strong>code referencing</strong> so shorter, allowed matches can still be attributed when appropriate.</li></ul>",
    "reference": "Managing GitHub Copilot policies as an individual subscriber • Managing Copilot policies (Enterprise Cloud) • Getting code suggestions in your IDE with GitHub Copilot (Practice Test 09 #264)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q265",
    "practiceSet": "Practice Test 09",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot usage telemetry/metrics",
    "difficulty": "Medium",
    "question": "Which statement best describes Copilot usage telemetry/metrics?",
    "options": [
      "Copilot collects no usage data",
      "Telemetry aggregates activity and feature usage (e.g., suggestions, chat, agents), not a dump of your source code",
      "Telemetry always includes raw file contents",
      "Telemetry is only available to Enterprise customers"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot usage telemetry underpins the <strong>usage metrics</strong> dashboards and APIs, which report structured events and fields about how Copilot is used (for example, suggestions, chat, agents) across different surfaces. These metrics are based on aggregated activity and feature usage, not raw copies of your source code, and they are separate from any model-training data flows.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot usage metrics capture <strong>how</strong> features are used (activity and counts), not full dumps of your repositories supports <strong>governance and ROI</strong>, not code reconstruction.</div><ul class=\"exp-tips-list\"><li>Use usage metrics to track <strong>adoption and engagement</strong> by feature and surface (IDE, GitHub.com, CLI, Mobile).</li><li>Keep a clear mental separation: <strong>telemetry/metrics ≠ model training</strong>.</li><li>For detail-heavy questions, refer back to the <strong>metrics data properties</strong> and retention documentation.</li></ul>",
    "reference": "GitHub Copilot usage metrics • Metrics data properties for GitHub Copilot usage metrics • Get started with GitHub Copilot (Practice Test 09 #265)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q266",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "content exclusion",
    "difficulty": "Medium",
    "question": "Do content exclusion rules apply across all supported Copilot surfaces (IDE, GitHub.com, CLI, Mobile)?",
    "options": [
      "No, only in VS Code",
      "Only on GitHub.com",
      "Only in JetBrains IDEs",
      "Yes, exclusion defines the input context boundary for Copilot regardless of surface"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Content exclusion is evaluated in the <strong>Copilot service</strong>, not inside a single IDE, so the same exclusion rules constrain which repositories, paths, and patterns can be used as input context across supported Copilot surfaces. This makes exclusion a cross-surface input boundary, rather than a client-specific toggle.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Content exclusion is about <strong>inputs across surfaces</strong> it limits what Copilot can <strong>see</strong>, while code referencing governs what it can <strong>suggest</strong> when matching public code.</div><ul class=\"exp-tips-list\"><li>Treat content exclusion as a <strong>server-side “do not read” list</strong> for Copilot, shared across IDEs and GitHub.com.</li><li>Start with <strong>secret-bearing or highly sensitive areas</strong> when defining exclusions, then refine over time.</li><li>Combine exclusion with <strong>code referencing</strong> to also manage what Copilot is allowed to suggest.</li></ul>",
    "reference": "Exclude content from GitHub Copilot • Content exclusion is now generally available in IDEs • GitHub Copilot features (Practice Test 09 #266)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q267",
    "practiceSet": "Practice Test 09",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "scopes",
    "difficulty": "Medium",
    "question": "At which scopes can you configure code referencing / matching public code?",
    "options": [
      "Only at the repo level",
      "Only at the enterprise level",
      "At the individual account level and via org/enterprise policies",
      "Only in IDE settings"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub lets <strong>individual users</strong> control how suggestions that match public code are handled in their personal Copilot settings, and also allows <strong>organizations and enterprises</strong> to set defaults or enforce stricter policies at higher scopes. Enterprise-enforced policies override user-level preferences, but configuration exists at all three levels.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Code referencing is a <strong>multi-scope control</strong>: users can set preferences, but org and enterprise policies can enforce stricter rules that everyone must follow.</div><ul class=\"exp-tips-list\"><li>Memorize the hierarchy: <strong>Enterprise → Organization → User</strong>; enforcement at the top wins.</li><li>Use <strong>Allow + show references</strong> when you want to permit matches but still surface links for due diligence.</li><li>Pair code referencing with <strong>duplication detection</strong> to also block long exact matches to public code.</li></ul>",
    "reference": "Find matching public code in suggestions • Managing GitHub Copilot in your enterprise • Plans for GitHub Copilot (Practice Test 09 #267)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q268",
    "practiceSet": "Practice Test 09",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "GitHub Enterprise Server (GHES)",
    "difficulty": "Medium",
    "question": "Is GitHub Copilot supported on GitHub Enterprise Server (GHES)?",
    "options": [
      "Yes, Copilot runs entirely on-prem",
      "Yes, but only chat",
      "No, Copilot requires the cloud service; GHES is not supported",
      "Yes, with a self-hosted model"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot plans and setup are documented for <strong>GitHub.com and GitHub Enterprise Cloud</strong>, and Copilot’s inference and policy services are cloud-hosted. There is no supported deployment where Copilot runs fully on-prem on GHES without connecting to GitHub’s Copilot cloud service, so a GHES-only environment does not support Copilot.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot is a <strong>cloud-hosted service</strong> attached to GitHub.com / GHEC accounts; GHES alone cannot host or replace Copilot.</div><ul class=\"exp-tips-list\"><li>“Air-gapped GHES only, no outbound internet” is a strong signal that <strong>Copilot is not supported</strong>.</li><li>References to <strong>Enterprise Cloud</strong> or GHE.com in plan tables are hints that Copilot <strong>is</strong> available.</li><li>Ignore distractors that mention uploading a “self-hosted Copilot model” to GHES this isn’t a documented product capability.</li></ul>",
    "reference": "What is GitHub Copilot? • Plans for GitHub Copilot • Setting up GitHub Copilot (Practice Test 09 #268)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q269",
    "practiceSet": "Practice Test 09",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Enterprise",
    "difficulty": "Medium",
    "question": "Which statement about repository-aware Copilot Chat on GitHub.com is accurate?",
    "options": [
      "Available to all plans by default",
      "Requires GHES",
      "It’s an Enterprise capability that lets chat reference repository files/docs on GitHub.com",
      "It runs offline in the IDE only"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>With <strong>Copilot Enterprise</strong>, Copilot Chat on GitHub.com becomes <strong>repository-aware</strong>, meaning it can use your organization’s repositories and associated documentation as context when answering questions in the browser. This is positioned as an Enterprise capability and respects repo permissions and governance controls.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Repository-aware chat on GitHub.com is a <strong>Copilot Enterprise</strong> feature: it brings your repos and docs into chat but does not bypass governance.</div><ul class=\"exp-tips-list\"><li>Map “<strong>Chat in GitHub.com that understands your code/docs</strong>” directly to <strong>Copilot Enterprise</strong>.</li><li>Remember that repository-aware chat still obeys <strong>permissions, content exclusion, and policies</strong>.</li><li>Don’t confuse general chat availability (across many plans) with Enterprise-only repository-aware features.</li></ul>",
    "reference": "GitHub Copilot Enterprise is now generally available • Asking GitHub Copilot questions in GitHub • Introduction to GitHub Copilot Enterprise (Practice Test 09 #269)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q270",
    "practiceSet": "Practice Test 09",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "enterprise policy",
    "difficulty": "Medium",
    "question": "If an enterprise policy enforces “Block matching public code,” can an organization override it?",
    "options": [
      "Yes, at the org level an organization owner can always change “Block matching public code” to “Allow” even if the enterprise enforces it.",
      "Yes, at the repo level repo admins can override an enforced enterprise policy for their specific repositories.",
      "No, enterprise-enforced policies take precedence",
      "Only for public repositories orgs can override enforcement for private repos but not public ones."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot policies follow a <strong>hierarchy</strong>: enterprise → organization → repository/user. When an enterprise owner sets a policy like “Block matching public code” to <strong>enforced</strong>, lower levels must comply with that posture and can only make it stricter, not weaker. Organizations and repositories cannot change an enforced enterprise setting from “block” to “allow.”</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Policy hierarchy: <strong>Enterprise-enforced Copilot policies always win</strong> orgs and repos can only be stricter, never more permissive, than an enforced enterprise rule.</div><ul class=\"exp-tips-list\"><li>Read stems carefully: <strong>“enforced” = no override</strong>, <strong>“default” = lower scopes may tighten</strong>.</li><li>Remember that <strong>policy strength can only increase</strong> as you go down the hierarchy, not decrease.</li><li>For exams, treat “enterprise-enforced” as a hard ceiling that orgs and repos cannot weaken.</li></ul>",
    "reference": "Manage enterprise policies for Copilot • Manage organization policies for Copilot • Find matching public code in suggestions (Practice Test 09 #270)",
    "communityStats": "Verified • Practice Test 09"
  },
  {
    "id": "ELM-Q271",
    "practiceSet": "Practice Test 10",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Content exclusion",
    "difficulty": "Medium",
    "question": "What’s the difference between Content exclusion and Code referencing (“matching public code”)?",
    "options": [
      "Content exclusion limits what Copilot can see as input context; code referencing governs outputs that resemble public code",
      "Content exclusion hides Copilot’s suggestions that look similar to excluded files, while code referencing only limits which repositories Copilot can read from.",
      "Both features block any suggestion that looks similar to either private or public code, acting as identical output filters.",
      "They’re identical governance controls with different names and UIs, and are always configured together."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion</strong> is an <strong>input-side control</strong>: it prevents specified repositories, paths, file types, or patterns from being used as context by Copilot. <strong>Code referencing / matching public code</strong> is an <strong>output-side control</strong>: it helps identify or restrict suggestions that match public code. These are related governance features, but they solve different problems and operate at different points in the Copilot workflow.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Exam shorthand: <strong>Content exclusion = input boundary</strong>. <strong>Code referencing / matching public code = output governance</strong>. They complement each other, but they are not the same feature.</div><ul class=\"exp-tips-list\"><li>Think <strong>content exclusion = what Copilot can read</strong>.</li><li>Think <strong>code referencing = what Copilot may suggest from public code</strong>.</li><li>On the exam, if the stem contrasts <strong>input control</strong> versus <strong>output similarity/reference behavior</strong>, this distinction is usually the key.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Excluding content from GitHub Copilot • Finding public code that matches GitHub Copilot suggestions (Practice Test 10 #271)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q272",
    "practiceSet": "Practice Test 10",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot usage metrics",
    "difficulty": "Medium",
    "question": "Which statement best describes what Copilot usage metrics capture (and don’t capture)?",
    "options": [
      "Only low-level error logs from IDE extensions, with no information about feature usage or adoption.",
      "Activity and feature-usage signals (e.g., suggestions, chat, agents) with defined fields/retention not raw source code",
      "Private repository file contents that are fed directly into model training pipelines for Copilot.",
      "Full copies of your source files and diffs, stored indefinitely for auditing and replay of developer activity."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub documents <strong>Copilot usage metrics</strong> as structured data about <strong>adoption, engagement, activity, code generation, and pull request lifecycle trends</strong> across Copilot features. These metrics are exposed through dashboards and APIs using defined fields and retention windows. They are <strong>not</strong> described as raw dumps of repository source code or indefinite storage of full file contents.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Usage metrics are about <strong>how Copilot is used</strong>, not about storing full copies of your codebase for replay.</div><ul class=\"exp-tips-list\"><li>Associate usage metrics with <strong>adoption, activity, and feature usage</strong>, not code capture.</li><li>Separate <strong>telemetry/metrics</strong> from <strong>model training</strong> in your mental model.</li><li>If an option says “full source code,” “indefinite retention,” or “raw file contents,” it is usually too extreme.</li></ul>",
    "reference": "GitHub Copilot usage metrics • Data available in Copilot usage metrics • Metrics data properties for GitHub Copilot (Practice Test 10 #272)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q273",
    "practiceSet": "Practice Test 10",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "TDD (red→green→refactor)",
    "difficulty": "Medium",
    "question": "How can Copilot best support a TDD (red→green→refactor) workflow?",
    "options": [
      "Use Copilot to automatically approve and merge pull requests whenever the test suite passes, replacing human review.",
      "By drafting test stubs/cases from a selection or spec, then assisting with targeted code changes until tests pass",
      "Use Copilot to automatically comment out or disable failing tests during development to keep the suite green.",
      "Ask Copilot to skip or remove assertions to speed up development cycles, adding them back later if needed."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can support TDD by helping you <strong>draft failing tests first</strong>, based on a selected function, requirement, or lightweight spec, and then assisting with the code changes needed to make those tests pass. This fits the normal <strong>red → green → refactor</strong> rhythm. GitHub’s testing guidance positions Copilot as a productivity aid for generating tests and iterating on code, not as a replacement for review or as a justification to weaken assertions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot supports TDD best when it helps you <strong>draft tests from requirements</strong> and then assists with the implementation until those tests pass.</div><ul class=\"exp-tips-list\"><li>In TDD, start with <strong>tests or test scaffolds first</strong>.</li><li>Use Copilot to generate <strong>targeted tests</strong>, then refine both implementation and assertions.</li><li>Any option that removes tests or weakens assertions is usually anti-TDD.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Generating unit tests • Develop Unit Tests using GitHub Copilot Tools (Practice Test 10 #273)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q274",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "starting point",
    "difficulty": "Medium",
    "question": "After Copilot generates a suite of unit tests, what’s the next best action?",
    "options": [
      "Merge the changes immediately because AI-generated tests guarantee correctness and coverage.",
      "Temporarily disable branch protections so you can merge faster without running tests.",
      "Delete all generated tests and always rewrite them entirely by hand.",
      "Review assertions/fixtures, add missing edge cases, and run the suite to measure coverage"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Copilot-generated tests are a <strong>starting point</strong>, not a guarantee of correctness or completeness. After generation, you should <strong>review the assertions, setup/fixtures, mocking strategy, and edge-case coverage</strong>, then run the tests and assess coverage and behavior. This ensures the tests actually validate the intended behavior instead of simply looking plausible.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> AI-generated tests should be treated like AI-generated code: <strong>review, verify, and strengthen</strong> before trusting them.</div><ul class=\"exp-tips-list\"><li>Review <strong>assertions</strong>, not just whether tests compile.</li><li>Add <strong>edge cases</strong> and failure paths Copilot may have missed.</li><li>Run the suite and check <strong>coverage and reliability</strong> before merge.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Increasing test coverage in your company with GitHub Copilot • Develop Unit Tests using GitHub Copilot Tools (Practice Test 10 #274)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q275",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "draft and refine tests",
    "difficulty": "Hard",
    "question": "Which of the following is NOT something Copilot does for testing?",
    "options": [
      "Help create parameterized or table-driven tests based on a highlighted function and your chosen framework.",
      "Assist with test refactors, naming, and organizing fixtures to improve readability and maintainability.",
      "Generate test templates, scaffolds, and suggested assertions for functions and classes.",
      "Run your test framework automatically in CI"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can help you <strong>draft and refine tests</strong>, including parameterized tests, assertions, and fixture organization. However, <strong>running your CI pipeline or test framework automatically in CI</strong> is not itself a general capability of Copilot as a testing assistant. CI execution is handled by your build and automation platform, such as GitHub Actions, not by Copilot simply by virtue of generating tests.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot can help write tests, but <strong>CI still runs through your automation system</strong>, not through Copilot itself.</div><ul class=\"exp-tips-list\"><li>Copilot is strong at <strong>drafting and editing test code</strong>.</li><li>CI execution still belongs to <strong>your pipeline/tooling</strong>, not to Copilot by default.</li><li>Distinguish between <strong>code generation help</strong> and <strong>build orchestration</strong>.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Generating unit tests • Develop Unit Tests using GitHub Copilot Tools (Practice Test 10 #275)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q276",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "pull request reviews",
    "difficulty": "Medium",
    "question": "How does Copilot help during pull request reviews on GitHub.com?",
    "options": [
      "Automatically approve and merge pull requests whenever required checks pass, bypassing human reviewers.",
      "Disable required reviewers or branch protections when its confidence in the change is high.",
      "Rewrite commit history and amend commits to enforce style and format rules.",
      "Generates natural-language PR summaries and review suggestions to speed understanding"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>On GitHub.com, Copilot can assist reviewers by generating <strong>pull request summaries</strong> and <strong>review suggestions/comments</strong> that help people understand the intent, scope, and possible risks in a change set. These features are designed to accelerate understanding and discussion, not to replace branch protection rules, human approvals, or repository governance.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot helps people review faster, but it does <strong>not</strong> replace the repository’s normal review and merge controls.</div><ul class=\"exp-tips-list\"><li>Think of Copilot as a <strong>review assistant</strong>, not as a merge authority.</li><li>PR summaries help explain <strong>what changed</strong>; review suggestions help flag <strong>what to inspect</strong>.</li><li>Any answer that says Copilot can bypass required reviewers or protections is wrong.</li></ul>",
    "reference": "About GitHub Copilot code review • Using GitHub Copilot code review • Creating a pull request summary with GitHub Copilot (Practice Test 10 #276)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q277",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "quality gates",
    "difficulty": "Medium",
    "question": "Which combination best enforces quality gates when adopting Copilot-generated changes?",
    "options": [
      "Accept Copilot’s suggestions, rely only on informal review, and merge without CI checks.",
      "Accept Copilot’s suggestions, skip tests entirely, and merge to maximize speed.",
      "Accept suggestions and rely only on duplication filters to catch any issues before merging.",
      "Accept suggestions → run tests/coverage in CI → code review with PR summaries → (optionally) code scanning → merge"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>The safest workflow for Copilot-generated changes preserves normal engineering controls: <strong>tests and coverage in CI</strong>, <strong>human code review</strong>, and where appropriate <strong>security scanning/code scanning</strong> before merge. Copilot can accelerate drafting and reviewing, but it should sit inside your existing quality gates rather than replacing them.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Strong Copilot adoption means <strong>keeping your normal gates intact</strong>: CI, reviews, and security controls still matter.</div><ul class=\"exp-tips-list\"><li>Keep the sequence: <strong>generate → verify → review → merge</strong>.</li><li>Use Copilot as a productivity tool, not as a reason to weaken CI or security checks.</li><li>Duplication filters solve a narrow problem; they are not a full quality gate.</li></ul>",
    "reference": "Best practices for using GitHub Copilot • Writing tests with GitHub Copilot • Leveling up code reviews and pull requests with GitHub Copilot (Practice Test 10 #277)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q278",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "parameterized (table-driven) tests",
    "difficulty": "Medium",
    "question": "What’s the most effective way to have Copilot generate parameterized (table-driven) tests?",
    "options": [
      "First generate large, end-to-end integration tests, then manually split them into smaller parameterized unit tests.",
      "Ask Copilot to “write tests” with no further details about the code under test, the framework, or how you want cases structured.",
      "Select the target function and ask for “parameterized/table-driven tests” in your framework (e.g., pytest parametrize/JUnit @MethodSource)",
      "Rely on duplication filters alone to expand a single example into multiple parameterized cases automatically."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Copilot performs best when you give it <strong>clear local context</strong> and specify the <strong>framework and test style</strong> you want. For parameterized or table-driven tests, that means selecting the function or class under test and explicitly asking for the cases in the conventions of your framework, such as <code>pytest.mark.parametrize</code>, JUnit parameter sources, or equivalent patterns.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot generates stronger tests when you specify <strong>what code</strong>, <strong>what framework</strong>, and <strong>what test pattern</strong> you want.</div><ul class=\"exp-tips-list\"><li>Provide <strong>code selection + framework + desired structure</strong>.</li><li>Use phrases like <strong>“parameterized tests,” “table-driven tests,”</strong> or the exact framework syntax.</li><li>Vague prompts usually produce more generic output.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Generating unit tests • Generate unit tests (Practice Test 10 #278)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q279",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "coverage and quality",
    "difficulty": "Medium",
    "question": "Which statement about coverage and quality is accurate when using Copilot for tests?",
    "options": [
      "Coverage no longer matters if you enable AI PR summaries and rely on them to catch issues.",
      "Developers must measure coverage and strengthen assertions; Copilot provides a starting point",
      "Copilot guarantees 100% test coverage whenever you ask it to “cover all cases,” so manual coverage measurement is unnecessary.",
      "Copilot automatically runs mutation testing tools in your CI pipeline and tunes assertions accordingly."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot can accelerate creation of test code, but developers still need to <strong>measure coverage</strong>, inspect what is and is not being exercised, and improve <strong>assertion quality</strong> and scenario depth. Copilot is useful for scaffolding and iteration, but it does not guarantee comprehensive coverage or automatically validate the meaningfulness of every assertion.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot can help you start faster, but <strong>coverage and test quality remain human responsibilities</strong>.</div><ul class=\"exp-tips-list\"><li>Treat Copilot’s tests as <strong>drafts that need verification</strong>.</li><li>Measure <strong>line/branch coverage</strong> and inspect missed paths.</li><li>Strong assertions matter as much as the number of tests.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Increasing test coverage in your company with GitHub Copilot • Develop Unit Tests using GitHub Copilot Tools (Practice Test 10 #279)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q280",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "flaky",
    "difficulty": "Medium",
    "question": "You accepted Copilot’s suggested tests, but some are flaky. What’s the best next step?",
    "options": [
      "Increase global timeouts or add retries across the entire suite to hide intermittent failures.",
      "Disable flaky tests so CI stays green and rely on manual testing in production to catch regressions.",
      "Stabilize by isolating external dependencies (mocks/fakes), add deterministic fixtures, and minimize timing sensitivity",
      "Rerun the CI job repeatedly until it passes once, then merge and mark the issue as resolved."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Flaky tests usually signal problems such as dependency on external systems, nondeterministic timing, shared mutable state, or weak setup/teardown isolation. The right response is to make the tests <strong>deterministic and isolated</strong>, for example by using <strong>mocks/fakes</strong>, stable fixtures, and less timing-sensitive assertions. Copilot can help refactor tests, but the goal is reliability, not hiding the instability.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> A flaky test is a <strong>quality problem</strong>, not a signal to weaken the suite until it turns green.</div><ul class=\"exp-tips-list\"><li>Remove dependence on <strong>real external services</strong> where possible.</li><li>Prefer <strong>deterministic fixtures</strong> and explicit setup.</li><li>Flakiness should be fixed, not masked with retries alone.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Creating mock objects to abstract layers • Develop Unit Tests using GitHub Copilot Tools (Practice Test 10 #280)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q281",
    "practiceSet": "Practice Test 10",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Content exclusion",
    "difficulty": "Medium",
    "question": "How do Content exclusion and code referencing (matching public code) relate to testing with Copilot?",
    "options": [
      "Code referencing runs your test suite to find failing tests that match public code snippets.",
      "Content exclusion automatically detects and quarantines flaky tests so they are never executed.",
      "Content exclusion restricts what Copilot can read as input (including test files); code referencing governs output similarity to public code",
      "Both features only apply to application source files; test files are always fully visible to Copilot and exempt from governance controls."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>The same governance concepts apply to <strong>test files</strong> as to other code. <strong>Content exclusion</strong> can limit whether Copilot may use certain repositories, paths, or file patterns as context, which can include tests. <strong>Code referencing / matching public code</strong> remains concerned with public-code similarity in outputs. Neither feature is specifically a test runner or flaky-test management tool.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Governance controls around Copilot do not disappear for tests; <strong>test code is still code</strong>.</div><ul class=\"exp-tips-list\"><li>Treat <strong>tests as code</strong> for governance purposes.</li><li>Input control and output governance still apply in testing scenarios.</li><li>If an option turns these features into CI/test-management tools, it is likely wrong.</li></ul>",
    "reference": "Content exclusion for GitHub Copilot • Excluding content from GitHub Copilot • Finding public code that matches GitHub Copilot suggestions (Practice Test 10 #281)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q282",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Given/When/Then",
    "difficulty": "Medium",
    "question": "You want Copilot to draft Given/When/Then test templates before implementation. What should you do?",
    "options": [
      "Provide a short BDD-style spec (Given/When/Then), the test framework, and ask Copilot to scaffold failing tests",
      "Rely on PR summaries alone to auto-generate tests after the feature is implemented.",
      "Write all production code first so Copilot can only infer tests from existing implementations, then ask it to add tests afterward.",
      "Ask Copilot to implement the feature and explicitly skip test creation to save time."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Copilot works well when given a <strong>clear behavioral spec</strong> and a target framework. If you want Given/When/Then-style tests before implementation, provide the behavior in that structure and ask Copilot to scaffold the failing tests. This fits a specification-first or TDD-oriented workflow, and makes the intended behavior explicit before code is written.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot can scaffold better tests when you provide the <strong>behavioral contract up front</strong>, not after everything is already coded.</div><ul class=\"exp-tips-list\"><li>Include <strong>behavior + framework + desired style</strong> in the prompt.</li><li>Given/When/Then is especially useful for <strong>clarity and intent</strong> in tests.</li><li>Asking before implementation supports <strong>spec-first development</strong>.</li></ul>",
    "reference": "Writing tests with GitHub Copilot • Generating unit tests • Develop Unit Tests using GitHub Copilot Tools (Practice Test 10 #282)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q283",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Edits (Edit mode)",
    "difficulty": "Hard",
    "question": "When should you choose Copilot Edits (Edit mode) instead of Agent mode?",
    "options": [
      "Use Copilot to bypass branch protections and required reviews so changes can merge immediately.",
      "Ask Copilot to autonomously run terminal commands, update multiple files, and open a pull request without you selecting specific files.",
      "Use Copilot to coordinate edits across many files, update tests and configs, and run commands as part of a multi-step workflow.",
      "When you want targeted, reviewable diffs on a small, well-scoped change"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Edit mode</strong> is best for <strong>small, specific, reviewable changes</strong> where you know the files and want direct control over the resulting diffs. <strong>Agent mode</strong> is better suited for larger, multi-step tasks that may span files, involve commands, or require more autonomy. For a well-scoped change, Edit mode gives you tighter control with less overhead.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Think <strong>Edit mode = precise and file-scoped</strong>; <strong>Agent mode = broader and more autonomous</strong>.</div><ul class=\"exp-tips-list\"><li>Choose <strong>Edit mode</strong> for <strong>known files + small diff + high control</strong>.</li><li>Choose <strong>Agent mode</strong> for <strong>broader workflows + commands + iteration</strong>.</li><li>If the task is simple and localized, Agent mode is often too much.</li></ul>",
    "reference": "GitHub Copilot features • Copilot ask, edit, and agent modes: What they do and when to use them (Practice Test 10 #283)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q284",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Agent mode",
    "difficulty": "Hard",
    "question": "What can Copilot Agent mode do in a repository that Copilot Edits does not?",
    "options": [
      "Temporarily disable branch protections to allow Copilot to push hotfixes.",
      "Run multi-step workflows (e.g., edit across files, run commands) and open a pull request",
      "Merge directly to the default branch, ignoring status checks and branch protection rules.",
      "Let Copilot bypass required reviews and merge directly when it thinks changes are safe."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Agent mode is designed for <strong>broader workflows</strong> that can involve <strong>editing multiple files, running commands or tools, iterating to fix issues, and creating a pull request</strong>. Edit mode focuses on proposing code diffs in selected files. Agent mode adds orchestration and autonomy, but it still operates inside the repository’s normal governance rules.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> The key extra value of Agent mode is <strong>workflow orchestration</strong>, not special permission to override repository governance.</div><ul class=\"exp-tips-list\"><li>Agent mode is for <strong>end-to-end task execution</strong>, not just text edits.</li><li>It can coordinate <strong>edits + commands + PR workflow</strong>.</li><li>It still does <strong>not</strong> bypass protections or approvals.</li></ul>",
    "reference": "GitHub Copilot features • About GitHub Copilot coding agent • Asking GitHub Copilot to create a pull request (Practice Test 10 #284)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q285",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Chat vs. Agent",
    "difficulty": "Medium",
    "question": "You must: generate tests, update config, run tests, fix failures, and then open a PR. Which split best reflects Chat vs. Agent?",
    "options": [
      "Use Copilot Chat for every step (draft, run, open PR) and never use the coding agent.",
      "Use the coding agent only to write code, while Copilot Chat runs terminal commands and manages PRs.",
      "Let Copilot Chat run tests and open PRs while the coding agent focuses only on drafting test code.",
      "Chat: draft tests/config; Agent: run commands, iterate, open PR"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>A practical division of labor is to use <strong>Chat</strong> for drafting or refining code and configuration ideas, then use <strong>Agent mode / coding agent</strong> for the broader execution flow that includes <strong>running commands, iterating on failures, and opening a PR</strong>. This matches the strengths of each capability: Chat for targeted assistance, Agent for orchestrated task completion.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When the task includes <strong>commands, iteration, and PR creation</strong>, Agent mode is usually the better fit.</div><ul class=\"exp-tips-list\"><li>Use Chat for <strong>exploration, explanation, and drafting</strong>.</li><li>Use Agent for <strong>multi-step execution and PR-centric workflows</strong>.</li><li>On the exam, “run tests + fix failures + open PR” strongly points to Agent.</li></ul>",
    "reference": "GitHub Copilot features • About GitHub Copilot coding agent • Asking GitHub Copilot to create a pull request (Practice Test 10 #285)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q286",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "branch + PR + validation",
    "difficulty": "Medium",
    "question": "Which workflow is safest when asking the coding agent to run terminal steps?",
    "options": [
      "Work on a feature branch, keep changes small, run tests, and be ready to revert",
      "Temporarily disable required checks and protections so the agent can land changes faster.",
      "Run the coding agent directly on the default branch to avoid branch management and potential conflicts.",
      "Skip running tests to save time, relying on the agent’s confidence instead."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>The safest pattern is to keep the agent inside a normal <strong>branch + PR + validation</strong> workflow: work on a <strong>feature branch</strong>, keep changes <strong>small and reviewable</strong>, run tests, and make sure you have a clear <strong>rollback path</strong> if needed. This preserves the repository’s safety mechanisms and makes iterative work easier to understand and undo.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> The exam-safe boundary for agent-run commands is: <strong>branch, tests, review, rollback</strong>.</div><ul class=\"exp-tips-list\"><li>Keep agent work on a <strong>non-default branch</strong>.</li><li>Prefer <strong>small, incremental diffs</strong> over large uncontrolled edits.</li><li>Have a <strong>revert plan</strong> in case the output is wrong or incomplete.</li></ul>",
    "reference": "Best practices for using GitHub Copilot to work on tasks • Reviewing a pull request created by GitHub Copilot • Managing a branch protection rule (Practice Test 10 #286)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q287",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "assistive inputs",
    "difficulty": "Medium",
    "question": "What’s the right way to treat Copilot PR summaries and review suggestions?",
    "options": [
      "Use Copilot summaries to merge directly to main without any approvals when changes look small.",
      "As helpful input that does not replace required reviews or protections",
      "Use Copilot summaries as automatic passes for required status checks so PRs can merge without tests.",
      "Treat Copilot PR summaries and review suggestions as authoritative approvals that replace human reviewers."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Copilot PR summaries and review suggestions are meant to <strong>help humans understand and review changes faster</strong>. They are not equivalent to an approval, they do not satisfy required reviewer rules, and they do not replace status checks or branch protections. They should be treated as <strong>assistive inputs</strong> within your normal review workflow.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot review output is there to <strong>assist reviewers</strong>, not to become the reviewer of record.</div><ul class=\"exp-tips-list\"><li>Think <strong>advisory</strong>, not <strong>authoritative</strong>.</li><li>Summaries speed up understanding; they do not grant permission to merge.</li><li>Required approvals and checks still matter even for small PRs.</li></ul>",
    "reference": "Creating a pull request summary with GitHub Copilot • Using GitHub Copilot code review • Responsible use of GitHub Copilot pull request summaries (Practice Test 10 #287)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q288",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Agent mode",
    "difficulty": "Medium",
    "question": "When is Agent mode likely overkill, and a different approach is better?",
    "options": [
      "You must run tests, fix failures across multiple packages, and open a PR with the results.",
      "You want the tool to bypass required reviews and branch protections so changes can merge automatically.",
      "You need to rename a parameter and update one docstring in a single file.",
      "You need to regenerate a lockfile and re-run a multi-step build or test workflow in CI."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Agent mode is best reserved for <strong>larger, multi-step tasks</strong> that may involve multiple files, commands, or PR workflows. A tiny, localized change like renaming a parameter and updating one docstring is usually better handled with <strong>Edit mode, inline suggestions, or Chat</strong>, because the task is too small to benefit from the extra autonomy and orchestration of Agent mode.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Use Agent mode for <strong>bigger workflows</strong>, not for tiny one-file cleanups.</div><ul class=\"exp-tips-list\"><li>Small, file-local changes usually point to <strong>Edit mode or inline help</strong>.</li><li>Multi-step tasks with commands or PR creation point to <strong>Agent mode</strong>.</li><li>If the task does not need autonomy, Agent mode may add unnecessary overhead.</li></ul>",
    "reference": "GitHub Copilot features • Copilot ask, edit, and agent modes: What they do and when to use them (Practice Test 10 #288)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q289",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "protected, reviewable workflows",
    "difficulty": "Medium",
    "question": "What’s a safe boundary pattern when letting the coding agent run commands?",
    "options": [
      "Work on a feature branch, require status checks, commit in small steps, and provide a rollback plan",
      "Allow force-pushes to the main branch so the agent can rewrite history as needed.",
      "Run the coding agent directly on the default branch with protections disabled so it can land changes faster.",
      "Skip tests to reduce noise in PRs and rely on manual spot-checking instead."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>A strong boundary pattern keeps the agent inside <strong>protected, reviewable workflows</strong>: use a <strong>feature branch</strong>, preserve <strong>required checks</strong>, prefer <strong>small commits or small reviewable increments</strong>, and be prepared to <strong>revert</strong> if the change set turns out to be wrong. This makes command execution safer and easier to audit.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Safe agent command execution means <strong>containment and recoverability</strong>, not maximum speed at the expense of controls.</div><ul class=\"exp-tips-list\"><li>Bound agent activity with <strong>branching and checks</strong>.</li><li>Small commits improve <strong>traceability and rollback</strong>.</li><li>Avoid force-push-to-main or protection bypass patterns.</li></ul>",
    "reference": "Best practices for using GitHub Copilot to work on tasks • Managing a branch protection rule • Reviewing a pull request created by GitHub Copilot (Practice Test 10 #289)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q290",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "branch protections",
    "difficulty": "Medium",
    "question": "How do branch protections interact with Copilot review suggestions?",
    "options": [
      "Required reviewers and status checks still apply; Copilot suggestions don’t override protections",
      "Copilot can merge a pull request whenever CI is green, even if no human has approved it.",
      "Copilot suggestions automatically count as approving reviews and satisfy required reviewers.",
      "Copilot can dismiss CODEOWNERS and other required reviewers to speed up merges."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Branch protection rules continue to apply normally even when Copilot review features are in use. If a branch requires <strong>approving reviews</strong>, <strong>status checks</strong>, or <strong>CODEOWNER review</strong>, those requirements remain in force. Copilot review suggestions are comments and guidance; they do not replace or override merge protections.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot suggestions live <strong>inside</strong> the repository’s governance model; they do not sit above it.</div><ul class=\"exp-tips-list\"><li>Branch protection is a <strong>repository rule</strong>, not a suggestion.</li><li>Copilot can assist the review process, but it does not <strong>satisfy required reviews</strong> on its own.</li><li>If an option says Copilot overrides a protection, it is wrong.</li></ul>",
    "reference": "Managing a branch protection rule • About pull request reviews • Using GitHub Copilot code review (Practice Test 10 #290)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q291",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "PR review",
    "difficulty": "Medium",
    "question": "Which is the best practice when Copilot suggests changes during PR review?",
    "options": [
      "Auto-commit Copilot’s suggestions directly to the default branch so they bypass pull request review.",
      "Merge immediately after applying a suggestion if the code compiles locally.",
      "Apply suggestions to the PR branch, rerun checks, and request required reviewers to re-review",
      "Remove or relax CODEOWNERS to avoid delays from expert review."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>When Copilot suggests a change during review, the safe pattern is to apply it on the <strong>PR branch</strong>, then <strong>rerun checks</strong> and involve the <strong>required reviewers</strong> again if the change affects reviewed areas. This keeps the PR inside the standard validation loop and ensures reviewers see the actual final state before merge.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> If a Copilot suggestion changes the code, that updated code still needs the <strong>same validation and review discipline</strong> as any human edit.</div><ul class=\"exp-tips-list\"><li>Treat Copilot review suggestions like any other <strong>meaningful code change</strong>.</li><li>Re-run CI and ask for <strong>re-review</strong> where required.</li><li>Never use Copilot suggestions as a reason to bypass the PR workflow.</li></ul>",
    "reference": "Using GitHub Copilot code review • Reviewing a pull request created by GitHub Copilot • About pull request reviews (Practice Test 10 #291)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q292",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "CODEOWNERS",
    "difficulty": "Medium",
    "question": "You want subject-matter experts to always review changes in specific paths. What should you rely on?",
    "options": [
      "A CODEOWNERS file to require reviews from designated owners for matching paths",
      "Configure repository secrets so merges are blocked unless experts leave a comment.",
      "Copilot PR summaries alone to automatically route reviews and decide who must approve.",
      "The coding agent to infer the right reviewers from file names and assign them dynamically."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>GitHub’s <strong>CODEOWNERS</strong> feature is the standard mechanism for associating specific paths with designated owners. When combined with branch protection rules that require review from code owners, it ensures that changes touching those paths trigger the right expert review requirements. This is a repository governance feature, not something delegated to Copilot inference.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For path-based mandatory expert review, the exam-safe answer is almost always <strong>CODEOWNERS</strong>.</div><ul class=\"exp-tips-list\"><li>Use <strong>CODEOWNERS</strong> for <strong>path-based review ownership</strong>.</li><li>Pair it with branch protection if you want the review to be <strong>required</strong>, not just requested.</li><li>Do not rely on AI summaries to replace repository ownership rules.</li></ul>",
    "reference": "About code owners • About pull request reviews • Managing a branch protection rule (Practice Test 10 #292)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q293",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "multi-step workflow",
    "difficulty": "Medium",
    "question": "You need to: run tests, update failing snapshots, touch code across 4 files, refresh docs, and open a PR. Which Copilot flow is the best fit?",
    "options": [
      "Use Copilot Edits (Edit mode) for code changes but skip tests entirely to simplify the workflow.",
      "Rely only on inline completions at the cursor and manage tests, snapshots, and PR creation manually.",
      "Copilot coding agent (Agent mode) orchestrating edits + commands + PR creation",
      "Skip reviews because CI will catch issues, letting changes merge without human sign-off."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>This is a classic <strong>multi-step workflow</strong>: several files, tests, snapshot updates, docs changes, and PR creation. That fits <strong>Copilot coding agent / Agent mode</strong>, which is designed to coordinate broader tasks, run commands, and work toward a pull request. Edit mode or inline completions are less suitable because the workflow spans multiple steps beyond direct text edits.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> When the task includes <strong>edits, command execution, and PR creation together</strong>, Agent mode is usually the intended answer.</div><ul class=\"exp-tips-list\"><li>Multi-file + commands + PR = strong signal for <strong>Agent mode</strong>.</li><li>Snapshot updates and docs refreshes often indicate a <strong>workflow</strong>, not just a patch.</li><li>Reviews still remain required after the PR is opened.</li></ul>",
    "reference": "About GitHub Copilot coding agent • GitHub Copilot features • Asking GitHub Copilot to create a pull request (Practice Test 10 #293)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q294",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "PRs created by the coding agent",
    "difficulty": "Medium",
    "question": "Which statement about PRs created by the coding agent is correct?",
    "options": [
      "Branch protections, required checks, and CODEOWNERS still apply",
      "Agent-created PRs ignore CODEOWNERS rules and only require a maintainer to click merge.",
      "Agent-created PRs automatically merge whenever required checks are green, regardless of review settings.",
      "Agent-created PRs always have admin bypass and can merge even if protections would normally block them."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>PRs opened by the coding agent are still just <strong>pull requests in your repository</strong>, so normal governance remains in force: <strong>branch protections</strong>, <strong>required checks</strong>, <strong>review requirements</strong>, and <strong>CODEOWNERS</strong> rules continue to apply. The agent can propose changes, but it does not receive special authority to bypass standard controls.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Coding agent PRs do <strong>not</strong> create a second governance model; they still live under the same repository rules.</div><ul class=\"exp-tips-list\"><li>Treat agent PRs like <strong>human-authored PRs</strong> for governance purposes.</li><li>AI-authored does <strong>not</strong> mean policy-exempt.</li><li>If an option implies automatic bypass, it is wrong.</li></ul>",
    "reference": "Reviewing a pull request created by GitHub Copilot • About code owners • Managing a branch protection rule (Practice Test 10 #294)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q295",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "monorepo",
    "difficulty": "Medium",
    "question": "You’re in a monorepo. What’s the best way to keep the coding agent from making unintended cross-package edits?",
    "options": [
      "Scope the task with clear paths/packages and request reviewable diffs per package",
      "Disable tests to speed up iterations even if multiple packages are affected.",
      "Force-push directly to main to avoid branch drift when the agent changes many packages.",
      "Let the agent freely modify the entire monorepo and plan to clean up any unwanted changes later."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>In a monorepo, good results depend heavily on <strong>clear scoping</strong>. You should specify the <strong>package(s), path(s), or modules</strong> the agent should work in, and prefer <strong>small, reviewable diffs</strong> instead of allowing open-ended changes across the entire repository. This reduces accidental cross-package edits and makes review much easier.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> In monorepos, <strong>task scoping is a safety control</strong>, not just a productivity preference.</div><ul class=\"exp-tips-list\"><li>Give the agent <strong>path-level boundaries</strong> in monorepos.</li><li>Ask for <strong>small, package-scoped diffs</strong>.</li><li>Avoid vague prompts like “fix everything” in large repositories.</li></ul>",
    "reference": "Best practices for using GitHub Copilot to work on tasks • About GitHub Copilot coding agent (Practice Test 10 #295)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q296",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "multi-step execution",
    "difficulty": "Medium",
    "question": "Which task best leverages the coding agent instead of Chat alone?",
    "options": [
      "Use Copilot just to rephrase a paragraph in the README.",
      "Use Copilot Chat only to explain a single error message in one file, without asking it to run commands or modify many files.",
      "Ask Copilot to generate a one-off helper function inline in your editor.",
      "Run tests, fix lint issues across modules, update config, and push a branch with a draft PR"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>The coding agent is most valuable when the task requires <strong>multi-step execution</strong>, such as running tests, fixing issues in multiple places, updating configuration, and creating a branch/PR for review. Chat alone is better suited for explanations, drafting, and smaller localized assistance.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> The more a task looks like <strong>“do the work across files and hand me a PR,”</strong> the more likely the coding agent is the right answer.</div><ul class=\"exp-tips-list\"><li>Chat is great for <strong>explanations and snippets</strong>.</li><li>Coding agent is better for <strong>workflow execution across files and tools</strong>.</li><li>A draft PR is a strong clue that the coding agent is the better fit.</li></ul>",
    "reference": "GitHub Copilot features • About GitHub Copilot coding agent • Asking GitHub Copilot to create a pull request (Practice Test 10 #296)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q297",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "rollback pattern",
    "difficulty": "Medium",
    "question": "What’s a good rollback pattern when the agent performs iterative fixes?",
    "options": [
      "Squash all agent commits into a single large commit so intermediate states are hidden.",
      "Work directly on the default branch so rollback is just another commit on main.",
      "Force-push over history to remove bad states created by the agent.",
      "Use a feature branch, keep commits small, and revert the PR if needed"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>A safe rollback pattern emphasizes <strong>containment and reversibility</strong>. Use a <strong>feature branch</strong>, keep the agent’s changes <strong>small and reviewable</strong>, and if needed <strong>revert the PR</strong> rather than rewriting protected history. This preserves traceability and avoids turning rollback into a second risky operation.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> The safest rollback story is usually <strong>feature branch + reviewable commits + revertable PR</strong>.</div><ul class=\"exp-tips-list\"><li>Small commits make <strong>review and rollback easier</strong>.</li><li>Use PR-based rollback instead of rewriting shared history.</li><li>Default-branch experimentation increases blast radius.</li></ul>",
    "reference": "Best practices for using GitHub Copilot to work on tasks • Reviewing a pull request created by GitHub Copilot (Practice Test 10 #297)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q298",
    "practiceSet": "Practice Test 10",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "branch-based, reviewable workflow",
    "difficulty": "Medium",
    "question": "You ask the agent to “run the test suite and fix failing tests.” What’s the safest expectation?",
    "options": [
      "Expect it to auto-merge its branch whenever tests pass, even if required reviewers haven’t approved.",
      "Let it edit anywhere in the repo until CI turns green, without regard for scope or review.",
      "It should run tests, propose minimal code changes with diffs, and push to a branch for PR review",
      "Expect the agent to bypass branch protections, commit hotfixes directly on main, and merge without review."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>The safe expectation is that the agent will work in a <strong>branch-based, reviewable workflow</strong>: run the tests, make <strong>minimal changes needed</strong> to address the failures, and push those changes to a branch for <strong>pull request review</strong>. The goal is controlled remediation, not broad uncontrolled edits or automatic merging.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> The safe mental model is: <strong>agent proposes, humans review, repository rules decide merge</strong>.</div><ul class=\"exp-tips-list\"><li>Expect <strong>minimal diffs</strong> and <strong>PR-based review</strong>, not invisible autonomous repair.</li><li>“Fix tests” does not mean “ignore scope.”</li><li>Branch protections remain in place even when the agent is helping.</li></ul>",
    "reference": "About GitHub Copilot coding agent • Reviewing a pull request created by GitHub Copilot • Best practices for using GitHub Copilot to work on tasks (Practice Test 10 #298)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q299",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "primary value",
    "difficulty": "Medium",
    "question": "What’s the primary value of Copilot PR summaries?",
    "options": [
      "They help reviewers grasp intent, risky areas, and change scope quickly",
      "They guarantee no semantic diff errors",
      "They auto-approve PRs when short enough",
      "They replace CODEOWNERS requirements"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>The main value of Copilot PR summaries is that they <strong>accelerate understanding</strong>: they explain what changed, what files are affected, and what reviewers may want to focus on. They help reviewers orient themselves faster, especially in larger or less familiar changes, but they do not replace testing, review, or ownership requirements.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot PR summaries are best understood as <strong>review acceleration</strong>, not review substitution.</div><ul class=\"exp-tips-list\"><li>Think <strong>faster comprehension</strong>, not <strong>automatic trust</strong>.</li><li>PR summaries are especially useful for <strong>intent and scope</strong>.</li><li>They complement reviewers; they do not become the reviewer.</li></ul>",
    "reference": "Creating a pull request summary with GitHub Copilot • About Copilot pull request summaries • Accelerating pull requests in your company with GitHub Copilot (Practice Test 10 #299)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ELM-Q300",
    "practiceSet": "Practice Test 10",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot review suggestions",
    "difficulty": "Medium",
    "question": "How should you treat Copilot review suggestions in a security-sensitive repo?",
    "options": [
      "Merge directly to main to minimize drift",
      "Treat as advisory; apply on a branch, run required checks, and get owner review",
      "Trust them if CI passes",
      "Disable CODEOWNERS for AI-authored changes"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>In a security-sensitive repository, Copilot review suggestions should be treated as <strong>advisory input</strong> only. Apply them on a <strong>branch</strong>, rerun the required tests and security checks, and make sure the appropriate <strong>owners or subject-matter reviewers</strong> review the resulting changes. Security-sensitive work requires layered safeguards, not shortcutting governance because an AI suggested the edit.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> In security-sensitive code, the safe posture is: <strong>Copilot advises, humans verify, governance decides</strong>.</div><ul class=\"exp-tips-list\"><li>In security-sensitive repos, keep <strong>owner review</strong> and <strong>required checks</strong> firmly in place.</li><li>AI review comments can help surface ideas, but they do not remove the need for expert judgment.</li><li>“CI passed” is necessary, but not sufficient, in sensitive areas.</li></ul>",
    "reference": "About GitHub Copilot code review • Using GitHub Copilot code review • About code owners (Practice Test 10 #300)",
    "communityStats": "Verified • Practice Test 10"
  },
  {
    "id": "ITX-Q002",
    "practiceSet": "ITExams Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Minimizing AI Bias",
    "difficulty": "Easy",
    "question": "What can be done during AI development to minimize bias?",
    "options": [
      "Collect massive amounts of data for training.",
      "Focus on accuracy of the data.",
      "Use diverse data, fairness metrics, and human oversight.",
      "Improve on the computational efficiency and speed."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Minimizing bias during AI development requires combining <strong>diverse, representative datasets</strong>, quantitative <strong>fairness metrics</strong> (such as demographic parity and equalized odds), and active <strong>human oversight</strong> throughout training and evaluation.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Dataset volume, raw accuracy alone, or compute speed cannot eliminate systemic bias—representative data, fairness evaluation, and human review are all required.</div>",
    "reference": "ITExams GH-300 Question #2 • Microsoft Learn: Fairness in Machine Learning",
    "communityStats": "Verified • ITExams #2"
  },
  {
    "id": "ITX-Q003",
    "practiceSet": "ITExams Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Security in Generative AI Code",
    "difficulty": "Easy",
    "question": "Why is it important to ensure the security of the code used in Generative AI (Gen AI) tools?",
    "options": [
      "Ensuring code security prevents unauthorized access and potential data breaches.",
      "Ensuring code security enables the AI system to handle larger datasets effectively.",
      "Ensuring code security maintains the integrity of the AI system.",
      "Ensuring code security supports the development of more advanced AI features."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Securing code used in and generated by Generative AI tools is critical because vulnerabilities (such as injection flaws, broken access control, or exposed secrets) can lead directly to <strong>unauthorized access and data breaches</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Under Microsoft's <strong>Privacy and Security</strong> principle, code security controls protect confidential data and prevent exploitation or unauthorized access.</div>",
    "reference": "ITExams GH-300 Question #3 • GitHub Docs: Responsible use of GitHub Copilot",
    "communityStats": "Verified • ITExams #3"
  },
  {
    "id": "ITX-Q006",
    "practiceSet": "ITExams Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Responsible AI - Transparency",
    "difficulty": "Easy",
    "question": "Which principle emphasizes that AI systems should be understandable and provide clear information on how they work?",
    "options": [
      "Fairness",
      "Accountability",
      "Transparency",
      "Inclusiveness"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Transparency</strong> emphasizes intelligibility and disclosure—ensuring developers and users understand how an AI system operates, what data and factors influence its behavior, and where its limitations lie.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Map <strong>understandable behavior / clear explanations of how AI works</strong> directly to <strong>Transparency</strong>.</div>",
    "reference": "ITExams GH-300 Question #6 • Microsoft Responsible AI Principles",
    "communityStats": "Verified • ITExams #6"
  },
  {
    "id": "ITX-Q007",
    "practiceSet": "ITExams Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "AI Interpretability Risks",
    "difficulty": "Easy",
    "question": "Which of the following is a risk associated with using AI?",
    "options": [
      "AI replaces the need for developer opportunities in most fields.",
      "AI eliminated the need for data privacy regulations.",
      "AI algorithms are incapable of perpetuating existing biases.",
      "AI systems can sometimes make decisions that are difficult to interpret."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Complex deep learning and generative AI models often act as \"black boxes\" whose internal reasoning and token weightings make specific outputs or decisions <strong>difficult to interpret</strong> without dedicated explainability and verification practices.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> AI does <em>not</em> eliminate developer roles, remove privacy regulations, or prevent bias—lack of interpretability (opacity) is a genuine operational risk.</div>",
    "reference": "ITExams GH-300 Question #7 • Microsoft Responsible AI Standard",
    "communityStats": "Verified • ITExams #7"
  },
  {
    "id": "ITX-Q009",
    "practiceSet": "ITExams Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Operationalizing Fairness",
    "difficulty": "Medium",
    "question": "How can the concept of fairness be integrated into the process of operating an AI tool?",
    "options": [
      "Focusing on accessibility will ensure fairness.",
      "Training AI data and algorithms to be free from biases will ensure fairness.",
      "Regularly monitoring the AI tool’s performance will ensure fairness in its outputs.",
      "Focusing on collecting large datasets for training will ensure fairness."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>During the <strong>operational (post-deployment)</strong> phase of an AI tool, integrating fairness requires <strong>regularly monitoring the AI tool's live performance and outputs</strong> to detect emerging bias, data drift, or disparate impacts across user groups.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Notice the stem asks about <strong>operating</strong> an AI tool (runtime monitoring of outputs), whereas de-biasing training data occurs during model <em>development/training</em> (note: ITExams' raw automated key lists the training option, while community consensus points to runtime monitoring for the operational phase).</div>",
    "reference": "ITExams GH-300 Question #9 • Microsoft Well-Architected AI: Operational Fairness Monitoring",
    "communityStats": "Community Verified • ITExams #9"
  },
  {
    "id": "ITX-Q010",
    "practiceSet": "ITExams Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Risks of Over-Relying on Copilot Code",
    "difficulty": "Medium",
    "question": "What are the potential risks associated with relying heavily on code generated from GitHub Copilot? Each correct answer presents part of the solution. (Choose two.)",
    "options": [
      "GitHub Copilot may introduce security vulnerabilities by suggesting code with known exploits.",
      "GitHub Copilot’s suggestions may not always reflect best practices or the latest coding standards.",
      "GitHub Copilot may increase development lead time by providing irrelevant suggestions.",
      "GitHub Copilot may decrease developer velocity by requiring too much time in prompt engineering."
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>Because LLMs synthesize completions probabilistically from historical code patterns, over-relying on generated code without review carries two primary engineering risks: Copilot may suggest <strong>insecure patterns containing known vulnerabilities</strong>, and its completions may reflect <strong>outdated APIs or suboptimal coding practices</strong> rather than current standards.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Always pair Copilot suggestions with human code review, unit testing, and automated security scanning (such as CodeQL and secret scanning).</div>",
    "reference": "ITExams GH-300 Question #10 • GitHub Docs: Responsible use of GitHub Copilot inline suggestions",
    "communityStats": "Verified • ITExams #10"
  },
  {
    "id": "ITX-Q011",
    "practiceSet": "ITExams Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Causes of Inaccurate GenAI Outputs",
    "difficulty": "Easy",
    "question": "Why might a Generative AI (Gen AI) tool create inaccurate outputs?",
    "options": [
      "The Gen AI tool is programmed with a focus on creativity over factual accuracy.",
      "The Gen AI tool is experiencing downtime and is not fully recovered.",
      "The training data might contain biases or inconsistencies.",
      "The Gen AI tool is being overloaded with too many requests at once."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Generative AI models learn statistical associations from massive corpora; if the underlying <strong>training data contains biases, outdated examples, bugs, or inconsistencies</strong>, the model can reproduce inaccurate or flawed outputs.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Service downtime or request throttling affects availability/latency, whereas <strong>training data biases and inconsistencies</strong> directly cause inaccurate generations.</div>",
    "reference": "ITExams GH-300 Question #11 • GitHub Docs: About GitHub Copilot limitations",
    "communityStats": "Verified • ITExams #11"
  },
  {
    "id": "ITX-Q012",
    "practiceSet": "ITExams Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Statistical Analysis Code Considerations",
    "difficulty": "Medium",
    "question": "What should developers consider when relying on GitHub Copilot for generating code that involves statistical analysis?",
    "options": [
      "GitHub Copilot will automatically correct any statistical errors found in the user’s initial code.",
      "GitHub Copilot can independently verify the statistical significance of results.",
      "GitHub Copilot can design new statistical methods that have not been previously documented.",
      "GitHub Copilot’s suggestions are based on statistical trends and may not always apply accurately to specific datasets."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot predicts tokens based on common code patterns rather than executing or mathematically validating your dataset. Therefore, its suggested statistical formulas or assumptions <strong>may not accurately fit the distribution, edge cases, or domain constraints of your specific dataset</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Copilot cannot independently verify statistical significance or invent validated mathematical methods—developers must validate domain assumptions and test outputs rigorously.</div>",
    "reference": "ITExams GH-300 Question #12 • GitHub Docs: Validating GitHub Copilot suggestions",
    "communityStats": "Verified • ITExams #12"
  },
  {
    "id": "ITX-Q015",
    "practiceSet": "ITExams Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Organization-Wide Repository Policy",
    "difficulty": "Medium",
    "question": "Which of the following steps correctly demonstrates how to establish an organization-wide policy for GitHub Copilot Business to restrict its use to certain repositories?",
    "options": [
      "Create a copilot.policy file in each repository",
      "Create a copilot.policy in the .github repository",
      "Configure the policies in the organization settings",
      "Apply policies through the GitHub Actions configuration"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Organization-wide GitHub Copilot Business policies—including seat access, feature enablement, and repository content exclusions—are configured centrally by organization owners in the <strong>GitHub Organization Settings</strong> under the Copilot section, not via `copilot.policy` files or GitHub Actions workflows.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Watch out for fake config filenames like <code>copilot.policy</code> on the exam—governance policies and content exclusions live in <strong>Organization / Enterprise Settings</strong> on GitHub.com.</div>",
    "reference": "ITExams GH-300 Question #15 • GitHub Docs: Managing policies for Copilot in your organization",
    "communityStats": "Verified • ITExams #15"
  },
  {
    "id": "BD2G-Q001",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Role Prompting",
    "difficulty": "Easy",
    "question": "Which of the following describes role prompting?",
    "options": [
      "Describing in your prompt what your role is to get a better suggestion",
      "Tell GitHub Copilot in what tone of voice it should respond",
      "Prompt GitHub Copilot to explain what was the role of a suggestion",
      "Giving GitHub Copilot multiple examples of the form of the data you want to use"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Role prompting</strong> involves explicitly stating your role or the persona you want GitHub Copilot to adopt within your prompt (for example, <em>\"As a senior security engineer...\"</em> or <em>\"Act as a TypeScript architect...\"</em>) to steer suggestions toward relevant domain expertise and conventions.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Giving multiple input/output examples is <strong>few-shot prompting</strong>, whereas specifying a persona/role in the prompt is <strong>role prompting</strong>.</div>",
    "reference": "Braindump2go GH-300 Q1 • GitHub Docs: Prompt engineering for GitHub Copilot",
    "communityStats": "Verified • Braindump2go #1"
  },
  {
    "id": "BD2G-Q002",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Intended Use of Copilot Chat",
    "difficulty": "Easy",
    "question": "Which of the following scenarios best describes the intended use of GitHub Copilot Chat as a tool?",
    "options": [
      "A complete replacement for developers generating code.",
      "A productivity tool that provides suggestions, but relying on human judgment.",
      "A solution for software development, requiring no additional input or oversight.",
      "A tool solely designed for debugging and error correction."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot Chat is designed as an AI <strong>pair-programming productivity assistant</strong> that accelerates coding, explanation, testing, and debugging while keeping <strong>human judgment, review, and validation</strong> firmly in the loop.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Reject any exam option claiming Copilot replaces developers, requires zero oversight, or only performs a single narrow task.</div>",
    "reference": "Braindump2go GH-300 Q2 • GitHub Docs: About GitHub Copilot Chat",
    "communityStats": "Verified • Braindump2go #2"
  },
  {
    "id": "BD2G-Q003",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Business & Enterprise Data Retention",
    "difficulty": "Hard",
    "question": "How long does GitHub retain Copilot data for Business and Enterprise? (Each correct answer presents part of the solution. Choose two.)",
    "options": [
      "Prompts and Suggestions: Not retained",
      "Prompts and Suggestions: Retained for 28 days",
      "User Engagement Data: Kept for Two Years",
      "User Engagement Data: Kept for One Year"
    ],
    "correctAnswer": [
      0,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>Under the official <strong>GitHub Copilot Trust Center</strong> policy for <strong>Copilot Business and Enterprise</strong> IDE usage, <strong>prompts and suggestions are not retained</strong> (zero retention—discarded immediately once a suggestion is returned), while <strong>user engagement data</strong> (such as acceptance rates and active usage metrics) is <strong>kept for two years</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> Note that the raw Braindump2go PDF erroneously marked <em>28 days</em> (which applies only to certain non-IDE/CLI abuse-monitoring logs); ExamTopics consensus and GitHub's Trust Center confirm <strong>Prompts and Suggestions: Not retained</strong> + <strong>User Engagement Data: Kept for Two Years</strong>.</div>",
    "reference": "Braindump2go GH-300 Q3 (Corrected) • GitHub Copilot Trust Center: Data Retention",
    "communityStats": "Trust Center Verified • Braindump2go #3"
  },
  {
    "id": "BD2G-Q006",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Suggesting Function Assertions",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot Chat ensure that a function works correctly?",
    "options": [
      "By suggesting assertions based on the code's context and semantics.",
      "By automatically writing all the tests for the function.",
      "By writing the implementation code for the function.",
      "By executing the test cases to validate the correctness of the code."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot Chat does not directly execute your test runner on its own; instead, it helps verify function correctness <strong>by suggesting meaningful assertions and unit test checks derived from the function's context, types, and semantics</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Standard Copilot Chat <em>suggests</em> assertions and tests—developers and CI/test runners actually <em>execute</em> them.</div>",
    "reference": "Braindump2go GH-300 Q6 • GitHub Docs: Writing tests with GitHub Copilot",
    "communityStats": "Verified • Braindump2go #6"
  },
  {
    "id": "BD2G-Q007",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Validating Copilot Chat Explanations",
    "difficulty": "Easy",
    "question": "What is a key consideration when relying on GitHub Copilot Chat's explanations of code functionality and proposed improvements?",
    "options": [
      "The explanations are dynamically updated based on user feedback.",
      "Reviewing and validating the generated output for accuracy and completeness.",
      "GitHub Copilot Chat uses a static database for generating explanations.",
      "The explanations are primarily derived from user-provided documentation."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Because LLMs can misinterpret subtle edge cases or hallucinate behavior, developers must always <strong>review and validate Copilot Chat's explanations and proposed code improvements for accuracy and completeness</strong>.</p>",
    "reference": "Braindump2go GH-300 Q7 • GitHub Docs: Responsible use of GitHub Copilot Chat",
    "communityStats": "Verified • Braindump2go #7"
  },
  {
    "id": "BD2G-Q008",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Code Refactoring Assistance",
    "difficulty": "Easy",
    "question": "How can GitHub Copilot assist with code refactoring tasks?",
    "options": [
      "GitHub Copilot can fix syntax errors without user input.",
      "GitHub Copilot can automatically rewrite code to follow best practices.",
      "GitHub Copilot can suggest refactoring improvements for better code quality.",
      "GitHub Copilot can remove unnecessary files from the project directory."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot assists with refactoring by analyzing selected or surrounding code and <strong>suggesting refactoring improvements</strong> to enhance readability, modularity, maintainability, and performance—always subject to developer review and acceptance.</p>",
    "reference": "Braindump2go GH-300 Q8 • GitHub Docs: Refactoring code with GitHub Copilot",
    "communityStats": "Verified • Braindump2go #8"
  },
  {
    "id": "BD2G-Q009",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Public Code Match Filtering Process",
    "difficulty": "Medium",
    "question": "What is the process behind identifying public code matches when using a public code filter enabled in GitHub Copilot?",
    "options": [
      "Running code suggestions through filters designed to detect public code",
      "Comparing suggestions against public code using machine learning.",
      "Analyzing the context and structure of the code being written",
      "Reviewing the user's browsing history to identify public repositories"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>When the public code duplication filter is enabled, GitHub Copilot checks generated completions (~150+ characters) by <strong>running code suggestions through filters designed to detect matches against publicly available GitHub repositories</strong> before displaying or referencing them.</p>",
    "reference": "Braindump2go GH-300 Q9 • GitHub Docs: Finding public code that matches GitHub Copilot suggestions",
    "communityStats": "Verified • Braindump2go #9"
  },
  {
    "id": "BD2G-Q010",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Prompts for Code Quality Refactoring",
    "difficulty": "Medium",
    "question": "Which of the following prompts can be used to guide GitHub Copilot Chat in refactoring code for quality improvements? (Each correct answer presents part of the solution. Choose two.)",
    "options": [
      "\"Show me how to improve the readability of this function.\"",
      "\"Suggest ways to enhance the maintainability of this code segment.\"",
      "\"Refactor my application to meet the latest coding standards.\"",
      "\"Predict future coding trends and update my codebase accordingly.\""
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>Effective refactoring prompts are <strong>scoped to a concrete code target</strong> (a specific function or segment) and <strong>name clear quality attributes</strong> such as <em>readability</em> and <em>maintainability</em>, whereas broad repo-wide \"refactor my application\" or speculative \"predict future trends\" prompts lack actionable precision.</p>",
    "reference": "Braindump2go GH-300 Q10 • GitHub Docs: Prompt engineering for Copilot Chat",
    "communityStats": "Verified • Braindump2go #10"
  },
  {
    "id": "BD2G-Q011",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Generating Sample Test Data",
    "difficulty": "Medium",
    "question": "What method can a developer use to generate sample data with GitHub Copilot? (Each correct answer presents part of the solution. Choose two.)",
    "options": [
      "Utilizing GitHub Copilot's ability to create fictitious information from patterns in training data.",
      "Leveraging GitHub Copilot's ability to independently initiate and manage data storage services.",
      "Utilize GitHub Copilot's capability to directly access and use databases to create sample data.",
      "Leveraging GitHub Copilot's suggestions to create data based on API documentation in the repository."
    ],
    "correctAnswer": [
      0,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>Developers can generate mock/sample datasets with Copilot by <strong>synthesizing realistic fictitious data from learned patterns</strong> (e.g., mock JSON users, orders, edge cases) and by <strong>grounding suggestions in API schemas or documentation present in the repository</strong>. Copilot does not autonomously provision storage services or directly query live databases on its own.</p>",
    "reference": "Braindump2go GH-300 Q11 • GitHub Docs: Generating mock data for testing",
    "communityStats": "Verified • Braindump2go #11"
  },
  {
    "id": "BD2G-Q013",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Accessing Copilot Business Audit Logs",
    "difficulty": "Easy",
    "question": "What is the correct way to access the audit log events for GitHub Copilot Business?",
    "options": [
      "Navigate to the Security tab in the organization's GitHub settings",
      "Navigate to the Insights tab in the repository settings",
      "Use the Audit log section in the organization's GitHub settings",
      "Use the Code tab in the GitHub repository"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Organization owners inspect administrative events for GitHub Copilot Business (such as seat assignments, policy changes, and content exclusion updates) in the <strong>Audit log section within the organization's GitHub settings</strong> (filtering by <code>category:copilot</code>).</p>",
    "reference": "Braindump2go GH-300 Q13 • GitHub Docs: Reviewing audit logs for Copilot Business",
    "communityStats": "Verified • Braindump2go #13"
  },
  {
    "id": "BD2G-Q014",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Improving Copilot Context",
    "difficulty": "Easy",
    "question": "How can you improve the context used by GitHub Copilot? (Each correct answer presents part of the solution. Choose two.)",
    "options": [
      "By opening the relevant tabs in your IDE",
      "By adding relevant code snippets to your prompt",
      "By adding the important files to your .gitconfig",
      "By adding the full file paths to your prompt of important files"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>GitHub Copilot gathers context from <strong>open tabs in your IDE</strong> (neighboring tab matching) and from <strong>relevant code snippets or `#file` / `#selection` references included directly in your prompt</strong>. `.gitconfig` is never read for prompt context.</p>",
    "reference": "Braindump2go GH-300 Q14 • GitHub Docs: Getting better results from Copilot",
    "communityStats": "Verified • Braindump2go #14"
  },
  {
    "id": "BD2G-Q015",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "SDLC Requirements Analysis Phase",
    "difficulty": "Medium",
    "question": "How can GitHub Copilot assist developers during the requirements analysis phase of the Software Development Life Cycle (SDLC)?",
    "options": [
      "By automatically generating detailed requirements documents.",
      "By providing templates and code snippets that help in documenting requirements.",
      "By identifying and fixing potential requirement conflicts when using /help.",
      "By managing stakeholder communication and meetings."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>During the requirements analysis phase of the SDLC, GitHub Copilot assists engineers by <strong>drafting structured markdown templates, acceptance criteria skeletons, user story formats, and illustrative API/code snippets</strong> to document requirements clearly.</p>",
    "reference": "Braindump2go GH-300 Q15 • GitHub Docs: Using Copilot across the SDLC",
    "communityStats": "Verified • Braindump2go #15"
  },
  {
    "id": "BD2G-Q016",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Generating Suggestions in Copilot CLI",
    "difficulty": "Medium",
    "question": "How do you generate code suggestions with GitHub Copilot in the CLI?",
    "options": [
      "Write code comments -> Press the suggestion shortcut -> Select the best suggestion from the list.",
      "Use copilot suggest -> Write the command you want -> Select the best suggestion from the list.",
      "Type out the code snippet -> Use the copilot refine command to enhance it -> Review the suggested command.",
      "Describe the project's architecture -> Use the copilot generate command -> Accept the generated suggestion."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>In the terminal, GitHub Copilot CLI generates shell, `git`, and `gh` command suggestions via <strong><code>gh copilot suggest</code></strong>: you invoke the suggest subcommand, describe the command you want in natural language, and select the desired action/suggestion from the interactive list.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> Note that the raw Braindump2go PDF mistakenly marked Option A (writing code comments and pressing an inline shortcut—which is how the <em>IDE</em> works, not the CLI!). Official GitHub CLI docs and ExamTopics consensus confirm <strong><code>copilot suggest</code> -> Write the command you want -> Select the best suggestion</strong>.</div>",
    "reference": "Braindump2go GH-300 Q16 (Corrected) • GitHub Docs: Using GitHub Copilot in the CLI",
    "communityStats": "Docs Verified • Braindump2go #16"
  },
  {
    "id": "BD2G-Q017",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Proxy Service Hosting",
    "difficulty": "Easy",
    "question": "Where is the proxy service hosted?",
    "options": [
      "Self hosted",
      "Amazon Web Service",
      "Microsoft Azure",
      "Google Cloud Platform"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot's cloud proxy and model inference infrastructure is hosted on <strong>Microsoft Azure</strong>.</p>",
    "reference": "Braindump2go GH-300 Q17 • GitHub Copilot Trust Center: Infrastructure & Subprocessors",
    "communityStats": "Verified • Braindump2go #17"
  },
  {
    "id": "BD2G-Q018",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "IP Infringement Protection Setting",
    "difficulty": "Medium",
    "question": "What configuration needs to be set to get help from Microsoft and GitHub protecting against IP infringement while using GitHub Copilot?",
    "options": [
      "Suggestions matching public code to 'blocked'",
      "Enforce blocking of MIT or GPL licensed code",
      "You need to check code suggestions yourself before accepting",
      "Enable GitHub Copilot license checking"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>To qualify for Microsoft and GitHub's <strong>Customer Copyright Commitment (IP indemnification)</strong> on Copilot Business and Enterprise plans, organizations must keep the <strong>\"Suggestions matching public code\"</strong> filter set to <strong>Blocked</strong>.</p>",
    "reference": "Braindump2go GH-300 Q18 • GitHub Customer Terms: Copyright Commitment",
    "communityStats": "Verified • Braindump2go #18"
  },
  {
    "id": "BD2G-Q020",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Application Modernization",
    "difficulty": "Easy",
    "question": "In what way can GitHub Copilot and GitHub Copilot Chat aid developers in modernizing applications?",
    "options": [
      "GitHub Copilot can directly convert legacy applications into cloud-native architectures.",
      "GitHub Copilot can suggest modern programming patterns based on your code.",
      "GitHub Copilot can create and deploy full-stack applications based on a single query.",
      "GitHub Copilot can refactor applications to align with upcoming standards."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>During legacy modernization, GitHub Copilot analyzes existing code context and <strong>suggests modern programming patterns, updated syntax, and contemporary framework idioms</strong> while keeping architectural decisions and deployment under developer control.</p>",
    "reference": "Braindump2go GH-300 Q20 • GitHub Docs: Modernizing legacy code with Copilot",
    "communityStats": "Verified • Braindump2go #20"
  },
  {
    "id": "BD2G-Q022",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Understanding Existing Codebases",
    "difficulty": "Easy",
    "question": "How does GitHub Copilot Chat help in understanding the existing codebase?",
    "options": [
      "By running code linters and formatters.",
      "By providing visual diagrams of the code structure.",
      "By answering questions about the code and generating explanations.",
      "By automatically refactoring code to improve readability."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot Chat accelerates onboarding and code comprehension <strong>by answering natural-language questions about the codebase and generating clear explanations</strong> (e.g., via <code>/explain</code> and <code>@workspace</code>).</p>",
    "reference": "Braindump2go GH-300 Q22 • GitHub Docs: Asking GitHub Copilot questions in your IDE",
    "communityStats": "Verified • Braindump2go #22"
  },
  {
    "id": "BD2G-Q023",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Copilot CLI Configuration Settings",
    "difficulty": "Hard",
    "question": "GitHub Copilot in the Command Line Interface (CLI) can be used to configure the following settings: (Each correct answer presents part of the solution. Choose two.)",
    "options": [
      "The default execution confirmation",
      "Usage analytics",
      "The default editor",
      "GitHub CLI subcommands"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>Running <code>gh copilot config</code> in the CLI lets users configure two extension-specific settings: <strong>default execution confirmation</strong> (whether confirmation is required before running a suggested command) and <strong>optional usage analytics</strong>. Default editor and general <code>gh</code> subcommands belong to core GitHub CLI (`gh config`), not `gh copilot config`.</p>",
    "reference": "Braindump2go GH-300 Q23 • GitHub Docs: Configuring GitHub Copilot in the CLI",
    "communityStats": "Verified • Braindump2go #23"
  },
  {
    "id": "BD2G-Q024",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Role of /tests Slash Command",
    "difficulty": "Easy",
    "question": "How does the /tests slash command assist developers?",
    "options": [
      "Constructs detailed test documentation.",
      "Creates unit tests for the selected code.",
      "Integrates with external testing frameworks.",
      "Executes test cases to find issues with the code."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>The <code>/tests</code> slash command in GitHub Copilot Chat <strong>generates unit tests for the currently selected code</strong> (scaffolding test cases and assertions), rather than executing tests or configuring external integrations.</p>",
    "reference": "Braindump2go GH-300 Q24 • GitHub Docs: Copilot Chat slash commands",
    "communityStats": "Verified • Braindump2go #24"
  },
  {
    "id": "BD2G-Q025",
    "practiceSet": "Braindump2go (Aug 2025)",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Pricing Plan for Knowledge Bases",
    "difficulty": "Easy",
    "question": "What GitHub Copilot pricing plan gives you access to your company's knowledge bases?",
    "options": [
      "GitHub Copilot Individual",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Professional"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Enterprise</strong> is the tier that provides organization-curated <strong>Knowledge Bases</strong> to ground Copilot Chat answers in internal Markdown documentation across repositories.</p>",
    "reference": "Braindump2go GH-300 Q25 • GitHub Docs: Managing Copilot knowledge bases",
    "communityStats": "Verified • Braindump2go #25"
  },
  {
    "id": "EH-Q016",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Business Subscriptions REST API",
    "difficulty": "Medium",
    "question": "What type of information can you retrieve through GitHub Copilot Business Subscriptions via REST API? (Choose two.)",
    "options": [
      "View code suggestions for a specific user",
      "List all GitHub Copilot seat assignments for an organization",
      "Get a summary of GitHub Copilot usage for organization members",
      "List of all unsubscribed GitHub Copilot members within an organization"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>GitHub's Copilot REST API endpoints allow organization administrators to <strong>list all GitHub Copilot seat assignments for an organization</strong> (including seat metadata and last activity) and <strong>retrieve aggregated Copilot usage summaries</strong> across organization members via the Copilot Metrics/Usage endpoints.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> For privacy reasons, the REST API never exposes raw code suggestions generated for an individual user, nor is there a dedicated endpoint listing unsubscribed members.</div>",
    "reference": "ExamHeist GH-300 Q16 • GitHub Docs: REST API endpoints for Copilot user management & metrics",
    "communityStats": "Verified • ExamHeist #16"
  },
  {
    "id": "EH-Q017",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Sharing Feedback on GitHub Mobile",
    "difficulty": "Easy",
    "question": "What is the best way to share feedback about GitHub Copilot Chat when using it on GitHub Mobile?",
    "options": [
      "The feedback section on the GitHub website.",
      "By tweeting at GitHub's official X (previously known as Twitter) account.",
      "Use the emojis in the Copilot Chat interface.",
      "The Settings menu in the GitHub Mobile app."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>In <strong>GitHub Mobile</strong>, each Copilot Chat response includes inline <strong>thumbs-up / thumbs-down reaction emojis</strong> directly inside the Copilot Chat interface so users can rate and submit feedback on response quality in context.</p>",
    "reference": "ExamHeist GH-300 Q17 • GitHub Docs: Asking GitHub Copilot questions in GitHub Mobile",
    "communityStats": "Verified • ExamHeist #17"
  },
  {
    "id": "EH-Q018",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Chat /fix Slash Command",
    "difficulty": "Easy",
    "question": "What specific function does the '/fix' slash command perform?",
    "options": [
      "Proposes changes for detected issues, suggesting corrections for syntax errors and programming mistakes.",
      "Converts pseudocode into executable code, optimizing for readability and maintainability.",
      "Generates new code snippets based on language syntax and best practices.",
      "Initiates a code review with static analysis tools for security and logic errors."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>The <code>/fix</code> slash command inspects selected code and active compiler/linter diagnostics, then <strong>proposes targeted code changes to resolve syntax errors, compiler warnings, and bugs</strong>.</p>",
    "reference": "ExamHeist GH-300 Q18 • GitHub Docs: Copilot Chat slash commands (/fix)",
    "communityStats": "Verified • ExamHeist #18"
  },
  {
    "id": "EH-Q019",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Plans Excluding Data from Default Model Training",
    "difficulty": "Easy",
    "question": "Which GitHub Copilot pricing plans include features that exclude your GitHub Copilot data like usage, prompts, and suggestions from default training GitHub Copilot? (Choose two.)",
    "options": [
      "GitHub Copilot Codespace",
      "GitHub Copilot Business",
      "GitHub Copilot Individual",
      "GitHub Copilot Enterprise"
    ],
    "correctAnswer": [
      1,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>Both <strong>GitHub Copilot Business</strong> and <strong>GitHub Copilot Enterprise</strong> exclude prompts, code snippets, and suggestions from training foundational models <strong>by default</strong> (mandatory zero-training policy). By contrast, Copilot Individual requires toggling an account setting to opt out of snippet collection for product improvement.</p>",
    "reference": "ExamHeist GH-300 Q19 • GitHub Copilot Trust Center: Privacy & Data Protection",
    "communityStats": "Verified • ExamHeist #19"
  },
  {
    "id": "EH-Q020",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Chat Features Inside the IDE",
    "difficulty": "Easy",
    "question": "When using an IDE with a supported GitHub Copilot plug-in, which Chat features can be accessed from within the IDE? (Choose two.)",
    "options": [
      "Explain code and suggest improvements",
      "Find out about releases and commits",
      "Generate unit tests",
      "Plan coding tasks"
    ],
    "correctAnswer": [
      0,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>Within supported IDEs (VS Code, Visual Studio, JetBrains), <strong>GitHub Copilot Chat</strong> natively lets developers <strong>explain selected code and suggest improvements</strong> (e.g., <code>/explain</code>) and <strong>generate unit tests</strong> (e.g., <code>/tests</code>). Querying repository releases/commits and high-level issue/task planning on GitHub.com are GitHub.com web Copilot features.</p>",
    "reference": "ExamHeist GH-300 Q20 • GitHub Docs: Asking GitHub Copilot questions in your IDE",
    "communityStats": "Verified • ExamHeist #20"
  },
  {
    "id": "EH-Q021",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Features Supported Across All Commercial IDEs",
    "difficulty": "Medium",
    "question": "Which Copilot Enterprise features are available in all commercially supported IDEs?",
    "options": [
      "Knowledge bases",
      "Chat",
      "Inline suggestions",
      "Pull request summaries"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>Inline suggestions</strong> (code completions) is the only capability available across <strong>every</strong> commercially supported IDE and editor—including Vim/Neovim, Azure Data Studio, Xcode, JetBrains, Visual Studio, and VS Code.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> Note that the raw ExamHeist PDF erroneously selected both <em>Chat</em> and <em>Inline suggestions</em> on a single-choice question, falsely claiming Neovim officially includes Copilot Chat. Official GitHub documentation confirms Vim/Neovim only has official support for <strong>inline code completions</strong>; Pull Request summaries live on GitHub.com, and Knowledge Bases require GitHub.com or specific Copilot Chat clients.</div>",
    "reference": "ExamHeist GH-300 Q21 (Corrected) • GitHub Docs: Supported IDEs for GitHub Copilot",
    "communityStats": "Fact-Checked • ExamHeist #21"
  },
  {
    "id": "EH-Q022",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Configuring Duplicate Detection Policy Paths",
    "difficulty": "Medium",
    "question": "What two options navigate to configure duplicate detection? (Choose two.)",
    "options": [
      "Organization settings → Copilot → Policies",
      "Enterprise settings → Copilot → Policies",
      "Repository settings → Copilot → Policies",
      "User settings → Copilot → Policies"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>For managed seats, the <strong>Suggestions matching public code</strong> (duplication detection) policy is governed centrally at <strong>Enterprise settings → Copilot → Policies</strong> and <strong>Organization settings → Copilot → Policies</strong>. There is no repository-level Copilot Policies page (repositories only have Content Exclusion settings), and managed Business/Enterprise users do not configure policies under User settings → Copilot → Policies.</p>",
    "reference": "ExamHeist GH-300 Q22 • GitHub Docs: Managing policies for Copilot in your organization",
    "communityStats": "Verified • ExamHeist #22"
  },
  {
    "id": "EH-Q023",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Usage Metrics API Insights",
    "difficulty": "Medium",
    "question": "What kind of insights can the GitHub Copilot usage metrics API provide to help evaluate the effectiveness of GitHub Copilot? (Choose two.)",
    "options": [
      "The API can generate detailed reports on code quality improvements made by GitHub Copilot.",
      "The API can track the number of code suggestions accepted and used in the organization.",
      "The API can provide feedback on coding style and standards compliance.",
      "The API can provide Copilot Chat specific suggestions acceptance metrics.",
      "The API can refactor your code to improve productivity."
    ],
    "correctAnswer": [
      1,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>The <strong>GitHub Copilot Usage Metrics REST API</strong> returns aggregated daily telemetry including <strong>total inline code suggestions offered and accepted</strong> (lines/counts by language and editor) as well as <strong>Copilot Chat turns, copy events, and insertion/acceptance metrics</strong>.</p>",
    "reference": "ExamHeist GH-300 Q23 • GitHub Docs: REST API endpoints for Copilot metrics",
    "communityStats": "Verified • ExamHeist #23"
  },
  {
    "id": "EH-Q025",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Inline Code Suggestions Capabilities",
    "difficulty": "Easy",
    "question": "Which of the following are true about code suggestions? (Choose two.)",
    "options": [
      "Code suggestions are limited to single-line suggestions",
      "Code suggestions are guaranteed to not expose known security vulnerabilities",
      "Code suggestions will always compile or run without modifications",
      "You can use keyboard shortcuts to accept the next word in a suggestion",
      "Alternative code suggestions can be shown in a new tab"
    ],
    "correctAnswer": [
      3,
      4
    ],
    "isMultiSelect": true,
    "explanation": "<p>GitHub Copilot supports <strong>partial acceptance</strong> of ghost-text completions—such as accepting just the <strong>next word</strong> via keyboard shortcut (<code>Ctrl+Right</code> / <code>Cmd+Right</code>)—and lets you open the <strong>GitHub Copilot Completions panel in a separate editor tab</strong> (<code>Ctrl+Enter</code>) to browse up to 10 alternative suggestions.</p>",
    "reference": "ExamHeist GH-300 Q25 • GitHub Docs: Getting code suggestions in your IDE with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #25"
  },
  {
    "id": "EH-Q026",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Troubleshooting Missing Code Suggestions",
    "difficulty": "Medium",
    "question": "What reasons could apply if code suggestions are not working in your editor? (Choose three.)",
    "options": [
      "You do not have an active internet connection",
      "Your programming language is not supported",
      "You are working in files included in your .gitignore",
      "You do not have a valid GitHub Copilot license",
      "Your content exclusion is active and blocks the use of GitHub Copilot"
    ],
    "correctAnswer": [
      0,
      3,
      4
    ],
    "isMultiSelect": true,
    "explanation": "<p>Inline suggestions require: (1) an <strong>active internet connection</strong> to reach GitHub's inference service, (2) an active, <strong>valid GitHub Copilot license/seat</strong>, and (3) that the current file is <strong>not blocked by an active repository or organization Content Exclusion rule</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> The raw ExamHeist PDF erroneously picked <em>\"Your programming language is not supported\"</em> and dismissed Content Exclusion! In reality, Copilot attempts suggestions across virtually any text/code file (even niche languages) and <code>.gitignore</code> never disables Copilot, whereas an active <strong>Content Exclusion</strong> explicitly disables suggestions in matching files.</div>",
    "reference": "ExamHeist GH-300 Q26 (Corrected) • GitHub Docs: Troubleshooting common issues with GitHub Copilot",
    "communityStats": "Fact-Checked • ExamHeist #26"
  },
  {
    "id": "EH-Q027",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Applying Metrics API Insights to Development",
    "difficulty": "Medium",
    "question": "How can the insights gained from the metrics API be used to improve the development process in conjunction with GitHub Copilot? (Choose two.)",
    "options": [
      "Real-time debugging and error resolution statistics.",
      "Automated generation of complete project documentation.",
      "Detailed analysis of GitHub Copilot's suggestions vs. manual coding.",
      "Insights on the types of coding languages where GitHub Copilot is most helpful."
    ],
    "correctAnswer": [
      2,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>Because the <strong>Copilot Metrics API</strong> breaks down suggested vs. accepted completions and lines of code by programming language, editor, and active user cohort, engineering leaders can <strong>compare Copilot-assisted output trends</strong> and <strong>identify which programming languages see the highest acceptance and adoption</strong> (and where enablement/training may be needed).</p>",
    "reference": "ExamHeist GH-300 Q27 • GitHub Docs: REST API endpoints for Copilot metrics",
    "communityStats": "Verified • ExamHeist #27"
  },
  {
    "id": "EH-Q028",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Submitting Copilot Chat Feedback in the IDE",
    "difficulty": "Easy",
    "question": "How can users provide feedback about GitHub Copilot Chat using their IDE?",
    "options": [
      "By emailing the support team directly.",
      "Through the \"Share Feedback\" button in the Copilot Chat panel.",
      "By filling out a feedback form on the GitHub website.",
      "By posting on the GitHub forums."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Inside supported IDEs, users can submit product feedback directly from the Copilot Chat interface using the built-in <strong>Share Feedback</strong> control (alongside helpful/unhelpful rating icons on individual responses).</p>",
    "reference": "ExamHeist GH-300 Q28 • GitHub Docs: Giving feedback about GitHub Copilot Chat",
    "communityStats": "Verified • ExamHeist #28"
  },
  {
    "id": "EH-Q030",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Knowledge Base Content Types",
    "difficulty": "Medium",
    "question": "What types of content can GitHub Copilot Knowledge Base answer questions about? (Choose three.)",
    "options": [
      "compiled binaries",
      "code snippets",
      "design patterns",
      "screenshots",
      "documentation"
    ],
    "correctAnswer": [
      1,
      2,
      4
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>GitHub Copilot Knowledge Bases</strong> index Markdown documentation files (<code>.md</code>, <code>.mdx</code>) across selected repositories, enabling Copilot Chat to answer questions about <strong>documentation</strong>, architectural <strong>design patterns</strong> described in those docs, and embedded <strong>code snippets</strong>—but it does not index compiled binaries or raster screenshots.</p>",
    "reference": "ExamHeist GH-300 Q30 • GitHub Docs: Managing Copilot knowledge bases",
    "communityStats": "Verified • ExamHeist #30"
  },
  {
    "id": "EH-Q031",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Individual Payment Method",
    "difficulty": "Medium",
    "question": "If you are working on open source projects, GitHub Copilot Individual can be paid:",
    "options": [
      "Through an invoice or a credit card",
      "Through an Azure Subscription",
      "Based on the payment method in your user profile",
      "N/A - Copilot Individual is a free service for all open source projects"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Individual</strong> is billed directly to your personal GitHub account <strong>based on the payment method configured in your user profile</strong> (credit/debit card or PayPal). Invoice billing and Azure Subscription billing apply to organization/enterprise accounts.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> The raw ExamHeist PDF erroneously selected Option D (contradicting its own Q42!). GitHub Copilot is <strong>not</strong> free for anyone merely working on an open-source project—complimentary access is granted only to <strong>verified students, teachers, and verified maintainers of popular open-source repositories</strong>.</div>",
    "reference": "ExamHeist GH-300 Q31 (Corrected) • GitHub Docs: About billing for GitHub Copilot Individual",
    "communityStats": "Fact-Checked • ExamHeist #31"
  },
  {
    "id": "EH-Q032",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Purpose of Organization Audit Logs",
    "difficulty": "Easy",
    "question": "What is the primary purpose of organization audit logs in GitHub Copilot Business?",
    "options": [
      "To track the number of lines of code suggested by Copilot",
      "To assign software licenses within the organization",
      "To monitor code conflicts across repositories",
      "To monitor administrator activities and actions within the organization"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Organization audit logs</strong> record security- and governance-relevant <strong>administrator activities and configuration changes</strong> (such as seat assignments/removals, policy changes, and content exclusion updates)—not line-of-code telemetry or merge conflicts.</p>",
    "reference": "ExamHeist GH-300 Q32 • GitHub Docs: Reviewing the audit log for your organization",
    "communityStats": "Verified • ExamHeist #32"
  },
  {
    "id": "EH-Q034",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Enterprise Pull Request Assistance",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot Enterprise assist in code reviews during the pull request process? (Choose two.)",
    "options": [
      "It generates a prose summary and bulleted list of key changes for pull requests.",
      "It can answer questions about the changeset of the pull request.",
      "It automatically merges pull requests after an automated review.",
      "It can validate the accuracy of the changes in the pull request."
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>On GitHub.com, <strong>GitHub Copilot Enterprise</strong> assists pull request workflows by <strong>generating PR descriptions/summaries</strong> (prose overview plus a bulleted list of file changes) and allowing reviewers to <strong>ask Copilot Chat questions about the pull request changeset/diff</strong>. It never auto-merges PRs or guarantees functional correctness without human review/CI.</p>",
    "reference": "ExamHeist GH-300 Q34 • GitHub Docs: Creating a pull request summary with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #34"
  },
  {
    "id": "EH-Q035",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Viewing Multiple Suggestions via Completions Panel",
    "difficulty": "Easy",
    "question": "How can you get multiple suggestions from GitHub Copilot?",
    "options": [
      "By using the inline chat functionality with the command /multiple",
      "By using @workspace in the chat window",
      "By opening the completions panel in your editor",
      "By asking for multiple suggestions using comments in your code"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Opening the <strong>GitHub Copilot Completions panel</strong> in your IDE (for example, pressing <code>Ctrl+Enter</code> in VS Code) synthesizes and displays up to 10 distinct completion candidates side by side so you can pick the best fit.</p>",
    "reference": "ExamHeist GH-300 Q35 • GitHub Docs: Seeing multiple suggestions in a new tab",
    "communityStats": "Verified • ExamHeist #35"
  },
  {
    "id": "EH-Q037",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Individual IDE Features",
    "difficulty": "Easy",
    "question": "Which Copilot Individual features are available when using a supported extension for Visual Studio, VS Code, or JetBrains IDEs? (Choose two.)",
    "options": [
      "Chat",
      "Pull Request Diff Analysis",
      "Code suggestions",
      "Knowledge Base"
    ],
    "correctAnswer": [
      0,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>A <strong>GitHub Copilot Individual</strong> subscription includes both <strong>inline code suggestions</strong> and <strong>GitHub Copilot Chat</strong> in Visual Studio, VS Code, and JetBrains IDEs. Pull Request Diff Analysis and Knowledge Bases are GitHub Copilot Enterprise features.</p>",
    "reference": "ExamHeist GH-300 Q37 • GitHub Docs: GitHub Copilot plans",
    "communityStats": "Verified • ExamHeist #37"
  },
  {
    "id": "EH-Q038",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Selecting a Plan for an Independent Contractor",
    "difficulty": "Easy",
    "question": "An independent contractor develops applications for a variety of different customers. Assuming no concerns from their customers, which GitHub Copilot plan is best suited?",
    "options": [
      "GitHub Copilot Individual",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Business",
      "GitHub Copilot Teams",
      "GitHub Copilot Business for non-GHE Customers"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>For a solo developer, freelancer, or independent contractor without centralized enterprise policy requirements from their clients, <strong>GitHub Copilot Individual</strong> is the most direct and cost-effective plan tied to their personal GitHub account.</p>",
    "reference": "ExamHeist GH-300 Q38 • GitHub Docs: About GitHub Copilot Individual",
    "communityStats": "Verified • ExamHeist #38"
  },
  {
    "id": "EH-Q040",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Plan Allowing Prompt and Suggestion Collection",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot plan allows for prompt and suggestion collection?",
    "options": [
      "GitHub Copilot Individuals",
      "GitHub Copilot Codespace",
      "GitHub Copilot Business",
      "GitHub Copilot Enterprise"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Individual</strong> (\"GitHub Copilot Individuals\") is the only plan that provides an optional telemetry setting allowing GitHub to collect prompts and code snippets for product improvement and model training. Copilot Business and Copilot Enterprise strictly prohibit prompt and suggestion retention/collection for training.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> The raw ExamHeist PDF erroneously marked <em>GitHub Copilot Enterprise</em>! Enterprise and Business enforce zero prompt/suggestion retention for model training; only <strong>Copilot Individual</strong> supports opt-in prompt and suggestion collection.</div>",
    "reference": "ExamHeist GH-300 Q40 (Corrected) • GitHub Copilot Trust Center: Data Collection by Plan",
    "communityStats": "Fact-Checked • ExamHeist #40"
  },
  {
    "id": "EH-Q042",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Individual Billing Cycles",
    "difficulty": "Easy",
    "question": "How is GitHub Copilot Individual billed? (Choose two.)",
    "options": [
      "Free (not billed) for all open source projects",
      "Monthly, as metered service based on actual consumption",
      "Annually as a subscription",
      "Monthly as a subscription"
    ],
    "correctAnswer": [
      2,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>GitHub Copilot Individual</strong> is offered on a flat-rate subscription basis billed either <strong>monthly</strong> (<code>$10/month</code>) or <strong>annually</strong> (<code>$100/year</code>), rather than metered per-token consumption for standard completions.</p>",
    "reference": "ExamHeist GH-300 Q42 • GitHub Docs: About billing for GitHub Copilot",
    "communityStats": "Verified • ExamHeist #42"
  },
  {
    "id": "EH-Q043",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Modifying Copilot Seat Assignments via REST API",
    "difficulty": "Medium",
    "question": "Which REST API endpoint is used to modify details about a GitHub Copilot Business subscription? (Choose two.)",
    "options": [
      "Add teams to the Copilot subscription for an organization.",
      "Remove teams from the Copilot subscription for an organization.",
      "Upgrade or downgrade the subscription tier",
      "Migrate Copilot seat assignments between GitHub organizations",
      "Reassign Copilot seats based on GitHub repository size"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>The <strong>Copilot User Management REST API</strong> provides endpoints to <strong>add teams (or users) to an organization's Copilot subscription</strong> (<code>POST /orgs/{org}/copilot/billing/selected_teams</code>) and <strong>remove teams (or users) from the subscription</strong> (<code>DELETE /orgs/{org}/copilot/billing/selected_teams</code>). Plan tier changes cannot be executed via these REST endpoints.</p>",
    "reference": "ExamHeist GH-300 Q43 • GitHub Docs: REST API endpoints for Copilot user management",
    "communityStats": "Verified • ExamHeist #43"
  },
  {
    "id": "EH-Q045",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Characteristics of Copilot Knowledge Bases",
    "difficulty": "Easy",
    "question": "Which of the following is correct about GitHub Copilot Knowledge Bases?",
    "options": [
      "All file types are indexed",
      "Indexing is static",
      "All repos are indexed",
      "It is an Enterprise feature"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Copilot Knowledge Bases</strong> is exclusively a <strong>GitHub Copilot Enterprise</strong> feature. Only Markdown documentation files in explicitly selected repositories are indexed (not all file types or all repositories automatically), and indexes update dynamically when repositories change.</p>",
    "reference": "ExamHeist GH-300 Q45 • GitHub Docs: Managing Copilot knowledge bases",
    "communityStats": "Verified • ExamHeist #45"
  },
  {
    "id": "EH-Q046",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Interacting with GitHub Copilot via GitHub CLI",
    "difficulty": "Easy",
    "question": "What method can be used to interact with GitHub Copilot?",
    "options": [
      "From a watch window in an IDE debug session",
      "By using a properly configured GitHub CLI",
      "From a web browser at https://github.copilot.com",
      "By using chat capabilities in NeoVim"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Developers can interact with GitHub Copilot directly in the terminal <strong>by using a properly configured GitHub CLI</strong> with the Copilot extension (<code>gh copilot suggest</code> and <code>gh copilot explain</code>).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> In the raw ExamHeist PDF, Q46 erroneously marked Option A while its duplicate Q155 marked Option D! Watch windows do not host Copilot prompts, <code>https://github.copilot.com</code> is not a real URL (web chat lives on <code>github.com/copilot</code>), and Neovim does not have official GitHub Copilot Chat support. <strong>GitHub CLI</strong> is the only valid method listed.</div>",
    "reference": "ExamHeist GH-300 Q46 / Q155 (Corrected) • GitHub Docs: Using GitHub Copilot in the command line",
    "communityStats": "Fact-Checked • ExamHeist #46"
  },
  {
    "id": "EH-Q047",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "IdP Seat Management for Non-GitHub Repositories (GHE Managed Users / Non-GHE)",
    "difficulty": "Medium",
    "question": "A company is currently storing code in BitBucket and would like to use GitHub Copilot. Which GitHub Copilot plan will be most cost effective to allow them to manage users with their Identity Provider (e.g. Okta)?",
    "options": [
      "GitHub Copilot Individual",
      "GitHub Copilot Enterprise",
      "GitHub Copilot Teams",
      "GitHub Copilot Business for non-GHE customers"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Business for non-GHE customers</strong> (using Enterprise Managed Users / Copilot-only enterprise accounts) is purpose-built for organizations hosting repositories externally (such as in Bitbucket, GitLab, or Azure Repos) that want SAML/OIDC SCIM user provisioning via an Identity Provider like <strong>Okta</strong> or <strong>Entra ID</strong> without paying for full GitHub Enterprise seats.</p>",
    "reference": "ExamHeist GH-300 Q47 • GitHub Docs: Subscribing to Copilot as a non-GHE customer",
    "communityStats": "Verified • ExamHeist #47"
  },
  {
    "id": "EH-Q048",
    "practiceSet": "ExamHeist Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Effect of Training on Common Code Patterns",
    "difficulty": "Easy",
    "question": "What is a likely effect of GitHub Copilot being trained on commonly used code patterns?",
    "options": [
      "Suggest completely novel projects, while reducing time on a project.",
      "Suggest innovative coding solutions that are not yet popular.",
      "Suggest homogeneous solutions if provided a diverse data set.",
      "Suggest code snippets that reflect the most common practices in the training data."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Because Large Language Models predict tokens probabilistically from patterns prevalent in their training corpus, GitHub Copilot tends to <strong>suggest code snippets reflecting the most widely used idioms and practices present in its training data</strong> (which also means brand-new APIs or niche frameworks may be underrepresented).</p>",
    "reference": "ExamHeist GH-300 Q48 • GitHub Docs: About GitHub Copilot model behavior",
    "communityStats": "Verified • ExamHeist #48"
  },
  {
    "id": "EH-Q049",
    "practiceSet": "ExamHeist Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Deprecated Syntax in Copilot Suggestions",
    "difficulty": "Easy",
    "question": "How does GitHub Copilot typically handle code suggestions that involve deprecated features or syntax of programming languages?",
    "options": [
      "GitHub Copilot always filters out deprecated elements to promote the use of current standards.",
      "GitHub Copilot may suggest deprecated syntax or features if they are present in its training data.",
      "GitHub Copilot rejects all prompts involving deprecated features to avoid compilation errors.",
      "GitHub Copilot automatically updates deprecated features in its suggestions to the latest version."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Because older or deprecated APIs often appear frequently in historical public repositories, <strong>GitHub Copilot may still suggest deprecated syntax or methods if they are prevalent in its training data</strong> (or surrounding project files). Developers should specify target framework versions in prompts or custom instructions and verify generated code.</p>",
    "reference": "ExamHeist GH-300 Q49 • Microsoft Learn: Limitations of GitHub Copilot",
    "communityStats": "Verified • ExamHeist #49"
  },
  {
    "id": "EH-Q050",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Lifecycle Steps of a Copilot Code Suggestion",
    "difficulty": "Medium",
    "question": "Identify the steps involved in the life cycle of a GitHub Copilot code suggestion? (Choose two.)",
    "options": [
      "Processing telemetry data",
      "Generate suggestions",
      "Retraining the model",
      "Storing user data",
      "Capturing the user's context"
    ],
    "correctAnswer": [
      1,
      4
    ],
    "isMultiSelect": true,
    "explanation": "<p>In the real-time request pipeline of a GitHub Copilot inline completion, the IDE extension first <strong>captures the user's context</strong> (cursor prefix/suffix, neighboring tabs, language metadata), transmits the prompt through the proxy/filters to the LLM to <strong>generate suggestions</strong>, and streams filtered candidates back to the editor—without retraining the model or storing Business/Enterprise prompts.</p>",
    "reference": "ExamHeist GH-300 Q50 • GitHub Copilot Trust Center: How GitHub Copilot Works",
    "communityStats": "Verified • ExamHeist #50"
  },
  {
    "id": "EH-Q051",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Pre-Processing in Copilot Chat Data Flow",
    "difficulty": "Medium",
    "question": "What role does the pre-processing of user input play in the data flow of GitHub Copilot Chat?",
    "options": [
      "It formats the output response before presenting it to the user.",
      "It filters out irrelevant information from the user's input prompt.",
      "It enriches the input prompt with additional context before passing it to the language model.",
      "It directly generates a response based on the user's input prompt."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>During <strong>pre-processing</strong> in GitHub Copilot Chat's data pipeline, the client/service <strong>enriches the user's raw prompt with relevant contextual signals</strong> (active selection, open files, chat history, workspace symbols, and system instructions) before sending the assembled prompt to the LLM.</p>",
    "reference": "ExamHeist GH-300 Q51 • Microsoft Learn: How GitHub Copilot processes prompts",
    "communityStats": "Verified • ExamHeist #51"
  },
  {
    "id": "EH-Q052",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Post-Processing Checks Before Returning Suggestions",
    "difficulty": "Medium",
    "question": "What are the additional checks that need to pass before the GitHub Copilot responses are submitted to the user? (Choose two.)",
    "options": [
      "Code quality",
      "Compatibility with user-specific settings",
      "Performance benchmarking",
      "Suggestions matching public code (optional based on settings)"
    ],
    "correctAnswer": [
      0,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>During <strong>post-processing</strong> on the Copilot proxy server—after the LLM generates candidate tokens and before responses reach the IDE—suggestions pass through automated <strong>code quality / security vulnerability filters</strong> (blocking SQL injection, hardcoded credentials, XSS, path injection) as well as the optional <strong>duplication detection filter for suggestions matching public code</strong> (~150+ characters).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> The raw ExamHeist PDF erroneously picked <em>\"Compatibility with user-specific settings\"</em> instead of <em>\"Code quality\"</em>. Official GitHub Copilot architecture documentation explicitly names <strong>Code quality (security vulnerability filtering)</strong> and <strong>Suggestions matching public code (optional)</strong> as the two post-generation proxy checks.</div>",
    "reference": "ExamHeist GH-300 Q52 (Corrected) • Microsoft Learn: GitHub Copilot Post-Processing Checks",
    "communityStats": "Fact-Checked • ExamHeist #52 / ExamTopics"
  },
  {
    "id": "EH-Q053",
    "practiceSet": "ExamHeist Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Potential Limitations of GitHub Copilot Chat",
    "difficulty": "Easy",
    "question": "What are the potential limitations of GitHub Copilot Chat? (Choose two.)",
    "options": [
      "Ability to handle complex code structures",
      "Limited training data",
      "Extensive support for all programming languages",
      "No biases in code suggestions"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>Key limitations of GitHub Copilot Chat include challenges in <strong>handling deeply nested, large-scale, or highly complex code structures</strong> (due to context window bounds and multi-system reasoning limits) and <strong>limited training data</strong> for proprietary, brand-new, or niche languages/APIs.</p>",
    "reference": "ExamHeist GH-300 Q53 • Microsoft Learn: Limitations of GitHub Copilot",
    "communityStats": "Verified • ExamHeist #53"
  },
  {
    "id": "EH-Q070",
    "practiceSet": "ExamHeist Bank",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Role of Chat History in Copilot Suggestions",
    "difficulty": "Easy",
    "question": "What role does chat history play in GitHub Copilot's code suggestions?",
    "options": [
      "Chat history is irrelevant to GitHub Copilot and does not affect its functionality.",
      "Chat history provides context to GitHub Copilot, improving the relevance and accuracy of its code suggestions.",
      "Chat history is stored and shared with other users to enhance collaboration.",
      "Chat history is used to train the GitHub Copilot model in real-time."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Within an active Copilot Chat thread, prior turns in the <strong>chat history are passed as conversational context</strong> so follow-up prompts stay grounded in earlier constraints, decisions, and code snippets. (Starting a fresh topic in a new chat thread prevents stale history from polluting unrelated tasks.)</p>",
    "reference": "ExamHeist GH-300 Q70 • GitHub Docs: Prompt engineering for Copilot Chat",
    "communityStats": "Verified • ExamHeist #70"
  },
  {
    "id": "EH-Q071",
    "practiceSet": "ExamHeist Bank",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Techniques to Improve Copilot Prompts",
    "difficulty": "Medium",
    "question": "What are two techniques that can be used to improve prompts to GitHub Copilot? (Choose two.)",
    "options": [
      "Provide specific success criteria",
      "Provide links to supporting documentation",
      "Provide all information about the utilized files",
      "Provide insight on where to get the content from to get a response."
    ],
    "correctAnswer": [
      0,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>Effective prompt engineering for GitHub Copilot relies on: (1) <strong>defining specific success criteria</strong> (expected inputs, outputs, edge cases, and constraints) and (2) <strong>pointing Copilot to the specific context/files to draw content from</strong> (e.g., via <code>#file</code>, <code>#selection</code>, or <code>@workspace</code>)—rather than pasting external web URLs (which standard IDE completions do not crawl) or dumping every file indiscriminately and overflowing the context window.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> Note that in the raw ExamHeist PDF, Q71 marked <em>AC</em> while its exact duplicate Q141 marked <em>AD</em>! Official GitHub prompt-crafting guidance confirms <strong>A and D</strong> (specific success criteria + targeted context pointers).</div>",
    "reference": "ExamHeist GH-300 Q71 / Q141 (Corrected) • GitHub Docs: Best practices for prompting GitHub Copilot",
    "communityStats": "Fact-Checked • ExamHeist #71"
  },
  {
    "id": "EH-Q075",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Copilot in the SDLC Design Phase",
    "difficulty": "Easy",
    "question": "In what ways can GitHub Copilot contribute to the design phase of the Software Development Life Cycle (SDLC)?",
    "options": [
      "GitHub Copilot can generate user interface (UI) prototypes without prompting.",
      "GitHub Copilot can suggest design patterns and best practices relevant to the project.",
      "GitHub Copilot can independently create a complete software design.",
      "GitHub Copilot can manage design team collaboration and version control."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>During the <strong>design phase</strong> of the SDLC, developers and architects can use GitHub Copilot Chat to brainstorm architecture trade-offs and <strong>suggest appropriate software design patterns, data models, and best practices</strong> tailored to the project's requirements.</p>",
    "reference": "ExamHeist GH-300 Q75 • Microsoft Learn: Developer use cases for AI with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #75"
  },
  {
    "id": "EH-Q076",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Limitations of Copilot During Code Refactoring",
    "difficulty": "Easy",
    "question": "Are there any limitations to consider when using GitHub Copilot for code refactoring?",
    "options": [
      "GitHub Copilot may not always produce optimized or best-practice code for refactoring.",
      "GitHub Copilot always produces bug-free code during refactoring.",
      "GitHub Copilot understands the context of your entire project and refactors code accordingly.",
      "GitHub Copilot can only be used with a limited set of programming languages."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>When refactoring code with GitHub Copilot, <strong>suggestions are not guaranteed to be optimal, bug-free, or aligned with every project-wide best practice</strong>—so developers must review refactored logic and run unit/integration test suites to verify behavior preservation.</p>",
    "reference": "ExamHeist GH-300 Q76 • GitHub Docs: Refactoring code with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #76"
  },
  {
    "id": "EH-Q077",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Minimizing Developer Context Switching",
    "difficulty": "Easy",
    "question": "How does GitHub Copilot assist developers in minimizing context switching?",
    "options": [
      "GitHub Copilot can predict and prevent bugs before they occur.",
      "GitHub Copilot allows developers to stay in their IDE.",
      "GitHub Copilot can completely replace the need for human collaboration.",
      "GitHub Copilot can automatically handle project management tasks."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>By surfacing inline completions, API explanations, documentation lookups, and debugging help directly inside the editor, <strong>GitHub Copilot keeps developers in flow inside their IDE</strong> instead of constantly switching out to search engines and external browser tabs.</p>",
    "reference": "ExamHeist GH-300 Q77 • GitHub Research: Quantifying GitHub Copilot's impact on developer productivity",
    "communityStats": "Verified • ExamHeist #77"
  },
  {
    "id": "EH-Q078",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Limitations in Maintaining Large Existing Codebases",
    "difficulty": "Easy",
    "question": "What are the potential limitations of GitHub Copilot in maintaining existing codebases?",
    "options": [
      "GitHub Copilot's suggestions are always aware of the entire codebase.",
      "GitHub Copilot can refactor and optimize the entire codebase up to 10,000 lines of code.",
      "GitHub Copilot can independently manage and resolve all merge conflicts in version control.",
      "GitHub Copilot might not fully understand the context and dependencies within a large codebase."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Because LLM prompts operate within finite token windows and selective retrieval, <strong>GitHub Copilot might not automatically see or understand every transitive dependency, cross-service contract, or architectural invariant across a large existing codebase</strong>.</p>",
    "reference": "ExamHeist GH-300 Q78 • Microsoft Learn: Limitations of GitHub Copilot in large codebases",
    "communityStats": "Verified • ExamHeist #78"
  },
  {
    "id": "EH-Q079",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Assisting with Code Documentation",
    "difficulty": "Easy",
    "question": "How can GitHub Copilot aid developers in writing documentation for their code?",
    "options": [
      "GitHub Copilot can suggest summaries or descriptions based on the code's functionality.",
      "GitHub Copilot can only generate content in markdown format.",
      "GitHub Copilot can automatically generate complete and detailed documentation.",
      "GitHub Copilot cannot assist in writing documentation or comments."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Using commands such as <code>/doc</code> or inline comment prompts, <strong>GitHub Copilot analyzes a function, class, or module and suggests accurate docstrings, API descriptions, and summaries based on the code's functionality</strong> across JSDoc, XML docs, Python docstrings, Markdown, and more.</p>",
    "reference": "ExamHeist GH-300 Q79 • GitHub Docs: Documenting legacy code with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #79"
  },
  {
    "id": "EH-Q080",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Reducing Manual Boilerplate Code",
    "difficulty": "Easy",
    "question": "How does GitHub Copilot assist developers in reducing the amount of manual boilerplate code they write?",
    "options": [
      "By refactoring the entire codebase to eliminate boilerplate code without developer input.",
      "By suggesting code snippets that can be reused across different parts of the project.",
      "By engaging in real-time collaboration with multiple developers to write boilerplate code.",
      "By predicting future coding requirements and pre-emptively generating boilerplate code"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot accelerates repetitive scaffolding (DTOs, CRUD handlers, configuration blocks, repetitive test harnesses) <strong>by suggesting context-aware, reusable code snippets patterned on surrounding files in the project</strong>.</p>",
    "reference": "ExamHeist GH-300 Q80 • Microsoft Learn: Productivity gains with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #80"
  },
  {
    "id": "EH-Q081",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Productivity Scenarios for Copilot Chat",
    "difficulty": "Easy",
    "question": "Which scenarios can GitHub Copilot Chat be used to increase productivity? (Choose two.)",
    "options": [
      "Create a documentation file for the newly created code base.",
      "Fast tracking of release management activities to move code to production main branch.",
      "A project plan for the team needs to be generated using a project management software.",
      "A developer is added to a new project and would like to understand the current software code."
    ],
    "correctAnswer": [
      0,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>GitHub Copilot Chat</strong> excels at developer-facing codebase tasks such as <strong>drafting README/documentation files for a codebase</strong> and <strong>onboarding new developers by explaining unfamiliar modules, control flow, and architecture</strong>. It does not execute production release pipelines or drive external project-management tools on its own.</p>",
    "reference": "ExamHeist GH-300 Q81 • GitHub Docs: Copilot Chat Cookbook",
    "communityStats": "Verified • ExamHeist #81"
  },
  {
    "id": "EH-Q082",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Identifying Security Issues via Vulnerability Patterns",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot Chat help to fix security issues in your codebase?",
    "options": [
      "By automatically refactoring the entire codebase to remove vulnerabilities.",
      "By annotating the given suggestions with known vulnerability patterns.",
      "By enforcing strict coding standards that prevent the introduction of vulnerabilities.",
      "By providing detailed reports on the security vulnerabilities present in the codebase."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot incorporates AI-based security filtering and guidance that detects insecure coding anti-patterns (such as hardcoded credentials, SQL injection, and path traversal) and helps remediate issues <strong>by highlighting/annotating suggestions against known vulnerability patterns and proposing safer alternatives</strong>.</p>",
    "reference": "ExamHeist GH-300 Q82 • GitHub Blog & Docs: AI-powered security vulnerability filtering in GitHub Copilot",
    "communityStats": "Verified • ExamHeist #82"
  },
  {
    "id": "EH-Q089",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Getting Refactoring Suggestions in the Editor",
    "difficulty": "Medium",
    "question": "How can you use GitHub Copilot to get inline suggestions for refactoring your code? (Choose two.)",
    "options": [
      "By using the \"/fix\" command in GitHub Copilot in-line chat.",
      "By adding comments to your code and triggering a suggestion.",
      "By highlighting the code you want to fix, right-clicking, and selecting \"Refactor using GitHub Copilot.\"",
      "By highlighting the code you want to fix, right-clicking, and selecting \"Fix using GitHub Copilot.\"",
      "By running the gh copilot fix command."
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>To obtain refactoring suggestions directly in the editor, you can <strong>write descriptive code comments above/near the logic to trigger an inline suggestion</strong> or <strong>highlight the target block, right-click in the editor context menu, and choose Copilot's Refactor action (\"Refactor using GitHub Copilot\")</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> Note that in the raw ExamHeist PDF, Q89 marked <em>AC</em> while its duplicate Q173 marked <em>BC</em>. Note that <code>/fix</code> targets errors/bugs rather than clean-code refactoring, and <code>gh copilot fix</code> is not a valid CLI subcommand (only <code>suggest</code> and <code>explain</code> exist).</div>",
    "reference": "ExamHeist GH-300 Q89 / Q173 (Corrected) • GitHub Docs: Refactoring code with GitHub Copilot",
    "communityStats": "Fact-Checked • ExamHeist #89 / ExamTopics"
  },
  {
    "id": "EH-Q090",
    "practiceSet": "ExamHeist Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Caution with Mathematical Computations in Copilot",
    "difficulty": "Easy",
    "question": "What caution should developers exercise when using GitHub Copilot for assistance with mathematical computations?",
    "options": [
      "GitHub Copilot's capability to optimize complex mathematical algorithms beyond manual coding.",
      "GitHub Copilot's ability to execute and verify mathematical results in real-time.",
      "GitHub Copilot's automatic update of outdated mathematical formulas to modern standards.",
      "GitHub Copilot's reliance on pattern-based responses without verifying computation accuracy."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Because LLMs predict token sequences statistically rather than symbolically executing math, developers must watch out for <strong>GitHub Copilot's reliance on pattern-based responses without independently verifying numerical or formulaic accuracy</strong>, and always validate mathematical logic with unit tests.</p>",
    "reference": "ExamHeist GH-300 Q90 • Microsoft Learn: Responsible AI & Limitations of LLMs",
    "communityStats": "Verified • ExamHeist #90"
  },
  {
    "id": "EH-Q091",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Guiding Test Generation to Match Company Standards",
    "difficulty": "Easy",
    "question": "When using GitHub Copilot Chat to generate boilerplate code for various test types, how can you guide the AI to follow the testing standards of your company?",
    "options": [
      "By using a specific slash command in the prompt.",
      "By using a specific command in the terminal.",
      "By using a specific setting in GitHub Copilot's configuration.",
      "By using specific prompt examples in your chat request."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Using <strong>few-shot prompting—providing concrete prompt examples (or referencing an existing exemplar test file) in your chat request</strong>—guides GitHub Copilot Chat to match your company's naming conventions, mocking patterns, and assertion style.</p>",
    "reference": "ExamHeist GH-300 Q91 • GitHub Docs: Writing tests with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #91"
  },
  {
    "id": "EH-Q092",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Context Availability When Identifying Missing Tests",
    "difficulty": "Easy",
    "question": "When using GitHub Copilot to identify missing tests in your codebase, which of the following is the most important factor to consider?",
    "options": [
      "Having a high test coverage percentage in the codebase.",
      "Using well-known coding practices in your repository.",
      "Ensuring that the correct context is available to GitHub Copilot.",
      "Close all the tabs in your IDE that do not have tests in them."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>To accurately spot untested branches and missing edge cases, <strong>ensuring that the correct context is available to GitHub Copilot</strong>—both the source implementation under test AND the existing test suite (via open tabs, <code>#file</code> references, or selections)—is paramount. (Closing implementation tabs would actually hide the code being tested!)</p>",
    "reference": "ExamHeist GH-300 Q92 • GitHub Docs: Finding edge cases and missing tests with Copilot",
    "communityStats": "Verified • ExamHeist #92"
  },
  {
    "id": "EH-Q093",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Maintaining Consistency Across Unit Tests",
    "difficulty": "Easy",
    "question": "How can GitHub Copilot assist in maintaining consistency across your tests?",
    "options": [
      "By providing documentation references based on industry best practices.",
      "By automatically fixing all tests in the code based on the context.",
      "By identifying a pattern in the way you write tests and suggesting similar patterns for future tests.",
      "By writing the implementation code for the function based on context"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>When existing test files are open or present in the current file, GitHub Copilot uses neighboring-tab and in-file context to <strong>recognize your established test structure (Arrange-Act-Assert, fixtures, naming conventions) and suggest consistent patterns for subsequent tests</strong>.</p>",
    "reference": "ExamHeist GH-300 Q93 • GitHub Docs: Writing tests with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #93"
  },
  {
    "id": "EH-Q095",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Overall Impact of GitHub Copilot on Software Development",
    "difficulty": "Easy",
    "question": "Which of the following statements best describes the impact of GitHub Copilot on the software development process?",
    "options": [
      "It decreases software vulnerabilities from third party dependencies.",
      "It increases productivity by automating repetitive coding tasks.",
      "It reduces developer overhead by automating testing workflows.",
      "It replaces the need for developers in the software development process."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot's core value across the SDLC is that <strong>it increases developer productivity and velocity by automating repetitive boilerplate and routine coding tasks</strong>, freeing developers to focus on architecture, problem-solving, and review.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> The raw ExamHeist PDF marked Option C (<em>\"automating testing workflows\"</em>), which describes CI/CD test runners like GitHub Actions rather than Copilot's overarching SDLC role. Copilot generates code/test suggestions rather than executing automated testing pipelines.</div>",
    "reference": "ExamHeist GH-300 Q95 (Corrected) • GitHub Docs: About GitHub Copilot",
    "communityStats": "Fact-Checked • ExamHeist #95"
  },
  {
    "id": "EH-Q096",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "High-Effectiveness Use Cases for Copilot Chat",
    "difficulty": "Medium",
    "question": "Identify the right use cases where GitHub Copilot Chat is most effective. (Choose two.)",
    "options": [
      "Creation of end-to-end performance testing scenarios for a web application",
      "Creation of a unit test scenario for newly developed Python code",
      "Create a technical requirement specification from the business requirement documentation",
      "Explain a legacy COBOL code and translate the code to another language like C#"
    ],
    "correctAnswer": [
      1,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p><strong>GitHub Copilot Chat</strong> is directly optimized for code-centric tasks such as <strong>creating unit test scenarios for newly written code</strong> (e.g., Python functions) and <strong>explaining unfamiliar/legacy code (like COBOL) and translating it into modern languages (like C#)</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway (Dump Correction):</strong> The raw ExamHeist PDF erroneously selected Option A (full end-to-end load/performance testing scenarios, which depend on distributed infrastructure, production traffic profiles, and external load-testing harnesses) over Option D, which is one of GitHub's flagship documented Copilot Chat modernization use cases!</div>",
    "reference": "ExamHeist GH-300 Q96 (Corrected) • GitHub Docs: Copilot Chat Cookbook (Modernizing Legacy Code & Writing Unit Tests)",
    "communityStats": "Fact-Checked • ExamHeist #96"
  },
  {
    "id": "EH-Q097",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Why Code Review Remains Essential for AI-Generated Tests",
    "difficulty": "Easy",
    "question": "Why is code reviewing still necessary when using GitHub Copilot to write tests?",
    "options": [
      "Because GitHub Copilot generates the best code possible for the test scenario.",
      "Because GitHub Copilot can cover all possible scenarios in your test cases.",
      "Because GitHub Copilot replaces the need for manual testing.",
      "Because GitHub Copilot's generated test cases may not cover all possible scenarios."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Human review of AI-generated tests remains essential <strong>because GitHub Copilot's generated test cases may focus on happy paths, mirror subtle bugs in the implementation, or miss domain-specific edge cases and boundary conditions</strong>.</p>",
    "reference": "ExamHeist GH-300 Q97 • GitHub Docs: Validating tests generated by GitHub Copilot",
    "communityStats": "Verified • ExamHeist #97"
  },
  {
    "id": "EH-Q099",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Limitations of Copilot When Generating Unit Tests",
    "difficulty": "Easy",
    "question": "How can GitHub Copilot be limited when it comes to suggesting unit tests?",
    "options": [
      "GitHub Copilot's limitations in generating unit tests can vary based on the IDE version you are using.",
      "GitHub Copilot primarily suggests basic unit tests that focus on core functionalities, often requiring additional input from developers for comprehensive coverage.",
      "GitHub Copilot can handle any complexity in code and automatically generate appropriate unit tests.",
      "GitHub Copilot can generate all types of unit tests, including those for edge cases and complex integration scenarios."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Out of the box, <strong>GitHub Copilot primarily suggests foundational unit tests covering core/happy-path functionality and often needs explicit developer prompting to cover subtle edge cases, negative paths, and complex integration states</strong>.</p>",
    "reference": "ExamHeist GH-300 Q99 • Microsoft Learn: Generating tests with GitHub Copilot",
    "communityStats": "Verified • ExamHeist #99"
  },
  {
    "id": "EH-Q100",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Validating Content Exclusion Status in the IDE",
    "difficulty": "Easy",
    "question": "Where can you validate if GitHub Copilot is not returning suggestions because of content exclusions?",
    "options": [
      "The GitHub Copilot errors panel in your IDE",
      "The GitHub Copilot logs on GitHub.com under your user settings",
      "The code suggestions window will display a warning message",
      "The GitHub Copilot icon in the status bar of the editor will display a message"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>When an open file matches a repository or organization content exclusion rule, <strong>the GitHub Copilot icon in the IDE status bar changes (showing a slashed/disabled indicator) and hovering over it displays a message explaining why Copilot is disabled for that file</strong>.</p>",
    "reference": "ExamHeist GH-300 Q100 • GitHub Docs: Excluding content from GitHub Copilot",
    "communityStats": "Verified • ExamHeist #100"
  },
  {
    "id": "EH-Q101",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Indirect Context Leakage Across Excluded Files",
    "difficulty": "Hard",
    "question": "When can GitHub Copilot still use content that was excluded using content exclusion?",
    "options": [
      "When the user prompts with @workspace.",
      "When the repository level settings allow overrides by the user.",
      "If the content exclusion was configured at the enterprise level, and is overwritten at the organization level.",
      "If the contents of an excluded file are referenced in code that is not excluded, for example function calls."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Although content exclusions prevent Copilot from directly reading excluded files, <strong>indirect semantic information (such as function signatures, imported symbol names, or hover type hints provided by the IDE's language server) can still be visible when referenced inside non-excluded files</strong>.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Organizations cannot override enterprise exclusions to make them less restrictive—policies are additive—and users cannot override content exclusions locally.</div>",
    "reference": "ExamHeist GH-300 Q101 • GitHub Docs: Limitations of content exclusions",
    "communityStats": "Verified • ExamHeist #101"
  },
  {
    "id": "EH-Q103",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Git Repository Remote Requirement for Content Exclusions",
    "difficulty": "Medium",
    "question": "What is a limitation of content exclusions?",
    "options": [
      "Content exclusions can be worked around as it is only available for Git repositories.",
      "Repository administrators and organization owners cannot manage content exclusion settings.",
      "Content exclusions are only available in the GitHub Copilot Individual plan.",
      "Content exclusions can only be configured by an enterprise administrator."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Repository-specific content exclusions rely on matching the local workspace's <strong>Git remote URL</strong> against rules configured on GitHub. Consequently, <strong>if a file is copied outside a tracked Git repository (or its Git remote is stripped/changed), repository-bound content exclusions can be bypassed</strong> unless broader org/enterprise path rules apply.</p>",
    "reference": "ExamHeist GH-300 Q103 • GitHub Docs: Limitations of content exclusions",
    "communityStats": "Verified • ExamHeist #103"
  },
  {
    "id": "EH-Q104",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Granularity of Content Exclusions",
    "difficulty": "Medium",
    "question": "What content can be configured to be excluded with content exclusions? (Choose three.)",
    "options": [
      "Gists",
      "Repositories",
      "Files",
      "Lines in files",
      "Folders"
    ],
    "correctAnswer": [
      1,
      2,
      4
    ],
    "isMultiSelect": true,
    "explanation": "<p>Using fnmatch glob patterns in repository and organization settings, administrators can exclude entire <strong>repositories</strong> (e.g., <code>\"*\"</code>), specific <strong>folders/directories</strong> (e.g., <code>\"/secrets/**\"</code>), and specific <strong>files</strong> (e.g., <code>\"*.pem\"</code>). Content exclusions do <strong>not</strong> support excluding individual lines inside a file or Gists.</p>",
    "reference": "ExamHeist GH-300 Q104 • GitHub Docs: Configuring content exclusions for GitHub Copilot",
    "communityStats": "Verified • ExamHeist #104"
  },
  {
    "id": "EH-Q105",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Upgrading from Individual to Business for Content Exclusions",
    "difficulty": "Easy",
    "question": "A team is using GitHub Copilot Individual in their daily development activities. They need to exclude specific files from being used to inform code completion suggestions. How can they achieve this?",
    "options": [
      "Upgrade to Copilot Business",
      "Add a .gitignore file to the repo",
      "Have an organization owner configure content exclusions",
      "Have a repo administrator configure content exclusions",
      "Use the #file Chat variable to exclude the files"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusions</strong> are only available on <strong>GitHub Copilot Business</strong> and <strong>GitHub Copilot Enterprise</strong>—never on Copilot Individual. Therefore, a team on Copilot Individual must first <strong>upgrade to Copilot Business</strong> (or Enterprise) before repo admins or org owners can enforce content exclusions. Adding paths to <code>.gitignore</code> does not block Copilot.</p>",
    "reference": "ExamHeist GH-300 Q105 • GitHub Docs: Excluding content from GitHub Copilot",
    "communityStats": "Verified • ExamHeist #105"
  },
  {
    "id": "EH-Q106",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Troubleshooting Non-Working Content Exclusions",
    "difficulty": "Medium",
    "question": "What do you check when GitHub Copilot content exclusions are not working? (Choose two.)",
    "options": [
      "If GitHub Copilot can connect to the server selected in your user settings.",
      "If the user is in an organization that has content exclusions configured.",
      "If the content exclusion settings changed in the last 30 minutes or before that.",
      "If the user is part of the content exclusion team that limits the use of content exclusions."
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>When troubleshooting why a content exclusion hasn't blocked Copilot on a file, verify: (1) <strong>whether the user's Copilot seat belongs to the organization/enterprise where content exclusions are configured</strong> (e.g., not using an unmanaged Individual license) and (2) <strong>whether the rule was modified within the last 30 minutes</strong>, since IDE extensions take up to 30 minutes to refresh updated policies unless reloaded.</p>",
    "reference": "ExamHeist GH-300 Q106 • GitHub Docs: Troubleshooting content exclusions",
    "communityStats": "Verified • ExamHeist #106"
  },
  {
    "id": "EH-Q107",
    "practiceSet": "ExamHeist Bank",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Best Practices Enhancing Copilot Suggestion Quality",
    "difficulty": "Easy",
    "question": "What practices enhance the quality of suggestions provided by GitHub Copilot? (Choose three.)",
    "options": [
      "Using meaningful variable names",
      "Clearly defining the problem or task",
      "Including personal information in the code comments",
      "Providing examples of desired output",
      "Use a .gitignore file to exclude irrelevant files"
    ],
    "correctAnswer": [
      0,
      1,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>Core prompt-crafting practices that boost Copilot accuracy include <strong>using descriptive/meaningful variable and function names</strong>, <strong>clearly stating the task or problem in comments/prompts</strong>, and <strong>supplying examples of desired input/output (few-shot prompting)</strong>. Never put PII in comments, and <code>.gitignore</code> has no effect on Copilot's prompt context.</p>",
    "reference": "ExamHeist GH-300 Q107 • GitHub Docs: Best practices for using GitHub Copilot",
    "communityStats": "Verified • ExamHeist #107"
  },
  {
    "id": "EH-Q111",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Organization-Level Duplication Detection Filter",
    "difficulty": "Easy",
    "question": "What GitHub Copilot feature can be configured at the organization level to prevent GitHub Copilot suggesting publicly available code snippets?",
    "options": [
      "GitHub Copilot Chat in the IDE",
      "GitHub Copilot access to Bing",
      "GitHub Copilot duplication detection filter",
      "GitHub Copilot Chat in GitHub Mobile"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Enabling the <strong>GitHub Copilot duplication detection filter</strong> (configured via the <em>Suggestions matching public code → Block</em> policy) checks candidate completions (~150+ characters) against public GitHub repositories and suppresses verbatim public matches before they reach the IDE.</p>",
    "reference": "ExamHeist GH-300 Q111 • GitHub Docs: Managing policies for Copilot in your organization",
    "communityStats": "Verified • ExamHeist #111"
  },
  {
    "id": "EH-Q112",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Events Recorded in Organization Audit Logs",
    "difficulty": "Medium",
    "question": "Which of the following GitHub Copilot Business related activities can be tracked using the organization audit logs?",
    "options": [
      "Accepted chat suggestions",
      "Changes to content exclusion settings",
      "Code suggestions made by GitHub Copilot",
      "Suggestions blocked by duplication detection filtering"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>The <strong>organization audit log</strong> records administrative governance events such as <strong>changes to content exclusion settings</strong> (<code>copilot.content_exclusion_changed</code>), seat assignments, and policy updates—never individual code suggestions, accepted chat turns, or duplication-filter blocks.</p>",
    "reference": "ExamHeist GH-300 Q112 • GitHub Docs: Audit log events for your organization (copilot category)",
    "communityStats": "Verified • ExamHeist #112"
  },
  {
    "id": "EH-Q114",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Suggesting Algorithmic and Data-Structure Optimizations",
    "difficulty": "Easy",
    "question": "How does GitHub Copilot suggest code optimizations for improved performance?",
    "options": [
      "By enforcing strict coding standards that ensure optimal performance.",
      "By providing detailed reports on the performance of the codebase.",
      "By analyzing the codebase and suggesting more efficient algorithms or data structures.",
      "By automatically rewriting the codebase to use more efficient code."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>When asked to optimize performance (e.g., via Copilot Chat or <code>/optimize</code>), GitHub Copilot inspects the provided code context and <strong>suggests more efficient algorithms, data structures, or reduced-complexity implementations</strong> (such as replacing nested linear scans with a hash map lookup).</p>",
    "reference": "ExamHeist GH-300 Q114 • GitHub Docs: Refactoring and optimizing code with Copilot",
    "communityStats": "Verified • ExamHeist #114"
  },
  {
    "id": "EH-Q115",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Configuring File Exclusions via GitHub UI Settings",
    "difficulty": "Easy",
    "question": "What is the correct way to exclude specific files from being used by GitHub Copilot Business during code suggestions?",
    "options": [
      "Rename the files to include the suffix _no_copilot",
      "Modify the .gitignore file to include the specific files",
      "Use the GitHub Copilot settings in the user interface to exclude files",
      "Add the specific files to a copilot.ignore file"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Content exclusions in GitHub Copilot Business/Enterprise are configured exclusively through <strong>the GitHub Copilot settings page in the GitHub.com web UI</strong> (at the repository, organization, or enterprise level using YAML fnmatch rules)—not via <code>.gitignore</code>, <code>copilot.ignore</code>, or filename suffixes.</p>",
    "reference": "ExamHeist GH-300 Q115 • GitHub Docs: Configuring content exclusions for GitHub Copilot",
    "communityStats": "Verified • ExamHeist #115"
  },
  {
    "id": "EH-Q116",
    "practiceSet": "ExamHeist Bank",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Direct Effects of Content Exclusions",
    "difficulty": "Easy",
    "question": "What are the effects of content exclusions? (Choose two.)",
    "options": [
      "The IDE will not count coding suggestions in the excluded content.",
      "The excluded content is no longer used while debugging the code.",
      "The excluded content is not directly available to GitHub Copilot to use as context.",
      "GitHub Copilot suggestions are no longer available in the excluded files."
    ],
    "correctAnswer": [
      2,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>When a file matches a content exclusion rule, two direct effects apply: (1) <strong>GitHub Copilot inline completions and chat suggestions are disabled inside the excluded file</strong>, and (2) <strong>the contents of the excluded file are not directly read or sent as context for suggestions in other files</strong>. Normal IDE debugging is unaffected.</p>",
    "reference": "ExamHeist GH-300 Q116 • GitHub Docs: Excluding content from GitHub Copilot",
    "communityStats": "Verified • ExamHeist #116"
  },
  {
    "id": "EH-Q177",
    "practiceSet": "ExamHeist Bank",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Team Consistency Benefits of GitHub Copilot",
    "difficulty": "Easy",
    "question": "What is a key benefit of using GitHub Copilot within a team environment?",
    "options": [
      "Automatically merges all team pull requests",
      "Encourages code consistency by offering similar suggestions to team members",
      "Generates team standup notes",
      "Replaces the need for any code review process"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Because GitHub Copilot grounds completions in the shared repository's existing patterns (and shared custom instructions), it <strong>helps foster code consistency across a team by suggesting aligned idioms and conventions to team members</strong>—while keeping human code reviews intact.</p>",
    "reference": "ExamHeist GH-300 Q177 • Microsoft Learn: Using GitHub Copilot across engineering teams",
    "communityStats": "Verified • ExamHeist #177"
  },
  {
    "id": "EH-Q178",
    "practiceSet": "ExamHeist Bank",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Transitioning Developers to a New Programming Language",
    "difficulty": "Easy",
    "question": "How can GitHub Copilot facilitate a smooth transition for developers to a new programming language? (Choose two)",
    "options": [
      "GitHub Copilot can provide real-time guidance and support to help the developers learn the syntax and best practices of the new language.",
      "GitHub Copilot's /understand command will help GitHub Copilot to understand code written in a targeted programming language.",
      "GitHub Copilot can convert comments into code to grasp the syntax and nuances of a new programming language.",
      "GitHub Copilot Chat can provide guidance and support for common coding tasks and challenges in the targeted programming language."
    ],
    "correctAnswer": [
      0,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>When adopting an unfamiliar language, <strong>GitHub Copilot provides real-time inline guidance on idiomatic syntax and best practices</strong> while <strong>GitHub Copilot Chat interactively explains concepts, translates idioms from familiar languages, and coaches developers through common coding tasks</strong>. (Note: there is no <code>/understand</code> slash command—the real command is <code>/explain</code>.)</p>",
    "reference": "ExamHeist GH-300 Q178 • GitHub Docs: Learning a new programming language with Copilot",
    "communityStats": "Verified • ExamHeist #178"
  },
  {
    "id": "EH-Q180",
    "practiceSet": "ExamHeist Bank",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Legal and Ethical Risks of Using GitHub Copilot",
    "difficulty": "Medium",
    "question": "What are the potential legal and ethical risks of using GitHub Copilot? (Select three)",
    "options": [
      "GitHub Copilot may accidentally suggest hard-coded secrets from its training data.",
      "GitHub Copilot's suggestions may contain licensed code without providing necessary attribution.",
      "GitHub Copilot may suggest code that contains security vulnerabilities.",
      "GitHub Copilot may decrease developer productivity while processing far-fetched requests."
    ],
    "correctAnswer": [
      0,
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>Core legal, IP, and security/ethical risks that organizations mitigate through Copilot policies, secret scanning, code review, and vulnerability filtering include: (1) <strong>potential exposure of hard-coded secrets/PII patterns</strong>, (2) <strong>suggestions matching open-source licensed code without attribution</strong> (mitigated by the public-code duplication filter and Code Referencing), and (3) <strong>suggestions containing insecure coding vulnerabilities</strong>.</p>",
    "reference": "ExamHeist GH-300 Q180 • GitHub Copilot Trust Center: Intellectual Property, Privacy & Security",
    "communityStats": "Verified • ExamHeist #180"
  },
  {
    "id": "L26-Q001",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Rating Copilot Chat Responses in VS Code",
    "difficulty": "Easy",
    "question": "A developer is using Copilot Chat in VS Code and wants to mark a specific response as helpful or unhelpful. Which action provides this rating?",
    "options": [
      "By posting on social media in hopes that it will generate discussions and action",
      "Sending emails to GitHub support to get feedback from the support team",
      "Select the thumbs up or thumbs down icon next to the response.",
      "Through community forums dedicated to GitHub Copilot feature requests"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>In <strong>Visual Studio Code</strong>, hovering over or viewing a Copilot Chat response reveals inline <strong>thumbs up (Helpful) and thumbs down (Unhelpful)</strong> icons directly next to the message to rate that specific response.</p>",
    "reference": "2026 Practice Exam Q1 • GitHub Docs: Asking GitHub Copilot questions in your IDE",
    "communityStats": "Verified • 2026 Practice Exam #1"
  },
  {
    "id": "L26-Q002",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Learning New Languages via Code Translation & Explanation",
    "difficulty": "Easy",
    "question": "You've written a short JavaScript function that filters users over a certain age. As you learn Go, you want to understand how this same logic works in Go. What's the most effective way to learn using GitHub Copilot Chat?",
    "options": [
      "ask Copilot Chat to write the Go version only without explanation and test it later yourself",
      "ask Copilot Chat to rewrite the function in TypeScript before trying Go, since it's more similar",
      "ask Copilot Chat to convert the JavaScript code into Go and explain each part of the translation",
      "ask Copilot to run the JavaScript code and copy the output into a Go file to generate equivalent logic"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Asking <strong>Copilot Chat to translate the JavaScript function into Go and explain each part of the translation</strong> maps familiar concepts (array filtering, predicates) directly to Go idioms (slices, structs, typed loops) so you understand both syntax and semantics.</p>",
    "reference": "2026 Practice Exam Q2 • GitHub Docs: Learning a new programming language with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #2"
  },
  {
    "id": "L26-Q003",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Delegating Repository Issues to Copilot Cloud / Coding Agent",
    "difficulty": "Medium",
    "question": "A maintainer wants Copilot to implement a well-defined repository issue in the background on GitHub and open a pull request for review. Which workflow fits?",
    "options": [
      "Use IDE agent mode to perform the work in the maintainer's local workspace.",
      "Create a Copilot Space containing the issue and ask for an explanation of it.",
      "Ask Copilot code review to examine an existing pull request for the issue.",
      "Delegate the issue to the Copilot cloud agent with clear acceptance criteria."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Assigning/delegating an issue to the <strong>GitHub Copilot coding (cloud) agent</strong> with clear acceptance criteria spins up an ephemeral cloud development environment powered by GitHub Actions in the background on GitHub, implements and tests the changes, and opens a draft pull request for human review.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <strong>IDE agent mode</strong> runs synchronously inside the developer's local editor workspace, whereas the <strong>Copilot cloud/coding agent</strong> runs asynchronously in the background on GitHub and opens a PR.</div>",
    "reference": "2026 Practice Exam Q3 • GitHub Docs: About GitHub Copilot coding agent",
    "communityStats": "Verified • 2026 Practice Exam #3"
  },
  {
    "id": "L26-Q004",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Chat Input Pre-Processing Pipeline",
    "difficulty": "Easy",
    "question": "How does GitHub Copilot Chat process user input before generating a response?",
    "options": [
      "Copilot Chat only accepts natural language queries and ignores code snippets to avoid overloading the model.",
      "Copilot Chat analyzes user input and automatically executes any code snippets to test their behavior before responding.",
      "Copilot Chat pre-processes user input, combines it with contextual information such as open files and repository name, and sends it to a large language model.",
      "Copilot Chat sends raw user input directly to the large language model without any context or pre-processing to prevent errors in understanding what users want."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Before calling the LLM, <strong>Copilot Chat pre-processes the user's prompt and enriches it with relevant workspace/editor context</strong> (active selection, open files, repository metadata, conversation history, and custom instructions).</p>",
    "reference": "2026 Practice Exam Q4 • GitHub Copilot Trust Center: How Copilot Chat Works",
    "communityStats": "Verified • 2026 Practice Exam #4"
  },
  {
    "id": "L26-Q005",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Outbound Post-Processing Checks on Inline Suggestions",
    "difficulty": "Medium",
    "question": "Which checks can be applied to generated Copilot inline suggestions before they are returned to the developer? (select two)",
    "options": [
      "Validating the suggestion by deploying it to a test environment.",
      "Comparing each suggestion with all acceptance criteria in the issue tracker.",
      "Running the repository's test suite against each generated suggestion.",
      "Checking for harmful content and potentially insecure code in the suggestion.",
      "Checking for matches to public code, subject to the configured matching policy."
    ],
    "correctAnswer": [
      3,
      4
    ],
    "isMultiSelect": true,
    "explanation": "<p>Before inline suggestions are displayed in the editor, the Copilot proxy performs post-processing checks including: (1) <strong>filtering harmful/offensive content and common insecure code vulnerabilities</strong> (hardcoded credentials, SQL injection, path injection) and (2) <strong>checking for verbatim matches (~150+ chars) against public GitHub code</strong> when duplication detection is enabled.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Inline completions never deploy code, execute your test suite, or inspect issue-tracker acceptance criteria.</div>",
    "reference": "2026 Practice Exam Q5 • GitHub Docs: How GitHub Copilot processes suggestions",
    "communityStats": "Verified • 2026 Practice Exam #5"
  },
  {
    "id": "L26-Q006",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Core Responsible AI Principles in Tool Development",
    "difficulty": "Easy",
    "question": "When developing AI-powered tools like GitHub Copilot, which of the following principles is most important to ensure Responsible AI?",
    "options": [
      "Ensuring that AI systems prioritize fairness, reliability, and transparency.",
      "Allowing the AI to make decisions without human oversight to increase innovation.",
      "Maximizing efficiency at the cost of user privacy.",
      "Using AI systems only for automating repetitive tasks without ethical concerns."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Microsoft and GitHub's Responsible AI framework centers on six core principles: <strong>Fairness, Reliability and Safety, Privacy and Security, Inclusiveness, Transparency, and Accountability</strong>—always keeping human oversight and privacy intact.</p>",
    "reference": "2026 Practice Exam Q6 • Microsoft Responsible AI Standard",
    "communityStats": "Verified • 2026 Practice Exam #6"
  },
  {
    "id": "L26-Q007",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Role of User Preferences and Custom Instructions",
    "difficulty": "Easy",
    "question": "What role do user preferences play in GitHub Copilot's suggestions?",
    "options": [
      "They have no impact on suggestions",
      "They only influence speed",
      "They limit the suggestions to one language",
      "They help tailor the suggestions to the user's style"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>User preferences, editor settings, and custom instructions <strong>help tailor GitHub Copilot's suggestions to match the developer's coding conventions, preferred libraries, and formatting style</strong>.</p>",
    "reference": "2026 Practice Exam Q7 • GitHub Docs: Customizing Copilot responses",
    "communityStats": "Verified • 2026 Practice Exam #7"
  },
  {
    "id": "L26-Q008",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Where Multi-Model Copilot AI Models Are Hosted",
    "difficulty": "Hard",
    "question": "Which statement correctly describes where GitHub Copilot's AI models are hosted?",
    "options": [
      "The IDE extension downloads the selected model to the developer's workstation.",
      "Each model is hosted directly by the company that originally developed it.",
      "Hosting depends on the selected model and the provider arrangements GitHub uses.",
      "The selected model runs in the same GitHub-owned Azure environment as the Copilot API."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Per GitHub's official <em>Hosting of models for GitHub Copilot</em> documentation, <strong>where inference runs depends on the selected model and GitHub's hosting arrangements</strong>—for example, OpenAI models run on GitHub's Azure infrastructure and OpenAI; Anthropic Claude models run across Amazon Bedrock, Google Cloud Vertex AI, and Anthropic; Gemini runs on Google Cloud; and select open-weight models run on Azure or partner hosts under zero-data-retention agreements.</p>",
    "reference": "2026 Practice Exam Q8 • GitHub Docs: Hosting of models for GitHub Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #8"
  },
  {
    "id": "L26-Q009",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Privacy Assurances for Copilot Business and Enterprise",
    "difficulty": "Easy",
    "question": "For GitHub Copilot Business and Enterprise, which privacy assurances apply to customer code and prompt data? (select two)",
    "options": [
      "Copilot connects to GitHub servers over a secure HTTPS connection by default",
      "Copilot maintains all prompt data for the lifetime of the subscription for audit purposes",
      "prompt and suggestion data are retained for 12 months for AI training",
      "GitHub does not use Business or Enterprise customer data to train its models"
    ],
    "correctAnswer": [
      0,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>For <strong>GitHub Copilot Business and Enterprise</strong>, all traffic is encrypted in transit via <strong>HTTPS/TLS by default</strong>, and <strong>GitHub never uses Business or Enterprise customer code, prompts, or suggestions to train foundational AI models</strong>.</p>",
    "reference": "2026 Practice Exam Q9 • GitHub Copilot Trust Center: Privacy & Security",
    "communityStats": "Verified • 2026 Practice Exam #9"
  },
  {
    "id": "L26-Q010",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "One-Shot vs. Few-Shot Prompting",
    "difficulty": "Easy",
    "question": "What is the primary difference between one-shot prompting and few-shot prompting when interacting with GitHub Copilot or other large language models?",
    "options": [
      "One-shot prompting uses a complete dataset, while few-shot prompting uses a minimal dataset",
      "One-shot prompting provides a single example, while few-shot prompting provides multiple examples to guide the model's response",
      "One-shot prompting requires the use of Copilot Chat, while few-shot prompting only works in the code editor",
      "One-shot prompting is less secure than few-shot prompting due to higher token reuse."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Zero-shot</strong> provides zero examples, <strong>one-shot prompting</strong> provides <strong>one concrete example</strong> of desired input/output, and <strong>few-shot prompting</strong> provides <strong>multiple (2+) examples</strong> to establish a clear pattern for the LLM to follow.</p>",
    "reference": "2026 Practice Exam Q10 • GitHub Docs: Prompt engineering for GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #10"
  },
  {
    "id": "L26-Q011",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Specifying Expected Inputs and Outcomes in Comments",
    "difficulty": "Easy",
    "question": "A developer asks GitHub Copilot to generate a function to process user input, but the suggestions are too generic. The prompt does not specify the required inputs or outputs. Which change supplies that missing information?",
    "options": [
      "Disable Copilot and re-enable it to refresh the session",
      "Add comments above the code explaining the expected input and desired outcome",
      "Refactor the function name to be shorter",
      "Rename the file to something more descriptive"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Writing <strong>clear comments above the function specifying parameter types, validation rules, and expected return values</strong> gives Copilot the exact input/output contract needed to produce specific, accurate implementations.</p>",
    "reference": "2026 Practice Exam Q11 • GitHub Docs: Best practices for prompting GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #11"
  },
  {
    "id": "L26-Q012",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Generating Node.js REST API Boilerplate & Sample JSON",
    "difficulty": "Easy",
    "question": "You're building a REST API in Node.js and want to quickly create boilerplate code and sample JSON responses for testing. How can GitHub Copilot help you in this task?",
    "options": [
      "Copilot can suggest complete testing functions and sample data based on the context of the code.",
      "Copilot can generate test data only after the API is deployed and running in a test environment.",
      "Copilot is limited to generating or commenting on code and cannot assist with test data or boilerplate code",
      "Copilot requires you to install a plugin for each language before it can generate any examples"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot uses your route handlers, schemas, and types to <strong>suggest both REST boilerplate/test functions and realistic mock JSON payloads directly in the editor</strong> without requiring deployment first.</p>",
    "reference": "2026 Practice Exam Q12 • GitHub Docs: Generating mock data and unit tests with Copilot",
    "communityStats": "Verified • 2026 Practice Exam #12"
  },
  {
    "id": "L26-Q013",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Copilot Pull Request Summary Contents",
    "difficulty": "Easy",
    "question": "What does GitHub Copilot provide in pull request summaries?",
    "options": [
      "Feedback from team members about the code in the PR",
      "A line-by-line diff of every committed file",
      "A summary of the proposed changes and their purpose",
      "Version history of the staged code that needs to be pushed to the repository"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot's <strong>Pull Request Summary</strong> feature inspects the PR diff and commit changeset to generate a <strong>natural-language summary of the proposed changes, affected files, and their purpose</strong> to accelerate reviewer understanding.</p>",
    "reference": "2026 Practice Exam Q13 • GitHub Docs: Creating a pull request summary with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #13"
  },
  {
    "id": "L26-Q014",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Organization & Enterprise Copilot Plans vs. Pro/Pro+",
    "difficulty": "Easy",
    "question": "Which pair of GitHub Copilot plans is designed for organizations and enterprises?",
    "options": [
      "Copilot Student and Copilot Business",
      "Copilot Pro and Copilot Enterprise",
      "Copilot Business and Copilot Enterprise",
      "Copilot Pro and Copilot Pro+"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Business</strong> and <strong>GitHub Copilot Enterprise</strong> are the two managed organization/enterprise plans. <em>Copilot Free</em>, <em>Copilot Pro</em>, and <em>Copilot Pro+</em> are personal plans for individual GitHub accounts.</p>",
    "reference": "2026 Practice Exam Q14 • GitHub Docs: About billing and plans for GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #14"
  },
  {
    "id": "L26-Q016",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Sharing Curated Team Context with Copilot Spaces",
    "difficulty": "Medium",
    "question": "A platform team keeps answering the same questions about their service's architecture, coding standards, and deployment process. They want Copilot to provide teammates with consistent, context-aware answers grounded in the team's documentation and code. Which GitHub Copilot capability best fits this need?",
    "options": [
      "Enable content exclusion so Copilot only reads the team's approved files",
      "Create a Copilot Space that bundles the relevant repositories, docs, and notes, then share it with the team so Copilot grounds its answers in that context",
      "Add a custom model trained on the team's codebase to improve inline completions",
      "Assign the recurring questions to the Copilot cloud agent so it researches the repo and opens a pull request"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Spaces</strong> lets teams bundle curated repositories, code files, documentation, pull requests, issues, and custom instructions/notes into a reusable, shareable Space on GitHub so teammates get consistent, grounded answers tailored to that domain.</p>",
    "reference": "2026 Practice Exam Q16 • GitHub Docs: About organizing and sharing context with Copilot Spaces",
    "communityStats": "Verified • 2026 Practice Exam #16"
  },
  {
    "id": "L26-Q017",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Enhancing Copilot Chat Performance via Detailed Context",
    "difficulty": "Easy",
    "question": "What is one way to enhance the performance of GitHub Copilot Chat?",
    "options": [
      "Avoiding putting direct feedback about suggested code in chat",
      "Providing detailed context in prompts about the suggestions you're looking for",
      "Limiting input to one line to ensure requests are more generic in nature",
      "Using complex queries related to your request"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Supplying <strong>specific, detailed context in your prompts</strong> (target files, constraints, desired patterns, and expected behavior) markedly improves the relevance and accuracy of Copilot Chat responses.</p>",
    "reference": "2026 Practice Exam Q17 • GitHub Docs: Prompt engineering for Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #17"
  },
  {
    "id": "L26-Q018",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Modernizing and Refactoring Legacy Python Code",
    "difficulty": "Easy",
    "question": "You've inherited a legacy Python codebase with unclear logic. You're tasked with modernizing and refactoring the code. How can GitHub Copilot help streamline this process?",
    "options": [
      "Copilot can automatically refactor entire legacy projects, automatically test them, and produce 100% bug-free results.",
      "Copilot's suggested replacements for deprecated libraries do not require compatibility review.",
      "Copilot will rewrite legacy code but only if the entire project is first converted to TypeScript.",
      "Copilot Chat can explain individual functions, suggest improvements, and help rewrite cleaner versions of outdated logic."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>When modernizing legacy code, <strong>Copilot Chat accelerates comprehension by explaining obscure functions, identifying code smells or deprecated idioms, and proposing cleaner refactored implementations</strong> for developer review and testing.</p>",
    "reference": "2026 Practice Exam Q18 • GitHub Docs: Refactoring legacy code with Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #18"
  },
  {
    "id": "L26-Q019",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Signals Used to Gather Context and Build Prompts",
    "difficulty": "Medium",
    "question": "What information does GitHub Copilot use to gather context and build a prompt? (select four)",
    "options": [
      "code in all GitHub repos within your organization",
      "highlighted code",
      "the code before and after your cursor location",
      "relevant files open in tabs within the IDE",
      "previous questions and responses"
    ],
    "correctAnswer": [
      1,
      2,
      3,
      4
    ],
    "isMultiSelect": true,
    "explanation": "<p>Across inline completions and Copilot Chat, Copilot gathers context from <strong>highlighted/selected code</strong>, <strong>prefix and suffix code around the cursor</strong>, <strong>relevant neighboring tabs open in the IDE</strong>, and <strong>prior turns in the active chat thread</strong>. It does <em>not</em> automatically pull code from every repository across your GitHub organization.</p>",
    "reference": "2026 Practice Exam Q19 • Microsoft Learn: How GitHub Copilot gathers context",
    "communityStats": "Verified • 2026 Practice Exam #19"
  },
  {
    "id": "L26-Q020",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Where Organization Owners Define Content Exclusion Paths",
    "difficulty": "Easy",
    "question": "An organization owner wants to configure content exclusions for Copilot inline completions in VS Code. Where should the excluded file paths be defined?",
    "options": [
      "In the repository's .github/copilot-instructions.md file",
      "In the organization's Copilot content exclusion settings",
      "In the workspace's .vscode/settings.json file",
      "In a .gitignore file in the repository's root directory"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Organization-wide file/repository exclusions are configured in <strong>Organization settings → Copilot → Content exclusion</strong> on GitHub.com—never in <code>.gitignore</code>, <code>.vscode/settings.json</code>, or <code>.github/copilot-instructions.md</code>.</p>",
    "reference": "2026 Practice Exam Q20 • GitHub Docs: Configuring content exclusions for GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #20"
  },
  {
    "id": "L26-Q021",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Opening Editor Inline Chat in VS Code (Ctrl+I / Cmd+I)",
    "difficulty": "Easy",
    "question": "A developer is using Visual Studio Code with default keyboard shortcuts. The active file does not belong to an active chat editing session. Which action opens editor inline chat inside that file?",
    "options": [
      "Focus the editor and press Ctrl+I on Windows or Command+I on macOS.",
      "Select Open Chat from the Copilot Chat menu to display the Chat view.",
      "Select Quick Chat from the Chat menu in the title bar.",
      "Focus the integrated terminal and start Terminal Inline Chat from the Command Palette."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Focusing the code editor and pressing <code>Ctrl+I</code> (Windows/Linux) or <code>Command+I</code> (macOS) opens <strong>Editor Inline Chat</strong> directly at the cursor/selection inside the active file.</p>",
    "reference": "2026 Practice Exam Q21 • VS Code Docs: Inline Chat keyboard shortcuts",
    "communityStats": "Verified • 2026 Practice Exam #21"
  },
  {
    "id": "L26-Q022",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Security Risks in Inline Code Suggestions",
    "difficulty": "Easy",
    "question": "Which of the following is a risk when using GitHub Copilot for inline code suggestions?",
    "options": [
      "Copilot can introduce insecure code patterns without user awareness",
      "Copilot's public-code match filter verifies the security of each suggestion",
      "Copilot always generates secure and correct code",
      "Copilot overwrites or removes project files before the developer accepts an inline suggestion"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Even with proxy-level vulnerability filters, <strong>Copilot can still suggest subtle insecure coding patterns</strong> (such as missing authorization checks or unsafe deserialization) if accepted uncritically without human review and SAST scanning. Note that the public-code match filter checks duplication, <em>not</em> security.</p>",
    "reference": "2026 Practice Exam Q22 • GitHub Copilot Trust Center: Security Risks & Mitigations",
    "communityStats": "Verified • 2026 Practice Exam #22"
  },
  {
    "id": "L26-Q023",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Per-Language Inline Suggestions Setting (github.copilot.enable)",
    "difficulty": "Medium",
    "question": "Which GitHub Copilot setting controls whether inline suggestions are active for specific programming languages in VS Code?",
    "options": [
      "github.copilot.nextEditSuggestions.enabled",
      "github.copilot.enable",
      "editor.inlineSuggest.enabled",
      "editor.formatOnSave"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>In VS Code, <code>github.copilot.enable</code> accepts an object mapping language IDs (such as <code>{ \"*\": true, \"yaml\": false, \"markdown\": false }</code>) to enable or disable Copilot inline completions per programming language.</p>",
    "reference": "2026 Practice Exam Q23 • GitHub Docs: Configuring GitHub Copilot settings in VS Code",
    "communityStats": "Verified • 2026 Practice Exam #23"
  },
  {
    "id": "L26-Q024",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "GitHub Secret Scanning Generic Category & AI-Detected Passwords",
    "difficulty": "Medium",
    "question": "In GitHub secret scanning, what is the purpose of the Generic category in secret scanning alerts?",
    "options": [
      "display generic-pattern secrets, such as private keys, and AI-detected secrets, such as passwords.",
      "group false positive matches for partner and custom patterns",
      "highlight secrets from public repositories only",
      "list deprecated API tokens identified in the codebase"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>In GitHub Secret Scanning, high-confidence partner/custom token alerts appear in the default view, while the <strong><code>Generic</code> category</strong> surfaces <strong>non-provider generic secrets (like RSA/SSH private keys) and Copilot AI-detected unstructured secrets (like hardcoded passwords)</strong> that have a higher false-positive profile.</p>",
    "reference": "2026 Practice Exam Q24 • GitHub Docs: Copilot secret scanning & Generic secret alerts",
    "communityStats": "Verified • 2026 Practice Exam #24"
  },
  {
    "id": "L26-Q025",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "BYOK Provider-Hosted Fine-Tuned Models in Copilot Chat",
    "difficulty": "Hard",
    "question": "An organization plans to connect a provider-hosted, fine-tuned model to Copilot Chat using its own API key. Which statements should guide this setup? (select three)",
    "options": [
      "Connecting the model to Copilot moves inference into GitHub's hosting environment.",
      "Fine-tuning can adapt the model to the organization's coding conventions, but its output still needs evaluation.",
      "The organization needs to review the selected provider's privacy and retention terms.",
      "An administrator makes the model available by configuring a supported provider's API key."
    ],
    "correctAnswer": [
      1,
      2,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>When using <strong>Bring Your Own Key (BYOK) / custom provider-hosted models</strong> in Copilot Chat: (1) an admin configures a supported model provider's API key, (2) requests are sent to that external provider so the org must review that provider's data-retention/privacy terms (inference does <em>not</em> move into GitHub's hosting), and (3) fine-tuned model outputs still require developer review and evaluation.</p>",
    "reference": "2026 Practice Exam Q25 • GitHub Docs: Using your own API keys (BYOK) in GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #25"
  },
  {
    "id": "L26-Q026",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "LLM-Based Vulnerability Prevention System for Suggestions",
    "difficulty": "Medium",
    "question": "Which mechanism does GitHub document for blocking common insecure patterns, such as hardcoded credentials, in Copilot-generated code suggestions?",
    "options": [
      "Secret scanning push protection for repository changes",
      "An LLM-based vulnerability prevention system for generated suggestions",
      "CodeQL queries against a database representing the codebase",
      "Secret scanning validity checks against the credential provider"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot includes a real-time <strong>AI/LLM-based vulnerability prevention system</strong> on the Copilot proxy that inspects generated inline code suggestions and blocks common insecure coding patterns—specifically <strong>hardcoded credentials, SQL injections, and path injections</strong>—before they reach the IDE.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <em>Push protection</em> and <em>CodeQL</em> inspect repository commits/builds after code is written, whereas the <strong>LLM-based vulnerability prevention system</strong> filters <em>Copilot-generated suggestions</em> in real time.</div>",
    "reference": "2026 Practice Exam Q26 • GitHub Docs: Filtering insecure suggestions with Copilot's vulnerability prevention system",
    "communityStats": "Verified • 2026 Practice Exam #26"
  },
  {
    "id": "L26-Q028",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Transitioning from Python to Rust with Copilot Chat",
    "difficulty": "Easy",
    "question": "You're an experienced Python developer looking to learn Rust. What is an effective way to use GitHub Copilot Chat to start learning the basics of the Rust language?",
    "options": [
      "Rely on Copilot's autocomplete to rewrite all Python scripts directly into Rust.",
      "Ask Copilot Chat to explain how Rust differs from Python and highlight key language features to learn first.",
      "Ask Copilot Chat for instructions to install Rust extensions in the IDE.",
      "Ask Copilot Chat to generate Python code and then automatically translate it to Rust."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Prompting <strong>Copilot Chat to contrast Rust with Python</strong> (e.g., static typing, ownership/borrowing, lifetimes, <code>Result</code>/<code>Option</code> error handling) builds on your existing mental model and prioritizes the core language concepts to learn first.</p>",
    "reference": "2026 Practice Exam Q28 • GitHub Docs: Learning a new programming language with Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #28"
  },
  {
    "id": "L26-Q029",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Potential Harm of Vulnerable Code Suggestions",
    "difficulty": "Easy",
    "question": "What potential harm could arise from GitHub Copilot suggesting code snippets?",
    "options": [
      "Copilot always aligns with ethical coding practices",
      "Copilot guarantees that no copyrighted code is ever suggested",
      "GitHub Copilot might suggest code that includes security vulnerabilities",
      "Copilot ensures that all code is secure and unbiased"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Because LLMs learn from public code repositories that may contain flaws, <strong>GitHub Copilot might suggest code snippets containing security vulnerabilities</strong>—making human review, testing, and security scanning essential.</p>",
    "reference": "2026 Practice Exam Q29 • Microsoft Learn: Responsible AI risks with code generation",
    "communityStats": "Verified • 2026 Practice Exam #29"
  },
  {
    "id": "L26-Q030",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot CLI & Terminal Integration",
    "topic": "Installing Standalone GitHub Copilot CLI via npm (@github/copilot)",
    "difficulty": "Medium",
    "question": "A developer has Node.js 22 installed and wants to install GitHub Copilot CLI for the first time. Which command should they run?",
    "options": [
      "copilot login",
      "npm install -g @github/copilot",
      "copilot completion zsh",
      "copilot update"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>With <strong>Node.js 22+</strong> installed, the standalone agentic <strong>GitHub Copilot CLI</strong> is installed globally for the first time by running <code>npm install -g @github/copilot</code>. Subcommands such as <code>copilot login</code>, <code>copilot update</code>, and <code>copilot completion zsh</code> can only run after the CLI binary is installed.</p>",
    "reference": "2026 Practice Exam Q30 • GitHub Docs: Installing GitHub Copilot CLI (@github/copilot)",
    "communityStats": "Verified • 2026 Practice Exam #30"
  },
  {
    "id": "L26-Q031",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Copilot Business vs. Copilot Pro Differentiator",
    "difficulty": "Easy",
    "question": "Which feature is unique to GitHub Copilot Business compared to Copilot Pro?",
    "options": [
      "Inline code suggestions",
      "Organization-wide policy management",
      "CLI support",
      "Chat functionality"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Both Copilot Pro and Copilot Business include inline completions, Copilot Chat, and CLI access, whereas <strong>organization-wide policy management</strong> (seat assignment, content exclusions, audit logs, public-code policy enforcement) requires <strong>Copilot Business</strong> (or Enterprise).</p>",
    "reference": "2026 Practice Exam Q31 • GitHub Docs: Comparing GitHub Copilot plans",
    "communityStats": "Verified • 2026 Practice Exam #31"
  },
  {
    "id": "L26-Q032",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Blocking Public-Code Matches at the Organization Level",
    "difficulty": "Easy",
    "question": "An organization wants to suppress inline code suggestions that match public code on GitHub. Which organization-level Copilot policy should an administrator configure?",
    "options": [
      "Toxicity Filter on the proxy service used for inbound prompts",
      "Set Suggestions matching public code to Block in the organization's Copilot settings",
      "Route Copilot traffic through a private HTTP proxy to eliminate public-code matches",
      "Use only the Claude LLM to ensure no public matching code is suggested"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>To suppress verbatim public-code snippets (~150+ characters), an organization owner sets <strong>Suggestions matching public code</strong> to <strong>Block</strong> under <em>Organization settings → Copilot → Policies</em>.</p>",
    "reference": "2026 Practice Exam Q32 • GitHub Docs: Managing policies for Copilot in your organization",
    "communityStats": "Verified • 2026 Practice Exam #32"
  },
  {
    "id": "L26-Q033",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "The Four S's of Copilot Prompt Engineering",
    "difficulty": "Medium",
    "question": "What are the four Ss when it comes to prompt engineering with Copilot? (select four)",
    "options": [
      "Standardization",
      "Short",
      "Specific",
      "Single",
      "Saturate",
      "Surround"
    ],
    "correctAnswer": [
      1,
      2,
      3,
      5
    ],
    "isMultiSelect": true,
    "explanation": "<p>GitHub's documented <strong>Four S's</strong> of effective Copilot prompt crafting are:</p><ul><li><strong>Single:</strong> Focus on a single, well-defined task or question at a time.</li><li><strong>Specific:</strong> Provide explicit instructions, constraints, and success criteria.</li><li><strong>Short:</strong> Keep prompts concise and free of unnecessary fluff.</li><li><strong>Surround:</strong> Surround your cursor/prompt with relevant context (descriptive filenames and open related tabs).</li></ul>",
    "reference": "2026 Practice Exam Q33 • Microsoft Learn: The 4 S's of Prompt Engineering with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #33"
  },
  {
    "id": "L26-Q034",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Multi-Turn Context via Copilot Chat History",
    "difficulty": "Easy",
    "question": "A developer is working with GitHub Copilot Chat in VS Code and asks: \"How do I implement user authentication?\" After the response, they follow up with: \"What about password hashing?\" without repeating any context from their first question. The second response appropriately builds on the authentication discussion. What GitHub Copilot Chat feature enables this seamless conversation flow?",
    "options": [
      "The IDE automatically saves all chat conversations to local storage and references them in future sessions",
      "The developer's open files provide sufficient context for Copilot to understand the follow-up question",
      "GitHub Copilot Chat enables multi-turn conversations using chat history as context for your current prompt.",
      "GitHub Copilot Chat searches the entire codebase to infer the context of follow-up questions"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Within the same chat session, <strong>GitHub Copilot Chat passes prior turns from the chat history as context alongside your current prompt</strong>, enabling natural multi-turn follow-up questions without repeating earlier background.</p>",
    "reference": "2026 Practice Exam Q34 • GitHub Docs: Multi-turn conversations in Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #34"
  },
  {
    "id": "L26-Q035",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Prototyping Initial Code Frameworks from User Stories",
    "difficulty": "Easy",
    "question": "A developer is building a prototype from a loosely defined user story with a few high-level requirements written in natural language. The immediate goal is to produce initial application code. How can GitHub Copilot help?",
    "options": [
      "Copilot can convert requirements into initial code frameworks such as classes or functions.",
      "Copilot automatically generates architecture diagrams from user stories.",
      "Copilot only assists after a requirements document is converted into YAML format for input.",
      "Copilot can generate full production code directly from user stories without needing developer input."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>From natural-language user stories or requirement comments, <strong>GitHub Copilot rapidly scaffolds initial classes, interfaces, routes, and function skeletons</strong> that the developer can iteratively refine.</p>",
    "reference": "2026 Practice Exam Q35 • Microsoft Learn: Prototyping with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #35"
  },
  {
    "id": "L26-Q036",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Exporting Engagement Telemetry via Copilot Usage Metrics REST API",
    "difficulty": "Easy",
    "question": "An organization wants to export Copilot engagement data, including active users and usage by feature and IDE, for an adoption review. Which API should it use?",
    "options": [
      "Copilot user management REST API",
      "GitHub Actions workflow runs REST API",
      "Copilot usage metrics REST API",
      "Organization audit log REST API"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>The <strong>Copilot usage metrics REST API</strong> (<code>/orgs/{org}/copilot/metrics</code> and <code>/enterprises/{enterprise}/copilot/metrics</code>) exports daily active/engaged users and feature usage breakdowns across IDEs, languages, completions, and chat.</p>",
    "reference": "2026 Practice Exam Q36 • GitHub Docs: REST API endpoints for Copilot metrics",
    "communityStats": "Verified • 2026 Practice Exam #36"
  },
  {
    "id": "L26-Q037",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Querying Audit Logs with action:copilot and actor Qualifier",
    "difficulty": "Medium",
    "question": "You need to review audit logs for your Copilot Business to monitor actions taken by a specific user in your organization and see who changed a Copilot setting. How can you do this?",
    "options": [
      "Audit logs are not easily accessible to users. To view them, submit a support request for logs for a maximum of 180 days.",
      "Search the organization's audit log with action:copilot and an actor qualifier for the user's GitHub username.",
      "Changes to GitHub Copilot settings are not logged as part of the audit logs - only interactions with Copilot itself are included.",
      "In the Organization settings, obtain the logs within the Copilot configuration section"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>In <em>Organization settings → Logs → Audit log</em>, administrators can filter all Copilot administrative events (policy changes, seat assignments, content exclusions) using <code>action:copilot</code> (or <code>category:copilot</code>) combined with <code>actor:USERNAME</code>.</p>",
    "reference": "2026 Practice Exam Q37 • GitHub Docs: Reviewing the audit log for your organization",
    "communityStats": "Verified • 2026 Practice Exam #37"
  },
  {
    "id": "L26-Q038",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Excluding Proprietary Files via Content Exclusion Rules",
    "difficulty": "Easy",
    "question": "A security team wants to exclude proprietary files from Copilot inline completions in VS Code for an organization with Copilot Business. Which feature should it configure?",
    "options": [
      "enable the code matching filter",
      "change the model used for inline suggestions",
      "enable security scanning",
      "configure content exclusion rules"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content exclusion rules</strong> disable Copilot inline completions in specified files/paths and prevent those proprietary files from being read directly into prompts.</p>",
    "reference": "2026 Practice Exam Q38 • GitHub Docs: Excluding content from GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #38"
  },
  {
    "id": "L26-Q039",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Context Sources for Inline Code Completions",
    "difficulty": "Easy",
    "question": "Which sources can supply context for Copilot inline code completions in an IDE? (select two)",
    "options": [
      "current file context, such as code around the cursor position",
      "relevant code from files open in neighboring editor tabs",
      "the GitHub Copilot plan you are currently subscribed to",
      "conversation history from a separate, unrelated Copilot Chat session"
    ],
    "correctAnswer": [
      0,
      1
    ],
    "isMultiSelect": true,
    "explanation": "<p>Inline ghost-text completions draw local context primarily from <strong>code before and after the cursor in the active file (FIM)</strong> and <strong>relevant snippets from files open in neighboring IDE tabs</strong>—never from unrelated chat sessions or subscription tier names.</p>",
    "reference": "2026 Practice Exam Q39 • GitHub Docs: Getting code suggestions in your IDE with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #39"
  },
  {
    "id": "L26-Q040",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Supported Content Types Inside a Copilot Space",
    "difficulty": "Medium",
    "question": "A developer is setting up a Copilot Space and wants to give Copilot the right context for a project. Which statement about what a Space can contain is correct?",
    "options": [
      "A Space can include source code files only; issues, pull requests, and free-text notes are not supported",
      "A Space can include only Markdown documentation gathered from one or more repositories",
      "A Space can include repositories, individual files, issues, pull requests, and free-text content such as notes or transcripts",
      "A Space can include only a single repository, which Copilot loads entirely into its context for every query"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Unlike legacy Knowledge Bases (which were restricted to Markdown documentation), a <strong>GitHub Copilot Space</strong> can bundle <strong>entire repositories, specific code/doc files, GitHub issues, pull requests, URLs/uploads, and free-text notes, instructions, or meeting transcripts</strong>.</p>",
    "reference": "2026 Practice Exam Q40 • GitHub Docs: Creating and adding context to Copilot Spaces",
    "communityStats": "Verified • 2026 Practice Exam #40"
  },
  {
    "id": "L26-Q041",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Accountability Principle in Responsible AI",
    "difficulty": "Easy",
    "question": "What does the Accountability principle in AI emphasize?",
    "options": [
      "That AI creators are responsible for continuously monitoring system performance and mitigating risks to prevent harm.",
      "That AI systems should prioritize innovation over safety and reliability.",
      "That AI systems must always be open-source to avoid errors.",
      "That AI systems must be able to operate independently without human oversight."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Under Microsoft's Responsible AI framework, <strong>Accountability</strong> means the people and organizations who design, deploy, and operate AI systems remain <strong>responsible for governance, human oversight, continuous performance monitoring, and risk mitigation</strong>.</p>",
    "reference": "2026 Practice Exam Q41 • Microsoft Learn: Responsible AI Principles (Accountability)",
    "communityStats": "Verified • 2026 Practice Exam #41"
  },
  {
    "id": "L26-Q042",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Code Completion Assistance in Copilot Pro",
    "difficulty": "Easy",
    "question": "A developer using Copilot Pro wants suggested code to appear while typing in the editor. Which feature provides this?",
    "options": [
      "Code completion assistance",
      "Organization management tools",
      "Copilot code review",
      "Pull request summarization"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>Code completion assistance</strong> (inline ghost-text suggestions) automatically proposes single-line or multi-line code completions in real time as you type in the editor.</p>",
    "reference": "2026 Practice Exam Q42 • GitHub Docs: Getting code suggestions in your IDE",
    "communityStats": "Verified • 2026 Practice Exam #42"
  },
  {
    "id": "L26-Q043",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Enabling GitHub Copilot Free on a Personal Account",
    "difficulty": "Easy",
    "question": "An individual developer has a personal GitHub account and wants to use Copilot Free in VS Code. Which statement about access is correct?",
    "options": [
      "The developer can enable Copilot Free directly on the personal GitHub account.",
      "The developer must receive a Copilot Enterprise seat to enable Copilot Free.",
      "The developer must join a GitHub Team organization to enable Copilot Free.",
      "The developer must start a Copilot Pro trial before enabling Copilot Free."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p><strong>GitHub Copilot Free</strong> can be activated directly on any eligible personal GitHub account (with monthly inline completion and chat message allowances in VS Code and on GitHub.com) without starting a paid trial, credit card, or organization seat.</p>",
    "reference": "2026 Practice Exam Q43 • GitHub Docs: About GitHub Copilot Free",
    "communityStats": "Verified • 2026 Practice Exam #43"
  },
  {
    "id": "L26-Q044",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Adding Unit Tests for Edge Cases and Boundary Conditions",
    "difficulty": "Easy",
    "question": "A developer uses GitHub Copilot to generate unit tests. Which actions directly request or add tests for missing edge cases and boundary conditions? (select two)",
    "options": [
      "Use /explain in Copilot Chat to get a summary of the function's purpose, without requesting tests.",
      "provide explicit comments describing edge cases and ask Copilot to generate tests for those scenarios.",
      "review the generated test inputs and assertions, then add tests for missing boundary conditions.",
      "rely on Copilot's inline completions to automatically optimize the performance of existing tests"
    ],
    "correctAnswer": [
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>Because initial AI-generated test suites often emphasize happy paths, developers achieve thorough edge-case coverage by <strong>explicitly prompting/commenting specific edge scenarios (nulls, empty arrays, overflow boundaries)</strong> and <strong>reviewing generated assertions to add missing boundary tests</strong>.</p>",
    "reference": "2026 Practice Exam Q44 • GitHub Docs: Writing unit tests with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #44"
  },
  {
    "id": "L26-Q045",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Optimizing Experience via Context and Feedback",
    "difficulty": "Easy",
    "question": "What can users do to optimize their experience with GitHub Copilot?",
    "options": [
      "Use it only for simple tasks",
      "Avoid collaboration",
      "Omit relevant code and task requirements to make prompts shorter",
      "Provide additional context to get better results and provide feedback"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Developers get the best results from GitHub Copilot by <strong>supplying rich, relevant context</strong> (open related files, clear requirements, `#file` references) and <strong>providing feedback</strong> on suggestions.</p>",
    "reference": "2026 Practice Exam Q45 • GitHub Docs: Best practices for using GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #45"
  },
  {
    "id": "L26-Q046",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Inbound Prompt Data Flow (IDE -> Proxy -> Toxicity Filter -> LLM)",
    "difficulty": "Medium",
    "question": "What is the proper inbound data flow as Copilot builds a prompt for code suggestions?",
    "options": [
      "IDE --> Proxy --> Toxicity Filter --> LLM",
      "IDE --> Security Scan --> LLM --> Toxicity Filter",
      "IDE --> Toxicity Filter --> LLM --> Proxy",
      "Proxy --> IDE --> LLM"
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>On the <strong>inbound request path</strong>, the <strong>IDE</strong> gathers context and sends the prompt over HTTPS to the GitHub Copilot <strong>Proxy</strong> service, which runs pre-processing and <strong>Toxicity / Harmful Content Filtering</strong> before forwarding the prompt to the <strong>LLM</strong> for inference.</p>",
    "reference": "2026 Practice Exam Q46 • Microsoft Learn: Data flow for GitHub Copilot code suggestions",
    "communityStats": "Verified • 2026 Practice Exam #46"
  },
  {
    "id": "L26-Q047",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Iterating on Failed Fixes by Sharing Test Failure Output",
    "difficulty": "Easy",
    "question": "A developer finds that Copilot's proposed fix still fails a project test. What should the developer do next to help Copilot produce a better fix?",
    "options": [
      "Update the Copilot extension, then submit the original request again with the same context.",
      "Ask for a second solution using the original prompt, then select the shorter implementation.",
      "Share the test failure and expected behavior, request a revised fix, then rerun the tests.",
      "Switch to another model and ask it to simplify the fix without sharing the test failure."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Iterative debugging with Copilot works best when you <strong>provide the exact failing test message/stack trace alongside the expected behavior</strong>, ask Copilot for a revised fix grounded in that failure signal, and re-execute the test suite to verify.</p>",
    "reference": "2026 Practice Exam Q47 • GitHub Docs: Debugging errors with Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #47"
  },
  {
    "id": "L26-Q048",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Role of Content Filtering in GitHub Copilot Chat",
    "difficulty": "Medium",
    "question": "Which statements describe the role of content filtering in GitHub Copilot Chat? (select three)",
    "options": [
      "It helps detect harmful or offensive content while leaving code review to the developer.",
      "It checks generated code against the application's functional requirements before displaying it.",
      "It can examine the input prompt before the model generates a response.",
      "It can examine the generated response before it is shown to the developer."
    ],
    "correctAnswer": [
      0,
      2,
      3
    ],
    "isMultiSelect": true,
    "explanation": "<p>Content filtering in GitHub Copilot Chat inspects <strong>both inbound prompts</strong> (before model inference) and <strong>outbound responses</strong> (before display) to block <strong>hate speech, sexually explicit, violent, or harmful content</strong>—while leaving functional verification and code review to the developer.</p>",
    "reference": "2026 Practice Exam Q48 • Microsoft Learn: Responsible AI & Content Filtering in Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #48"
  },
  {
    "id": "L26-Q050",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "Default Zero Retention for Business & Enterprise IDE Prompts",
    "difficulty": "Medium",
    "question": "For Copilot Business and Enterprise, what is GitHub's default retention policy for prompts and suggestions from IDE chat and code completion?",
    "options": [
      "GitHub retains them until the user disables telemetry.",
      "GitHub retains them for 28 days.",
      "GitHub does not retain them under this default policy.",
      "GitHub retains them for two years."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>For <strong>GitHub Copilot Business and Enterprise</strong> users working in an IDE (both inline completions and IDE Copilot Chat), <strong>GitHub does not retain prompts or suggestions</strong>—they are processed ephemerally in memory and discarded once the response is returned.</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> Distinguish the three retention buckets: <strong>IDE Prompts/Suggestions = Not retained (0 days)</strong>; <strong>GitHub.com / CLI / Mobile Chat = up to 28 days</strong>; <strong>User Engagement Metrics = 2 years</strong>.</div>",
    "reference": "2026 Practice Exam Q50 • GitHub Copilot Trust Center: Data Retention Policy",
    "communityStats": "Verified • 2026 Practice Exam #50"
  },
  {
    "id": "L26-Q051",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Reducing Risk of Inaccurate or Inappropriate Code Generation",
    "difficulty": "Easy",
    "question": "Which of the following steps should you take to reduce the risk of inaccurate or inappropriate code generation when using GitHub Copilot Chat to generate code? (select three)",
    "options": [
      "Review the generated code to ensure it aligns with the overall architecture and style of the codebase.",
      "Always test and validate the generated code, especially when working with critical or sensitive applications.",
      "Ensure that the generated code adheres to best practices and established design patterns.",
      "Avoid testing the generated code for non-critical applications since GitHub Copilot has a high level of accuracy.",
      "Trust the generated code if it compiles successfully, as it is likely to be syntactically correct."
    ],
    "correctAnswer": [
      0,
      1,
      2
    ],
    "isMultiSelect": true,
    "explanation": "<p>Safe adoption of AI-generated code requires: (1) <strong>reviewing alignment with codebase architecture and style</strong>, (2) <strong>testing and validating behavior—especially in security-sensitive or critical paths</strong>, and (3) <strong>verifying adherence to engineering best practices and design patterns</strong>. Compiling cleanly never guarantees logical correctness or security.</p>",
    "reference": "2026 Practice Exam Q51 • GitHub Docs: Responsible use of GitHub Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #51"
  },
  {
    "id": "L26-Q052",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Plausible but Incorrect Code Explanations (Hallucinations)",
    "difficulty": "Easy",
    "question": "In a short Copilot Chat conversation, a developer provides a small, self-contained function and asks for an explanation. Copilot describes behavior the function does not have. Which limitation best explains this?",
    "options": [
      "Some Copilot features are available in certain IDEs but not others.",
      "The model's training may not cover recently released libraries and frameworks.",
      "Copilot can misinterpret code and produce a plausible but incorrect explanation.",
      "Copilot has a finite context window for the information in a request."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Even on small, self-contained snippets that easily fit in the context window, probabilistic LLMs can <strong>hallucinate—misinterpreting logic and generating a confident, plausible-sounding explanation that does not match actual runtime behavior</strong>.</p>",
    "reference": "2026 Practice Exam Q52 • GitHub Docs: Limitations of GitHub Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #52"
  },
  {
    "id": "L26-Q053",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Built-In Slash Commands in Copilot Chat for Visual Studio",
    "difficulty": "Medium",
    "question": "Which descriptions of built-in slash commands in Copilot Chat for Visual Studio are correct? (select four)",
    "options": [
      "/explain describes how the code in the active editor works.",
      "/doc opens GitHub's reference documentation in a browser.",
      "/fix proposes fixes for problems in the selected code.",
      "/optimize changes Copilot's model to reduce response time.",
      "/help provides a quick reference for using Copilot.",
      "/tests generates unit tests for the selected code."
    ],
    "correctAnswer": [
      0,
      2,
      4,
      5
    ],
    "isMultiSelect": true,
    "explanation": "<p>In <strong>Visual Studio</strong> Copilot Chat: <code>/explain</code> explains active/selected code, <code>/fix</code> proposes fixes for detected issues, <code>/help</code> displays a quick reference of available commands/features, and <code>/tests</code> generates unit tests. By contrast, <code>/doc</code> generates documentation comments in code (not opening a web browser), and <code>/optimize</code> analyzes and improves selected code performance (not switching AI models).</p>",
    "reference": "2026 Practice Exam Q53 • Microsoft Learn: Slash commands in GitHub Copilot Chat for Visual Studio",
    "communityStats": "Verified • 2026 Practice Exam #53"
  },
  {
    "id": "L26-Q054",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Training-Data Bias Across Languages and Coding Styles",
    "difficulty": "Easy",
    "question": "Which statement accurately describes a limitation of GitHub Copilot Chat across programming languages and coding styles?",
    "options": [
      "Training-data bias can favor certain languages or styles and reduce the quality of suggestions.",
      "Using local code context removes the influence of the model's training data from its suggestions.",
      "Supporting a programming language means Copilot produces the same suggestion quality as for other supported languages.",
      "Public-code matching determines whether a suggestion follows the project's coding style."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Because public repositories contain far more code in mainstream languages (like Python, JavaScript, TypeScript, Java, C#) than niche languages, <strong>training-data representation bias can favor dominant languages and coding styles while reducing suggestion quality for less-represented ones</strong>.</p>",
    "reference": "2026 Practice Exam Q54 • GitHub Docs: About GitHub Copilot language support and limitations",
    "communityStats": "Verified • 2026 Practice Exam #54"
  },
  {
    "id": "L26-Q055",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Content Filtering Mechanism for Harmful or Offensive Content",
    "difficulty": "Easy",
    "question": "Which mechanism checks Copilot prompts and responses for harmful or offensive content?",
    "options": [
      "Model selection",
      "Content filtering",
      "Context gathering",
      "Output formatting"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p><strong>Content filtering</strong> (toxicity/safety filtering) inspects prompts and generated outputs to detect and block hate speech, harassment, violence, self-harm, and sexually explicit content.</p>",
    "reference": "2026 Practice Exam Q55 • Microsoft Learn: Content filtering in GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #55"
  },
  {
    "id": "L26-Q056",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Evaluating Cross-Language Code Migrations",
    "difficulty": "Easy",
    "question": "A developer is using GitHub Copilot to migrate an application to another programming language. What knowledge is most important for evaluating Copilot's proposed translations?",
    "options": [
      "Familiarity with the target framework, using its conventions to infer the source application's behavior.",
      "Knowledge of the source language, using generated explanations to validate unfamiliar target-language constructs.",
      "Knowledge of the target language, using compilation results to check the translated behavior.",
      "A strong understanding of both the source and target programming languages."
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>Validating a cross-language migration requires <strong>a strong understanding of both the source and target programming languages</strong> so the developer can verify semantic equivalence, memory/concurrency semantics, error handling, and idiomatic target patterns.</p>",
    "reference": "2026 Practice Exam Q56 • GitHub Docs: Modernizing and translating code with Copilot",
    "communityStats": "Verified • 2026 Practice Exam #56"
  },
  {
    "id": "L26-Q057",
    "practiceSet": "2026 Practice Exam",
    "domain": "Testing, Security & Developer Productivity",
    "topic": "Drafting Secret-Safe Migration Scripts (CyberArk to Vault)",
    "difficulty": "Medium",
    "question": "You're migrating secrets from CyberArk to HashiCorp Vault. You want Copilot Chat to draft a script for review without executing the migration. Which request best supports keeping secrets out of files and logs?",
    "options": [
      "Ask Copilot Chat to fetch credentials from CyberArk and inject them into your Vault instance automatically.",
      "Ask Copilot Chat to draft a migration script that avoids writing secret values to files or logs.",
      "Use Copilot Chat to trigger a secure CLI session that automatically migrates secrets between tools.",
      "Use Copilot Chat to encrypt your environment variables during deployment using GitHub-hosted runners."
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Never pass live production secrets through chat or ask AI to directly handle secret values; instead, <strong>ask Copilot Chat to draft a migration script for human review with explicit constraints to stream secrets in memory via SDK/APIs and never write secret values to disk or stdout/logs</strong>.</p>",
    "reference": "2026 Practice Exam Q57 • GitHub Docs: Secure prompting practices with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #57"
  },
  {
    "id": "L26-Q058",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Biased Training Data Limitation in Code Suggestions",
    "difficulty": "Easy",
    "question": "What is a documented limitation of GitHub Copilot when generating code suggestions?",
    "options": [
      "Copilot can only generate suggestions for JavaScript and Python",
      "It might generate code based on biased training data",
      "Copilot guarantees generated code is free of security vulnerabilities through content filtering",
      "Suggestions are automatically inserted into your code without requiring acceptance"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>A documented Responsible AI limitation of GitHub Copilot is that <strong>its outputs reflect patterns and potential biases present in its public training corpus</strong>, requiring human review for fairness, security, and correctness.</p>",
    "reference": "2026 Practice Exam Q58 • Microsoft Learn: Limitations of GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #58"
  },
  {
    "id": "L26-Q059",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Reusable On-Demand Prompt Files (.prompt.md) in VS Code",
    "difficulty": "Medium",
    "question": "You're working in Visual Studio Code and want to save a repeatable code-generation task with its instructions and context. Which feature lets you run that saved task in Copilot Chat when needed?",
    "options": [
      "repository instructions in .github/copilot-instructions.md",
      "workspace settings in .vscode/settings.json",
      "code snippets such as .code-snippets",
      "prompt files such as .prompt.md"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p><strong>Prompt files (<code>*.prompt.md</code>, stored in <code>.github/prompts/</code>)</strong> let you define reusable, parameterized Markdown prompt templates with task instructions and file/tool references that can be invoked <strong>on demand</strong> in VS Code Copilot Chat (e.g., via <code>/prompt-name</code>).</p><div class=\"exp-callout\"><strong>Exam Key Takeaway:</strong> <code>.github/copilot-instructions.md</code> injects persistent repo-wide rules into <em>every</em> chat automatically, whereas <code>.prompt.md</code> saves a <strong>repeatable task you run on demand</strong>.</div>",
    "reference": "2026 Practice Exam Q59 • VS Code & GitHub Docs: Reusable prompt files (.prompt.md)",
    "communityStats": "Verified • 2026 Practice Exam #59"
  },
  {
    "id": "L26-Q060",
    "practiceSet": "2026 Practice Exam",
    "domain": "Prompt Engineering & Context Crafting",
    "topic": "Identifying Zero-Shot Prompting in Practice",
    "difficulty": "Easy",
    "question": "You want to create a function to convert temperatures between Celsius and Fahrenheit. You can start by only writing a comment describing what you want, and Copilot generates the code for you, based on its previous training, without any other examples. What is this type of prompting called?",
    "options": [
      "chain-of-thought prompting",
      "one-shot prompting",
      "zero-shot prompting",
      "few-shot prompting"
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Describing the task in natural language <strong>without providing any input/output examples</strong> relies solely on the model's pre-existing training and is called <strong>zero-shot prompting</strong>.</p>",
    "reference": "2026 Practice Exam Q60 • GitHub Docs: Zero-shot, one-shot, and few-shot prompting",
    "communityStats": "Verified • 2026 Practice Exam #60"
  },
  {
    "id": "L26-Q061",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "GitHub.com Chat Conversation Retention vs. Model Training",
    "difficulty": "Hard",
    "question": "A Copilot Enterprise user accesses Copilot Chat on GitHub.com. Which statement correctly distinguishes conversation retention from model training?",
    "options": [
      "GitHub can retain conversation data to provide the service without using it to train AI models.",
      "Blocking suggestions that match public code also prevents GitHub from retaining the conversation.",
      "The restriction on model training requires GitHub to discard the conversation after each response.",
      "Retaining the conversation for continuity also permits GitHub to use it for model training."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>When using <strong>Copilot Chat on GitHub.com</strong>, GitHub retains conversation history (for example, up to 28 days) <strong>strictly to provide persistent chat threads and continuity in the web UI, while still never using Business or Enterprise customer data to train AI models</strong>.</p>",
    "reference": "2026 Practice Exam Q61 • GitHub Copilot Trust Center: GitHub.com Chat Retention vs. Training",
    "communityStats": "Verified • 2026 Practice Exam #61"
  },
  {
    "id": "L26-Q062",
    "practiceSet": "2026 Practice Exam",
    "domain": "Enterprise Governance, Privacy & Architecture",
    "topic": "How Duplication Detection Matches Against Indexed Public Repos",
    "difficulty": "Medium",
    "question": "How does GitHub Copilot identify matching code from public repositories?",
    "options": [
      "By comparing suggestions against an index of repositories hosted outside GitHub",
      "By comparing suggestions against any private repositories the developer can access",
      "By scanning the current contents of public repositories live for every suggestion",
      "By comparing suggestions and surrounding code against an index of public GitHub repositories"
    ],
    "correctAnswer": 3,
    "isMultiSelect": false,
    "explanation": "<p>GitHub Copilot's duplication detection filter checks <strong>the proposed code suggestion together with surrounding code (~150+ characters) against a pre-built index/archive of public GitHub repositories</strong> (rather than live-scanning repositories on every keystroke or checking private repos).</p>",
    "reference": "2026 Practice Exam Q62 • GitHub Docs: Finding public code that matches GitHub Copilot suggestions",
    "communityStats": "Verified • 2026 Practice Exam #62"
  },
  {
    "id": "L26-Q063",
    "practiceSet": "2026 Practice Exam",
    "domain": "Responsible AI & Ethical Governance",
    "topic": "Defense of Third-Party Claims Under GitHub Generative AI Services Terms",
    "difficulty": "Hard",
    "question": "An organization purchases GitHub Copilot directly from GitHub under a volume licensing agreement governed by the GitHub Generative AI Services Terms. How do those terms address defense of third-party claims involving generated output?",
    "options": [
      "The defense provision covers the Copilot service but excludes the output generated by that service.",
      "The defense provision applies to generated output only after the organization upgrades to Copilot Enterprise.",
      "An existing defense provision in the organization's Agreement also applies to Copilot use, including generated output.",
      "Purchasing a paid Copilot plan creates defense coverage even if the Agreement contains no defense provision."
    ],
    "correctAnswer": 2,
    "isMultiSelect": false,
    "explanation": "<p>Section 4 (<em>Defense of Third Party Claims</em>) of the <strong>GitHub Generative AI Services Terms</strong> explicitly provides that <strong>if the customer's underlying volume licensing Agreement includes a provision for the defense of third-party claims, that provision extends to the use of Generative AI Services, including generated Outputs</strong> (subject to required IP mitigations such as enabling the public-code filter).</p>",
    "reference": "2026 Practice Exam Q63 • GitHub Customer Terms: GitHub Generative AI Services Terms (Section 4)",
    "communityStats": "Verified • 2026 Practice Exam #63"
  },
  {
    "id": "L26-Q064",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Dimmed Ghost-Text Inline Code Suggestions in VS Code",
    "difficulty": "Easy",
    "question": "A developer is typing in VS Code and sees dimmed code proposed at the current cursor position. Which GitHub Copilot feature provides this assistance?",
    "options": [
      "Copilot pull request summaries",
      "Inline code suggestions and completions",
      "Copilot agent mode",
      "Copilot code review"
    ],
    "correctAnswer": 1,
    "isMultiSelect": false,
    "explanation": "<p>Dimmed \"ghost text\" rendered ahead of the cursor as you type in VS Code is provided by <strong>Inline code suggestions and completions</strong> (accepted with <code>Tab</code> or partially accepted word-by-word with <code>Ctrl+Right</code> / <code>Cmd+Right</code>).</p>",
    "reference": "2026 Practice Exam Q64 • GitHub Docs: Getting code suggestions in your IDE with GitHub Copilot",
    "communityStats": "Verified • 2026 Practice Exam #64"
  },
  {
    "id": "L26-Q065",
    "practiceSet": "2026 Practice Exam",
    "domain": "GitHub Copilot Plans, Features & Agent Mode",
    "topic": "Explaining and Documenting Unfamiliar Functions Without Modifying Behavior",
    "difficulty": "Easy",
    "question": "A developer needs to understand an unfamiliar function and add comments explaining its behavior without changing the implementation. How can Copilot Chat help?",
    "options": [
      "Explain the selected function, then draft documentation comments based on its current behavior.",
      "Generate unit tests for the selected function, then summarize the behavior covered by those tests.",
      "Review the selected function for bugs, then suggest fixes for the issues found.",
      "Generate a pull request description summarizing recent changes to the function."
    ],
    "correctAnswer": 0,
    "isMultiSelect": false,
    "explanation": "<p>Using Copilot Chat (e.g., <code>/explain</code> followed by <code>/doc</code>), a developer can <strong>first understand what the selected function does and then generate accurate inline/docstring comments describing its current behavior without altering any executable logic</strong>.</p>",
    "reference": "2026 Practice Exam Q65 • GitHub Docs: Explaining and documenting code with Copilot Chat",
    "communityStats": "Verified • 2026 Practice Exam #65"
  }
];
