
/* =========================================
   界線之外 BEYOND THE LINE
   Visual Novel Engine
   Version 2.0
========================================= */

"use strict";


/* =========================================
   01. 遊戲基本設定
========================================= */

const CONFIG = {

  saveKey: "beyond_the_line_save_v2",

  textSpeed: 35,

  startScene: "start",

  characterPath: "images/characters/",

  backgroundPath: "images/backgrounds/"

};


/* =========================================
   02. 角色資料庫
========================================= */

const CHARACTERS = {

  lin_yuan: {

    name: "林予安",

    color: "#bca0e3",

    defaultOutfit: "outfit_01",

    defaultExpression: "neutral",

    outfits: {

      outfit_01: "紫色大學T",

      outfit_02: "米白色針織毛衣",

      outfit_03: "黑色連帽大學T",

      outfit_04: "淡紫色針織外套",

      outfit_05: "深藍色長袖襯衫"

    }

  }

  // 未來其他角色新增在這裡

};


/* =========================================
   03. 表情資料庫
========================================= */

const EXPRESSIONS = {

  neutral: "普通",

  angry: "生氣",

  sad: "難過",

  scared: "害怕",

  happy: "開心",

  serious: "嚴肅",

  surprised: "驚訝",

  anxious: "不安",

  excited: "興奮"

};


/* =========================================
   04. 證據資料庫
========================================= */

const EVIDENCE = {

  messages: {

    title: "訊息紀錄",

    description:
      "林予安保存了收到的訊息，以及自己曾經表達拒絕的紀錄。"

  },

  witness: {

    title: "朋友的陳述",

    description:
      "朋友表示林予安曾向她提及持續收到不希望接收的訊息。"

  },

  timeline: {

    title: "事件時間軸",

    description:
      "整理事件發生的日期、相關紀錄與對日常生活造成的影響。"

  }

};


/* =========================================
   05. 劇情資料庫

   未來正式劇情主要修改這裡。
========================================= */

