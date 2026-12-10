// RWANDA EN JEUX — HUYE
// Interactive multilingual prototype

const STORAGE_KEY = "rwanda-en-jeux-progress-v1";

const translations = {
  fr: {
    eyebrow: "UNE AVENTURE CULTURELLE À HUYE",
    heroTitle: "Explorez.<br>Jouez. Découvrez.",
    heroLead: "Découvrez le patrimoine rwandais à travers cinq missions interactives à Huye.",
    start: "Commencer l'aventure",
    missions: "missions",
    strip1: "Observez le patrimoine",
    strip2: "Résolvez les énigmes",
    strip3: "Gagnez des récompenses",
    journey: "VOTRE PARCOURS",
    missionsTitle: "Cinq clés du patrimoine",
    missionsLead: "Chaque mission vous fait découvrir une facette de l'histoire et de la culture rwandaises.",
    points: "points",
    passportEyebrow: "VOTRE PROGRESSION",
    passportTitle: "Passeport de l'explorateur",
    passportLead: "Vos missions terminées et vos points sont conservés sur cet appareil.",
    explorer: "Explorateur du patrimoine",
    aboutEyebrow: "À PROPOS DU PROJET",
    aboutTitle: "Le patrimoine devient une aventure.",
    aboutText: "Rwanda En Jeux est un concept de tourisme culturel et éducatif qui invite les visiteurs à apprendre en explorant, en observant et en jouant. Cette première version est un prototype de démonstration consacré à Huye.",
    notice: "Prototype non officiel : les objets, emplacements et activités doivent être vérifiés avec le Musée ethnographique avant toute utilisation sur place.",
    navHome: "Accueil",
    navMissions: "Missions",
    navPassport: "Passeport",
    navAbout: "À propos",
    mission: "MISSION",
    challenge: "VOTRE DÉFI",
    choose: "Choisissez une réponse :",
    correct: "Bonne réponse ! Vous avez gagné 20 points.",
    wrong: "Ce n'est pas la bonne réponse. Réessayez.",
    finish: "Terminer la mission",
    completed: "Terminée",
    available: "À découvrir",
    open: "Découvrir",
    explanation: "À retenir",
    saved: "Votre progression a été enregistrée.",
    selectAnswer: "Veuillez choisir une réponse.",
    reward: "Félicitations ! Vous êtes Grand explorateur du patrimoine !",
    prototype: "Contenu de démonstration à valider avec les partenaires patrimoniaux."
  },

  en: {
    eyebrow: "A CULTURAL ADVENTURE IN HUYE",
    heroTitle: "Explore.<br>Play. Discover.",
    heroLead: "Discover Rwandan heritage through five interactive missions in Huye.",
    start: "Start the adventure",
    missions: "missions",
    strip1: "Observe the heritage",
    strip2: "Solve the riddles",
    strip3: "Earn rewards",
    journey: "YOUR JOURNEY",
    missionsTitle: "Five keys to heritage",
    missionsLead: "Each mission introduces you to a different aspect of Rwandan history and culture.",
    points: "points",
    passportEyebrow: "YOUR PROGRESS",
    passportTitle: "Explorer's passport",
    passportLead: "Your completed missions and points are saved on this device.",
    explorer: "Heritage Explorer",
    aboutEyebrow: "ABOUT THE PROJECT",
    aboutTitle: "Heritage becomes an adventure.",
    aboutText: "Rwanda En Jeux is a cultural and educational tourism concept that invites visitors to learn through exploration, observation and play. This first version is a demonstration prototype focused on Huye.",
    notice: "Unofficial prototype: objects, locations and activities must be verified with the Ethnographic Museum before any on-site use.",
    navHome: "Home",
    navMissions: "Missions",
    navPassport: "Passport",
    navAbout: "About",
    mission: "MISSION",
    challenge: "YOUR CHALLENGE",
    choose: "Choose an answer:",
    correct: "Correct answer! You earned 20 points.",
    wrong: "That is not the correct answer. Try again.",
    finish: "Complete mission",
    completed: "Completed",
    available: "Ready to explore",
    open: "Discover",
    explanation: "What to remember",
    saved: "Your progress has been saved.",
    selectAnswer: "Please choose an answer.",
    reward: "Congratulations! You are a Grand Heritage Explorer!",
    prototype: "Demonstration content to be validated with heritage partners."
  },

  rw: {
    eyebrow: "URUGENDO RW'UMUCO I HUYE",
    heroTitle: "Shakisha.<br>Kina. Menya.",
    heroLead: "Menya umurage w'u Rwanda binyuze mu mikino itanu i Huye.",
    start: "Tangira urugendo",
    missions: "imikino",
    strip1: "Itegereze umurage",
    strip2: "Sobanura ibisakuzo",
    strip3: "Tsinda ibihembo",
    journey: "URUGENDO RWAWE",
    missionsTitle: "Inkingi eshanu z'umurage",
    missionsLead: "Buri mukino urakwereka igice cy'amateka n'umuco by'u Rwanda.",
    points: "amanota",
    passportEyebrow: "AHO URUGENDO RWAWE RUgeze",
    passportTitle: "Agatabo k'umushakashatsi",
    passportLead: "Imikino warangije n'amanota wabonye bibikwa muri iki gikoresho.",
    explorer: "Umushakashatsi w'umurage",
    aboutEyebrow: "IBYEREKEYE UYU MUSHINGA",
    aboutTitle: "Umurage uhinduka urugendo.",
    aboutText: "Rwanda En Jeux ni igitekerezo cy'ubukerarugendo bushingiye ku muco n'uburezi. Iyi ni verisiyo ya mbere y'igerageza igarukira i Huye.",
    notice: "Igerageza ritaraba ku mugaragaro: ibikoresho n'ibikorwa bigomba kubanza kugenzurwa n'inzu ndangamurage.",
    navHome: "Ahabanza",
    navMissions: "Imikino",
    navPassport: "Agatabo",
    navAbout: "Ibyerekeye",
    mission: "UMUKINO",
    challenge: "IKIBAZO CYAWE",
    choose: "Hitamo igisubizo:",
    correct: "Igisubizo ni cyo! Wabonye amanota 20.",
    wrong: "Igisubizo si cyo. Ongera ugerageze.",
    finish: "Soza umukino",
    completed: "Warangiye",
    available: "Witeguye gukina",
    open: "Menya",
    explanation: "Icyo twibuka",
    saved: "Aho ugeze habitswe.",
    selectAnswer: "Banza uhitemo igisubizo.",
    reward: "Turagushimiye! Uri umushakashatsi ukomeye w'umurage!",
    prototype: "Ibirimo by'igerageza bigomba kwemezwa n'abafatanyabikorwa b'umurage."
  }
};

