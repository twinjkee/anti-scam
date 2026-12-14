const clues = [
  {
    id: 1,
    title: "Друг с нового номера",
    text: "Друг в ВК пишет: «Привет, я с нового номера. Закинь 1000 руб., срочно».",
    choices: [
      {
        label: "Перевести",
        correct: false,
        reaction: "Опасно! Аккаунт друга взломали. Всегда проверяй голосом.",
      },
      {
        label: "Позвонить по старому номеру",
        correct: true,
        reaction: "Верно! Аккаунт друга взломали. Всегда проверяй голосом.",
      },
    ],
  },
  {
    id: 2,
    title: "Фейковый выигрыш",
    text: "В ТикТоке пишут: «Ты выиграл iPhone! Оплати доставку 300 руб. по ссылке».",
    choices: [
      {
        label: "Перейти по ссылке",
        correct: false,
        reaction: "Опасно! Это фишинг. Данные карты украдут.",
      },
      {
        label: "Удалить сообщение",
        correct: true,
        reaction: "Молодец! Это фишинг. Данные карты украдут.",
      },
    ],
  },
  {
    id: 3,
    title: "Лёгкие деньги",
    text: "В игре пишут: «Дай номер карты, через неё пойдут деньги, получишь 10%».",
    choices: [
      {
        label: "Согласиться",
        correct: false,
        reaction:
          "Опасно! Это называется дропперством. Твою карту могут использовать для перевода украденных денег. За это привлекают к ответственности по закону.",
      },
      {
        label: "Заблокировать",
        correct: true,
        reaction:
          "Верно! Ты защитил себя. Это дропперство — это серьёзное нарушение закона.",
      },
    ],
  },
  {
    id: 4,
    title: "Сообщение от мамы",
    text: "В Telegram приходит сообщение от «мамы»: «Сынок, я в больнице, срочно нужны деньги на лекарства. Переведи 3000 руб. на карту».",
    choices: [
      {
        label: "Перевести",
        correct: false,
        reaction: "Опасно! Мошенники взломали аккаунт мамы. Всегда проверяй голосом.",
      },
      {
        label: "Позвонить маме голосом",
        correct: true,
        reaction: "Молодец! Мошенники взломали аккаунт мамы. Всегда проверяй голосом.",
      },
    ],
  },
  {
    id: 5,
    title: "Незнакомец от имени директора",
    text: "Незнакомец написал в чат и представился заместителем директора. Просит переслать логин и пароль от электронного дневника.",
    choices: [
      {
        label: "Передать",
        correct: false,
        reaction:
          "Опасно! Настоящая администрация школы никогда не просит пароли в чате. Это мошенник!",
      },
      {
        label: "Сообщить классному руководителю",
        correct: true,
        reaction:
          "Верно! Если незнакомец просит твои данные — сообщи взрослому, которому доверяешь.",
      },
    ],
  },
  {
    id: 6,
    title: "Фейковый опрос",
    text: "В школьном чате появилось сообщение: «Срочно пройди опрос для улучшения школы! Перейди по ссылке и авторизуйся через Госуслуги».",
    choices: [
      {
        label: "Перейти и авторизоваться",
        correct: false,
        reaction:
          "Опасно! Это фишинг. Мошенники крадут логины и пароли через поддельные сайты.",
      },
      {
        label: "Спросить у классного руководителя",
        correct: true,
        reaction:
          "Молодец! Настоящие опросы школа подтверждает через официальные каналы.",
      },
    ],
  },
  {
    id: 7,
    title: "Странная ссылка от одноклассника",
    text: "Одноклассник прислал ссылку: «Смотри, тут фото нашего класса! Перейди». Ссылка выглядит странно: school-photo.tk.",
    choices: [
      {
        label: "Перейти по ссылке",
        correct: false,
        reaction:
          "Опасно! Подозрительные ссылки могут вести на вирусные сайты или красть данные.",
      },
      {
        label: "Спросить одноклассника, отправлял ли он это",
        correct: true,
        reaction:
          "Верно! Его аккаунт могли взломать. Всегда проверяй ссылки, прежде чем переходить.",
      },
    ],
  },
];