const STORY = {

  /* -------------------------------------
     第一章：開場
  ------------------------------------- */

  start: {

    chapter: "第一章・未讀訊息",

    location: "學生宿舍",

    time: "21:08",

    background: null,

    lines: [

      {

        speaker: "旁白",

        clearCharacters: true,

        text:
          "夜晚的校園逐漸安靜下來。"

      },

      {

        character: "lin_yuan",

        outfit: "outfit_01",

        expression: "neutral",

        position: "center",

        text:
          "今天的課程終於結束了。"

      },

      {

        character: "lin_yuan",

        expression: "happy",

        text:
          "總算可以好好休息一下了。"

      },

      {

        speaker: "旁白",

        text:
          "就在這時，桌上的手機突然亮了起來。"

      },

      {

        character: "lin_yuan",

        expression: "surprised",

        effect: "surprised",

        text:
          "嗯？這麼晚了，會是誰？"

      },

      {

        character: "lin_yuan",

        expression: "anxious",

        text:
          "又是這個人……"

      }

    ],

    next: "message"

  },


  /* -------------------------------------
     第二段：訊息
  ------------------------------------- */

  message: {

    chapter: "第一章・未讀訊息",

    location: "學生宿舍",

    time: "21:10",

    background: null,

    lines: [

      {

        character: "lin_yuan",

        outfit: "outfit_01",

        expression: "serious",

        position: "center",

        text:
          "我之前明明已經說過，不希望再收到這些訊息。"

      },

      {

        character: "lin_yuan",

        expression: "angry",

        text:
          "為什麼還是不願意尊重我的決定？"

      },

      {

        character: "lin_yuan",

        expression: "sad",

        text:
          "這幾天，我一直不知道該怎麼處理。"

      },

      {

        character: "lin_yuan",

        expression: "scared",

        text:
          "每次手機響起，我都會有點緊張……"

      }

    ],

    choices: [

      {

        text: "保存訊息紀錄",

        evidence: ["messages"],

        next: "friend"

      },

      {

        text: "先找信任的朋友商量",

        next: "friend"

      }

    ]

  },


  /* -------------------------------------
     第三段：朋友
  ------------------------------------- */

  friend: {

    chapter: "第二章・另一種視角",

    location: "校園交誼廳",

    time: "隔日 12:30",

    background: null,

    lines: [

      {

        character: "lin_yuan",

        outfit: "outfit_02",

        expression: "anxious",

        position: "left",

        text:
          "其實……我有一件事情想跟你說。"

      },

      {

        speaker: "陳以晴",

        text:
          "怎麼了？你可以慢慢說。"

      },

      {

        character: "lin_yuan",

        expression: "sad",

        text:
          "最近一直有人傳訊息給我，我已經拒絕過了，但情況還是沒有改善。"

      },

      {

        speaker: "陳以晴",

        text:
          "你的感受和界線都值得被尊重。我們可以一起想想有哪些求助方式。"

      },

      {

        character: "lin_yuan",

        expression: "happy",

        text:
          "謝謝你願意聽我說。"

      }

    ],

    choices: [

      {

        text: "整理朋友的陳述",

        evidence: ["witness"],

        next: "investigation"

      },

      {

        text: "整理事件發生的經過",

        evidence: ["timeline"],

        next: "investigation"

      }

    ]

  },


  /* -------------------------------------
     第四段：案件整理
  ------------------------------------- */

  investigation: {

    chapter: "第三章・界線",

    location: "校園",

    time: "14:20",

    background: null,

    lines: [

      {

        speaker: "旁白",

        clearCharacters: true,

        text:
          "理解一個事件，需要區分已知事實、個人感受，以及尚待確認的資訊。"

      },

      {

        character: "lin_yuan",

        outfit: "outfit_03",

        expression: "serious",

        position: "center",

        text:
          "我想先把事情整理清楚，再尋求適當的協助。"

      }

    ],

    choices: [

      {

        text: "整理完整的事件時間軸",

        evidence: ["timeline"],

        next: "analysis"

      },

      {

        text: "補充訊息紀錄",

        evidence: ["messages"],

        next: "analysis"

      }

    ]

  },


  /* -------------------------------------
     第五段：法律思辨
  ------------------------------------- */

  analysis: {

    chapter: "第四章・真相與界線",

    location: "案件分析",

    time: "15:00",

    background: null,

    lines: [

      {

        speaker: "旁白",

        clearCharacters: true,

        text:
          "令人不舒服的行為，是否一定符合跟蹤騷擾防制法的法律要件？"

      }

    ],

    choices: [

      {

        text: "應依具體事實及法律要件判斷",

        next: "goodEnding"

      },

      {

        text: "只要收到不喜歡的訊息，就一定成立",

        next: "reviewEnding"

      }

    ]

  },


  /* -------------------------------------
     結局一
  ------------------------------------- */

  goodEnding: {

    chapter: "ENDING・理解界線",

    location: "校園",

    time: "數日後",

    background: null,

    lines: [

      {

        speaker: "旁白",

        clearCharacters: true,

        text:
          "法律上的判斷，需要建立在具體事實與相關法律要件之上。"

      },

      {

        character: "lin_yuan",

        outfit: "outfit_04",

        expression: "happy",

        position: "center",

        text:
          "原來，我可以尋求協助，也可以清楚表達自己的界線。"

      },

      {

        character: "lin_yuan",

        expression: "excited",

        text:
          "希望更多人也能理解尊重界線的重要性！"

      },

      {

        speaker: "旁白",

        text:
          "每一條界線，都有值得被聽見的故事。"

      }

    ],

    ending: true

  },


  /* -------------------------------------
     結局二：重新思考
  ------------------------------------- */

  reviewEnding: {

    chapter: "ENDING・重新思考",

    location: "案件分析",

    time: "—",

    background: null,

    lines: [

      {

        speaker: "旁白",

        clearCharacters: true,

        text:
          "感到不舒服值得被重視，但法律上的成立與否，仍須依具體事實及法定要件判斷。"

      },

      {

        character: "lin_yuan",

        outfit: "outfit_05",

        expression: "serious",

        position: "center",

        text:
          "看來，我們還需要更仔細地理解法律。"

      }

    ],

    choices: [

      {

        text: "重新進行案件分析",

        next: "analysis"

      },

      {

        text: "返回主選單",

        action: "home"

      }

    ]

  }

};


/* =========================================
   06. 取得 HTML 元素
========================================= */

const $ = (id) => document.getElementById(id);

