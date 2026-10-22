// ==========================================================================
// GH-300: Microsoft GitHub Copilot Certification Exam Simulator & Practice App
// Application Logic, State Management, and Interactivity
// ==========================================================================

(function () {
  'use strict';

  // Application State
  const state = {
    mode: 'exam', // 'exam' | 'practice' | 'flashcards' | 'explorer'
    currentIndex: 0,
    questions: [...GH300_QUESTIONS],
    userAnswers: {}, // { [questionId]: Array<number> }
    flagged: new Set(),
    isExamSubmitted: false,
    examStartTime: null,
    timerSeconds: 90 * 60, // 90 minutes standard full 65-question exam duration
    timerInterval: null,
    isTimerPaused: false,
    flashcardIndex: 0,
    flashcardFlipped: false,
    explorerFilterDomain: 'ALL',
    explorerFilterDiff: 'ALL',
    explorerSearchTerm: '',
    reviewFilter: 'ALL' // 'ALL' | 'MISTAKES'
  };

  // DOM Elements
  const elements = {
    // Nav Tabs
    modeExamBtn: document.getElementById('mode-exam-btn'),
    modePracticeBtn: document.getElementById('mode-practice-btn'),
    modeFlashcardBtn: document.getElementById('mode-flashcard-btn'),
    modeExplorerBtn: document.getElementById('mode-explorer-btn'),

    // Views
    quizView: document.getElementById('quiz-view'),
    flashcardsView: document.getElementById('flashcards-view'),
    explorerView: document.getElementById('explorer-view'),

    // Timer & Status
    timerContainer: document.getElementById('exam-timer-container'),
    timerDisplay: document.getElementById('exam-timer-display'),
    timerToggleBtn: document.getElementById('timer-toggle-btn'),
    resetBtn: document.getElementById('reset-session-btn'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),

    // Progress
    progressText: document.getElementById('progress-text'),
    scoreMiniCounter: document.getElementById('score-mini-counter'),
    progressFill: document.getElementById('exam-progress-fill'),

    // Question Stage
    qDomainBadge: document.getElementById('q-domain-badge'),
    qTopicTag: document.getElementById('q-topic-tag'),
    qDifficultyBadge: document.getElementById('q-difficulty-badge'),
    qIdBadge: document.getElementById('q-id-badge'),
    btnFlag: document.getElementById('btn-flag-question'),
    flagLabel: document.getElementById('flag-label'),
    qMultiHint: document.getElementById('q-multi-hint'),
    qText: document.getElementById('q-text'),
    qCodeContainer: document.getElementById('q-code-container'),
    qCodeContent: document.getElementById('q-code-content'),
    optionsList: document.getElementById('options-list'),

    // Explanations
    explanationContainer: document.getElementById('explanation-container'),
    communityStatPill: document.getElementById('community-stat-pill'),
    expVerdict: document.getElementById('exp-verdict'),
    expText: document.getElementById('exp-text'),
    expReferenceText: document.getElementById('exp-reference-text'),

    // Question Action Footer
    btnPrevQ: document.getElementById('btn-prev-q'),
    btnNextQ: document.getElementById('btn-next-q'),
    btnClearSelection: document.getElementById('btn-clear-selection'),
    btnRevealHint: document.getElementById('btn-reveal-hint'),
    btnSubmitExam: document.getElementById('btn-submit-exam'),

    // Matrix Sidebar
    matrixGrid: document.getElementById('matrix-grid'),
    matrixAnsweredTally: document.getElementById('matrix-answered-tally'),
    domainProgressList: document.getElementById('domain-progress-list'),
    sidebarSubmitBtn: document.getElementById('sidebar-submit-btn'),
    sidebarFilterMistakes: document.getElementById('sidebar-filter-mistakes'),
    sidebarRetakeBtn: document.getElementById('sidebar-retake-btn'),

    // Flashcards
    flashcardProgress: document.getElementById('flashcard-progress'),
    flashcardFilterSelect: document.getElementById('flashcard-filter-select'),
    flashcardElement: document.getElementById('flashcard-element'),
    fcDomain: document.getElementById('fc-domain'),
    fcId: document.getElementById('fc-id'),
    fcQuestion: document.getElementById('fc-question'),
    fcAnswer: document.getElementById('fc-answer'),
    fcExplanation: document.getElementById('fc-explanation'),
    fcPrev: document.getElementById('fc-prev'),
    fcNext: document.getElementById('fc-next'),
    fcFlipBtn: document.getElementById('fc-flip-btn'),

    // Explorer
    explorerSearchInput: document.getElementById('explorer-search-input'),
    explorerDomainFilter: document.getElementById('explorer-domain-filter'),
    explorerDiffFilter: document.getElementById('explorer-diff-filter'),
    explorerResultsCount: document.getElementById('explorer-results-count'),
    explorerGrid: document.getElementById('explorer-grid'),

    // Result Modal
    scoreModal: document.getElementById('score-modal'),
    modalBanner: document.getElementById('modal-banner'),
    modalBadgeIcon: document.getElementById('modal-badge-icon'),
    modalVerdictTitle: document.getElementById('modal-verdict-title'),
    modalVerdictSub: document.getElementById('modal-verdict-sub'),
    scoreScaledValue: document.getElementById('score-scaled-value'),
    scorePercentageTag: document.getElementById('score-percentage-tag'),
    scorePassFailBadge: document.getElementById('score-pass-fail-badge'),
    modalDomainTable: document.getElementById('modal-domain-table'),
    recommendationsList: document.getElementById('recommendations-list'),
    btnModalReviewAll: document.getElementById('btn-modal-review-all'),
    btnModalReviewMistakes: document.getElementById('btn-modal-review-mistakes'),
    btnModalExport: document.getElementById('btn-modal-export'),
    btnModalRetake: document.getElementById('btn-modal-retake'),

    // Custom In-App Reset Confirmation Modal
    resetConfirmModal: document.getElementById('reset-confirm-modal'),
    btnCancelReset: document.getElementById('btn-cancel-reset'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),

    // Custom In-App Submit Confirmation Modal
    submitConfirmModal: document.getElementById('submit-confirm-modal'),
    btnCancelSubmit: document.getElementById('btn-cancel-submit'),
    btnConfirmSubmit: document.getElementById('btn-confirm-submit'),
    submitConfirmMsg: document.getElementById('submit-confirm-msg')
  };

  // ==========================================================================
  // Initialization & Setup
  // ==========================================================================

  function initApp() {
    loadSavedState();
    setupEventListeners();
    populateDomainFilters();
    renderMatrix();
    updateDomainSummary();
    renderQuestion(state.currentIndex);
    startTimer();
  }

  // ==========================================================================
  // Mode Switching
  // ==========================================================================

  function switchMode(newMode) {
    state.mode = newMode;

    [elements.modeExamBtn, elements.modePracticeBtn, elements.modeFlashcardBtn, elements.modeExplorerBtn].forEach(btn => {
      btn.classList.remove('active');
    });

    elements.quizView.style.display = 'none';
    elements.flashcardsView.style.display = 'none';
    elements.explorerView.style.display = 'none';

    if (newMode === 'exam') {
      elements.modeExamBtn.classList.add('active');
      elements.quizView.style.display = 'block';
      elements.timerContainer.style.display = 'flex';
      renderQuestion(state.currentIndex);
    } else if (newMode === 'practice') {
      elements.modePracticeBtn.classList.add('active');
      elements.quizView.style.display = 'block';
      elements.timerContainer.style.display = 'none';
      renderQuestion(state.currentIndex);
    } else if (newMode === 'flashcards') {
      elements.modeFlashcardBtn.classList.add('active');
      elements.flashcardsView.style.display = 'block';
      elements.timerContainer.style.display = 'none';
      renderFlashcard();
    } else if (newMode === 'explorer') {
      elements.modeExplorerBtn.classList.add('active');
      elements.explorerView.style.display = 'block';
      elements.timerContainer.style.display = 'none';
      renderExplorer();
    }
  }

  // ==========================================================================
  // Question Rendering
  // ==========================================================================

  function renderQuestion(index) {
    state.currentIndex = index;
    const q = state.questions[index];
    if (!q) return;

    // Badges & Meta
    elements.qDomainBadge.textContent = q.domain;
    elements.qTopicTag.textContent = q.topic;
    elements.qDifficultyBadge.textContent = q.difficulty;
    elements.qDifficultyBadge.className = `badge-difficulty diff-${q.difficulty.toLowerCase()}`;
    elements.qIdBadge.textContent = q.id;

    // Flag status
    const isFlagged = state.flagged.has(q.id);
    elements.btnFlag.classList.toggle('flagged', isFlagged);
    elements.flagLabel.textContent = isFlagged ? 'Flagged for Review' : 'Flag for Review';

    // Multi-select notice
    elements.qMultiHint.style.display = q.isMultiSelect ? 'block' : 'none';

    // Question Text & Code Snippet
    elements.qText.textContent = q.question;
    if (q.codeSnippet) {
      elements.qCodeContainer.style.display = 'block';
      elements.qCodeContent.textContent = q.codeSnippet;
    } else {
      elements.qCodeContainer.style.display = 'none';
    }

    // Options Rendering
    renderOptions(q);

    // Explanation Handling
    handleExplanationDisplay(q);

    // Navigation state
    elements.btnPrevQ.disabled = index === 0;
    const isLast = index === state.questions.length - 1;
    elements.btnNextQ.style.display = isLast ? 'none' : 'inline-flex';
    elements.btnSubmitExam.style.display = isLast ? 'inline-flex' : 'none';

    // Update Progress trackers
    updateProgressUI();
    updateMatrixActive();
  }

  function renderOptions(q) {
    elements.optionsList.innerHTML = '';
    const selected = state.userAnswers[q.id] || [];
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    q.options.forEach((optText, optIdx) => {
      const optionCard = document.createElement('div');
      optionCard.className = 'option-card';
      if (q.isMultiSelect) optionCard.classList.add('multi');

      const isSelected = selected.includes(optIdx);
      if (isSelected) optionCard.classList.add('selected');

      // In Practice mode or after Exam Submission, highlight correct/incorrect
      if (state.mode === 'practice' || state.isExamSubmitted) {
        if (selected.length > 0 || state.isExamSubmitted) {
          const isCorrectChoice = isAnswerCorrect(q, optIdx);
          if (isCorrectChoice) {
            optionCard.classList.add('correct-answer');
          } else if (isSelected && !isCorrectChoice) {
            optionCard.classList.add('incorrect-answer');
          }
        }
      }

      optionCard.innerHTML = `
        <div class="option-indicator">${letters[optIdx]}</div>
        <div class="option-text-wrapper">
          <span class="option-letter-label">Option ${letters[optIdx]}</span>
          <span class="option-content">${escapeHTML(optText)}</span>
        </div>
      `;

      optionCard.addEventListener('click', () => {
        handleOptionClick(q, optIdx);
      });

      elements.optionsList.appendChild(optionCard);
    });
  }

  function handleOptionClick(q, optIdx) {
    if (state.isExamSubmitted && state.mode === 'exam') return;

    let current = state.userAnswers[q.id] ? [...state.userAnswers[q.id]] : [];

    if (q.isMultiSelect) {
      if (current.includes(optIdx)) {
        current = current.filter(i => i !== optIdx);
      } else {
        current.push(optIdx);
      }
    } else {
      current = [optIdx];
    }

    state.userAnswers[q.id] = current;
    saveState();
    renderOptions(q);
    renderMatrix();
    updateDomainSummary();
    handleExplanationDisplay(q);
  }

  function isAnswerCorrect(q, optIdx) {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.includes(optIdx);
    }
    return q.correctAnswer === optIdx;
  }

  function isQuestionFullyCorrect(q) {
    const user = state.userAnswers[q.id] || [];
    if (Array.isArray(q.correctAnswer)) {
      if (user.length !== q.correctAnswer.length) return false;
      return q.correctAnswer.every(val => user.includes(val));
    }
    return user.length === 1 && user[0] === q.correctAnswer;
  }

  function handleExplanationDisplay(q) {
    const userSelected = state.userAnswers[q.id] || [];
    const shouldShow = (state.mode === 'practice' && userSelected.length > 0) || state.isExamSubmitted;

    if (shouldShow) {
      elements.explanationContainer.style.display = 'flex';
      elements.communityStatPill.textContent = q.communityStats || 'Community Verified';
      elements.expText.innerHTML = q.explanation;
      elements.expReferenceText.textContent = q.reference || 'Official Microsoft / GitHub Documentation';

      const correct = isQuestionFullyCorrect(q);
      elements.expVerdict.className = `answer-verdict ${correct ? 'correct' : 'incorrect'}`;
      elements.expVerdict.innerHTML = correct
        ? '✓ Correct Answer!'
        : `✗ Incorrect. Correct choice: ${formatCorrectLetter(q)}`;
    } else {
      elements.explanationContainer.style.display = 'none';
    }
  }

  function formatCorrectLetter(q) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.map(idx => letters[idx]).join(' & ');
    }
    return letters[q.correctAnswer];
  }

  // ==========================================================================
  // Matrix Navigator & Progress
  // ==========================================================================

  function renderMatrix() {
    elements.matrixGrid.innerHTML = '';
    let answeredCount = 0;

    state.questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.className = 'matrix-btn';
      btn.textContent = idx + 1;
      btn.title = `Question ${idx + 1}: ${q.domain} (${q.topic})`;

      const answered = state.userAnswers[q.id] && state.userAnswers[q.id].length > 0;
      if (answered) {
        btn.classList.add('answered');
        answeredCount++;
      }

      if (state.flagged.has(q.id)) {
        btn.classList.add('flagged');
      }

      if (idx === state.currentIndex) {
        btn.classList.add('current');
      }

      // If exam is submitted or practice mode answered, show correct/wrong
      if (state.isExamSubmitted) {
        if (isQuestionFullyCorrect(q)) {
          btn.classList.add('correct-eval');
        } else {
          btn.classList.add('wrong-eval');
        }
      }

      btn.addEventListener('click', () => {
        renderQuestion(idx);
      });

      elements.matrixGrid.appendChild(btn);
    });

    elements.matrixAnsweredTally.textContent = `${answeredCount} / ${state.questions.length}`;
    elements.scoreMiniCounter.textContent = `Answered: ${answeredCount}/${state.questions.length} • Flagged: ${state.flagged.size}`;
  }

  function updateMatrixActive() {
    const buttons = elements.matrixGrid.querySelectorAll('.matrix-btn');
    buttons.forEach((btn, idx) => {
      btn.classList.toggle('current', idx === state.currentIndex);
    });
  }

  function updateProgressUI() {
    const total = state.questions.length;
    const currentNum = state.currentIndex + 1;
    const answeredCount = Object.keys(state.userAnswers).filter(id => state.userAnswers[id] && state.userAnswers[id].length > 0).length;
    const pct = Math.round((answeredCount / total) * 100);

    elements.progressText.textContent = `Question ${currentNum} of ${total} (${pct}% Answered)`;
    elements.progressFill.style.width = `${((currentNum) / total) * 100}%`;
  }

  function updateDomainSummary() {
    const domainStats = {};

    Object.values(GH300_DOMAINS).forEach(d => {
      domainStats[d] = { total: 0, answered: 0, correct: 0 };
    });

    state.questions.forEach(q => {
      if (!domainStats[q.domain]) {
        domainStats[q.domain] = { total: 0, answered: 0, correct: 0 };
      }
      domainStats[q.domain].total++;
      if (state.userAnswers[q.id] && state.userAnswers[q.id].length > 0) {
        domainStats[q.domain].answered++;
        if (isQuestionFullyCorrect(q)) {
          domainStats[q.domain].correct++;
        }
      }
    });

    elements.domainProgressList.innerHTML = '';
    Object.keys(domainStats).forEach(dom => {
      const item = domainStats[dom];
      const answeredPct = item.total > 0 ? Math.round((item.answered / item.total) * 100) : 0;

      const row = document.createElement('div');
      row.className = 'domain-progress-item';
      row.innerHTML = `
        <div class="domain-row-top">
          <span class="domain-name-trunc" title="${dom}">${dom}</span>
          <span class="domain-score-num">${item.answered}/${item.total}</span>
        </div>
        <div class="domain-mini-track">
          <div class="domain-mini-fill" style="width: ${answeredPct}%"></div>
        </div>
      `;
      elements.domainProgressList.appendChild(row);
    });
  }

  // ==========================================================================
  // Timer Management
  // ==========================================================================

  function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);

    state.timerInterval = setInterval(() => {
      if (!state.isTimerPaused && !state.isExamSubmitted) {
        if (state.timerSeconds > 0) {
          state.timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(state.timerInterval);
          requestSubmitExam(true);
        }
      }
    }, 1000);

    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    const mins = Math.floor(state.timerSeconds / 60);
    const secs = state.timerSeconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    elements.timerDisplay.textContent = formatted;

    if (state.timerSeconds <= 300) { // 5 mins left warning
      elements.timerContainer.classList.add('warning');
    } else {
      elements.timerContainer.classList.remove('warning');
    }
  }

  function toggleTimer() {
    state.isTimerPaused = !state.isTimerPaused;
    elements.timerToggleBtn.textContent = state.isTimerPaused ? '▶️' : '⏸️';
    elements.timerToggleBtn.title = state.isTimerPaused ? 'Resume Timer' : 'Pause Timer';
  }

  // ==========================================================================
  // Exam Submission & Detailed Scorecard
  // ==========================================================================

  function requestSubmitExam(autoSubmit = false) {
    if (autoSubmit) {
      finalizeSubmitExam();
      return;
    }

    const answeredCount = Object.keys(state.userAnswers).filter(id => state.userAnswers[id] && state.userAnswers[id].length > 0).length;
    const unanswered = state.questions.length - answeredCount;
    if (unanswered > 0) {
      if (elements.submitConfirmModal && elements.submitConfirmMsg) {
        elements.submitConfirmMsg.textContent = `You have ${unanswered} unanswered question(s) out of ${state.questions.length}. Any unanswered questions will be scored as 0. Are you sure you want to finalize and view your score?`;
        elements.submitConfirmModal.style.display = 'flex';
        return;
      }
    }

    finalizeSubmitExam();
  }

  function finalizeSubmitExam() {
    if (elements.submitConfirmModal) {
      elements.submitConfirmModal.style.display = 'none';
    }

    state.isExamSubmitted = true;
    if (state.timerInterval) clearInterval(state.timerInterval);
    saveState();

    // Calculate score
    let correctCount = 0;
    const domainScores = {};

    Object.values(GH300_DOMAINS).forEach(d => {
      domainScores[d] = { total: 0, correct: 0 };
    });

    state.questions.forEach(q => {
      if (!domainScores[q.domain]) {
        domainScores[q.domain] = { total: 0, correct: 0 };
      }
      domainScores[q.domain].total++;

      if (isQuestionFullyCorrect(q)) {
        correctCount++;
        domainScores[q.domain].correct++;
      }
    });

    const totalQuestions = state.questions.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const scaledScore = Math.round((correctCount / totalQuestions) * 1000);
    const hasPassed = scaledScore >= 700;

    // Populate Modal
    elements.scoreScaledValue.textContent = scaledScore;
    elements.scorePercentageTag.textContent = `${percentage}% Correct (${correctCount} of ${totalQuestions} questions)`;

    if (hasPassed) {
      elements.modalBadgeIcon.textContent = '🏆';
      elements.modalVerdictTitle.textContent = 'Congratulations! You Passed GH-300';
      elements.modalVerdictSub.textContent = 'You demonstrated competency in GitHub Copilot features, enterprise governance, and responsible AI.';
      elements.scorePassFailBadge.textContent = 'PASSED';
      elements.scorePassFailBadge.className = 'score-status-badge pass';
    } else {
      elements.modalBadgeIcon.textContent = '📈';
      elements.modalVerdictTitle.textContent = 'Keep Studying! Exam Target Not Met';
      elements.modalVerdictSub.textContent = 'A minimum scaled score of 700 is required to pass the official Microsoft GH-300 certification.';
      elements.scorePassFailBadge.textContent = 'NEEDS REVIEW';
      elements.scorePassFailBadge.className = 'score-status-badge fail';
    }

    // Populate Domain Table
    elements.modalDomainTable.innerHTML = '';
    const lowPerformingDomains = [];

    Object.keys(domainScores).forEach(dom => {
      const d = domainScores[dom];
      const domPct = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;
      if (domPct < 70) lowPerformingDomains.push(dom);

      const row = document.createElement('div');
      row.className = 'domain-table-row';
      row.innerHTML = `
        <div class="domain-row-top">
          <span style="font-weight: 600;">${dom}</span>
          <span class="domain-score-num">${domPct}% (${d.correct}/${d.total})</span>
        </div>
        <div class="domain-mini-track">
          <div class="domain-mini-fill" style="width: ${domPct}%; background: ${domPct >= 70 ? 'var(--status-success)' : 'var(--status-error)'}"></div>
        </div>
      `;
      elements.modalDomainTable.appendChild(row);
    });

    // Populate tailored recommendations
    elements.recommendationsList.innerHTML = '';
    if (lowPerformingDomains.length === 0) {
      elements.recommendationsList.innerHTML = `<li>🌟 Superb work! You demonstrated high proficiency across all tested objective domains. Ready for the live exam!</li>`;
    } else {
      lowPerformingDomains.forEach(dom => {
        const li = document.createElement('li');
        if (dom.includes('Enterprise')) {
          li.innerHTML = `<strong>Enterprise Governance:</strong> Review content exclusion vs .gitignore rules, and public code filter settings in organization policies.`;
        } else if (dom.includes('Responsible')) {
          li.innerHTML = `<strong>Responsible AI:</strong> Review Microsoft's 6 AI principles (Fairness, Safety, Privacy, Inclusiveness, Transparency, Accountability) and developer accountability.`;
        } else if (dom.includes('CLI')) {
          li.innerHTML = `<strong>CLI & Terminal:</strong> Practice <code>gh copilot suggest</code>, <code>gh copilot explain</code>, and shell aliases (<code>ghcs</code> / <code>ghce</code>).`;
        } else if (dom.includes('Prompt')) {
          li.innerHTML = `<strong>Prompt Crafting:</strong> Review <code>@workspace</code>, <code>#selection</code> context variables, and repository <code>copilot-instructions.md</code>.`;
        } else {
          li.innerHTML = `<strong>IDE Features:</strong> Practice multi-completions (<code>Ctrl+Enter</code>) and cycling inline suggestions (<code>Alt+]</code>).`;
        }
        elements.recommendationsList.appendChild(li);
      });
    }

    // Reveal UI updates
    elements.scoreModal.style.display = 'flex';
    if (elements.sidebarFilterMistakes) elements.sidebarFilterMistakes.style.display = 'inline-flex';
    if (elements.sidebarRetakeBtn) elements.sidebarRetakeBtn.style.display = 'inline-flex';
    renderMatrix();
    renderQuestion(state.currentIndex);
  }

  // ==========================================================================
  // Flashcard Drill Mode
  // ==========================================================================

  function getFlashcardList() {
    const selDomain = elements.flashcardFilterSelect.value;
    if (selDomain === 'ALL') return state.questions;
    return state.questions.filter(q => q.domain === selDomain);
  }

  function renderFlashcard() {
    const list = getFlashcardList();
    if (list.length === 0) return;

    if (state.flashcardIndex >= list.length) state.flashcardIndex = 0;
    const q = list[state.flashcardIndex];

    state.flashcardFlipped = false;
    elements.flashcardElement.classList.remove('flipped');

    elements.flashcardProgress.textContent = `Card ${state.flashcardIndex + 1} of ${list.length}`;
    elements.fcDomain.textContent = q.domain;
    elements.fcId.textContent = q.id;
    elements.fcQuestion.textContent = q.question;

    // Answer text format
    const correctOpts = Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer];
    const letters = ['A', 'B', 'C', 'D'];
    const answerSummary = correctOpts.map(i => `${letters[i]}: ${q.options[i]}`).join('<br>');
    elements.fcAnswer.innerHTML = answerSummary;
    elements.fcExplanation.innerHTML = q.explanation;
  }

  function flipFlashcard() {
    state.flashcardFlipped = !state.flashcardFlipped;
    elements.flashcardElement.classList.toggle('flipped', state.flashcardFlipped);
  }

  // ==========================================================================
  // Explorer Mode
  // ==========================================================================

  function renderExplorer() {
    const term = state.explorerSearchTerm.toLowerCase().trim();
    const domainFilter = state.explorerFilterDomain;
    const diffFilter = state.explorerFilterDiff;

    const filtered = state.questions.filter(q => {
      const matchDomain = domainFilter === 'ALL' || q.domain === domainFilter;
      const matchDiff = diffFilter === 'ALL' || q.difficulty === diffFilter;
      const matchSearch = term === '' ||
        q.question.toLowerCase().includes(term) ||
        q.topic.toLowerCase().includes(term) ||
        q.options.some(o => o.toLowerCase().includes(term)) ||
        q.explanation.toLowerCase().includes(term);

      return matchDomain && matchDiff && matchSearch;
    });

    elements.explorerResultsCount.textContent = `Showing ${filtered.length} of ${state.questions.length} questions`;
    elements.explorerGrid.innerHTML = '';

    filtered.forEach(q => {
      const card = document.createElement('div');
      card.className = 'explorer-card';
      const letters = ['A', 'B', 'C', 'D'];
      const correctText = Array.isArray(q.correctAnswer)
        ? q.correctAnswer.map(i => `${letters[i]}. ${q.options[i]}`).join('; ')
        : `${letters[q.correctAnswer]}. ${q.options[q.correctAnswer]}`;

      card.innerHTML = `
        <div class="explorer-card-header">
          <div>
            <span class="badge-domain">${q.domain}</span>
            <span class="tag-topic">${q.topic}</span>
            <span class="badge-difficulty diff-${q.difficulty.toLowerCase()}">${q.difficulty}</span>
          </div>
          <span class="badge-id">${q.id}</span>
        </div>
        <h3 class="explorer-question-text">${escapeHTML(q.question)}</h3>
        <div class="explorer-answer-preview">
          <strong>Key Correct Answer:</strong> ${escapeHTML(correctText)}
        </div>
        <div style="font-size: 0.85rem; color: #8b949e;">
          ${q.explanation}
        </div>
      `;
      elements.explorerGrid.appendChild(card);
    });
  }

  // ==========================================================================
  // Export Score Report as Markdown
  // ==========================================================================

  function exportMarkdownReport() {
    let md = `# Microsoft Exam GH-300: GitHub Copilot Performance Report\n\n`;
    md += `*Generated: ${new Date().toLocaleString()}*\n\n`;

    let correctCount = 0;
    state.questions.forEach(q => {
      if (isQuestionFullyCorrect(q)) correctCount++;
    });

    const scaledScore = Math.round((correctCount / state.questions.length) * 1000);
    const passStatus = scaledScore >= 700 ? "PASSED" : "FAILED (Needs Review)";

    md += `## Overall Result: ${passStatus}\n`;
    md += `- **Scaled Score:** ${scaledScore} / 1000 (Cutoff: 700)\n`;
    md += `- **Accuracy:** ${correctCount} / ${state.questions.length} (${Math.round((correctCount / state.questions.length) * 100)}%)\n\n`;

    md += `## Detailed Question Review\n\n`;
    const letters = ['A', 'B', 'C', 'D'];

    state.questions.forEach((q, idx) => {
      const user = state.userAnswers[q.id] || [];
      const isCorrect = isQuestionFullyCorrect(q);
      const userChoiceStr = user.length > 0 ? user.map(i => letters[i]).join(', ') : 'Unanswered';
      const correctChoiceStr = formatCorrectLetter(q);

      md += `### ${idx + 1}. [${q.id}] ${q.question}\n`;
      md += `- **Domain:** ${q.domain} | **Difficulty:** ${q.difficulty}\n`;
      md += `- **Your Answer:** ${userChoiceStr} (${isCorrect ? '✅ Correct' : '❌ Incorrect'})\n`;
      md += `- **Official Correct Answer:** ${correctChoiceStr}\n`;
      md += `- **Explanation:** ${q.explanation}\n`;
      md += `- **Reference:** ${q.reference}\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GH-300-Exam-Report-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ==========================================================================
  // Storage & Persistence
  // ==========================================================================

  function saveState() {
    const savedData = {
      userAnswers: state.userAnswers,
      flagged: Array.from(state.flagged),
      isExamSubmitted: state.isExamSubmitted,
      timerSeconds: state.timerSeconds
    };
    try {
      localStorage.setItem('gh300_quiz_state', JSON.stringify(savedData));
    } catch (e) {
      // storage unavailable
    }
  }

  function loadSavedState() {
    try {
      const data = localStorage.getItem('gh300_quiz_state');
      if (data) {
        const parsed = JSON.parse(data);
        state.userAnswers = parsed.userAnswers || {};
        state.flagged = new Set(parsed.flagged || []);
        state.isExamSubmitted = !!parsed.isExamSubmitted;
        if (state.isExamSubmitted) {
          if (elements.sidebarFilterMistakes) elements.sidebarFilterMistakes.style.display = 'inline-flex';
          if (elements.sidebarRetakeBtn) elements.sidebarRetakeBtn.style.display = 'inline-flex';
        }
        if (parsed.timerSeconds && !state.isExamSubmitted) {
          state.timerSeconds = parsed.timerSeconds;
        }
      }
    } catch (e) {
      // ignore parsing error
    }
  }

  function promptReset() {
    // Open sleek in-app confirmation modal instead of blocked window.confirm
    if (elements.resetConfirmModal) {
      elements.resetConfirmModal.style.display = 'flex';
    } else {
      executeReset();
    }
  }

  function executeReset() {
    // Clear all state variables
    state.userAnswers = {};
    state.flagged.clear();
    state.isExamSubmitted = false;
    state.currentIndex = 0;
    state.timerSeconds = 90 * 60;
    state.isTimerPaused = false;

    // Completely wipe persisted state from localStorage
    try {
      localStorage.removeItem('gh300_quiz_state');
    } catch (e) {
      // storage unavailable
    }

    // Stop and reset timer
    if (state.timerInterval) clearInterval(state.timerInterval);
    elements.timerToggleBtn.textContent = '⏸️';
    elements.timerContainer.classList.remove('warning');
    updateTimerDisplay();

    // Cleanly return to exam mode
    switchMode('exam');

    // Re-render UI
    renderMatrix();
    updateDomainSummary();
    renderQuestion(0);
    startTimer();

    // Close all open modals & hide review buttons
    if (elements.scoreModal) elements.scoreModal.style.display = 'none';
    if (elements.resetConfirmModal) elements.resetConfirmModal.style.display = 'none';
    if (elements.sidebarFilterMistakes) elements.sidebarFilterMistakes.style.display = 'none';
    if (elements.sidebarRetakeBtn) elements.sidebarRetakeBtn.style.display = 'none';
  }

  // ==========================================================================
  // Helper Setup
  // ==========================================================================

  function populateDomainFilters() {
    const domains = Object.values(GH300_DOMAINS);
    domains.forEach(d => {
      // Flashcards select
      const opt1 = document.createElement('option');
      opt1.value = d;
      opt1.textContent = d;
      elements.flashcardFilterSelect.appendChild(opt1);

      // Explorer select
      const opt2 = document.createElement('option');
      opt2.value = d;
      opt2.textContent = d;
      elements.explorerDomainFilter.appendChild(opt2);
    });
  }

  function setupEventListeners() {
    // Mode switcher buttons
    elements.modeExamBtn.addEventListener('click', () => switchMode('exam'));
    elements.modePracticeBtn.addEventListener('click', () => switchMode('practice'));
    elements.modeFlashcardBtn.addEventListener('click', () => switchMode('flashcards'));
    elements.modeExplorerBtn.addEventListener('click', () => switchMode('explorer'));

    // Question navigation
    elements.btnPrevQ.addEventListener('click', () => {
      if (state.currentIndex > 0) renderQuestion(state.currentIndex - 1);
    });

    elements.btnNextQ.addEventListener('click', () => {
      if (state.currentIndex < state.questions.length - 1) renderQuestion(state.currentIndex + 1);
    });

    elements.btnClearSelection.addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      delete state.userAnswers[q.id];
      saveState();
      renderOptions(q);
      renderMatrix();
      updateDomainSummary();
      handleExplanationDisplay(q);
    });

    // Flag toggle
    elements.btnFlag.addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      if (state.flagged.has(q.id)) {
        state.flagged.delete(q.id);
      } else {
        state.flagged.add(q.id);
      }
      saveState();
      elements.btnFlag.classList.toggle('flagged', state.flagged.has(q.id));
      elements.flagLabel.textContent = state.flagged.has(q.id) ? 'Flagged for Review' : 'Flag for Review';
      renderMatrix();
    });

    // Submissions
    elements.btnSubmitExam.addEventListener('click', () => requestSubmitExam(false));
    elements.sidebarSubmitBtn.addEventListener('click', () => requestSubmitExam(false));

    // Submit Confirmation Modal controls
    if (elements.btnCancelSubmit) {
      elements.btnCancelSubmit.addEventListener('click', () => {
        elements.submitConfirmModal.style.display = 'none';
      });
    }

    if (elements.btnConfirmSubmit) {
      elements.btnConfirmSubmit.addEventListener('click', finalizeSubmitExam);
    }

    if (elements.submitConfirmModal) {
      elements.submitConfirmModal.addEventListener('click', (e) => {
        if (e.target === elements.submitConfirmModal) {
          elements.submitConfirmModal.style.display = 'none';
        }
      });
    }

    // Timer controls
    elements.timerToggleBtn.addEventListener('click', toggleTimer);
    elements.resetBtn.addEventListener('click', promptReset);

    // Reset Confirmation Modal controls
    if (elements.btnCancelReset) {
      elements.btnCancelReset.addEventListener('click', () => {
        elements.resetConfirmModal.style.display = 'none';
      });
    }

    if (elements.btnConfirmReset) {
      elements.btnConfirmReset.addEventListener('click', executeReset);
    }

    if (elements.resetConfirmModal) {
      elements.resetConfirmModal.addEventListener('click', (e) => {
        if (e.target === elements.resetConfirmModal) {
          elements.resetConfirmModal.style.display = 'none';
        }
      });
    }

    // Theme toggle
    elements.themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('theme-light');
    });

    // Flashcard interactions
    elements.flashcardElement.addEventListener('click', flipFlashcard);
    elements.fcFlipBtn.addEventListener('click', flipFlashcard);
    elements.fcPrev.addEventListener('click', () => {
      const list = getFlashcardList();
      state.flashcardIndex = (state.flashcardIndex - 1 + list.length) % list.length;
      renderFlashcard();
    });
    elements.fcNext.addEventListener('click', () => {
      const list = getFlashcardList();
      state.flashcardIndex = (state.flashcardIndex + 1) % list.length;
      renderFlashcard();
    });
    elements.flashcardFilterSelect.addEventListener('change', () => {
      state.flashcardIndex = 0;
      renderFlashcard();
    });

    // Explorer filters
    elements.explorerSearchInput.addEventListener('input', (e) => {
      state.explorerSearchTerm = e.target.value;
      renderExplorer();
    });
    elements.explorerDomainFilter.addEventListener('change', (e) => {
      state.explorerFilterDomain = e.target.value;
      renderExplorer();
    });
    elements.explorerDiffFilter.addEventListener('change', (e) => {
      state.explorerFilterDiff = e.target.value;
      renderExplorer();
    });

    // Modal controls
    elements.btnModalReviewAll.addEventListener('click', () => {
      elements.scoreModal.style.display = 'none';
      switchMode('practice');
      renderQuestion(0);
    });

    elements.btnModalReviewMistakes.addEventListener('click', () => {
      elements.scoreModal.style.display = 'none';
      switchMode('practice');
      // Jump to first mistake
      const firstMistakeIdx = state.questions.findIndex(q => !isQuestionFullyCorrect(q));
      if (firstMistakeIdx !== -1) renderQuestion(firstMistakeIdx);
    });

    elements.sidebarFilterMistakes.addEventListener('click', () => {
      const firstMistakeIdx = state.questions.findIndex(q => !isQuestionFullyCorrect(q));
      if (firstMistakeIdx !== -1) {
        switchMode('practice');
        renderQuestion(firstMistakeIdx);
      } else {
        alert("No mistakes found! You answered all questions correctly.");
      }
    });

    if (elements.sidebarRetakeBtn) {
      elements.sidebarRetakeBtn.addEventListener('click', executeReset);
    }

    elements.btnModalExport.addEventListener('click', exportMarkdownReport);
    elements.btnModalRetake.addEventListener('click', () => {
      elements.scoreModal.style.display = 'none';
      executeReset();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (elements.resetConfirmModal) elements.resetConfirmModal.style.display = 'none';
        if (elements.submitConfirmModal) elements.submitConfirmModal.style.display = 'none';
        if (elements.scoreModal && state.isExamSubmitted) elements.scoreModal.style.display = 'none';
        return;
      }

      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

      if (state.mode === 'flashcards') {
        if (e.code === 'Space') {
          e.preventDefault();
          flipFlashcard();
        } else if (e.key === 'ArrowRight') {
          elements.fcNext.click();
        } else if (e.key === 'ArrowLeft') {
          elements.fcPrev.click();
        }
      } else {
        if (e.key === 'ArrowRight' && !elements.btnNextQ.disabled && elements.btnNextQ.style.display !== 'none') {
          elements.btnNextQ.click();
        } else if (e.key === 'ArrowLeft' && !elements.btnPrevQ.disabled) {
          elements.btnPrevQ.click();
        } else if (e.key.toLowerCase() === 'f') {
          elements.btnFlag.click();
        }
      }
    });
  }

  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  // Start Application
  window.addEventListener('DOMContentLoaded', initApp);

})();
