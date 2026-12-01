"use strict";

const $ = id => document.getElementById(id);
const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  chef: '<path d="M7 19h10v3H7zm0 0v-5a4.5 4.5 0 0 1-2-8.5 4.3 4.3 0 0 1 7-1 4.3 4.3 0 0 1 7 1A4.5 4.5 0 0 1 17 14v5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m4 10 2-1 1-2-.5-2 2-1.2 1.7 1.6h2.6l1.7-1.6 2 1.2-.5 2 1 2 2 1v2l-2 1-1 2 .5 2-2 1.2-1.7-1.6h-2.6l-1.7 1.6-2-1.2.5-2-1-2-2-1Z" transform="translate(-.8 -.1) scale(1.08)"/>',
  message: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><path d="M7.5 10h9m-9 3h6"/>',
  undo: '<path d="M9 14 4 9l5-5M4 9h9a6 6 0 0 1 0 12h-3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
  volume: '<path d="M3 9h4l5-4v14l-5-4H3zm13 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>',
  size: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7Z"/>',
  play: '<path d="m9 5 11 7-11 7Z"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 11v1a6 6 0 0 0 12 0v-1m-6 7v3m-3 0h6"/>',
  plus: '<path d="M5 12h14m-7-7v14"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4m-4 4v2"/>',
  home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
  heart: '<path d="M20.5 5.8a4.7 4.7 0 0 0-6.7 0L12 7.5l-1.8-1.7a4.7 4.7 0 1 0-6.7 6.7l8.5 8 8.5-8a4.7 4.7 0 0 0 0-6.7Z"/>',
  star: '<path d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.2-5.5-3-5.5 3 1.1-6.2-4.5-4.4 6.2-.9z"/>',
  chevron: '<path d="m10 5 7 7-7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  print: '<path d="M6 9V3h12v6m-12 8H3v-7h18v7h-3m-12-4h12v8H6z"/>',
};
const stages = [
  {name: "攪拌", title: "攪拌草莓奶霜", description: "把草莓和奶霜拌在一起。", scene: "薄荷綠桌面上的粉紅草莓奶霜", phrase: "我要攪一攪", symbol: "mix", alternatives: ["我要攪拌", "攪一攪"]},
  {name: "裝杯", title: "把優格放進杯子", description: "一層草莓、一層優格，慢慢放進透明杯。", scene: "黃色桌面上的草莓優格杯", phrase: "我要加優格", symbol: "yogurt", alternatives: ["我想加優格", "加優格"]},
  {name: "裝飾", title: "用水果裝飾", description: "在最上層放上草莓、藍莓和奇異果。", scene: "淡紫色桌面上的莓果和甜點杯", phrase: "我要加水果", symbol: "fruit", alternatives: ["我想加水果", "加水果"]},
  {name: "完成", title: "莓果甜點完成了！", description: "看看你做的彩色甜點。", scene: "粉紅桌面上的完成品，一杯彩色莓果甜點"},
];
function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
}

function make(tag, className, content) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (content) item.textContent = content;
  return item;
}

function report(id, message = "") {
  const status = $(id);
  status.textContent = message;
  if (id !== "game-status") status.hidden = !message;
}

const views = ["home", "explore", "practice", "kitchen", "settings"];
const preferencesKey = "aac.communication.preferences.v1";
const defaultPreferences = { cardCount: 4, largeText: false, theme: "strawberry", voice: false };
const rasterSymbols = new Set(
  "help break stop quiet leave yes no unknown none decline loud fast thirsty happy slower board explore practice mix yogurt fruit angry sad hungry tired bright crowded hard later like dislike eat sleep toilet wash-hands bath brush-teeth change-clothes"
    .split(" "),
);
const tones = ["berry", "lilac", "mint", "butter"];
const boardPanels = {
  feelings: { title: "探索我的感受", description: "" },
  needs: { title: "我需要……", description: "點一張圖卡，說出你現在需要什麼。" },
  reasons: { title: "因為……" },
  all: { title: "全部圖卡", description: "往下滑找圖卡，點一張就能表達。" },
};

const state = {
  view: "home",
  boardPanel: "feelings",
  boardNeed: null,
  boardEmotion: null,
  boardReason: null,
  boardWords: [],
  modeWords: [],
  quickWord: null,
  preferences: readPreferences(),
  stage: 0,
};
let byId = new Map();
let byCategory = new Map();
let boardNeeds = [];
let boardFeelings = [];
let practice;
let utterance;
let recognition;
let voiceCheck = 0;
let localRecognition = false;
let messageTrigger;

