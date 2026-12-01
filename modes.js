"use strict";

(() => {
  const otherChoices = ["unknown", "none", "decline", "no"];
  const scenes = [
    {
      icon: "loud", title: "音樂太大聲",
      prompt: "想像音樂有點大聲，你想說什麼？",
      options: ["loud", "quiet", "leave", "help"],
      hint: "示範指「太大聲了」。等對方表達後，可以示範把音量調低。",
    },
    {
      icon: "fast", title: "活動太快",
      prompt: "想像活動進行得有點快，你想說什麼？",
      options: ["fast", "slower", "show", "break"],
      hint: "示範指「慢一點」或「做給我看」，再用較慢的速度示範。",
    },
    {
      icon: "waiting", title: "需要等待",
      prompt: "想像你正在等一件事，你想說什麼？",
      options: ["waiting", "later", "break", "company"],
      hint: "等候時，可以示範指「等一下」。如果知道等候多久，可以簡短告知。",
    },
    {
      icon: "thirsty", title: "想喝水",
      prompt: "想像你口渴了，你想說什麼？",
      options: ["thirsty", "help", "break", "later"],
      hint: "示範指「我口渴」，再指出水杯的位置。留時間讓對方選擇。",
    },
    {
      icon: "quiet", title: "想要安靜",
      prompt: "想像你想找個安靜的地方，你想說什麼？",
      options: ["quiet", "alone", "leave", "company"],
      hint: "示範指「安靜一下」，並讓對方自行選擇要不要有人陪。",
    },
    {
      icon: "like", title: "喜歡的事",
      prompt: "想像現在有空，你想做什麼？",
      options: ["play", "music", "go", "talk"],
      hint: "讓對方選一個喜歡的活動。也可以略過，或指「都不是」。",
    },
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(label, onClick, className = "quiet-button") {
    const node = element("button", className, label);
    node.type = "button";
    node.addEventListener("click", onClick);
    return node;
  }

  function heading(text) {
    const title = element("h2", "mode-prompt", text);
    title.tabIndex = -1;
    return title;
  }

  function adultHint(text) {
    const details = element("details", "mode-adult");
    details.append(element("summary", "", "給照顧者的提示"));
    if (text) details.append(element("p", "mode-copy", text));
    const cardHints = element("ul", "guide-list");
    cardHints.hidden = true;
    details.append(cardHints);
    return { details, cardHints };
  }

  function practiceState() {
    return { scene: null, page: 0, choices: [] };
  }

  window.initAacPractice = function ({ byId, createCard, showMessage, go, pageSize = () => 4 }) {
    const practiceRoot = document.getElementById("practice-content");
    let practicing = practiceState();
    let refreshSelection = () => {};

    function makeChoiceCards(ids, className, choices, buttons, compact = false) {
      const grid = element("div", className);
      const cards = ids.map((id) => byId.get(id)).filter(Boolean);
      for (const card of cards) {
        const selected = choices.some((item) => item.id === card.id);
        const tile = createCard(card, {
          compact,
          selected,
          onPress: () => select(card),
        });
        tile.setAttribute("aria-pressed", String(selected));
        buttons.set(card.id, tile);
        grid.append(tile);
      }
      return grid;
    }

    function makeOtherChoices(choices, buttons) {
      const section = element("section", "mode-options");
      section.setAttribute("aria-label", "其他表達");
      section.append(
        element("h3", "mode-options-title", "其他表達"),
        makeChoiceCards(otherChoices, "compact-cards", choices, buttons, true),
      );
      return section;
    }

    function connectSelection(choices, buttons, cardHints) {
      refreshSelection = () => {
        const activeIds = new Set(choices.map(({ id }) => id));
        for (const [id, tile] of buttons) {
          const selected = activeIds.has(id);
          tile.setAttribute("aria-pressed", String(selected));
          tile.classList.toggle("is-selected", selected);
        }
        if (cardHints) {
          const hints = choices.filter(({ adultResponse }) => Boolean(adultResponse));
          cardHints.replaceChildren(...hints.map((card) => (
            element("li", "", "「" + card.label + "」" + card.adultResponse)
          )));
          cardHints.hidden = hints.length === 0;
        }
        showMessage(choices.slice());
      };
      refreshSelection();
    }

    function select(card) {
      const { choices } = practicing;
      const alreadySelected = choices.findIndex((item) => item.id === card.id);
      if (alreadySelected !== -1) {
        choices.splice(alreadySelected, 1);
      } else {
        if (card.id === "no" && choices.length) choices.pop();
        choices.push(card);
      }
      refreshSelection();
    }

    function makePager(page, pageCount, changePage) {
      const pager = element("div", "mode-actions mode-pager");
      const prev = button("上一頁", () => changePage(page - 1));
      const next = button("下一頁", () => changePage(page + 1));
      prev.disabled = page === 0;
      next.disabled = page === pageCount - 1;
      const count = element("span", "page-count", (page + 1) + " / " + pageCount);
      count.setAttribute("aria-label", "第 " + (page + 1) + " 頁，共 " + pageCount + " 頁");
      pager.append(prev, count, next);
      return pager;
    }

    function openPractice(scene) {
      practicing = { ...practiceState(), scene };
      renderPractice(true);
    }

    function practiceActions(scene) {
      const actions = element("div", "mode-actions");
      if (scene) {
        actions.append(
          button("回到情境", () => openPractice(null)),
          button("略過", () => openPractice(null)),
        );
      }
      actions.append(button("結束", () => go("settings")));
      return actions;
    }

    function renderPractice(moveFocus = false) {
      const { choices, page, scene } = practicing;
      const buttons = new Map();
      const panel = element("section", "surface mode-panel");
      const title = heading(scene ? scene.title : "想練習哪一件事？");
      panel.append(title);

      let hint;
      if (!scene) {
        const sceneList = element("div", "cards-grid mode-scene-list");
        sceneList.setAttribute("aria-label", "練習情境");
        for (const scenario of scenes) {
          const art = byId.get(scenario.icon);
          sceneList.append(createCard({ ...art, label: scenario.title }, {
            onPress: () => openPractice(scenario),
          }));
        }
        panel.append(sceneList, practiceActions(scene));
      } else {
        const size = pageSize();
        const pageCount = Math.ceil(scene.options.length / size);
        const activePage = Math.min(page, pageCount - 1);
        const cards = scene.options.slice(activePage * size, (activePage + 1) * size);
        panel.append(
          element("p", "mode-copy", scene.prompt),
          practiceActions(scene),
          makeChoiceCards(cards, "cards-grid", choices, buttons),
        );
        if (pageCount > 1) {
          panel.append(makePager(activePage, pageCount, (next) => {
            practicing.page = next;
            renderPractice(true);
          }));
        }
        panel.append(makeOtherChoices(choices, buttons));
        hint = adultHint(scene.hint + " 可用想像或圖片示範。");
        panel.append(hint.details);
      }

      practiceRoot.replaceChildren(panel);
      connectSelection(choices, buttons, hint?.cardHints);
      if (moveFocus) title.focus();
    }

    return {
      enter: renderPractice,
      leave() {
        practicing = practiceState();
      },
      clear() {
        practicing.choices.length = 0;
        refreshSelection();
      },
    };
  };
})();
