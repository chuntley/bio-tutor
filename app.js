const workspace = document.querySelector("#workspace");
const sidebar = document.querySelector("#sidebar-content");
const reviewMode = document.querySelector("#review-mode");
const practiceMode = document.querySelector("#practice-mode");
const studyMode = document.querySelector("#study-mode");
const letters = "ABCD";
const reviewSections = new Map();
const questionBank = [];

for (const topic of topics) {
  for (const [key, title] of topic[3]) {
    reviewSections.set(key, { title, href: `#review/${topic[0]}/${key}` });
    for (const row of questionBlocks[key].trim().split("\n")) {
      const [prompt, answer, distractorA, distractorB, distractorC, explanation] = row.split("|");
      questionBank.push({ prompt, options: [answer, distractorA, distractorB, distractorC], explanation, key, topic: topic[0] });
    }
  }
}

for (const [key, plate, point, prompt, answer, distractorA, distractorB, distractorC, explanation] of illustratedQuestions) {
  const topic = topics.find(topic => topic[3].some(section => section[0] === key));
  questionBank.push({ key, topic: topic[0], prompt, options: [answer, distractorA, distractorB, distractorC], explanation, plate, point });
}

const recall = {
  plants: "Sketch a flower from memory. Label the accessory parts, stamen and pistil. Trace pollen from where it forms to where it lands, then explain what the ovule becomes.",
  leaves: "Draw a leaf cross-section and label each layer, the vein and both guard cells. Trace water from a vein to the air. Explain what changes when a stoma closes.",
  roots: "Sketch a taproot and a fibrous root system. Explain two jobs each for roots and stems, then predict how an overturned seedling will grow.",
  bacteria: "Sketch and label the three bacterial shapes. Explain why binary fission increases cell count and how conjugation can change inherited traits.",
  viruses: "Sketch the five stages of the lytic cycle and mark where the cell breaks open. Explain how antibodies, T cells and immune memory each contribute to defense.",
  protists: "Match each of the four protozoan groups to a representative and its movement structure. Say the malaria sequence aloud from the mosquito's bite to uptake by another mosquito.",
  fungi: "Sketch a gilled mushroom and the network below it. Explain how food outside the fungus becomes available to its cells, then name three asexual reproduction methods."
};

const sequences = {
  flower: ["Pollen to seed", "Anther releases pollen", "Stigma receives pollen", "Pollen tube grows down the style", "Fertilization in the ovule", "Ovule develops into a seed"],
  cycle: ["The lytic cycle", "Attachment", "Entry", "Replication and transcription", "Assembly", "Release by lysis"],
  malaria: ["Follow the parasite", "Mosquito salivary glands", "Human liver cells", "Red blood cells", "Sexual forms taken up by another mosquito"]
};

function sequenceFigure(key) {
  const [title, ...steps] = sequences[key];
  return `<figure class="sequence"><figcaption>${title}</figcaption><ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol></figure>`;
}

function specimenImage(name, onlyPoint) {
  const plate = plates[name];
  const lines = [];
  const badges = [];
  const clues = [plate.alt];
  plate.points.forEach(({ target, badge, clue }, index) => {
    const number = index + 1;
    if (onlyPoint && number !== onlyPoint) return;
    const [x, y] = target;
    const [bx, by] = badge;
    lines.push(`<line x1="${bx}" y1="${by}" x2="${x}" y2="${y}"></line>
      <circle cx="${x}" cy="${y}" r="2.1"></circle>`);
    badges.push(`<span class="pin" aria-hidden="true" style="left:${bx / 6}%;top:${by / 4}%">${number}</span>`);
    clues.push(`Marker ${number}. ${clue}`);
  });
  return `<div class="specimen-image"><img src="figures/${name}.webp" width="1050" height="700" alt="${clues.join(" ")}">
    <svg class="label-lines" aria-hidden="true" viewBox="0 0 600 400">${lines.join("")}</svg>
    ${badges.join("")}</div>`;
}

