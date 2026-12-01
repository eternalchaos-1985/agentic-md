// ==========================================================================
// GH-300: Microsoft GitHub Copilot Certification Exam Simulator & Practice App
// Randomized Questionnaire Engine, State Management, and Analytics
// ==========================================================================

(function () {
  'use strict';

  const STORAGE_KEY = 'gh300_quiz_state_v7';
  const LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
  const QUESTION_BY_ID = new Map(GH300_QUESTIONS.map(q => [q.id, q]));

  // Application State
  const state = {
    mode: 'exam', // 'exam' | 'practice' | 'flashcards' | 'explorer'
    preset: 'RANDOM_65', // 'RANDOM_65' | 'RANDOM_30' | 'ALL_BANK' | practiceSet name
    shuffleOptions: true,
    sessionPlan: [], // Array<{ id: string, optPerm: number[] }>
    questions: [],
    currentIndex: 0,
    userAnswers: {}, // { [questionId]: Array<number> }
    revealedHints: new Set(),
    flagged: new Set(),
    isExamSubmitted: false,
    timerSeconds: 90 * 60,
    timerInterval: null,
    isTimerPaused: false,

    // Flashcards state
    flashcardDeck: [],
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardSetFilter: 'ALL',
    flashcardDomainFilter: 'ALL',

    // Explorer state
    explorerOrder: [...GH300_QUESTIONS],
    explorerFilterSet: 'ALL',
    explorerFilterDomain: 'ALL',
    explorerFilterDiff: 'ALL',
    explorerSearchTerm: '',

    // Pending confirmation callback
    pendingConfirmAction: null
  };

  // DOM Elements
  const elements = {
    // Nav Tabs
    modeExamBtn: document.getElementById('mode-exam-btn'),
    modePracticeBtn: document.getElementById('mode-practice-btn'),
    modeFlashcardBtn: document.getElementById('mode-flashcard-btn'),
    modeExplorerBtn: document.getElementById('mode-explorer-btn'),

    // Views & Wrappers
    progressBarWrapper: document.getElementById('progress-bar-wrapper'),
    sidebarMatrix: document.getElementById('sidebar-matrix'),
    quizView: document.getElementById('quiz-view'),
    flashcardsView: document.getElementById('flashcards-view'),
    explorerView: document.getElementById('explorer-view'),

    // Header & Randomizer Controls
    headerBankSubtitle: document.getElementById('header-bank-subtitle'),
    timerContainer: document.getElementById('exam-timer-container'),
    timerDisplay: document.getElementById('exam-timer-display'),
    timerToggleBtn: document.getElementById('timer-toggle-btn'),
    shuffleBtn: document.getElementById('shuffle-session-btn'),
    resetBtn: document.getElementById('reset-session-btn'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    questionnaireSelect: document.getElementById('questionnaire-select'),
    btnToggleOptShuffle: document.getElementById('btn-toggle-opt-shuffle'),

    // Progress
    progressText: document.getElementById('progress-text'),
    scoreMiniCounter: document.getElementById('score-mini-counter'),
    progressFill: document.getElementById('exam-progress-fill'),

    // Question Stage
    qSetBadge: document.getElementById('q-set-badge'),
    qDomainBadge: document.getElementById('q-domain-badge'),
    qTopicTag: document.getElementById('q-topic-tag'),
    qDifficultyBadge: document.getElementById('q-difficulty-badge'),
    qIdBadge: document.getElementById('q-id-badge'),
    btnFlag: document.getElementById('btn-flag-question'),
    flagLabel: document.getElementById('flag-label'),
    qMultiHint: document.getElementById('q-multi-hint'),
    qMultiHintText: document.getElementById('q-multi-hint-text'),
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
    flashcardSetSelect: document.getElementById('flashcard-set-select'),
    flashcardFilterSelect: document.getElementById('flashcard-filter-select'),
    fcShuffleBtn: document.getElementById('fc-shuffle-btn'),
    flashcardElement: document.getElementById('flashcard-element'),
    fcSet: document.getElementById('fc-set'),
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
    explorerSetFilter: document.getElementById('explorer-set-filter'),
    explorerDomainFilter: document.getElementById('explorer-domain-filter'),
    explorerDiffFilter: document.getElementById('explorer-diff-filter'),
    explorerShuffleBtn: document.getElementById('explorer-shuffle-btn'),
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

    // Custom In-App Reset/Shuffle Confirmation Modal
    resetConfirmModal: document.getElementById('reset-confirm-modal'),
    resetModalIcon: document.getElementById('reset-modal-icon'),
    resetModalTitle: document.getElementById('reset-modal-title'),
    resetModalDesc: document.getElementById('reset-modal-desc'),
    btnCancelReset: document.getElementById('btn-cancel-reset'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),

    // Custom In-App Submit Confirmation Modal
    submitConfirmModal: document.getElementById('submit-confirm-modal'),
    btnCancelSubmit: document.getElementById('btn-cancel-submit'),
    btnConfirmSubmit: document.getElementById('btn-confirm-submit'),
    submitConfirmMsg: document.getElementById('submit-confirm-msg')
  };

  // ==========================================================================
  // Cryptographic / Uniform Fisher-Yates Randomization Engine
  // ==========================================================================

  function randomInt(maxExclusive) {
    if (maxExclusive <= 1) return 0;
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const array = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
      let val;
      do {
        crypto.getRandomValues(array);
        val = array[0];
      } while (val >= limit);
      return val % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  }

  function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function materializeQuestion(baseQ, optPerm) {
    const perm = (Array.isArray(optPerm) && optPerm.length === baseQ.options.length)
      ? optPerm
      : baseQ.options.map((_, idx) => idx);

    const remappedOptions = perm.map(origIdx => baseQ.options[origIdx]);
    let remappedCorrect;
    if (Array.isArray(baseQ.correctAnswer)) {
      remappedCorrect = baseQ.correctAnswer
        .map(origIdx => perm.indexOf(origIdx))
        .sort((a, b) => a - b);
    } else {
      remappedCorrect = perm.indexOf(baseQ.correctAnswer);
    }

    return {
      ...baseQ,
      options: remappedOptions,
      correctAnswer: remappedCorrect
    };
  }

  function getDefaultDurationSeconds(questionCount) {
    if (questionCount === 65) return 90 * 60;
    if (questionCount === 30) return 45 * 60;
    if (questionCount >= 200) return 240 * 60;
    return Math.max(15, Math.round(questionCount * 1.4)) * 60;
  }

  function buildNewSessionPlan(presetKey, shouldShuffleOptions) {
    let pool;
    if (presetKey === 'RANDOM_65') {
      pool = shuffleArray(GH300_QUESTIONS).slice(0, Math.min(65, GH300_QUESTIONS.length));
    } else if (presetKey === 'RANDOM_30') {
      pool = shuffleArray(GH300_QUESTIONS).slice(0, Math.min(30, GH300_QUESTIONS.length));
    } else if (presetKey === 'ALL_BANK' || presetKey === 'ALL_320') {
      pool = shuffleArray(GH300_QUESTIONS);
    } else {
      const matching = GH300_QUESTIONS.filter(q => q.practiceSet === presetKey);
      pool = shuffleArray(matching.length > 0 ? matching : GH300_QUESTIONS);
    }

    return pool.map(q => {
      const baseIndices = q.options.map((_, i) => i);
      const optPerm = shouldShuffleOptions ? shuffleArray(baseIndices) : baseIndices;
      return { id: q.id, optPerm };
    });
  }

  function applySessionPlan(plan) {
    state.sessionPlan = plan;
    state.questions = plan
      .map(entry => {
        const baseQ = QUESTION_BY_ID.get(entry.id);
        return baseQ ? materializeQuestion(baseQ, entry.optPerm) : null;
      })
      .filter(Boolean);
  }

  function rebuildFlashcardDeck() {
    let filtered = GH300_QUESTIONS;
    if (state.flashcardSetFilter !== 'ALL') {
      filtered = filtered.filter(q => q.practiceSet === state.flashcardSetFilter);
    }
    if (state.flashcardDomainFilter !== 'ALL') {
      filtered = filtered.filter(q => q.domain === state.flashcardDomainFilter);
    }
    state.flashcardDeck = shuffleArray(filtered);
    state.flashcardIndex = 0;
  }

  // ==========================================================================
  // Initialization & Dynamic Filter Population
  // ==========================================================================

  function initApp() {
    populateSelectors();
    const restored = loadSavedState();
    if (!restored || state.questions.length === 0) {
      const plan = buildNewSessionPlan(state.preset, state.shuffleOptions);
      applySessionPlan(plan);
      state.timerSeconds = getDefaultDurationSeconds(state.questions.length);
      saveState();
    }
    rebuildFlashcardDeck();
    state.explorerOrder = shuffleArray(GH300_QUESTIONS);

    syncControlBarUI();
    setupEventListeners();
    renderMatrix();
    updateDomainSummary();
    renderQuestion(Math.min(state.currentIndex, state.questions.length - 1));
    startTimer();
  }

  function populateSelectors() {
    const totalCount = GH300_QUESTIONS.length;
    if (elements.headerBankSubtitle) {
      elements.headerBankSubtitle.textContent = `${totalCount}-Question Deduplicated Bank (Core + 2026 Practice Exam + ITExams + Braindump2go + ExamHeist + Practice Tests 01–10) • Randomized Questionnaires`;
    }

    // Count questions per practiceSet
    const setCounts = {};
    GH300_QUESTIONS.forEach(q => {
      const s = q.practiceSet || 'Core Exam Bank';
      setCounts[s] = (setCounts[s] || 0) + 1;
    });

    // Update top presets with exact total count
    if (elements.questionnaireSelect) {
      elements.questionnaireSelect.innerHTML = `
        <option value="RANDOM_65">🎲 Standard Exam — 65 Random Qs (from ${totalCount} Unique Pool)</option>
        <option value="RANDOM_30">🎲 Quick Sprint — 30 Random Qs (from ${totalCount} Unique Pool)</option>
        <option value="ALL_BANK">🎲 Full Master Bank — All ${totalCount} Unique Qs (Shuffled)</option>
      `;
      Object.keys(setCounts).forEach(setName => {
        const opt = document.createElement('option');
        opt.value = setName;
        opt.textContent = `📋 ${setName} — ${setCounts[setName]} Qs (Shuffled)`;
        elements.questionnaireSelect.appendChild(opt);
      });
    }

    // Flashcard & Explorer Set filters
    if (elements.flashcardSetSelect) {
      elements.flashcardSetSelect.innerHTML = `<option value="ALL">All Questionnaires (${totalCount})</option>`;
      Object.keys(setCounts).forEach(setName => {
        const opt = document.createElement('option');
        opt.value = setName;
        opt.textContent = `${setName} (${setCounts[setName]})`;
        elements.flashcardSetSelect.appendChild(opt);
      });
    }

    if (elements.explorerSetFilter) {
      elements.explorerSetFilter.innerHTML = `<option value="ALL">All Questionnaires (${totalCount})</option>`;
      Object.keys(setCounts).forEach(setName => {
        const opt = document.createElement('option');
        opt.value = setName;
        opt.textContent = `${setName} (${setCounts[setName]})`;
        elements.explorerSetFilter.appendChild(opt);
      });
    }

    // Domain filters
    const domains = Object.values(GH300_DOMAINS);
    domains.forEach(d => {
      const count = GH300_QUESTIONS.filter(q => q.domain === d).length;
      if (elements.flashcardFilterSelect) {
        const opt1 = document.createElement('option');
        opt1.value = d;
        opt1.textContent = `${d} (${count})`;
        elements.flashcardFilterSelect.appendChild(opt1);
      }
      if (elements.explorerDomainFilter) {
        const opt2 = document.createElement('option');
        opt2.value = d;
        opt2.textContent = `${d} (${count})`;
        elements.explorerDomainFilter.appendChild(opt2);
      }
    });
  }

  function syncControlBarUI() {
    if (elements.questionnaireSelect) {
      elements.questionnaireSelect.value = state.preset;
    }
    if (elements.btnToggleOptShuffle) {
      elements.btnToggleOptShuffle.classList.toggle('active', state.shuffleOptions);
      elements.btnToggleOptShuffle.textContent = state.shuffleOptions
        ? '🔀 Shuffle Options: ON'
        : '🔤 Shuffle Options: OFF';
    }
  }

  // ==========================================================================
  // Mode Switching
  // ==========================================================================

  function switchMode(newMode) {
    state.mode = newMode;

    [elements.modeExamBtn, elements.modePracticeBtn, elements.modeFlashcardBtn, elements.modeExplorerBtn].forEach(btn => {
      if (btn) btn.classList.remove('active');
    });

    elements.quizView.style.display = 'none';
    elements.flashcardsView.style.display = 'none';
    elements.explorerView.style.display = 'none';

    const isQuizStage = newMode === 'exam' || newMode === 'practice';
    if (elements.progressBarWrapper) {
      elements.progressBarWrapper.style.display = isQuizStage ? 'block' : 'none';
    }
    if (elements.sidebarMatrix) {
      elements.sidebarMatrix.style.display = isQuizStage ? 'flex' : 'none';
    }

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
  // Question Rendering & Evaluation
  // ==========================================================================

  function shouldEvaluateQuestion(q) {
    if (state.isExamSubmitted) return true;
    if (state.mode !== 'practice') return false;
    if (state.revealedHints.has(q.id)) return true;

    const selected = state.userAnswers[q.id] || [];
    if (selected.length === 0) return false;

    if (q.isMultiSelect && Array.isArray(q.correctAnswer)) {
      return selected.length >= q.correctAnswer.length;
    }
    return true;
  }

  function renderQuestion(index) {
    if (state.questions.length === 0) return;
    const boundedIdx = Math.max(0, Math.min(index, state.questions.length - 1));
    state.currentIndex = boundedIdx;
    const q = state.questions[boundedIdx];
    if (!q) return;

    // Badges & Meta
    if (elements.qSetBadge) {
      elements.qSetBadge.textContent = q.practiceSet || 'Core Exam Bank';
    }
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
    if (q.isMultiSelect) {
      elements.qMultiHint.style.display = 'block';
      if (elements.qMultiHintText) {
        const count = Array.isArray(q.correctAnswer) ? q.correctAnswer.length : 2;
        elements.qMultiHintText.textContent = `Select ${count} correct options (or all that apply).`;
      }
    } else {
      elements.qMultiHint.style.display = 'none';
    }

    // Question Text & Code Snippet
    elements.qText.innerHTML = formatInlineCode(q.question);
    if (q.codeSnippet) {
      elements.qCodeContainer.style.display = 'block';
      elements.qCodeContent.textContent = q.codeSnippet;
    } else {
      elements.qCodeContainer.style.display = 'none';
    }

    // Practice Mode Reveal Hint button
    if (elements.btnRevealHint) {
      const showRevealBtn = state.mode === 'practice' && !state.isExamSubmitted && !shouldEvaluateQuestion(q);
      elements.btnRevealHint.style.display = showRevealBtn ? 'inline-flex' : 'none';
    }

    renderOptions(q);
    handleExplanationDisplay(q);

    // Navigation state
    elements.btnPrevQ.disabled = boundedIdx === 0;
    const isLast = boundedIdx === state.questions.length - 1;
    elements.btnNextQ.style.display = isLast ? 'none' : 'inline-flex';
    elements.btnSubmitExam.style.display = isLast ? 'inline-flex' : 'none';

    updateProgressUI();
    updateMatrixActive();
  }

  function renderOptions(q) {
    elements.optionsList.innerHTML = '';
    const selected = state.userAnswers[q.id] || [];
    const evaluateNow = shouldEvaluateQuestion(q);

    q.options.forEach((optText, optIdx) => {
      const letter = LETTERS[optIdx] || String(optIdx + 1);
      const optionCard = document.createElement('div');
      optionCard.className = 'option-card';
      if (q.isMultiSelect) optionCard.classList.add('multi');

      const isSelected = selected.includes(optIdx);
      if (isSelected) optionCard.classList.add('selected');

      if (evaluateNow) {
        const isCorrectChoice = isAnswerCorrect(q, optIdx);
        if (isCorrectChoice) {
          optionCard.classList.add('correct-answer');
        } else if (isSelected && !isCorrectChoice) {
          optionCard.classList.add('incorrect-answer');
        }
      }

      optionCard.innerHTML = `
        <div class="option-indicator">${letter}</div>
        <div class="option-text-wrapper">
          <span class="option-letter-label">Option ${letter}</span>
          <span class="option-content">${formatInlineCode(optText)}</span>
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
    renderQuestion(state.currentIndex);
    renderMatrix();
    updateDomainSummary();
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
    if (shouldEvaluateQuestion(q)) {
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
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.map(idx => LETTERS[idx] || String(idx + 1)).join(' & ');
    }
    return LETTERS[q.correctAnswer] || String(q.correctAnswer + 1);
  }

  // ==========================================================================
  // Matrix Navigator & Progress
  // ==========================================================================

  function getActiveAnsweredCount() {
    let count = 0;
    state.questions.forEach(q => {
      if (state.userAnswers[q.id] && state.userAnswers[q.id].length > 0) {
        count++;
      }
    });
    return count;
  }

  function renderMatrix() {
    elements.matrixGrid.innerHTML = '';
    let answeredCount = 0;

    state.questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.className = 'matrix-btn';
      btn.textContent = idx + 1;
      btn.title = `Q${idx + 1} [${q.id}]: ${q.domain} (${q.topic})`;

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

    const activeFlaggedCount = state.questions.filter(q => state.flagged.has(q.id)).length;
    elements.matrixAnsweredTally.textContent = `${answeredCount} / ${state.questions.length}`;
    elements.scoreMiniCounter.textContent = `Answered: ${answeredCount}/${state.questions.length} • Flagged: ${activeFlaggedCount}`;
  }

  function updateMatrixActive() {
    const buttons = elements.matrixGrid.querySelectorAll('.matrix-btn');
    buttons.forEach((btn, idx) => {
      btn.classList.toggle('current', idx === state.currentIndex);
    });
  }

  function updateProgressUI() {
    const total = state.questions.length || 1;
    const currentNum = state.currentIndex + 1;
    const answeredCount = getActiveAnsweredCount();
    const pct = Math.round((answeredCount / total) * 100);
    const activeFlaggedCount = state.questions.filter(q => state.flagged.has(q.id)).length;

    elements.progressText.textContent = `Question ${currentNum} of ${total} (${pct}% Answered)`;
    elements.scoreMiniCounter.textContent = `Answered: ${answeredCount}/${total} • Flagged: ${activeFlaggedCount}`;
    elements.progressFill.style.width = `${(currentNum / total) * 100}%`;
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
      if (item.total === 0) return;
      const answeredPct = Math.round((item.answered / item.total) * 100);

      const row = document.createElement('div');
      row.className = 'domain-progress-item';
      row.innerHTML = `
        <div class="domain-row-top">
          <span class="domain-name-trunc" title="${escapeHTML(dom)}">${escapeHTML(dom)}</span>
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
      if (!state.isTimerPaused && !state.isExamSubmitted && state.mode === 'exam') {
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

    if (state.timerSeconds <= 300) {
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

    const answeredCount = getActiveAnsweredCount();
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

    const totalQuestions = state.questions.length || 1;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const scaledScore = Math.round((correctCount / totalQuestions) * 1000);
    const hasPassed = scaledScore >= 700;

    elements.scoreScaledValue.textContent = scaledScore;
    elements.scorePercentageTag.textContent = `${percentage}% Correct (${correctCount} of ${totalQuestions} questions)`;

    if (hasPassed) {
      elements.modalBadgeIcon.textContent = '🏆';
      elements.modalVerdictTitle.textContent = 'Congratulations! You Passed GH-300';
      elements.modalVerdictSub.textContent = 'You demonstrated strong mastery across GitHub Copilot plans, Agent Mode, governance, testing, and responsible AI.';
      elements.scorePassFailBadge.textContent = 'PASSED';
      elements.scorePassFailBadge.className = 'score-status-badge pass';
    } else {
      elements.modalBadgeIcon.textContent = '📈';
      elements.modalVerdictTitle.textContent = 'Keep Studying! Exam Target Not Met';
      elements.modalVerdictSub.textContent = 'A minimum scaled score of 700 is required to pass the official Microsoft GH-300 certification.';
      elements.scorePassFailBadge.textContent = 'NEEDS REVIEW';
      elements.scorePassFailBadge.className = 'score-status-badge fail';
    }

    elements.modalDomainTable.innerHTML = '';
    const lowPerformingDomains = [];

    Object.keys(domainScores).forEach(dom => {
      const d = domainScores[dom];
      if (d.total === 0) return;
      const domPct = Math.round((d.correct / d.total) * 100);
      if (domPct < 70) lowPerformingDomains.push(dom);

      const row = document.createElement('div');
      row.className = 'domain-table-row';
      row.innerHTML = `
        <div class="domain-row-top">
          <span style="font-weight: 600;">${escapeHTML(dom)}</span>
          <span class="domain-score-num">${domPct}% (${d.correct}/${d.total})</span>
        </div>
        <div class="domain-mini-track">
          <div class="domain-mini-fill" style="width: ${domPct}%; background: ${domPct >= 70 ? 'var(--status-success)' : 'var(--status-error)'}"></div>
        </div>
      `;
      elements.modalDomainTable.appendChild(row);
    });

    elements.recommendationsList.innerHTML = '';
    if (lowPerformingDomains.length === 0) {
      elements.recommendationsList.innerHTML = `<li>🌟 Superb work! You achieved 70%+ across every tested objective domain in this randomized questionnaire.</li>`;
    } else {
      lowPerformingDomains.forEach(dom => {
        const li = document.createElement('li');
        if (dom.includes('Enterprise')) {
          li.innerHTML = `<strong>Enterprise Governance:</strong> Contrast Content Exclusion (input boundary) vs Code Referencing (output matching public code), Audit Logs, and Knowledge Bases.`;
        } else if (dom.includes('Responsible')) {
          li.innerHTML = `<strong>Responsible AI:</strong> Review Microsoft's 6 Responsible AI principles (Fairness, Reliability &amp; Safety, Privacy &amp; Security, Inclusiveness, Transparency, Accountability).`;
        } else if (dom.includes('CLI')) {
          li.innerHTML = `<strong>CLI &amp; Terminal:</strong> Practice <code>gh copilot suggest</code>, <code>gh copilot explain</code>, and shell aliases (<code>ghcs</code> / <code>ghce</code>).`;
        } else if (dom.includes('Testing')) {
          li.innerHTML = `<strong>Testing &amp; Security:</strong> Review TDD red-green-refactor scaffolding, edge-case assertion review, and CodeQL + Copilot Autofix workflows.`;
        } else if (dom.includes('Prompt')) {
          li.innerHTML = `<strong>Prompt Crafting:</strong> Review zero-shot vs few-shot prompting, <code>copilot-instructions.md</code>, and explicit SQL/security constraints.`;
        } else {
          li.innerHTML = `<strong>Plans, Features &amp; Agent Mode:</strong> Review Edit Mode vs Agent Mode vs Coding Agent PR workflows and plan tier capabilities.`;
        }
        elements.recommendationsList.appendChild(li);
      });
    }

    elements.scoreModal.style.display = 'flex';
    if (elements.sidebarFilterMistakes) elements.sidebarFilterMistakes.style.display = 'inline-flex';
    if (elements.sidebarRetakeBtn) elements.sidebarRetakeBtn.style.display = 'inline-flex';
    renderMatrix();
    renderQuestion(state.currentIndex);
  }

  // ==========================================================================
  // Flashcard Drill Mode (Randomized Deck)
  // ==========================================================================

  function renderFlashcard() {
    if (state.flashcardDeck.length === 0) {
      rebuildFlashcardDeck();
    }
    const list = state.flashcardDeck;
    if (list.length === 0) return;

    if (state.flashcardIndex >= list.length) state.flashcardIndex = 0;
    const q = list[state.flashcardIndex];

    state.flashcardFlipped = false;
    elements.flashcardElement.classList.remove('flipped');

    elements.flashcardProgress.textContent = `Card ${state.flashcardIndex + 1} of ${list.length} (Shuffled)`;
    if (elements.fcSet) elements.fcSet.textContent = q.practiceSet || 'Core Exam Bank';
    elements.fcDomain.textContent = q.domain;
    elements.fcId.textContent = q.id;
    elements.fcQuestion.innerHTML = formatInlineCode(q.question);

    const correctOpts = Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer];
    const answerSummary = correctOpts
      .map(i => `<strong>${LETTERS[i] || i + 1}:</strong> ${formatInlineCode(q.options[i])}`)
      .join('<br>');
    elements.fcAnswer.innerHTML = answerSummary;
    elements.fcExplanation.innerHTML = q.explanation;
  }

  function flipFlashcard() {
    state.flashcardFlipped = !state.flashcardFlipped;
    elements.flashcardElement.classList.toggle('flipped', state.flashcardFlipped);
  }

  // ==========================================================================
  // Explorer Mode (Full 320-Question Repository)
  // ==========================================================================

  function renderExplorer() {
    const term = state.explorerSearchTerm.toLowerCase().trim();
    const setFilter = state.explorerFilterSet;
    const domainFilter = state.explorerFilterDomain;
    const diffFilter = state.explorerFilterDiff;

    const filtered = state.explorerOrder.filter(q => {
      const matchSet = setFilter === 'ALL' || q.practiceSet === setFilter;
      const matchDomain = domainFilter === 'ALL' || q.domain === domainFilter;
      const matchDiff = diffFilter === 'ALL' || q.difficulty === diffFilter;
      const matchSearch = term === '' ||
        q.id.toLowerCase().includes(term) ||
        q.question.toLowerCase().includes(term) ||
        q.topic.toLowerCase().includes(term) ||
        (q.practiceSet && q.practiceSet.toLowerCase().includes(term)) ||
        q.options.some(o => o.toLowerCase().includes(term)) ||
        stripHTML(q.explanation).toLowerCase().includes(term);

      return matchSet && matchDomain && matchDiff && matchSearch;
    });

    elements.explorerResultsCount.textContent = `Showing ${filtered.length} of ${GH300_QUESTIONS.length} questions`;
    elements.explorerGrid.innerHTML = '';

    filtered.forEach(q => {
      const card = document.createElement('div');
      card.className = 'explorer-card';
      const correctText = Array.isArray(q.correctAnswer)
        ? q.correctAnswer.map(i => `${LETTERS[i]}. ${q.options[i]}`).join(' | ')
        : `${LETTERS[q.correctAnswer]}. ${q.options[q.correctAnswer]}`;

      card.innerHTML = `
        <div class="explorer-card-header">
          <div style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center;">
            <span class="badge-set">${escapeHTML(q.practiceSet || 'Core Exam Bank')}</span>
            <span class="badge-domain">${escapeHTML(q.domain)}</span>
            <span class="tag-topic">${escapeHTML(q.topic)}</span>
            <span class="badge-difficulty diff-${q.difficulty.toLowerCase()}">${escapeHTML(q.difficulty)}</span>
          </div>
          <span class="badge-id">${escapeHTML(q.id)}</span>
        </div>
        <h3 class="explorer-question-text">${formatInlineCode(q.question)}</h3>
        <div class="explorer-answer-preview">
          <strong>Correct Answer:</strong> ${formatInlineCode(correctText)}
        </div>
        <div class="exp-detail-text" style="font-size: 0.86rem;">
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
    md += `*Generated: ${new Date().toLocaleString()}*\n`;
    md += `*Questionnaire Preset: ${state.preset} (${state.questions.length} Randomized Questions)*\n\n`;

    let correctCount = 0;
    state.questions.forEach(q => {
      if (isQuestionFullyCorrect(q)) correctCount++;
    });

    const total = state.questions.length || 1;
    const scaledScore = Math.round((correctCount / total) * 1000);
    const passStatus = scaledScore >= 700 ? 'PASSED' : 'FAILED (Needs Review)';

    md += `## Overall Result: ${passStatus}\n`;
    md += `- **Scaled Score:** ${scaledScore} / 1000 (Cutoff: 700)\n`;
    md += `- **Accuracy:** ${correctCount} / ${total} (${Math.round((correctCount / total) * 100)}%)\n\n`;

    md += `## Detailed Question Review\n\n`;

    state.questions.forEach((q, idx) => {
      const user = state.userAnswers[q.id] || [];
      const isCorrect = isQuestionFullyCorrect(q);
      const userChoiceStr = user.length > 0 ? user.map(i => `${LETTERS[i]} (${q.options[i]})`).join('; ') : 'Unanswered';
      const correctIndices = Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer];
      const correctChoiceStr = correctIndices.map(i => `${LETTERS[i]} (${q.options[i]})`).join('; ');

      md += `### ${idx + 1}. [${q.id}] ${q.question}\n`;
      md += `- **Questionnaire:** ${q.practiceSet || 'Core Exam Bank'} | **Domain:** ${q.domain} | **Difficulty:** ${q.difficulty}\n`;
      md += `- **Your Answer:** ${userChoiceStr} (${isCorrect ? '✅ Correct' : '❌ Incorrect'})\n`;
      md += `- **Official Correct Answer:** ${correctChoiceStr}\n`;
      md += `- **Explanation:** ${stripHTML(q.explanation)}\n`;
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
  // Storage, Session Reset & Questionnaire Re-Randomization
  // ==========================================================================

  function saveState() {
    const savedData = {
      preset: state.preset,
      shuffleOptions: state.shuffleOptions,
      sessionPlan: state.sessionPlan,
      currentIndex: state.currentIndex,
      userAnswers: state.userAnswers,
      flagged: Array.from(state.flagged),
      isExamSubmitted: state.isExamSubmitted,
      timerSeconds: state.timerSeconds
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedData));
    } catch (e) {
      // storage unavailable
    }
  }

  function loadSavedState() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return false;
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed.sessionPlan) || parsed.sessionPlan.length === 0) {
        return false;
      }

      state.preset = parsed.preset || 'RANDOM_65';
      state.shuffleOptions = parsed.shuffleOptions !== undefined ? !!parsed.shuffleOptions : true;
      applySessionPlan(parsed.sessionPlan);
      if (state.questions.length === 0) return false;

      state.currentIndex = typeof parsed.currentIndex === 'number' ? parsed.currentIndex : 0;
      state.userAnswers = parsed.userAnswers || {};
      state.flagged = new Set(parsed.flagged || []);
      state.isExamSubmitted = !!parsed.isExamSubmitted;

      if (state.isExamSubmitted) {
        if (elements.sidebarFilterMistakes) elements.sidebarFilterMistakes.style.display = 'inline-flex';
        if (elements.sidebarRetakeBtn) elements.sidebarRetakeBtn.style.display = 'inline-flex';
      }
      if (typeof parsed.timerSeconds === 'number' && !state.isExamSubmitted) {
        state.timerSeconds = parsed.timerSeconds;
      } else {
        state.timerSeconds = getDefaultDurationSeconds(state.questions.length);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function requestSessionRebuild({ newPreset, newShuffleOptions, icon, title, desc }) {
    const targetPreset = newPreset !== undefined ? newPreset : state.preset;
    const targetShuffleOpts = newShuffleOptions !== undefined ? newShuffleOptions : state.shuffleOptions;

    const doRebuild = () => {
      state.preset = targetPreset;
      state.shuffleOptions = targetShuffleOpts;
      executeFreshRandomizedSession();
    };

    const hasInProgressWork = getActiveAnsweredCount() > 0 && !state.isExamSubmitted;
    if (!hasInProgressWork) {
      doRebuild();
      return;
    }

    state.pendingConfirmAction = doRebuild;
    if (elements.resetConfirmModal) {
      if (elements.resetModalIcon) elements.resetModalIcon.textContent = icon || '🔀';
      if (elements.resetModalTitle) elements.resetModalTitle.textContent = title || 'Start Fresh Randomized Questionnaire?';
      if (elements.resetModalDesc) {
        elements.resetModalDesc.textContent = desc || 'This will clear your current answers, reshuffle the questionnaire and answer choices, and reset the timer back to Question 1.';
      }
      elements.resetConfirmModal.style.display = 'flex';
    } else {
      doRebuild();
    }
  }

  function executeFreshRandomizedSession() {
    state.userAnswers = {};
    state.revealedHints.clear();
    state.flagged.clear();
    state.isExamSubmitted = false;
    state.currentIndex = 0;
    state.isTimerPaused = false;

    const newPlan = buildNewSessionPlan(state.preset, state.shuffleOptions);
    applySessionPlan(newPlan);
    state.timerSeconds = getDefaultDurationSeconds(state.questions.length);
    saveState();

    syncControlBarUI();

    if (state.timerInterval) clearInterval(state.timerInterval);
    elements.timerToggleBtn.textContent = '⏸️';
    elements.timerContainer.classList.remove('warning');
    updateTimerDisplay();

    if (state.mode !== 'exam' && state.mode !== 'practice') {
      switchMode('exam');
    }

    renderMatrix();
    updateDomainSummary();
    renderQuestion(0);
    startTimer();

    if (elements.scoreModal) elements.scoreModal.style.display = 'none';
    if (elements.resetConfirmModal) elements.resetConfirmModal.style.display = 'none';
    if (elements.sidebarFilterMistakes) elements.sidebarFilterMistakes.style.display = 'none';
    if (elements.sidebarRetakeBtn) elements.sidebarRetakeBtn.style.display = 'none';
  }

  // ==========================================================================
  // Event Listeners
  // ==========================================================================

  function setupEventListeners() {
    elements.modeExamBtn.addEventListener('click', () => switchMode('exam'));
    elements.modePracticeBtn.addEventListener('click', () => switchMode('practice'));
    elements.modeFlashcardBtn.addEventListener('click', () => switchMode('flashcards'));
    elements.modeExplorerBtn.addEventListener('click', () => switchMode('explorer'));

    // Questionnaire & Randomizer controls
    if (elements.questionnaireSelect) {
      elements.questionnaireSelect.addEventListener('change', (e) => {
        const chosenPreset = e.target.value;
        requestSessionRebuild({
          newPreset: chosenPreset,
          icon: '🎲',
          title: 'Switch & Randomize Questionnaire?',
          desc: 'Switching questionnaires will clear your current progress and generate a newly shuffled set.'
        });
        // Keep select synced with actual active preset until confirmed
        elements.questionnaireSelect.value = state.preset;
      });
    }

    if (elements.btnToggleOptShuffle) {
      elements.btnToggleOptShuffle.addEventListener('click', () => {
        const nextVal = !state.shuffleOptions;
        requestSessionRebuild({
          newShuffleOptions: nextVal,
          icon: '🔀',
          title: nextVal ? 'Enable Option Shuffling?' : 'Disable Option Shuffling?',
          desc: 'Updating option shuffling will deal a fresh questionnaire with updated answer orders.'
        });
      });
    }

    if (elements.shuffleBtn) {
      elements.shuffleBtn.addEventListener('click', () => {
        if (state.mode === 'flashcards') {
          rebuildFlashcardDeck();
          renderFlashcard();
          return;
        }
        if (state.mode === 'explorer') {
          state.explorerOrder = shuffleArray(GH300_QUESTIONS);
          renderExplorer();
          return;
        }
        requestSessionRebuild({
          icon: '🔀',
          title: 'Deal a Newly Randomized Questionnaire?',
          desc: 'This will clear your current session and generate a fresh random question order and shuffled answer options.'
        });
      });
    }

    elements.resetBtn.addEventListener('click', () => {
      requestSessionRebuild({
        icon: '⚠️',
        title: 'Reset & Reshuffle Current Exam?',
        desc: 'This will clear all selected answers, review flags, and start a freshly randomized questionnaire from Question 1.'
      });
    });

    // Question navigation
    elements.btnPrevQ.addEventListener('click', () => {
      if (state.currentIndex > 0) renderQuestion(state.currentIndex - 1);
    });

    elements.btnNextQ.addEventListener('click', () => {
      if (state.currentIndex < state.questions.length - 1) renderQuestion(state.currentIndex + 1);
    });

    elements.btnClearSelection.addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      if (!q) return;
      delete state.userAnswers[q.id];
      state.revealedHints.delete(q.id);
      saveState();
      renderQuestion(state.currentIndex);
      renderMatrix();
      updateDomainSummary();
    });

    if (elements.btnRevealHint) {
      elements.btnRevealHint.addEventListener('click', () => {
        const q = state.questions[state.currentIndex];
        if (!q) return;
        state.revealedHints.add(q.id);
        renderQuestion(state.currentIndex);
      });
    }

    elements.btnFlag.addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      if (!q) return;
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

    // Timer & Theme
    elements.timerToggleBtn.addEventListener('click', toggleTimer);
    elements.themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('theme-light');
    });

    // Reset/Shuffle Confirmation Modal controls
    if (elements.btnCancelReset) {
      elements.btnCancelReset.addEventListener('click', () => {
        state.pendingConfirmAction = null;
        elements.resetConfirmModal.style.display = 'none';
        syncControlBarUI();
      });
    }

    if (elements.btnConfirmReset) {
      elements.btnConfirmReset.addEventListener('click', () => {
        const fn = state.pendingConfirmAction;
        state.pendingConfirmAction = null;
        if (typeof fn === 'function') {
          fn();
        } else {
          executeFreshRandomizedSession();
        }
      });
    }

    if (elements.resetConfirmModal) {
      elements.resetConfirmModal.addEventListener('click', (e) => {
        if (e.target === elements.resetConfirmModal) {
          state.pendingConfirmAction = null;
          elements.resetConfirmModal.style.display = 'none';
          syncControlBarUI();
        }
      });
    }

    // Flashcards
    elements.flashcardElement.addEventListener('click', flipFlashcard);
    elements.fcFlipBtn.addEventListener('click', flipFlashcard);
    elements.fcPrev.addEventListener('click', () => {
      const len = state.flashcardDeck.length;
      if (len === 0) return;
      state.flashcardIndex = (state.flashcardIndex - 1 + len) % len;
      renderFlashcard();
    });
    elements.fcNext.addEventListener('click', () => {
      const len = state.flashcardDeck.length;
      if (len === 0) return;
      state.flashcardIndex = (state.flashcardIndex + 1) % len;
      renderFlashcard();
    });
    if (elements.flashcardSetSelect) {
      elements.flashcardSetSelect.addEventListener('change', (e) => {
        state.flashcardSetFilter = e.target.value;
        rebuildFlashcardDeck();
        renderFlashcard();
      });
    }
    elements.flashcardFilterSelect.addEventListener('change', (e) => {
      state.flashcardDomainFilter = e.target.value;
      rebuildFlashcardDeck();
      renderFlashcard();
    });
    if (elements.fcShuffleBtn) {
      elements.fcShuffleBtn.addEventListener('click', () => {
        rebuildFlashcardDeck();
        renderFlashcard();
      });
    }

    // Explorer filters
    elements.explorerSearchInput.addEventListener('input', (e) => {
      state.explorerSearchTerm = e.target.value;
      renderExplorer();
    });
    if (elements.explorerSetFilter) {
      elements.explorerSetFilter.addEventListener('change', (e) => {
        state.explorerFilterSet = e.target.value;
        renderExplorer();
      });
    }
    elements.explorerDomainFilter.addEventListener('change', (e) => {
      state.explorerFilterDomain = e.target.value;
      renderExplorer();
    });
    elements.explorerDiffFilter.addEventListener('change', (e) => {
      state.explorerFilterDiff = e.target.value;
      renderExplorer();
    });
    if (elements.explorerShuffleBtn) {
      elements.explorerShuffleBtn.addEventListener('click', () => {
        state.explorerOrder = shuffleArray(GH300_QUESTIONS);
        renderExplorer();
      });
    }

    // Modal controls
    elements.btnModalReviewAll.addEventListener('click', () => {
      elements.scoreModal.style.display = 'none';
      switchMode('practice');
      renderQuestion(0);
    });

    elements.btnModalReviewMistakes.addEventListener('click', () => {
      elements.scoreModal.style.display = 'none';
      switchMode('practice');
      const firstMistakeIdx = state.questions.findIndex(q => !isQuestionFullyCorrect(q));
      if (firstMistakeIdx !== -1) renderQuestion(firstMistakeIdx);
    });

    elements.sidebarFilterMistakes.addEventListener('click', () => {
      const firstMistakeIdx = state.questions.findIndex(q => !isQuestionFullyCorrect(q));
      if (firstMistakeIdx !== -1) {
        switchMode('practice');
        renderQuestion(firstMistakeIdx);
      }
    });

    if (elements.sidebarRetakeBtn) {
      elements.sidebarRetakeBtn.addEventListener('click', executeFreshRandomizedSession);
    }

    elements.btnModalExport.addEventListener('click', exportMarkdownReport);
    elements.btnModalRetake.addEventListener('click', () => {
      elements.scoreModal.style.display = 'none';
      executeFreshRandomizedSession();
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
      } else if (state.mode === 'exam' || state.mode === 'practice') {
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

  // ==========================================================================
  // Formatting Utilities
  // ==========================================================================

  function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  function formatInlineCode(str) {
    const escaped = escapeHTML(str);
    return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function stripHTML(html) {
    if (!html) return '';
    return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  window.addEventListener('DOMContentLoaded', initApp);
})();