function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferencesKey)) || {};
    return {
      cardCount: [2, 4, 6].includes(saved.cardCount) ? saved.cardCount : 4,
      largeText: saved.largeText === true,
      theme: saved.theme === "blueberry" ? "blueberry" : "strawberry",
      voice: saved.voice === true,
    };
  } catch {
    return { ...defaultPreferences };
  }
}

function setPreferences(changes) {
  Object.assign(state.preferences, changes);
  renderPreferences();
  try {
    localStorage.setItem(preferencesKey, JSON.stringify(state.preferences));
    report("settings-status");
  } catch {
    report("settings-status", "設定已套用。這個瀏覽器目前無法保存偏好。");
  }
}

function renderPreferences() {
  const { cardCount, largeText, theme, voice } = state.preferences;
  document.body.dataset.theme = theme;
  document.body.classList.toggle("large-text", largeText);
  $("card-count").value = String(cardCount);
  $("font-size").value = largeText ? "large" : "normal";
  $("theme").value = theme;
  $("voice-enabled").checked = voice;
  $("speak").hidden = !voice;
  $("hear-phrase").hidden = !voice;
}

function art(id, lazy = false) {
  const image = make("span", "artwork");
  image.setAttribute("aria-hidden", "true");
  if (rasterSymbols.has(id)) {
    const picture = make("img");
    picture.alt = "";
    picture.width = 288;
    picture.height = 288;
    if (lazy) picture.loading = "lazy";
    picture.src = "./assets/cards/" + id + ".webp";
    image.append(picture);
  } else {
    image.innerHTML = window.AAC_SYMBOLS?.[id] || icon("message");
  }
  return image;
}

function createCard(card, { compact = false, selected, onPress, lazy = false } = {}) {
  const button = make("button", compact ? "card card-compact" : "card");
  button.type = "button";
  button.dataset.card = card.id;
  button.dataset.tone = card.tone || "lilac";
  if (selected !== undefined) {
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("is-selected", selected);
  }
  button.append(art(card.id, lazy), make("span", "card-label", card.label));
  button.addEventListener("click", () => {
    onPress(button);
    if (activeMessage().length && button.isConnected) messageTrigger = button;
  });
  return button;
}

function go(view) {
  location.hash = view;
}