const missions = [
  {
    id: 1,
    icon: "✦",
    title: {
      fr: "Le secret de l'Agaseke",
      en: "The Secret of Agaseke",
      rw: "Ibanga ry'Agaseke"
    },
    description: {
      fr: "Découvrez un objet artisanal associé à la culture rwandaise.",
      en: "Discover a traditional craft object associated with Rwandan culture.",
      rw: "Menya igikoresho gakondo gifitanye isano n'umuco nyarwanda."
    },
    question: {
      fr: "Lequel de ces objets est un panier traditionnel rwandais ?",
      en: "Which of these objects is a traditional Rwandan basket?",
      rw: "Ni ikihe muri ibi ari agaseke gakondo k'u Rwanda?"
    },
    options: {
      fr: ["Le tambour", "L'Agaseke", "La lance"],
      en: ["The drum", "The Agaseke basket", "The spear"],
      rw: ["Ingoma", "Agaseke", "Icumu"]
    },
    answer: 1,
    explanation: {
      fr: "L'Agaseke est un panier traditionnel tissé à la main, associé à l'artisanat rwandais.",
      en: "Agaseke is a traditional handwoven basket associated with Rwandan craftsmanship.",
      rw: "Agaseke ni agaseke gakondo kabohwa n'intoki."
    }
  },
  {
    id: 2,
    icon: "◈",
    title: {
      fr: "L'art de l'Imigongo",
      en: "The Art of Imigongo",
      rw: "Ubuhanzi bw'Imigongo"
    },
    description: {
      fr: "Explorez une forme remarquable de l'art décoratif rwandais.",
      en: "Explore a remarkable form of Rwandan decorative art.",
      rw: "Menya bumwe mu buhanzi bwo gushushanya mu Rwanda."
    },
    question: {
      fr: "Quelle matière traditionnelle est utilisée dans la création de l'Imigongo ?",
      en: "Which traditional material is used in creating Imigongo?",
      rw: "Ni ikihe kintu gakondo gikoreshwa mu gukora imigongo?"
    },
    options: {
      fr: ["La pâte de bouse de vache", "Le plastique", "Le papier"],
      en: ["Cow dung paste", "Plastic", "Paper"],
      rw: ["Amase y'inka", "Plasitiki", "Impapuro"]
    },
    answer: 0,
    explanation: {
      fr: "L'Imigongo est un art décoratif traditionnel utilisant notamment une préparation à base de bouse de vache.",
      en: "Imigongo is a traditional decorative art using a preparation made partly from cow dung.",
      rw: "Imigongo ni ubuhanzi gakondo bwo gushushanya bukoresha ibikoresho birimo amase y'inka."
    }
  },
  {
    id: 3,
    icon: "❖",
    title: {
      fr: "La mémoire des traditions",
      en: "The Memory of Traditions",
      rw: "Urwibutso rw'umuco"
    },
    description: {
      fr: "Découvrez comment les histoires et les valeurs sont transmises.",
      en: "Discover how stories and values are passed down.",
      rw: "Menya uko inkuru n'indangagaciro bisigaranwa."
    },
    question: {
      fr: "Quel est le rôle principal de la tradition orale ?",
      en: "What is the main role of oral tradition?",
      rw: "Ni uruhe ruhare rw'ingenzi rw'umuco nyemvugo?"
    },
    options: {
      fr: [
        "Transmettre les histoires et les valeurs",
        "Remplacer toutes les langues",
        "Empêcher les échanges culturels"
      ],
      en: [
        "To pass on stories and values",
        "To replace all languages",
        "To prevent cultural exchange"
      ],
      rw: [
        "Gusangiza abantu inkuru n'indangagaciro",
        "Gusimbura indimi zose",
        "Kuburizamo ihanahana ry'umuco"
      ]
    },
    answer: 0,
    explanation: {
      fr: "La tradition orale transmet des connaissances, des récits et des valeurs entre générations.",
      en: "Oral tradition passes knowledge, stories and values from one generation to another.",
      rw: "Umuco nyemvugo ufasha gusangiza ibisekuruza ubumenyi, inkuru n'indangagaciro."
    }
  },
  {
    id: 4,
    icon: "⌕",
    title: {
      fr: "L'œil de l'explorateur",
      en: "The Explorer's Eye",
      rw: "Ijisho ry'umushakashatsi"
    },
    description: {
      fr: "Apprenez à observer et à respecter les objets patrimoniaux.",
      en: "Learn to observe and respect heritage objects.",
      rw: "Itoze kwitegereza no kubaha ibintu by'umurage."
    },
    question: {
      fr: "Dans un musée, comment faut-il observer un objet exposé ?",
      en: "In a museum, how should you observe an exhibited object?",
      rw: "Mu nzu ndangamurage, wakwitegereza ute ikintu cyerekanwa?"
    },
    options: {
      fr: [
        "Le toucher sans permission",
        "Le déplacer pour mieux voir",
        "L'observer sans le toucher"
      ],
      en: [
        "Touch it without permission",
        "Move it to see better",
        "Observe it without touching it"
      ],
      rw: [
        "Kugikoraho utabiherewe uruhushya",
        "Kukimura kugira ngo ukibone neza",
        "Kucyitegereza utagikozeho"
      ]
    },
    answer: 2,
    explanation: {
      fr: "Les objets patrimoniaux doivent être protégés. Suivez les consignes du musée.",
      en: "Heritage objects must be protected. Follow museum rules.",
      rw: "Ibintu by'umurage bigomba kurindwa. Kurikiza amabwiriza y'inzu ndangamurage."
    }
  },
  {
    id: 5,
    icon: "✧",
    title: {
      fr: "Le voyageur responsable",
      en: "The Responsible Traveller",
      rw: "Umugenzi urangwa n'inshingano"
    },
    description: {
      fr: "Découvrez les principes d'un tourisme culturel responsable.",
      en: "Discover the principles of responsible cultural tourism.",
      rw: "Menya amahame y'ubukerarugendo burambye bushingiye ku muco."
    },
    question: {
      fr: "Quel comportement représente un tourisme culturel responsable ?",
      en: "Which behaviour represents responsible cultural tourism?",
      rw: "Ni iyihe myitwarire iranga ubukerarugendo burambye?"
    },
    options: {
      fr: [
        "Ignorer les règles du site",
        "Respecter le patrimoine et les communautés locales",
        "Laisser des déchets sur le site"
      ],
      en: [
        "Ignore site rules",
        "Respect heritage and local communities",
        "Leave rubbish at the site"
      ],
      rw: [
        "Kwirengagiza amabwiriza y'ahantu",
        "Kubaha umurage n'abaturage baho",
        "Gusiga imyanda aho wasuye"
      ]
    },
    answer: 1,
    explanation: {
      fr: "Le tourisme responsable protège le patrimoine, respecte les communautés locales et préserve l'environnement.",
      en: "Responsible tourism protects heritage, respects local communities and preserves the environment.",
      rw: "Ubukerarugendo burambye burinda umurage, bukubaha abaturage kandi bukabungabunga ibidukikije."
    }
  }
];
// PART 2 — Progress, language and interface helpers

