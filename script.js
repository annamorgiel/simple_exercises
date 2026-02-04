const deck = [
  {
    question: "Explain the bias-variance tradeoff.",
    answer:
      "Bias is error from simplifying assumptions; variance is error from sensitivity to data. Good models balance both to generalize well.",
    tags: ["modeling", "theory"],
  },
  {
    question: "When would you use a stratified split?",
    answer:
      "Use it when class imbalance exists, so train/test splits preserve class proportions and avoid biased evaluation.",
    tags: ["evaluation", "classification"],
  },
  {
    question: "How do you detect data leakage?",
    answer:
      "Look for features derived from future information, ensure preprocessing happens after split, and check for unusually high validation scores.",
    tags: ["data", "validation"],
  },
  {
    question: "Why might AUC be misleading?",
    answer:
      "It ignores probability calibration and can hide poor performance at business-critical thresholds.",
    tags: ["metrics", "classification"],
  },
  {
    question: "Explain regularization in linear models.",
    answer:
      "L1 adds absolute penalty to shrink and select features; L2 adds squared penalty to shrink coefficients and reduce variance.",
    tags: ["linear models", "regularization"],
  },
  {
    question: "How do you choose between precision and recall?",
    answer:
      "Choose based on cost of false positives vs false negatives; emphasize recall for safety-critical miss costs, precision for alert fatigue.",
    tags: ["metrics", "tradeoffs"],
  },
  {
    question: "What is cross-validation and why use it?",
    answer:
      "It partitions data into folds to estimate generalization and reduce variance in model selection.",
    tags: ["evaluation"],
  },
  {
    question: "Describe a typical A/B test workflow.",
    answer:
      "Define hypothesis and metrics, determine sample size/power, randomize, run, analyze with confidence intervals, and document learnings.",
    tags: ["experimentation"],
  },
  {
    question: "How do you handle missing data?",
    answer:
      "Assess missingness mechanism, consider imputation (mean/median/model), add missing indicators, or drop rows when justified.",
    tags: ["data", "preprocessing"],
  },
  {
    question: "What is concept drift?",
    answer:
      "It is a change in the underlying data distribution over time, requiring monitoring and model retraining.",
    tags: ["ml ops", "monitoring"],
  },
  {
    question: "Explain the difference between bagging and boosting.",
    answer:
      "Bagging trains independent models in parallel to reduce variance; boosting trains sequentially to correct errors and reduce bias.",
    tags: ["ensembles"],
  },
  {
    question: "How do you validate a time series model?",
    answer:
      "Use time-based splits or rolling windows to avoid leakage from future data.",
    tags: ["time series", "evaluation"],
  },
];

const state = {
  index: 0,
  order: [...deck.keys()],
  isFlipped: false,
  streak: 0,
  mastered: new Set(),
};

const cardEl = document.getElementById("flashcard");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const tagsEl = document.getElementById("tags");
const cardProgressEl = document.getElementById("card-progress");
const streakEl = document.getElementById("streak");
const masteredEl = document.getElementById("mastered");
const autoAdvanceEl = document.getElementById("auto-advance");

const flipBtn = document.getElementById("flip-btn");
const knownBtn = document.getElementById("known-btn");
const unknownBtn = document.getElementById("unknown-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
const resetBtn = document.getElementById("reset-btn");

const shuffle = (array) =>
  array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);

const currentCard = () => deck[state.order[state.index]];

const renderTags = (tags) => {
  tagsEl.innerHTML = "";
  tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    tagsEl.appendChild(span);
  });
};

const renderCard = () => {
  const card = currentCard();
  questionEl.textContent = card.question;
  answerEl.textContent = card.answer;
  renderTags(card.tags);
  cardProgressEl.textContent = `${state.index + 1} / ${deck.length}`;
  streakEl.textContent = state.streak;
  masteredEl.textContent = state.mastered.size;
  cardEl.classList.toggle("is-flipped", state.isFlipped);
};

const flipCard = () => {
  state.isFlipped = !state.isFlipped;
  renderCard();
};

const goToNextCard = () => {
  state.isFlipped = false;
  state.index = (state.index + 1) % deck.length;
  renderCard();
};

const markCard = (known) => {
  const cardId = state.order[state.index];
  if (known) {
    state.streak += 1;
    state.mastered.add(cardId);
  } else {
    state.streak = 0;
    state.mastered.delete(cardId);
  }
  renderCard();

  if (autoAdvanceEl.checked) {
    setTimeout(goToNextCard, 200);
  }
};

const shuffleDeck = () => {
  state.order = shuffle(state.order);
  state.index = 0;
  state.isFlipped = false;
  renderCard();
};

const resetProgress = () => {
  state.streak = 0;
  state.mastered.clear();
  state.index = 0;
  state.isFlipped = false;
  renderCard();
};

flipBtn.addEventListener("click", flipCard);
cardEl.addEventListener("click", flipCard);
knownBtn.addEventListener("click", () => markCard(true));
unknownBtn.addEventListener("click", () => markCard(false));
shuffleBtn.addEventListener("click", shuffleDeck);
resetBtn.addEventListener("click", resetProgress);

renderCard();