const DOM = {

  menu: $("main-menu"),

  game: $("game-screen"),

  about: $("about-screen"),

  startBtn: $("start-btn"),

  continueBtn: $("continue-btn"),

  aboutBtn: $("about-btn"),

  homeBtn: $("home-btn"),

  backMenuBtn: $("back-menu-btn"),

  saveBtn: $("save-btn"),

  evidenceBtn: $("evidence-btn"),

  closeEvidenceBtn: $("close-evidence-btn"),

  evidencePanel: $("evidence-panel"),

  evidenceList: $("evidence-list"),

  evidenceCount: $("evidence-count"),

  chapterTitle: $("chapter-title"),

  locationLabel: $("location-label"),

  timeLabel: $("time-label"),

  speakerName: $("speaker-name"),

  speakerTag: document.querySelector(".speaker-tag"),

  dialogueText: $("dialogue-text"),

  nextBtn: $("next-btn"),

  choices: $("choices"),

  progress: $("scene-progress"),

  background: $("scene-background"),

  defaultScene: $("default-scene"),

  toast: $("toast")

};


/* =========================================
   07. 遊戲狀態
========================================= */

let state = {

  scene: CONFIG.startScene,

  lineIndex: 0,

  evidence: [],

  characters: {}

};

let typingTimer = null;

let toastTimer = null;

let isTyping = false;

let fullText = "";

let lineToken = 0;

let currentScreen = "menu";

const POSITIONS = ["left", "center", "right"];


/* =========================================
   08. 畫面切換
========================================= */

function showScreen(screen) {

  currentScreen = screen;

  DOM.menu.hidden = screen !== "menu";

  DOM.game.hidden = screen !== "game";

  DOM.about.hidden = screen !== "about";

  if (screen !== "game") {

    stopTyping();

    closeEvidence();

    lineToken++;

  }

}


/* =========================================
   09. 角色立繪路徑
========================================= */

function getSpritePath(character, outfit, expression) {

  return (

    CONFIG.characterPath +

    character + "/" +

    outfit + "/" +

    expression + ".png"

  );

}


/* =========================================
   10. 安全載入角色圖片
========================================= */

function loadSprite(img, character, outfit, expression) {

  const info = CHARACTERS[character];

  if (!info) return;

  const candidates = [

    getSpritePath(character, outfit, expression),

    getSpritePath(character, outfit, "neutral"),

    getSpritePath(
      character,
      info.defaultOutfit,
      expression
    ),

    getSpritePath(
      character,
      info.defaultOutfit,
      "neutral"
    )

  ];

  const paths = [...new Set(candidates)];

  const requestId =
    String(Number(img.dataset.requestId || 0) + 1);

  img.dataset.requestId = requestId;

  let index = 0;

  img.style.visibility = "hidden";

  function tryNext() {

    if (img.dataset.requestId !== requestId) return;

    if (index >= paths.length) {

      img.style.visibility = "hidden";

      console.warn("找不到角色圖片：", paths);

      return;

    }

    const path = paths[index++];

    const testImage = new Image();

    testImage.onload = function () {

      if (img.dataset.requestId !== requestId) return;

      img.src = path;

      img.style.visibility = "visible";

    };

    testImage.onerror = tryNext;

    testImage.src = path;

  }

  tryNext();

}


/* =========================================
   11. 顯示角色
========================================= */

function showCharacter(

  character,

  outfit,

  expression,

  position,

  effect = null

) {

  const info = CHARACTERS[character];

  if (!info) return;

  if (!POSITIONS.includes(position)) {

    position = "center";

  }

  outfit = outfit || info.defaultOutfit;

  expression = expression || info.defaultExpression;

  const slot = $("character-" + position);

  const img = $("sprite-" + position);

  const previous = state.characters[position];

  const entering =
    slot.hidden ||
    !previous ||
    previous.character !== character;

  const changed =
    entering ||
    previous.outfit !== outfit ||
    previous.expression !== expression;

  slot.hidden = false;

  img.alt = info.name;

  slot.classList.remove(

    "is-entering",

    "is-leaving",

    "is-surprised",

    "is-shaking"

  );

  img.classList.remove("expression-change");

  if (changed) {

    loadSprite(

      img,

      character,

      outfit,

      expression

    );

  }

  // 重新觸發動畫

  void img.offsetWidth;

  if (entering) {

    slot.classList.add("is-entering");

  } else if (changed) {

    img.classList.add("expression-change");

  }

  if (effect === "surprised") {

    slot.classList.add("is-surprised");

  }

  if (effect === "shake") {

    slot.classList.add("is-shaking");

  }

  state.characters[position] = {

    character,

    outfit,

    expression

  };

}