const elements = {
  language: document.getElementById("language"),
  startBtn: document.getElementById("startBtn"),
  missionGrid: document.getElementById("missionGrid"),
  score: document.getElementById("score"),
  passportScore: document.getElementById("passportScore"),
  completed: document.getElementById("completed"),
  progressBar: document.getElementById("progressBar"),
  dialog: document.getElementById("missionDialog"),
  dialogContent: document.getElementById("dialogContent"),
  toast: document.getElementById("toast")
};

let currentLanguage = localStorage.getItem("rwanda-en-jeux-language") || "fr";
let currentMission = null;
let selectedAnswer = null;
let answerChecked = false;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.completed)) {
      return {
        completed: saved.completed.filter(id =>
          missions.some(mission => mission.id === id)
        ),
        score: 0
      };
    }
  } catch (error) {
    console.warn("Progress could not be loaded:", error);
  }

  return { completed: [], score: 0 };
}

const progress = loadProgress();

function saveProgress() {
  progress.score = progress.completed.length * 20;

  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    completed: progress.completed,
    score: progress.score
  }));
}

function getText(item, field) {
  return item[field][currentLanguage] || item[field].fr;
}

function translatePage() {
  const languageTexts = translations[currentLanguage] || translations.fr;

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (languageTexts[key]) {
      if (key === "heroTitle") {
        element.innerHTML = languageTexts[key];
      } else {
        element.textContent = languageTexts[key];
      }
    }
  });

  updateProgress();
  renderMissions();

  if (currentMission && elements.dialog.open) {
    renderMissionDialog();
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");

  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2800);
}