const state = {
  index: 0,
  score: 0,
  answered: false,
};

const els = {
  hud: document.getElementById("hud"),
  progressFill: document.getElementById("progressFill"),
  progressLabel: document.getElementById("progressLabel"),
  scoreValue: document.getElementById("scoreValue"),
  clueBadge: document.getElementById("clueBadge"),
  clueTitle: document.getElementById("clueTitle"),
  clueText: document.getElementById("clueText"),
  choices: document.getElementById("choices"),
  feedback: document.getElementById("feedback"),
  feedbackIcon: document.getElementById("feedbackIcon"),
  feedbackTitle: document.getElementById("feedbackTitle"),
  feedbackText: document.getElementById("feedbackText"),
  nextBtn: document.getElementById("nextBtn"),
  finalScore: document.getElementById("finalScore"),
};

function showScreen(name) {
  document.querySelectorAll(".screen").forEach((screen) => {
    const active = screen.dataset.screen === name;
    screen.classList.toggle("screen-active", active);
    screen.hidden = !active;
  });
  els.hud.hidden = name !== "quest";
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateHud() {
  const current = Math.min(state.index + 1, clues.length);
  const pct = (state.index / clues.length) * 100;
  els.progressFill.style.width = `${pct}%`;
  els.progressLabel.textContent = `Улика ${Math.min(current, clues.length)}/${clues.length}`;
  els.scoreValue.textContent = String(state.score);
}

function renderClue() {
  const clue = clues[state.index];
  state.answered = false;

  els.clueBadge.textContent = `Улика №${clue.id}`;
  els.clueTitle.textContent = clue.title;
  els.clueText.textContent = clue.text;
  els.feedback.hidden = true;
  els.feedback.classList.remove("is-ok", "is-bad");
  els.choices.innerHTML = "";

  const order = shuffle(clue.choices.map((_, i) => i));
  order.forEach((choiceIndex) => {
    const choice = clue.choices[choiceIndex];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-choice";
    btn.textContent = choice.label;
    btn.dataset.correct = String(choice.correct);
    btn.dataset.reaction = choice.reaction;
    btn.addEventListener("click", () => handleChoice(btn));
    els.choices.appendChild(btn);
  });

  updateHud();
  showScreen("quest");
}

function handleChoice(button) {
  if (state.answered) return;
  state.answered = true;

  const correct = button.dataset.correct === "true";
  if (correct) state.score += 1;

  [...els.choices.children].forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") btn.classList.add("is-correct");
    if (btn === button && !correct) btn.classList.add("is-wrong");
  });

  els.feedback.hidden = false;
  els.feedback.classList.toggle("is-ok", correct);
  els.feedback.classList.toggle("is-bad", !correct);
  els.feedbackIcon.textContent = correct ? "✅" : "⚠️";
  els.feedbackTitle.textContent = correct ? "Отличный ход!" : "Ловушка сработала";
  els.feedbackText.textContent = button.dataset.reaction;
  els.nextBtn.textContent = state.index === clues.length - 1 ? "К финалу" : "Следующая улика";

  updateHud();
}

function nextStep() {
  if (state.index >= clues.length - 1) {
    finishMission();
    return;
  }
  state.index += 1;
  renderClue();
}

function finishMission() {
  els.progressFill.style.width = "100%";
  els.progressLabel.textContent = `Улика ${clues.length}/${clues.length}`;
  els.finalScore.textContent = String(state.score);
  showScreen("finale");
}

function startMission() {
  state.index = 0;
  state.score = 0;
  state.answered = false;
  renderClue();
}

function goHome() {
  state.index = 0;
  state.score = 0;
  state.answered = false;
  updateHud();
  showScreen("start");
}

document.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action) return;

  if (action === "start") startMission();
  if (action === "howto") showScreen("howto");
  if (action === "home") goHome();
  if (action === "next") nextStep();
  if (action === "restart") startMission();
});

updateHud();
