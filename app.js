(() => {
  "use strict";

  // State
  let selectedChapters = new Set();
  let selectedType = "all"; // 'all' | 'mcq' | 'tf'
  let activeQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let userAnswers = [];
  let missedPool = [];

  // DOM Elements
  const setupView = document.getElementById("setup-view");
  const quizView = document.getElementById("quiz-view");
  const resultView = document.getElementById("result-view");

  const chapterListEl = document.getElementById("chapter-list");
  const toggleAllBtn = document.getElementById("toggle-all-chapters");
  const questionLimitEl = document.getElementById("question-limit");
  const selectionSummaryEl = document.getElementById("selection-summary");
  const startQuizBtn = document.getElementById("start-quiz-btn");
  const segButtons = document.querySelectorAll(".seg-btn");

  const quitQuizBtn = document.getElementById("quit-quiz-btn");
  const questionCounterEl = document.getElementById("question-counter");
  const liveScoreEl = document.getElementById("live-score");
  const progressFillEl = document.getElementById("progress-fill");
  const qChapterBadge = document.getElementById("q-chapter-badge");
  const qTypeBadge = document.getElementById("q-type-badge");
  const questionTextEl = document.getElementById("question-text");
  const optionsContainerEl = document.getElementById("options-container");
  const explanationBoxEl = document.getElementById("explanation-box");
  const explanationStatusEl = document.getElementById("explanation-status");
  const explanationTextEl = document.getElementById("explanation-text");
  const nextBtn = document.getElementById("next-btn");

  const finalPercentageEl = document.getElementById("final-percentage");
  const resultHeadlineEl = document.getElementById("result-headline");
  const resultSubtextEl = document.getElementById("result-subtext");
  const retryMissedBtn = document.getElementById("retry-missed-btn");
  const restartSameBtn = document.getElementById("restart-same-btn");
  const backToChaptersBtn = document.getElementById("back-to-chapters-btn");
  const reviewListEl = document.getElementById("review-list");
  const homeLink = document.getElementById("home-link");

  // Initialize
  function init() {
    if (typeof QUESTION_BANK === "undefined" || !Array.isArray(QUESTION_BANK)) {
      chapterListEl.innerHTML = "<p>Error: questions.js could not be loaded.</p>";
      return;
    }
    renderChapterList();
    bindEvents();
  }

  function getFilteredPool() {
    return QUESTION_BANK.filter((q) => {
      const chapterMatch = selectedChapters.has(q.chapter);
      const typeMatch = selectedType === "all" || q.type === selectedType;
      return chapterMatch && typeMatch;
    });
  }

  function renderChapterList() {
    const chapterMap = new Map();

    QUESTION_BANK.forEach((q) => {
      if (!chapterMap.has(q.chapter)) {
        chapterMap.set(q.chapter, { total: 0, mcq: 0, tf: 0 });
      }
      const stats = chapterMap.get(q.chapter);
      stats.total++;
      if (q.type === "mcq") stats.mcq++;
      if (q.type === "tf") stats.tf++;
    });

    chapterListEl.innerHTML = "";

    chapterMap.forEach((stats, chapterName) => {
      const label = document.createElement("label");
      label.className = "chapter-item";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = chapterName;

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          selectedChapters.add(chapterName);
          label.classList.add("selected");
        } else {
          selectedChapters.delete(chapterName);
          label.classList.remove("selected");
        }
        updateSelectionUI(chapterMap.size);
      });

      const info = document.createElement("div");
      info.className = "chapter-info";
      info.innerHTML = `
        <span class="chapter-title">${escapeHTML(chapterName)}</span>
        <span class="chapter-count">${stats.total} questions (${stats.mcq} Objectives, ${stats.tf} True/False)</span>
      `;

      label.appendChild(checkbox);
      label.appendChild(info);
      chapterListEl.appendChild(label);
    });

    updateSelectionUI(chapterMap.size);
  }

  function updateSelectionUI(totalChaptersCount) {
    const pool = getFilteredPool();
    const limitVal = questionLimitEl.value;
    const countToRun = limitVal === "all" ? pool.length : Math.min(pool.length, Number(limitVal));

    selectionSummaryEl.textContent = `${countToRun} of ${pool.length} matching questions`;
    startQuizBtn.disabled = pool.length === 0;

    if (totalChaptersCount > 0 && selectedChapters.size === totalChaptersCount) {
      toggleAllBtn.textContent = "Deselect All";
    } else {
      toggleAllBtn.textContent = "Select All";
    }
  }

  function bindEvents() {
    segButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        segButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        selectedType = btn.dataset.type;
        updateSelectionUI(document.querySelectorAll(".chapter-item").length);
      });
    });

    questionLimitEl.addEventListener("change", () => {
      updateSelectionUI(document.querySelectorAll(".chapter-item").length);
    });

    toggleAllBtn.addEventListener("click", () => {
      const checkboxes = chapterListEl.querySelectorAll('input[type="checkbox"]');
      const allSelected = selectedChapters.size === checkboxes.length;

      checkboxes.forEach((cb) => {
        cb.checked = !allSelected;
        const parent = cb.closest(".chapter-item");
        if (!allSelected) {
          selectedChapters.add(cb.value);
          parent.classList.add("selected");
        } else {
          selectedChapters.delete(cb.value);
          parent.classList.remove("selected");
        }
      });
      updateSelectionUI(checkboxes.length);
    });

    startQuizBtn.addEventListener("click", () => {
      const pool = shuffleArray(getFilteredPool());
      const limitVal = questionLimitEl.value;
      const sliced = limitVal === "all" ? pool : pool.slice(0, Number(limitVal));
      startSession(sliced);
    });

    nextBtn.addEventListener("click", () => {
      currentIndex++;
      if (currentIndex < activeQuestions.length) {
        renderQuestion();
      } else {
        showResults();
      }
    });

    quitQuizBtn.addEventListener("click", () => showView(setupView));
    backToChaptersBtn.addEventListener("click", () => showView(setupView));
    homeLink.addEventListener("click", (e) => {
      e.preventDefault();
      showView(setupView);
    });

    restartSameBtn.addEventListener("click", () => {
      startSession(shuffleArray([...activeQuestions]));
    });

    retryMissedBtn.addEventListener("click", () => {
      if (missedPool.length > 0) {
        startSession(shuffleArray([...missedPool]));
      }
    });
  }

  function startSession(questions) {
    activeQuestions = questions;
    currentIndex = 0;
    score = 0;
    userAnswers = [];
    missedPool = [];
    showView(quizView);
    renderQuestion();
  }

  function renderQuestion() {
    const q = activeQuestions[currentIndex];
    const total = activeQuestions.length;

    questionCounterEl.textContent = `${currentIndex + 1} / ${total}`;
    liveScoreEl.textContent = `Score: ${score}`;
    progressFillEl.style.width = `${(currentIndex / total) * 100}%`;

    qChapterBadge.textContent = q.chapter;
    qTypeBadge.textContent = q.type === "tf" ? "True / False" : "Objective";
    questionTextEl.textContent = q.question;

    explanationBoxEl.hidden = true;
    explanationBoxEl.className = "explanation-box";
    nextBtn.hidden = true;
    nextBtn.textContent = currentIndex === total - 1 ? "Finish Quiz" : "Next Question →";

    optionsContainerEl.innerHTML = "";
    const letters = ["A", "B", "C", "D", "E"];

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const badge = q.type === "tf" ? (idx === 0 ? "T" : "F") : letters[idx] || "•";
      btn.innerHTML = `
        <span class="option-letter">${badge}</span>
        <span>${escapeHTML(optText)}</span>
      `;

      btn.addEventListener("click", () => handleAnswer(idx, btn));
      optionsContainerEl.appendChild(btn);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAnswer(selectedIndex, selectedBtn) {
    const q = activeQuestions[currentIndex];
    const isCorrect = selectedIndex === q.answer;
    const allOptionBtns = optionsContainerEl.querySelectorAll(".option-btn");

    allOptionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("correct");
      }
    });

    if (isCorrect) {
      score++;
      liveScoreEl.textContent = `Score: ${score}`;
      explanationBoxEl.classList.add("is-correct");
      explanationStatusEl.textContent = "Correct!";
    } else {
      selectedBtn.classList.add("wrong");
      missedPool.push(q);
      explanationBoxEl.classList.add("is-wrong");
      explanationStatusEl.textContent = "Incorrect";
    }

    userAnswers.push({
      question: q,
      selectedIndex,
      isCorrect
    });

    explanationTextEl.textContent = q.explanation || "Review your chapter notes for this concept.";
    explanationBoxEl.hidden = false;
    nextBtn.hidden = false;
  }

  function showResults() {
    progressFillEl.style.width = "100%";
    const total = activeQuestions.length;
    const pct = Math.round((score / total) * 100);

    finalPercentageEl.textContent = `${pct}%`;
    resultSubtextEl.textContent = `You answered ${score} out of ${total} questions correctly.`;

    if (pct >= 85) {
      resultHeadlineEl.textContent = "Exam Ready! Outstanding Work.";
    } else if (pct >= 65) {
      resultHeadlineEl.textContent = "Solid Grasp — Keep Sharpening!";
    } else {
      resultHeadlineEl.textContent = "Keep Practicing — Review the Explanations Below.";
    }

    if (missedPool.length > 0) {
      retryMissedBtn.hidden = false;
      retryMissedBtn.textContent = `Practice Missed Questions (${missedPool.length})`;
    } else {
      retryMissedBtn.hidden = true;
    }

    reviewListEl.innerHTML = "";
    userAnswers.forEach((entry, i) => {
      const item = document.createElement("div");
      item.className = `review-item ${entry.isCorrect ? "passed" : "missed"}`;
      const userChoice = entry.question.options[entry.selectedIndex];
      const correctChoice = entry.question.options[entry.question.answer];

      item.innerHTML = `
        <p class="review-q">${i + 1}. ${escapeHTML(entry.question.question)}</p>
        <p class="review-meta"><strong>Your answer:</strong> ${escapeHTML(userChoice)} ${entry.isCorrect ? "✓" : "✗"}</p>
        ${!entry.isCorrect ? `<p class="review-meta"><strong>Correct answer:</strong> ${escapeHTML(correctChoice)}</p>` : ""}
        <p class="review-meta">${escapeHTML(entry.question.explanation)}</p>
      `;
      reviewListEl.appendChild(item);
    });

    showView(resultView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showView(target) {
    [setupView, quizView, resultView].forEach((v) => {
      v.hidden = v !== target;
    });
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  init();
})();