function showView(moveFocus = false) {
  const next = location.hash.slice(1);
  const previous = state.view;
  const view = next === "board" ? "explore" : views.includes(next) ? next : "home";

  if (view !== previous) {
    stopSpeech();
    if (previous === "practice") practice?.leave();
    state.modeWords = [];
    state.quickWord = null;
    messageTrigger = undefined;
    if (previous === "kitchen") {
      ++voiceCheck;
      stopListening();
      state.stage = 0;
    }
  }

  state.view = view;
  document.body.dataset.view = view;
  for (const item of views) $("view-" + item).hidden = view !== item;
  for (const link of document.querySelectorAll("[data-route]")) {
    if (link.dataset.route === view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (view !== previous && view === "explore") showBoardPanel("feelings", false);
  if (view !== previous && view === "practice") practice?.enter();
  if (view === "kitchen") {
    renderStage();
    if (view !== previous) checkRecognition();
  }
  renderMessage();

  if (moveFocus && view !== previous) {
    window.scrollTo(0, 0);
    $("view-" + view).querySelector("h1").focus({ preventScroll: true });
  }
}

function boardCardVariant({ id, label }) {
  const card = byId.get(id);
  return label ? { ...card, label, speechText: label } : card;
}

function renderBoard() {
  $("board-need-cards").replaceChildren(...boardNeeds.map((card) => createCard(card, {
    selected: false,
    onPress: (button) => {
      state.boardNeed = state.boardNeed?.id === card.id ? null : card;
      state.boardEmotion = null;
      state.boardReason = null;
      updateBoardMessage(button);
    },
  })));
  $("board-feelings").replaceChildren(...boardFeelings.map(({ tile, emotion }) => createCard(tile, {
    selected: false,
    onPress: () => {
      state.boardNeed = null;
      state.boardEmotion = emotion;
      state.boardReason = null;
      showBoardPanel("reasons");
    },
  })));
  const cards = Array.from(byId.values());
  $("cards").replaceChildren(...cards.map((card, index) => createCard(card, {
    selected: false,
    lazy: index >= 6,
    onPress: (button) => chooseBoardCard(card, button),
  })));
}

function showBoardPanel(panel, moveFocus = true) {
  state.boardPanel = panel;
  const showingFeelings = panel === "feelings";
  const showingReasons = panel === "reasons";
  const { title, description } = boardPanels[panel];

  $("board-page-heading").classList.toggle("visually-hidden", showingFeelings);
  $("board-title").textContent = title;
  $("board-description").textContent = showingReasons
    ? "你選了「" + state.boardEmotion.label + "」。想說原因，可以再選一張。"
    : description;
  $("board-speak-title").setAttribute("aria-label", "朗讀「" + title.replace(/…+$/, "") + "」");
  $("board-speak-title").hidden = showingFeelings;
  $("board-overview").hidden = !showingFeelings;
  $("board-back").hidden = showingFeelings;
  $("board-back").textContent = showingReasons ? "回到感受" : "回探索";
  $("board-need-cards").hidden = panel !== "needs";
  $("board-reasons").hidden = !showingReasons;
  $("cards").hidden = panel !== "all";
  report("board-voice-status");
  if (showingReasons) {
    const { reasons } = boardFeelings.find(({ emotion }) => emotion === state.boardEmotion);
    $("board-reason-cards").replaceChildren(...reasons.map((card) => createCard(card, {
      selected: false,
      onPress: (button) => {
        state.boardReason = state.boardReason?.id === card.id ? null : card;
        updateBoardMessage(button);
      },
    })));
  }
  updateBoardMessage();
  if (moveFocus) {
    window.scrollTo(0, 0);
    $("board-title").focus({ preventScroll: true });
  }
}

function syncBoardSelection() {
  const regions = [
    ["board-need-cards", state.boardNeed ? [state.boardNeed] : []],
    ["board-feelings", state.boardEmotion ? [state.boardEmotion] : []],
    ["board-reason-cards", state.boardReason ? [state.boardReason] : []],
    ["cards", state.boardWords],
  ];
  for (const [id, cards] of regions) {
    const selected = new Set(cards.map((card) => card.id));
    for (const button of $(id).children) {
      const pressed = selected.has(button.dataset.card);
      button.setAttribute("aria-pressed", String(pressed));
      button.classList.toggle("is-selected", pressed);
    }
  }
}

function chooseBoardCard(card, button) {
  const index = state.boardWords.indexOf(card);
  if (index !== -1) state.boardWords.splice(index, 1);
  else state.boardWords.push(card);
  updateBoardMessage(button);
}

function updateBoardMessage(button) {
  state.quickWord = null;
  stopSpeech();
  report("board-status");
  syncBoardSelection();
  renderMessage();

  const dock = $("message-dock");
  if (button && !dock.hidden && button.getBoundingClientRect().bottom > dock.getBoundingClientRect().top) {
    button.scrollIntoView({ block: "nearest" });
  }
}

function quickCard(card) {
  state.quickWord = state.quickWord === card ? null : card;
  stopSpeech();
  report("board-status");
  renderMessage();
}

function showModeMessage(cards) {
  state.quickWord = null;
  state.modeWords = cards;
  stopSpeech();
  report("board-status");
  renderMessage();
}

function activeMessage() {
  if (state.quickWord) return [state.quickWord];
  if (state.view === "explore") {
    if (state.boardPanel === "all") return state.boardWords;
    if (state.boardNeed) return [state.boardNeed];
    if (state.boardPanel === "needs") return [];
    return [state.boardEmotion, state.boardReason].filter(Boolean);
  }
  if (state.view === "practice") return state.modeWords;
  return [];
}

function hasChosenReason() {
  const choosingFeelings = state.boardPanel === "feelings" || state.boardPanel === "reasons";
  return state.view === "explore" && choosingFeelings && !state.quickWord && Boolean(state.boardReason);
}

function renderMessage() {
  const words = activeMessage();
  const title = "我想表達";
  $("message-title").textContent = title;
  for (const button of $("quick-cards").children) {
    const pressed = state.quickWord?.id === button.dataset.card;
    button.setAttribute("aria-pressed", String(pressed));
    button.classList.toggle("is-selected", pressed);
  }
  $("message-dock").hidden = words.length === 0;
  $("undo").hidden = !state.quickWord && state.view !== "explore";
  $("speak").hidden = !state.preferences.voice;
  const tiles = words.map((card) => {
    const item = make("span", "word");
    item.append(art(card.id), card.label);
    return item;
  });
  if (hasChosenReason()) tiles.splice(1, 0, make("span", "message-connector", "因為"));
  $("message-tray").replaceChildren(...tiles);
  const separator = hasChosenReason() ? "，因為" : "、";
  $("communication-announcement").textContent = words.length ? title + "：" + words.map(({ label }) => label).join(separator) : "";
}

function restoreFocusAfterMessage() {
  if (!$("message-dock").hidden) return;
  const target = messageTrigger?.isConnected && !messageTrigger.closest("[hidden]")
    ? messageTrigger : $("view-" + state.view).querySelector("h1");
  target.focus();
}

function clearMessage() {
  if (state.quickWord) state.quickWord = null;
  else if (state.view === "explore") {
    if (state.boardPanel === "all") state.boardWords = [];
    else if (state.boardPanel === "needs") state.boardNeed = null;
    else {
      state.boardNeed = null;
      state.boardEmotion = null;
      state.boardReason = null;
      showBoardPanel("feelings");
      return;
    }
  } else if (state.view === "practice") practice?.clear();
  stopSpeech();
  report("board-status");
  syncBoardSelection();
  renderMessage();
  restoreFocusAfterMessage();
}

function renderStage() {
  const stage = stages[state.stage];
  const finished = !stage.phrase;
  $("stage-image").src = "./assets/kitchen/" + (state.stage + 1) + ".webp";
  $("stage-image").alt = stage.scene;
  $("step-title").textContent = stage.title;
  $("step-description").textContent = stage.description;
  $("phrase-text").textContent = stage.phrase || "";
  $("phrase-art").replaceChildren(...(stage.symbol ? [art(stage.symbol)] : []));
  $("game-prompt").hidden = finished;
  $("restart").hidden = !finished;
  $("progress-steps").replaceChildren(...stages.map((item, index) => {
    const marker = make("li", index < state.stage ? "is-done" : "", item.name);
    if (index === state.stage) marker.setAttribute("aria-current", "step");
    return marker;
  }));
  setListenButton();
  report("game-status", localRecognition ? "" : "此裝置目前可用點選方式繼續。");
}

function moveStage(next) {
  stopSpeech();
  stopListening();
  state.stage = next;
  renderStage();
  $("step-title").focus({ preventScroll: true });
}

function renderAdultResponses() {
  for (const category of byCategory.values()) {
    const section = make("section");
    section.append(make("h3", "", category.label));
    const responses = make("ul", "guide-list");
    for (const card of category.cards) responses.append(make("li", "", "「" + card.label + "」" + card.adultResponse));
    section.append(responses);
    $("adult-responses").append(section);
  }
}

function renderGuide(text) {
  const body = text.trim().split(/\n\s*\n/).slice(1);
  for (const part of body) {
    const section = make("section");
    const lines = part.split("\n");
    const list = make("ol", "guide-list");
    for (const line of lines) {
      if (line.startsWith("## ")) section.append(make("h3", "", line.slice(3)));
      else if (/^\d+\. /.test(line)) list.append(make("li", "", line.replace(/^\d+\. /, "")));
      else section.append(make("p", "", line));
    }
    if (list.children.length) section.append(list);
    $("caregiver-content").append(section);
  }
}

function readFile(path, type) {
  return fetch(path).then((response) => {
    if (!response.ok) throw new Error("Resource unavailable");
    return type === "json" ? response.json() : response.text();
  });
}
function stopSpeech() {
  utterance = undefined;
  window.speechSynthesis?.cancel();
}

function speak(text, statusId) {
  const synthesis = window.speechSynthesis;
  if (!synthesis || !window.SpeechSynthesisUtterance) {
    report(statusId, "這個瀏覽器目前無法朗讀，可以直接出示圖卡文字。");
    return;
  }

  const voices = synthesis.getVoices().filter((voice) => voice.localService);
  const localVoice = voices.find((voice) => /^zh[-_]tw$/i.test(voice.lang))
    || voices.find((voice) => /^zh[-_]hant(?:[-_]tw)?$/i.test(voice.lang))
    || voices.find((voice) => /^(zh|cmn)(?:[-_]cn)?$/i.test(voice.lang));
  if (!localVoice) {
    report(statusId, "這台裝置目前沒有可用的本機國語語音，可以直接出示圖卡文字。");
    return;
  }

  stopSpeech();
  const current = new SpeechSynthesisUtterance(text);
  current.voice = localVoice;
  current.lang = localVoice.lang;
  current.rate = 0.9;
  current.onend = () => { if (utterance === current) utterance = undefined; };
  current.onerror = () => {
    if (utterance !== current) return;
    utterance = undefined;
    report(statusId, "語音暫時無法播放，可以直接出示圖卡文字。");
  };
  utterance = current;
  report(statusId);
  synthesis.speak(current);
}

function setListenButton() {
  $("listen").disabled = !localRecognition;
  $("listen-label").textContent = recognition ? "停止收音" : "用語音試試";
  $("listen").setAttribute("aria-pressed", String(Boolean(recognition)));
}

async function checkRecognition() {
  const check = ++voiceCheck;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  localRecognition = false;
  setListenButton();

  try {
    if (Recognition && typeof Recognition.available === "function" && "processLocally" in Recognition.prototype) {
      const availability = await Recognition.available({langs: ["zh-TW"], processLocally: true});
      if (check !== voiceCheck) return;
      localRecognition = availability === "available";
    }
  } catch {
    if (check !== voiceCheck) return;
  }

  if (state.view !== "kitchen") return;
  setListenButton();
  report("game-status", localRecognition ? "" : "可以點圖卡繼續。此裝置目前未啟用本機語音辨識。");
}

function stopListening() {
  const current = recognition;
  recognition = undefined;
  if (current) current.abort();
  setListenButton();
}

function compactSpeech(text) {
  return text.normalize("NFKC").replace(/[\p{P}\p{Z}\s]/gu, "");
}

function listen() {
  if (recognition) {
    stopListening();
    report("game-status", "已停止收音。");
    return;
  }
  const stage = stages[state.stage];
  if (!localRecognition || !stage.phrase) return;

  stopSpeech();
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  try {
    const current = new Recognition();
    current.lang = "zh-TW";
    current.processLocally = true;
    current.continuous = false;
    current.interimResults = false;
    current.maxAlternatives = 3;
    recognition = current;
    current.onresult = (event) => {
      if (recognition !== current) return;
      const accepted = [stage.phrase, ...stage.alternatives].map(compactSpeech);
      const results = Array.from(event.results[event.resultIndex]);
      if (results.some(({transcript}) => accepted.includes(compactSpeech(transcript)))) {
        moveStage(state.stage + 1);
      } else {
        report("game-status", "可以再說一次，也可以點圖卡繼續。");
      }
    };
    current.onerror = () => {
      if (recognition === current) report("game-status", "收音暫時無法使用，可以點圖卡繼續。");
    };
    current.onend = () => {
      if (recognition !== current) return;
      recognition = undefined;
      setListenButton();
      if ($("game-status").textContent === "正在收音，可以說出圖卡上的句子。") {
        report("game-status", "可以再說一次，也可以點圖卡繼續。");
      }
    };
    current.start();
    setListenButton();
    report("game-status", "正在收音，可以說出圖卡上的句子。");
  } catch {
    recognition = undefined;
    setListenButton();
    report("game-status", "收音暫時無法使用，可以點圖卡繼續。");
  }
}

for (const holder of document.querySelectorAll("[data-icon]")) holder.innerHTML = icon(holder.dataset.icon);
for (const holder of document.querySelectorAll("[data-symbol]")) holder.append(art(holder.dataset.symbol));

/* Keep a live region present even before the first card is selected. */
const announcement = make("span", "visually-hidden");
announcement.id = "communication-announcement";
announcement.setAttribute("role", "status");
document.body.append(announcement);

window.addEventListener("hashchange", () => showView(true));
document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  $("view-" + state.view).querySelector("h1").focus();
});
$("board-back").addEventListener("click", () => showBoardPanel("feelings"));
$("board-needs").addEventListener("click", () => showBoardPanel("needs"));
$("board-speak-need").addEventListener("click", () => speak("我需要", "board-voice-status"));
$("board-speak-feeling").addEventListener("click", () => speak("我感覺", "board-voice-status"));
$("board-speak-title").addEventListener("click", () => {
  speak(boardPanels[state.boardPanel].title.replace(/…+$/, ""), "board-voice-status");
});
$("board-skip").addEventListener("click", () => {
  state.boardReason = null;
  showBoardPanel("feelings");
});
$("board-all").addEventListener("click", () => showBoardPanel("all"));
$("speak").addEventListener("click", () => {
  if (!state.preferences.voice) return;
  const words = activeMessage().map(({ speechText }) => speechText.replaceAll("／", "，"));
  speak(words.join(hasChosenReason() ? "，因為" : "，"), "board-status");
});
$("undo").addEventListener("click", () => {
  if (state.quickWord) state.quickWord = null;
  else if (state.view === "explore") {
    if (state.boardPanel === "all") state.boardWords.pop();
    else if (state.boardNeed) state.boardNeed = null;
    else if (state.boardReason) state.boardReason = null;
    else {
      state.boardEmotion = null;
      showBoardPanel("feelings");
      return;
    }
  }
  stopSpeech();
  report("board-status");
  syncBoardSelection();
  renderMessage();
  restoreFocusAfterMessage();
});
$("clear").addEventListener("click", clearMessage);
$("card-count").addEventListener("change", (event) => setPreferences({ cardCount: Number(event.target.value) }));
$("font-size").addEventListener("change", (event) => setPreferences({ largeText: event.target.value === "large" }));
$("theme").addEventListener("change", (event) => setPreferences({ theme: event.target.value }));
$("voice-enabled").addEventListener("change", (event) => {
  stopSpeech();
  setPreferences({ voice: event.target.checked });
});
$("reset-settings").addEventListener("click", () => {
  setPreferences(defaultPreferences);
  if ($("settings-status").hidden) report("settings-status", "已還原圖卡設定。");
});
$("print-cards").addEventListener("click", () => window.print());
$("advance").addEventListener("click", () => moveStage(state.stage + 1));
$("restart").addEventListener("click", () => moveStage(0));
$("hear-phrase").addEventListener("click", () => {
  if (!state.preferences.voice) return;
  stopListening();
  speak(stages[state.stage].phrase, "game-status");
});
$("listen").addEventListener("click", listen);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden || !recognition) return;
  stopListening();
  report("game-status", "已停止收音。");
});

