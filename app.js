const STORAGE_KEYS = {
  knownCards: "datFlashcardsKnownCards",
  theme: "datFlashcardsTheme"
};

const originalFlashcards = [
  {
    id: "data-mining",
    question: "The process of searching through many records in one or more databases looking for patterns or relationships is called",
    answer: "data mining."
  },
  {
    id: "secondary-use",
    question: "When information collected for one purpose is put to another purpose, that is called a",
    answer: "secondary use of the data."
  },
  {
    id: "opt-in",
    question: "A policy that requires the consumer to explicitly give permission before an organization can share information with another organization is called",
    answer: "opt-in."
  },
  {
    id: "collaborative-filtering",
    question: "Collaborative filtering uses which of the two methods to predict what one person may prefer?",
    answer: "Implicit and explicit methods."
  },
  {
    id: "usa-freedom-act",
    question: "The USA Freedom Act, passed in 2015, is significant because",
    answer: "it put new restrictions on the government's surveillance activities."
  },
  {
    id: "virus",
    question: "A piece of self-replicating code embedded within another program is called a",
    answer: "virus."
  },
  {
    id: "worm",
    question: "A self-contained program that spreads through a computer network by exploiting security holes is called a",
    answer: "worm."
  },
  {
    id: "trojan-horse",
    question: "A program with a benign capability that conceals another, sinister purpose is called a",
    answer: "Trojan horse."
  },
  {
    id: "bot",
    question: "A software program that responds to commands sent by a command-and-control program located on an external computer is called a",
    answer: "bot."
  },
  {
    id: "social-engineering",
    question: "Manipulating someone within an organization to gain access to confidential information is called",
    answer: "social engineering."
  },
  {
    id: "patriot-missile",
    question: "The Patriot missile system",
    answer: "All of these (It failed to shoot down a Scud missile that killed 28 U.S. soldiers, was designed to shoot down airplanes, failed because it had been left running too long, and failed because of a computer error.)"
  },
  {
    id: "mars-climate-orbiter",
    question: "The Mars Climate Orbiter crashed on the surface of Mars because",
    answer: "one program output thrust in terms of foot-pounds, and another program expected thrust to be expressed in terms of newtons."
  },
  {
    id: "p-hacking",
    question: "What term describes an exploitation of data analysis in order to discover patterns which would be presented as statistically significant, when in reality, there is no underlying effect?",
    answer: "P-hacking."
  },
  {
    id: "complex",
    question: "Which of the following is NOT one of the five most common forms of Hypotheses?",
    answer: "Complex."
  },
  {
    id: "multiple-correlations",
    question: "Which of the following is NOT a type of abuse of statistics discussed in class?",
    answer: "Multiple correlations."
  }
];

let flashcards = [...originalFlashcards];
let currentIndex = 0;
let answerVisible = false;
let knownCardIds = loadKnownCards();

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const flashcardEl = document.getElementById("flashcard");
const progressTextEl = document.getElementById("progressText");
const progressPercentEl = document.getElementById("progressPercent");
const progressFillEl = document.getElementById("progressFill");
const knownCountEl = document.getElementById("knownCount");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const revealBtn = document.getElementById("revealBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const knownBtn = document.getElementById("knownBtn");
const resetScoreBtn = document.getElementById("resetScoreBtn");
const themeBtn = document.getElementById("themeBtn");
const themeIcon = document.getElementById("themeIcon");

function loadKnownCards() {
  try {
    const savedCards = JSON.parse(localStorage.getItem(STORAGE_KEYS.knownCards));
    return Array.isArray(savedCards) ? savedCards : [];
  } catch {
    return [];
  }
}

function saveKnownCards() {
  localStorage.setItem(STORAGE_KEYS.knownCards, JSON.stringify(knownCardIds));
}

function getProgressPercentage() {
  if (flashcards.length <= 1) {
    return 100;
  }

  return Math.round((currentIndex / (flashcards.length - 1)) * 100);
}

function renderCard() {
  const card = flashcards[currentIndex];
  const progressPercentage = getProgressPercentage();
  const cardIsKnown = knownCardIds.includes(card.id);

  questionEl.textContent = card.question;
  answerEl.textContent = card.answer;
  progressTextEl.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;
  progressPercentEl.textContent = `${progressPercentage}%`;
  progressFillEl.style.width = `${progressPercentage}%`;
  knownCountEl.textContent = `Known: ${knownCardIds.length}/${originalFlashcards.length}`;

  flashcardEl.classList.toggle("is-flipped", answerVisible);
  revealBtn.textContent = answerVisible ? "Hide Answer" : "Reveal Answer";

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === flashcards.length - 1;
  knownBtn.disabled = cardIsKnown;
  knownBtn.textContent = cardIsKnown ? "Already Known" : "Mark as Known";
}

function showPreviousCard() {
  if (currentIndex === 0) {
    return;
  }

  currentIndex--;
  answerVisible = false;
  renderCard();
}

function showNextCard() {
  if (currentIndex === flashcards.length - 1) {
    return;
  }

  currentIndex++;
  answerVisible = false;
  renderCard();
}

function toggleAnswer() {
  answerVisible = !answerVisible;
  renderCard();
}

function shuffleCards() {
  const shuffledCards = [...flashcards];

  for (let index = shuffledCards.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledCards[index], shuffledCards[randomIndex]] = [shuffledCards[randomIndex], shuffledCards[index]];
  }

  flashcards = shuffledCards;
  currentIndex = 0;
  answerVisible = false;
  renderCard();
}

function markCurrentCardAsKnown() {
  const currentCardId = flashcards[currentIndex].id;

  if (knownCardIds.includes(currentCardId)) {
    return;
  }

  knownCardIds = [...knownCardIds, currentCardId];
  saveKnownCards();
  renderCard();
}

function resetScore() {
  knownCardIds = [];
  saveKnownCards();
  renderCard();
}

function applyTheme(theme) {
  const isDark = theme === "dark";

  document.body.classList.toggle("dark", isDark);
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
}

function hydrateTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
}

function handleKeyboardShortcut(event) {
  const key = event.key.toLowerCase();

  if (event.key === "ArrowLeft") {
    showPreviousCard();
    return;
  }

  if (event.key === "ArrowRight") {
    showNextCard();
    return;
  }

  if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    toggleAnswer();
    return;
  }

  if (key === "s") {
    shuffleCards();
    return;
  }

  if (key === "d") {
    toggleTheme();
    return;
  }

  if (key === "k") {
    markCurrentCardAsKnown();
  }
}

prevBtn.addEventListener("click", showPreviousCard);
nextBtn.addEventListener("click", showNextCard);
revealBtn.addEventListener("click", toggleAnswer);
shuffleBtn.addEventListener("click", shuffleCards);
knownBtn.addEventListener("click", markCurrentCardAsKnown);
resetScoreBtn.addEventListener("click", resetScore);
themeBtn.addEventListener("click", toggleTheme);
document.addEventListener("keydown", handleKeyboardShortcut);

hydrateTheme();
renderCard();