function updateProgress() {
  const completedCount = progress.completed.length;
  const score = completedCount * 20;

  elements.score.textContent = score;
  elements.passportScore.textContent = score;
  elements.completed.textContent = ${completedCount}/5;
  elements.progressBar.style.width = ${completedCount * 20}%;

  const passportTitle = document.querySelector(".passport-card h3");
  if (passportTitle) {
    passportTitle.textContent = completedCount === 5
      ? (translations[currentLanguage].grandExplorer || "Grand Explorer")
      : (translations[currentLanguage].explorer || "Explorateur");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}
// PART 3 — Mission cards and mission dialog

function renderMissions() {
  elements.missionGrid.innerHTML = missions.map((mission, index) => {
    const isCompleted = progress.completed.includes(mission.id);
    const title = escapeHTML(getText(mission, "title"));
    const description = escapeHTML(getText(mission, "description"));

    return `
      <article class="mission-card">
        <div class="num">${String(index + 1).padStart(2, "0")}</div>
        <h3>${title}</h3>
        <p>${description}</p>
        <div class="card-bottom">
          <span class="tag">${isCompleted ? "✓ 20 points" : "20 points"}</span>
          <button
            class="button primary open-mission"
            data-mission-id="${escapeHTML(mission.id)}"
            ${isCompleted ? "disabled" : ""}
          >
            ${isCompleted ? "Terminée ✓" : "Découvrir"}
          </button>
        </div>
      </article>
    `;
  }).join("");

  elements.missionGrid.querySelectorAll(".open-mission").forEach(button => {
    button.addEventListener("click", () => {
      openMission(button.dataset.missionId);
    });
  });
}

function renderMissionDialog() {
  if (!currentMission) return;

  const mission = currentMission;
  const title = escapeHTML(getText(mission, "title"));
  const description = escapeHTML(getText(mission, "description"));
  const question = escapeHTML(getText(mission, "question"));
  const options = getText(mission, "options");
  const explanation = escapeHTML(getText(mission, "explanation"));

  elements.dialogContent.innerHTML = `
    <div class="dialog-kicker">MISSION · ${missions.indexOf(mission) + 1}/5</div>
    <h2>${title}</h2>
    <p>${description}</p>

    <div class="dialog-section">
      <h3>${question}</h3>
      <div class="answer-list">
        ${options.map((option, index) => `
          <button
            type="button"
            class="answer-option ${selectedAnswer === index ? "selected" : ""}"
            data-answer-index="${index}"
            ${answerChecked ? "disabled" : ""}
          >
            ${escapeHTML(option)}
          </button>
        `).join("")}
      </div>
    </div>

    <div class="feedback" id="missionFeedback" aria-live="polite">
      ${answerChecked ? explanation : ""}
    </div>

    <div class="dialog-actions">
      <button
        type="button"
        class="button primary"
        id="checkAnswer"
        ${selectedAnswer === null || answerChecked ? "disabled" : ""}
      >
        Vérifier ma réponse
      </button>

      <button
        type="button"
        class="button primary"
        id="finishMission"
        ${answerChecked ? "" : "hidden"}
      >
        Terminer la mission
      </button>
    </div>
  `;

  elements.dialogContent.querySelectorAll(".answer-option").forEach(button => {
    button.addEventListener("click", () => {
      if (answerChecked) return;

      selectedAnswer = Number(button.dataset.answerIndex);
      renderMissionDialog();
    });
  });

  const checkButton = document.getElementById("checkAnswer");
  if (checkButton) {
    checkButton.addEventListener("click", checkMissionAnswer);
  }

  const finishButton = document.getElementById("finishMission");
  if (finishButton) {
    finishButton.addEventListener("click", finishMission);
  }
}
// PART 4 — Answers, mission completion and initialization

function openMission(missionId) {
  const mission = missions.find(item => item.id === missionId);

  if (!mission || progress.completed.includes(missionId)) return;

  currentMission = mission;
  selectedAnswer = null;
  answerChecked = false;

  renderMissionDialog();

  if (typeof elements.dialog.showModal === "function") {
    elements.dialog.showModal();
  } else {
    showToast("Votre navigateur ne prend pas en charge cette fenêtre.");
  }
}

function checkMissionAnswer() {
  if (!currentMission || selectedAnswer === null || answerChecked) return;

  const correct = selectedAnswer === currentMission.answer;

  if (!correct) {
    const feedback = document.getElementById("missionFeedback");
    if (feedback) {
      feedback.textContent =
        translations[currentLanguage].tryAgain ||
        "Ce n'est pas la bonne réponse. Essayez encore.";
    }
    return;
  }

  answerChecked = true;
  renderMissionDialog();

  const feedback = document.getElementById("missionFeedback");
  if (feedback) {
    feedback.classList.add("success");
  }
}

function finishMission() {
  if (!currentMission || !answerChecked) return;

  if (!progress.completed.includes(currentMission.id)) {
    progress.completed.push(currentMission.id);
    saveProgress();
  }

  const completedAll = progress.completed.length === missions.length;

  elements.dialog.close();
  currentMission = null;
  selectedAnswer = null;
  answerChecked = false;

  updateProgress();
  renderMissions();

  showToast(
    completedAll
      ? (translations[currentLanguage].grandExplorer || "Félicitations ! Vous êtes Grand Explorateur !")
      : (translations[currentLanguage].missionComplete || "Mission terminée ! Vous avez gagné 20 points.")
  );
}

function initializeApp() {
  elements.language.value = currentLanguage;

  elements.language.addEventListener("change", event => {
    currentLanguage = event.target.value;
    localStorage.setItem("rwanda-en-jeux-language", currentLanguage);
    translatePage();
  });

  elements.startBtn.addEventListener("click", () => {
    document.getElementById("missions").scrollIntoView({
      behavior: "smooth"
    });
  });

  translatePage();
  saveProgress();
  updateProgress();
}

initializeApp();