function specimenFigure(name) {
  const plate = plates[name];
  return `<figure class="specimen">
    <figcaption><h3>${plate.title}</h3><p>${plate.challenge}</p></figcaption>
    ${specimenImage(name)}
    <details class="figure-key"><summary>Check the numbered labels</summary><ol>${plate.points.map(({ term, meaning }) =>
      `<li><strong>${term}</strong> · ${meaning}</li>`).join("")}</ol></details>
    <small>${plate.source} · Study illustration</small>
  </figure>`;
}

function lessonNotes(lesson) {
  return `<dl class="lesson-notes">${lesson.map(([term, meaning]) =>
    `<div><dt>${term}</dt><dd>${meaning}</dd></div>`).join("")}</dl>`;
}

const quizLength = 20;
let quiz = null;
let lastReview = "#review/plants";
let filter = "all";
let deck = [];
let current = null;
let choices = [];
let selected = null;
let answered = 0;
let correct = 0;

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function poolFor(topicId) {
  return topicId === "all" ? questionBank : questionBank.filter(question => question.topic === topicId);
}

function poolSelect(id, value) {
  return `<label for="${id}">Question pool</label>
    <select id="${id}"><option value="all">All exam topics</option>
      ${topics.map(([key, title]) => `<option value="${key}" ${value === key ? "selected" : ""}>${title}</option>`).join("")}
    </select>`;
}

function nextQuestion() {
  if (!deck.length) {
    deck = shuffle(poolFor(filter));
    if (deck.length > 1 && deck.at(-1) === current) {
      [deck[0], deck[deck.length - 1]] = [deck.at(-1), deck[0]];
    }
  }
  current = deck.pop();
  choices = shuffle(current.options);
  selected = null;
}

function renderReview(topic) {
  const [id, title, week, sections] = topic;
  const quizAnswer = practiceMode.getAttribute("href") === "#quiz" && quiz && quiz.index < quiz.questions.length && quiz.selected !== null;
  const [guidingQuestion, practiceNumbers] = topicGuides[id];
  sidebar.innerHTML = `
    <div class="side-heading">Exam topics</div>
    <nav class="topic-list" aria-label="Exam topics">
      ${topics.map(([key, name, when]) => `<a href="#review/${key}" ${id === key ? 'aria-current="page"' : ""}><strong>${name}</strong><small>${when}</small></a>`).join("")}
    </nav>`;
  workspace.innerHTML = `
    <div class="context"><span>Concept review</span><span>${week}</span></div>
    <article class="sheet">
      <h1>${title}</h1>
      <p class="guiding-question">${guidingQuestion}</p>
      <nav class="outline" aria-label="On this page">
        ${sections.map(([key, label]) => `<a href="#review/${id}/${key}">${label}</a>`).join("")}
      </nav>
      ${sections.map(([key, label, lesson]) => `
        <section class="review-section" id="${key}" tabindex="-1">
          <h2>${label}</h2>
          ${sectionFigures[key] ? specimenFigure(sectionFigures[key]) : ""}
          ${lessonNotes(lesson)}
          ${sequences[key] ? sequenceFigure(key) : ""}
        </section>`).join("")}
      <aside class="recall"><h2>Try it from memory</h2><p>${recall[id]}</p><details><summary>Check your explanation</summary><p>${modelAnswers[id]}</p></details></aside>
      <div class="review-actions"><button class="primary" id="topic-practice">Practice this topic</button>${quizAnswer ? '<a class="text-link" href="#quiz">Return to your quiz answer</a>' : current && selected !== null ? '<a class="text-link" href="#practice">Return to your answer</a>' : ""}</div>
    </article>
    <details class="exam"><summary>Exam format and study materials</summary><p>The in-class exam is in Week 15. The exam post allows one handwritten, single-line 3 × 5 index card. The teacher’s 28-question sample uses true/false, multiple choice, short answer, fill-in and ordering. Practise sketching and explaining aloud as well as answering multiple choice.</p><p>This review follows the teacher’s Unit C study guide, practice exam and Weeks 10–14 lecture materials. For this topic, revisit questions ${practiceNumbers} on the teacher’s practice exam. Compare your answers with the key on page 4.</p></details>`;
  document.querySelector("#topic-practice").addEventListener("click", () => {
    startTopic(id);
    location.hash = "#practice";
  });
}