/* =========================================
   12. 隱藏角色
========================================= */

function hideCharacter(position) {

  if (!POSITIONS.includes(position)) return;

  const slot = $("character-" + position);

  const img = $("sprite-" + position);

  img.dataset.requestId =
    String(Number(img.dataset.requestId || 0) + 1);

  slot.hidden = true;

  slot.classList.remove(

    "is-speaking",

    "is-listening",

    "is-entering",

    "is-leaving",

    "is-surprised",

    "is-shaking"

  );

  img.removeAttribute("src");

  img.alt = "";

  delete state.characters[position];

}


function clearCharacters() {

  POSITIONS.forEach(hideCharacter);

}


/* =========================================
   13. 說話角色高亮
========================================= */

function highlightSpeaker(character) {

  POSITIONS.forEach(position => {

    const slot = $("character-" + position);

    const data = state.characters[position];

    slot.classList.remove(

      "is-speaking",

      "is-listening"

    );

    if (!data || !character) return;

    if (data.character === character) {

      slot.classList.add("is-speaking");

    } else {

      slot.classList.add("is-listening");

    }

  });

}


/* =========================================
   14. 處理角色登場與換裝
========================================= */

function updateCharacter(line) {

  if (line.clearCharacters) {

    clearCharacters();

  }

  if (line.hide) {

    const positions = Array.isArray(line.hide)
      ? line.hide
      : [line.hide];

    positions.forEach(hideCharacter);

  }

  if (!line.character) {

    highlightSpeaker(null);

    return;

  }

  const info = CHARACTERS[line.character];

  if (!info) return;

  const oldPosition = POSITIONS.find(position =>

    state.characters[position]?.character
      === line.character

  );

  const oldData = oldPosition

    ? state.characters[oldPosition]

    : null;

  const position =

    line.position ||

    oldPosition ||

    "center";

  const outfit =

    line.outfit ||

    oldData?.outfit ||

    info.defaultOutfit;

  const expression =

    line.expression ||

    oldData?.expression ||

    info.defaultExpression;

  if (oldPosition && oldPosition !== position) {

    hideCharacter(oldPosition);

  }

  showCharacter(

    line.character,

    outfit,

    expression,

    position,

    line.effect

  );

  highlightSpeaker(line.character);

}


/* =========================================
   15. 場景背景切換
========================================= */

let backgroundToken = 0;

function setBackground(filename) {

  const token = ++backgroundToken;

  DOM.background.hidden = true;

  DOM.defaultScene.hidden = false;

  if (!filename) return;

  const path = CONFIG.backgroundPath + filename;

  const testImage = new Image();

  testImage.onload = function () {

    if (token !== backgroundToken) return;

    DOM.background.src = path;

    DOM.background.hidden = false;

    DOM.defaultScene.hidden = true;

  };

  testImage.onerror = function () {

    if (token !== backgroundToken) return;

    DOM.background.hidden = true;

    DOM.defaultScene.hidden = false;

    console.warn("找不到背景圖片：", path);

  };

  testImage.src = path;

}


/* =========================================
   16. 文字播放系統
========================================= */

function stopTyping() {

  clearTimeout(typingTimer);

  typingTimer = null;

  isTyping = false;

}


function typeText(text) {

  stopTyping();

  fullText = text || "";

  DOM.dialogueText.textContent = "";

  const characters = Array.from(fullText);

  let index = 0;

  isTyping = true;

  function typeNext() {

    if (index < characters.length) {

      DOM.dialogueText.textContent +=

        characters[index++];

      typingTimer = setTimeout(

        typeNext,

        CONFIG.textSpeed

      );

    } else {

      isTyping = false;

      typingTimer = null;

    }

  }

  typeNext();

}


function finishTyping() {

  stopTyping();

  DOM.dialogueText.textContent = fullText;

}


/* =========================================
   17. 顯示劇情場景
========================================= */

function showScene(sceneId, startLine = 0, restore = false) {

  const scene = STORY[sceneId];

  if (!scene) {

    showToast("找不到指定劇情");

    return;

  }

  stopTyping();

  if (!restore) {

    clearCharacters();

  }

  state.scene = sceneId;

  state.lineIndex = Math.max(

    0,

    Math.min(startLine, scene.lines.length - 1)

  );

  DOM.chapterTitle.textContent = scene.chapter;

  DOM.locationLabel.textContent = scene.location;

  DOM.timeLabel.textContent = scene.time;

  DOM.choices.innerHTML = "";

  DOM.nextBtn.hidden = false;

  setBackground(scene.background);

  showLine();

}