renderPreferences();
showView();
window.speechSynthesis?.getVoices();

readFile("./cards.zh-TW.json", "json")
  .then((data) => {
    byCategory = new Map(data.categories.map((category, groupIndex) => [category.id, {
      ...category,
      cards: category.cards.map((card, cardIndex) => ({
        ...card,
        category: category.id,
        tone: tones[(groupIndex + cardIndex) % tones.length],
      })),
    }]));
    byId = new Map(Array.from(byCategory.values()).flatMap(({ cards }) => cards.map((card) => [card.id, card])));
    boardNeeds = data.exploreNeeds.map(boardCardVariant);
    boardFeelings = data.exploreFeelings.map(({ id, label, tone, reasons }) => {
      const emotion = byId.get(id);
      return {
        emotion,
        tile: { ...emotion, label, tone },
        reasons: reasons.map(boardCardVariant),
      };
    });
    practice = window.initAacPractice({
      byId, createCard, showMessage: showModeMessage, go, pageSize: () => state.preferences.cardCount,
    });
    $("quick-cards").replaceChildren(...data.quickAccess.map((id) => {
      const card = byId.get(id);
      return createCard(card, { compact: true, selected: false, onPress: () => quickCard(card) });
    }));
    const printCards = byCategory.get("core").cards.map((card) => {
      const tile = make("div", "print-card");
      tile.append(art(card.id), make("strong", "", card.label));
      return tile;
    });
    $("print-grid").replaceChildren(...printCards);
    renderBoard();
    if (state.view === "practice") practice.enter();
    renderAdultResponses();
  })
  .catch(() => report("cards-status", "圖卡暫時無法載入，請重新整理本機預覽。"));

readFile("./CAREGIVER_GUIDE.md", "text").then(renderGuide).catch(() => {
  $("caregiver-content").textContent = "完整指南暫時無法載入。";
});

if (window.isSecureContext && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