function startTopic(id) {
  if (id === filter && selected === null && current) return;
  if (id !== filter) deck = [];
  filter = id;
  nextQuestion();
}

function renderPractice(focus = false) {
  if (!current) nextQuestion();
  sidebar.innerHTML = `
    <div class="practice-tools">
      ${poolSelect("topic-filter", filter)}
      <p>${poolFor(filter).length} questions in this pool</p>
      <div class="score"><strong>${correct} / ${answered}</strong><span>Correct this session</span></div>
      <a class="text-link quiz-switch" href="#quiz">20-question quiz</a>
    </div>`;
  document.querySelector("#topic-filter").addEventListener("change", event => {
    startTopic(event.target.value);
    renderPractice(true);
  });
  renderQuestion({
    current, choices, selected, mode: "Open-ended practice",
    progress: `Question ${answered + (selected === null ? 1 : 0)}`,
    nextLabel: "Next question", focus,
    onAnswer(choice) {
      selected = choice;
      answered++;
      if (choice === current.options[0]) correct++;
      renderPractice();
    },
    onNext() {
      nextQuestion();
      renderPractice(true);
    }
  });
}

function renderQuiz(focus) {
  const inProgress = quiz && quiz.index < quiz.questions.length;
  const pool = quiz ? quiz.pool : filter;
  const poolName = topics.find(([id]) => id === pool)?.[1] || "All exam topics";
  sidebar.innerHTML = `<div class="practice-tools">
    ${inProgress ? `<strong>${poolName}</strong><p>${quiz.index + Number(quiz.selected !== null)} of ${quizLength} answered</p>` : poolSelect("quiz-pool", pool)}
    <a class="text-link quiz-switch" href="#practice">Open-ended practice</a>
  </div>`;
  if (!inProgress) {
    workspace.innerHTML = `<article class="sheet">
      <h1 id="quiz-title" tabindex="-1">${quiz ? "Quiz complete" : "20-question quiz"}</h1>
      ${quiz ? `<p class="quiz-score">${quiz.correct} / ${quizLength} correct</p><p>${poolName}</p>` : ""}
      <p class="study-intro">Choose all exam topics or a single topic. Each run draws 20 random questions from that pool and shows them one at a time.</p>
      <button class="primary" id="start-quiz">${quiz ? "Start another 20-question quiz" : "Start 20-question quiz"}</button>
    </article>`;
    document.querySelector("#start-quiz").addEventListener("click", () => {
      const pool = document.querySelector("#quiz-pool").value;
      const questions = shuffle(poolFor(pool)).slice(0, quizLength);
      quiz = { pool, questions, index: 0, correct: 0, selected: null, choices: shuffle(questions[0].options) };
      renderQuiz(true);
    });
    if (focus) document.querySelector("#quiz-title").focus();
    return;
  }
  const question = quiz.questions[quiz.index];
  renderQuestion({
    current: question, choices: quiz.choices, selected: quiz.selected, mode: "Quiz",
    progress: `Question ${quiz.index + 1} of ${quizLength}`,
    nextLabel: quiz.index + 1 === quizLength ? "See quiz score" : "Next question", focus,
    onAnswer(choice) {
      quiz.selected = choice;
      if (choice === question.options[0]) quiz.correct++;
      renderQuiz(false);
    },
    onNext() {
      quiz.index++;
      quiz.selected = null;
      if (quiz.index < quiz.questions.length) quiz.choices = shuffle(quiz.questions[quiz.index].options);
      renderQuiz(true);
    }
  });
}