/* =========================================
   18. 顯示單句對話
========================================= */

function showLine() {

  lineToken++;

  const scene = STORY[state.scene];

  const line = scene.lines[state.lineIndex];

  if (!line) return;

  DOM.choices.innerHTML = "";

  DOM.nextBtn.hidden = false;

  updateCharacter(line);

  const info = CHARACTERS[line.character];

  DOM.speakerName.textContent =

    line.speaker ||

    info?.name ||

    "旁白";

  DOM.speakerTag.style.color =

    info?.color || "";

  DOM.progress.textContent =

    `${state.lineIndex + 1} / ${scene.lines.length}`;

  typeText(line.text);

}


/* =========================================
   19. 下一句對話
========================================= */

function nextLine() {

  if (currentScreen !== "game") return;

  if (!DOM.evidencePanel.hidden) return;

  if (isTyping) {

    finishTyping();

    return;

  }

  const scene = STORY[state.scene];

  if (state.lineIndex < scene.lines.length - 1) {

    state.lineIndex++;

    showLine();

    return;

  }

  if (scene.choices) {

    showChoices(scene.choices);

  } else if (scene.next) {

    showScene(scene.next);

  } else if (scene.ending) {

    showEnding();

  }

}


/* =========================================
   20. 玩家選項
========================================= */

function showChoices(choices) {

  DOM.choices.innerHTML = "";

  DOM.nextBtn.hidden = true;

  choices.forEach(choice => {

    const button = document.createElement("button");

    button.type = "button";

    button.textContent = choice.text;

    button.addEventListener("click", () => {

      DOM.choices.innerHTML = "";

      if (choice.evidence) {

        choice.evidence.forEach(collectEvidence);

      }

      if (choice.action === "home") {

        returnHome();

      } else if (choice.next) {

        showScene(choice.next);

      }

    });

    DOM.choices.appendChild(button);

  });

}


/* =========================================
   21. 結局系統
========================================= */

function showEnding() {

  DOM.progress.textContent = "THE END";

  showChoices([

    {

      text: "重新開始遊戲",

      next: CONFIG.startScene

    },

    {

      text: "返回主選單",

      action: "home"

    }

  ]);

  const restartButton = DOM.choices.firstElementChild;

  if (restartButton) {

    const newButton = restartButton.cloneNode(true);

    restartButton.replaceWith(newButton);

    newButton.addEventListener("click", startGame);

  }

}


/* =========================================
   22. 證據蒐集
========================================= */

function collectEvidence(id) {

  if (!EVIDENCE[id]) return;

  if (state.evidence.includes(id)) return;

  state.evidence.push(id);

  updateEvidence();

  showToast("已取得線索：" + EVIDENCE[id].title);

}


function updateEvidence() {

  DOM.evidenceCount.textContent = state.evidence.length;

  DOM.evidenceList.innerHTML = "";

  if (state.evidence.length === 0) {

    const item = document.createElement("li");

    item.textContent = "目前尚未取得任何線索。";

    DOM.evidenceList.appendChild(item);

    return;

  }

  state.evidence.forEach(id => {

    const evidence = EVIDENCE[id];

    if (!evidence) return;

    const item = document.createElement("li");

    const title = document.createElement("strong");

    const description = document.createElement("p");

    title.textContent = evidence.title;

    description.textContent = evidence.description;

    item.append(title, description);

    DOM.evidenceList.appendChild(item);

  });

}


function openEvidence() {

  updateEvidence();

  DOM.evidencePanel.hidden = false;

  DOM.closeEvidenceBtn.focus();

}


function closeEvidence() {

  DOM.evidencePanel.hidden = true;

}


/* =========================================
   23. 系統通知
========================================= */

function showToast(message) {

  clearTimeout(toastTimer);

  DOM.toast.textContent = message;

  DOM.toast.hidden = false;

  toastTimer = setTimeout(() => {

    DOM.toast.hidden = true;

  }, 2500);

}


/* =========================================
   24. 儲存遊戲
========================================= */