function renderQuestion({ current, choices, selected, mode, progress, nextLabel, focus, onAnswer, onNext }) {
  const section = reviewSections.get(current.key);
  const topic = topics.find(([id]) => id === current.topic);
  const isCorrect = selected === current.options[0];
  const comparison = !isCorrect && choiceNotes[selected];
  workspace.innerHTML = `
    <div class="context"><span>${mode}</span><span>${progress}</span></div>
    <article class="sheet practice-sheet">
      <p class="question-topic">${topic[1]}</p>
      <h1 id="prompt" tabindex="-1">${current.prompt}</h1>
      ${current.plate ? `<figure class="question-figure">${specimenImage(current.plate, current.point)}<figcaption>${current.point ? `Identify the feature at marker ${current.point}.` : "Use the numbered markers to choose your answer."}</figcaption></figure>` : ""}
      <div class="choices" role="group" aria-labelledby="prompt">
        ${choices.map((choice, index) => {
          const result = selected === null ? "" : choice === current.options[0] ? "right" : choice === selected ? "wrong" : "";
          const mark = result === "right" ? "Correct answer" : result === "wrong" ? "Your answer" : "";
          return `<button class="choice ${result}" data-choice="${index}" ${selected === null ? "" : "disabled"}><span class="letter">${letters[index]}</span><span>${choice}</span>${mark ? `<span class="choice-mark">${mark}</span>` : ""}</button>`;
        }).join("")}
      </div>
      ${selected === null ? "" : `
        <section class="feedback ${isCorrect ? "positive" : "correction"}" tabindex="-1" aria-labelledby="result">
          <h2 id="result">${isCorrect ? "Correct" : "Incorrect"}</h2>
          <p class="answer-summary">${isCorrect ? "You chose" : "The correct answer is"} <strong>${current.options[0]}</strong></p>
          <p>${current.explanation}</p>
          ${comparison ? `<p class="choice-note">${comparison}</p>` : ""}
          <a class="feedback-review" href="${section.href}">Review ${section.title}</a>
        </section>
        <button class="primary" id="next">${nextLabel}</button>`}
    </article>`;
  workspace.querySelectorAll("[data-choice]:not(:disabled)").forEach(button => {
    button.addEventListener("click", () => {
      onAnswer(choices[Number(button.dataset.choice)]);
      workspace.querySelector(".feedback").focus();
    }, { once: true });
  });
  document.querySelector("#next")?.addEventListener("click", onNext, { once: true });
  if (focus) document.querySelector("#prompt").focus();
}

function renderRoute(moveFocus = false) {
  const [mode, id, section] = location.hash.slice(1).split("/");
  const practice = mode === "practice" || mode === "quiz";
  const activeMode = mode === "study" ? studyMode : practice ? practiceMode : reviewMode;
  for (const link of [reviewMode, practiceMode, studyMode]) {
    if (link === activeMode) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (mode === "study") {
    renderStudy(id);
    if (moveFocus) {
      workspace.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    return;
  }
  if (practice) {
    reviewMode.href = lastReview;
    practiceMode.href = `#${mode}`;
    if (mode === "quiz") renderQuiz(moveFocus);
    else renderPractice(moveFocus);
    if (moveFocus) window.scrollTo(0, 0);
    return;
  }
  const topic = topics.find(([key]) => key === id) || topics[0];
  lastReview = `#review/${topic[0]}`;
  reviewMode.href = lastReview;
  renderReview(topic);
  const target = section && topic[3].some(([key]) => section === key) ? document.getElementById(section) : null;
  if (target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  } else if (moveFocus) {
    workspace.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  workspace.focus({ preventScroll: true });
  workspace.scrollIntoView();
});

window.addEventListener("hashchange", () => renderRoute(true));
renderRoute();