function saveGame() {

  try {

    const saveData = {

      version: 2,

      scene: state.scene,

      lineIndex: state.lineIndex,

      evidence: state.evidence,

      characters: state.characters,

      savedAt: new Date().toISOString()

    };

    localStorage.setItem(

      CONFIG.saveKey,

      JSON.stringify(saveData)

    );

    updateContinueButton();

    showToast("遊戲進度已儲存");

  } catch (error) {

    console.error(error);

    showToast("儲存失敗，請確認瀏覽器設定");

  }

}


/* =========================================
   25. 讀取存檔
========================================= */

function readSave() {

  try {

    const raw = localStorage.getItem(CONFIG.saveKey);

    if (!raw) return null;

    const data = JSON.parse(raw);

    if (

      data.version !== 2 ||

      !STORY[data.scene] ||

      !Number.isInteger(data.lineIndex) ||

      data.lineIndex < 0 ||

      data.lineIndex >= STORY[data.scene].lines.length

    ) {

      return null;

    }

    return data;

  } catch (error) {

    return null;

  }

}


function loadGame() {

  const data = readSave();

  if (!data) {

    showToast("目前沒有可讀取的存檔");

    return;

  }

  clearCharacters();

  state = {

    scene: data.scene,

    lineIndex: data.lineIndex,

    evidence: Array.isArray(data.evidence)

      ? [...new Set(data.evidence.filter(id => EVIDENCE[id]))]

      : [],

    characters: {}

  };

  showScreen("game");

  POSITIONS.forEach(position => {

    const character = data.characters?.[position];

    if (!character) return;

    if (!CHARACTERS[character.character]) return;

    showCharacter(

      character.character,

      character.outfit,

      character.expression,

      position

    );

  });

  updateEvidence();

  showScene(data.scene, data.lineIndex, true);

  showToast("已讀取遊戲進度");

}


function updateContinueButton() {

  DOM.continueBtn.disabled = !readSave();

}


/* =========================================
   26. 開始新遊戲
========================================= */

function startGame() {

  stopTyping();

  clearCharacters();

  state = {

    scene: CONFIG.startScene,

    lineIndex: 0,

    evidence: [],

    characters: {}

  };

  updateEvidence();

  showScreen("game");

  showScene(CONFIG.startScene);

}


/* =========================================
   27. 返回主選單
========================================= */

function returnHome() {

  showScreen("menu");

  updateContinueButton();

}


/* =========================================
   28. 按鈕事件
========================================= */

DOM.startBtn.addEventListener("click", startGame);

DOM.continueBtn.addEventListener("click", loadGame);

DOM.aboutBtn.addEventListener("click", () => {

  showScreen("about");

});

DOM.homeBtn.addEventListener("click", returnHome);

DOM.backMenuBtn.addEventListener("click", returnHome);

DOM.nextBtn.addEventListener("click", nextLine);

DOM.dialogueText.addEventListener("click", () => {

  if (!DOM.nextBtn.hidden) {

    nextLine();

  }

});

DOM.saveBtn.addEventListener("click", saveGame);

DOM.evidenceBtn.addEventListener("click", openEvidence);

DOM.closeEvidenceBtn.addEventListener("click", () => {

  closeEvidence();

  DOM.evidenceBtn.focus();

});


DOM.evidencePanel.addEventListener("click", event => {

  if (event.target.dataset.closeEvidence === "true") {

    closeEvidence();

    DOM.evidenceBtn.focus();

  }

});


/* =========================================
   29. 鍵盤操作
========================================= */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    if (!DOM.evidencePanel.hidden) {

      closeEvidence();

      DOM.evidenceBtn.focus();

    }

    return;

  }

  if (currentScreen !== "game") return;

  if (!DOM.evidencePanel.hidden) return;

  if (DOM.nextBtn.hidden) return;

  if (event.repeat) return;

  if (

    event.target.closest?.(

      "button, input, textarea, select, a"

    )

  ) return;

  if (

    event.key === "Enter" ||

    event.code === "Space"

  ) {

    event.preventDefault();

    nextLine();

  }

});


/* =========================================
   30. 遊戲初始化
========================================= */

function init() {

  clearCharacters();

  updateEvidence();

  updateContinueButton();

  showScreen("menu");

  console.log(

    "Beyond the Line — Visual Novel Engine V2.0"

  );

}

init();


/* =========================================
   END OF SCRIPT.JS
========================================= */
