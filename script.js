
/* =========================================
   界線之外 BEYOND THE LINE
   Visual Novel Game Engine
   Version 1.0
========================================= */

"use strict";


/* =========================================
   01. 遊戲基本設定
========================================= */

const CONFIG = {
  gameName: "界線之外",
  version: "1.0",
  typingSpeed: 35,
  saveKey: "beyond_the_line_v1",
  startScene: "start"
};


/* =========================================
   02. 證據資料庫
   未來可在這裡新增證據
========================================= */

const evidenceData = {

  messages: {
    name: "訊息紀錄",
    type: "數位紀錄",
    description:
      "林予安曾明確表達不希望繼續聯絡，但之後仍收到多次訊息。這些紀錄有助於釐清事件經過。"
  },

  timeline: {
    name: "事件時間軸",
    type: "事件紀錄",
    description:
      "整理近期事件的日期、時間及相關情況，協助釐清行為是否具有反覆或持續的特徵。"
  },

  witness: {
    name: "朋友的說法",
    type: "人物陳述",
    description:
      "朋友表示，林予安近期因為持續收到不希望接收的訊息，而對日常生活感到不安。"
  },

  impact: {
    name: "生活影響紀錄",
    type: "生活紀錄",
    description:
      "林予安表示，近期事件已影響自己的情緒、學習與日常生活安排。"
  }

};


/* =========================================
   03. 遊戲劇情資料庫

   chapter：章節名稱
   location：場景地點
   time：時間
   speaker：說話角色
   lines：對話內容
   choices：玩家選項
   next：下一個劇情
   evidence：取得的證據

   未來修改劇情主要修改這個區域
========================================= */

const scenes = {

  /* 第一章：故事開始 */

  start: {

    chapter: "第一章・未讀訊息",
    location: "學生宿舍",
    time: "21:08",
    speaker: "旁白",

    lines: [
      "夜色逐漸籠罩校園，宿舍裡只剩下書桌上的檯燈還亮著。",
      "林予安正在準備明天的課程。",
      "突然，放在桌上的手機再次亮起。",
      "螢幕上出現了一個熟悉的名字。"
    ],

    next: "opening"

  },


  opening: {

    chapter: "第一章・未讀訊息",
    location: "學生宿舍",
    time: "21:09",
    speaker: "林予安",

    lines: [
      "怎麼又是他……",
      "我明明已經說過，不希望再收到他的訊息。",
      "到底該怎麼辦才好？"
    ],

    choices: [

      {
        text: "查看訊息並保留紀錄",
        next: "message",
        evidence: "messages"
      },

      {
        text: "先找信任的朋友討論",
        next: "friend"
      },

      {
        text: "暫時放下手機，讓自己休息",
        next: "rest"
      }

    ]

  },


  message: {

    chapter: "第一章・未讀訊息",
    location: "學生宿舍",
    time: "21:12",
    speaker: "旁白",

    lines: [
      "林予安查看了先前的對話紀錄。",
      "紀錄顯示，林予安曾明確表達不希望對方繼續聯絡。",
      "然而，在那之後，訊息仍然多次出現。",
      "林予安決定保留相關紀錄，以便日後釐清事件。"
    ],

    next: "friend"

  },


  rest: {

    chapter: "第一章・未讀訊息",
    location: "學生宿舍",
    time: "21:20",
    speaker: "林予安",

    lines: [
      "我現在有點累，想先休息一下。",
      "或許我不需要獨自處理這件事。",
      "明天找個信任的人聊聊吧。"
    ],

    next: "friend"

  },


  /* 第二章：朋友視角 */

  friend: {

    chapter: "第二章・另一種視角",
    location: "校園休息區",
    time: "12:30",
    speaker: "陳以晴",

    lines: [
      "予安，你最近是不是遇到了什麼事情？",
      "如果你願意，可以慢慢告訴我。",
      "我們也可以一起想想，有哪些資源能夠提供協助。"
    ],

    next: "friendReply"

  },


  friendReply: {

    chapter: "第二章・另一種視角",
    location: "校園休息區",
    time: "12:35",
    speaker: "林予安",

    lines: [
      "最近一直收到我不希望接收的訊息。",
      "我已經表達過拒絕，但情況還是沒有改善。",
      "這件事情也開始影響我的生活。"
    ],

    choices: [

      {
        text: "整理事件發生的時間與經過",
        next: "record",
        evidence: "timeline"
      },

      {
        text: "整理朋友所知道的相關情況",
        next: "witnessScene",
        evidence: "witness"
      },

      {
        text: "了解事件對日常生活的影響",
        next: "impactScene",
        evidence: "impact"
      }

    ]

  },


  record: {

    chapter: "第二章・另一種視角",
    location: "校園休息區",
    time: "12:45",
    speaker: "旁白",

    lines: [
      "兩人開始整理近期發生的事件。",
      "透過時間軸，可以更清楚地理解事件之間的關聯。",
      "但這些資料仍需要與其他事實一起判斷。"
    ],

    next: "investigation"

  },


  witnessScene: {

    chapter: "第二章・另一種視角",
    location: "校園休息區",
    time: "12:45",
    speaker: "陳以晴",

    lines: [
      "我注意到你最近常常因為這件事情而分心。",
      "如果你需要，我可以陪你尋求協助。",
      "不過，我們還是要區分親眼看到的事實與自己的推測。"
    ],

    next: "investigation"

  },


  impactScene: {

    chapter: "第二章・另一種視角",
    location: "校園休息區",
    time: "12:45",
    speaker: "林予安",

    lines: [
      "最近我很難專心準備課業。",
      "有時候收到通知，也會感到不安。",
      "我希望自己的生活可以恢復平靜。"
    ],

    next: "investigation"

  },


  /* 第三章：案件調查 */

  investigation: {

    chapter: "第三章・拼湊真相",
    location: "案件分析室",
    time: "14:00",
    speaker: "系統",

    lines: [
      "目前已取得部分案件資料。",
      "請透過案件檔案，檢視已知事實與尚待釐清的問題。",
      "證據可以協助理解事件，但不代表已經得出法律結論。"
    ],

    choices: [

      {
        text: "補充整理訊息紀錄",
        next: "investigation",
        evidence: "messages",
        onlyIfMissing: "messages"
      },

      {
        text: "補充整理事件時間軸",
        next: "investigation",
        evidence: "timeline",
        onlyIfMissing: "timeline"
      },

      {
        text: "補充整理朋友的說法",
        next: "investigation",
        evidence: "witness",
        onlyIfMissing: "witness"
      },

      {
        text: "補充整理生活影響紀錄",
        next: "investigation",
        evidence: "impact",
        onlyIfMissing: "impact"
      },

      {
        text: "開啟案件檔案",
        action: "evidence"
      },

      {
        text: "進入法律分析",
        next: "analysis"
      }

    ]

  },


  /* 第四章：法律推理 */

  analysis: {

    chapter: "第四章・界線與法律",
    location: "案件分析室",
    time: "14:30",
    speaker: "系統",

    lines: [
      "根據目前掌握的資訊，你認為應該如何判斷這起事件？",
      "請注意：令人不舒服的行為，不一定直接符合特定犯罪的全部法律要件。"
    ],

    choices: [

      {
        text: "檢視相關法律要件，並確認是否仍有事實需要釐清",
        next: "legalExplanation"
      },

      {
        text: "只憑收到不希望接收的訊息，就認定一定構成犯罪",
        next: "reviewEnding"
      },

      {
        text: "返回案件調查，重新檢視資訊",
        next: "investigation"
      }

    ]

  },


  legalExplanation: {

    chapter: "第四章・界線與法律",
    location: "案件分析室",
    time: "14:35",
    speaker: "法律知識",

    lines: [
      "法律判斷需要檢視具體事實，而不能只依靠單一線索。",
      "以跟蹤騷擾防制法為例，原則上需要檢視行為是否反覆或持續、是否違反他人意願，以及是否與性或性別有關。",
      "也需要檢視行為類型，以及是否使人心生畏怖，足以影響日常生活或社會活動。",
      "即使目前無法確定法律要件是否全部成立，當事人仍然可以尋求適當的支持與協助。"
    ],

    choices: [

      {
        text: "完成案件分析",
        action: "evaluate"
      },

      {
        text: "返回案件調查",
        next: "investigation"
      }

    ]

  },


  /* 結局一 */

  goodEnding: {

    chapter: "結局・理解界線",
    location: "校園",
    time: "17:30",
    speaker: "旁白",

    lines: [
      "你整理了多項案件資料，也理解了法律判斷需要考量的不同因素。",
      "你沒有急著下結論，而是尊重當事人的感受，並辨識仍需要釐清的事實。",
      "真正的理解，始於對他人界線的尊重。",
      "—— ENDING 01：理解界線 ——"
    ],

    choices: [

      {
        text: "查看本次蒐集的證據",
        action: "evidence"
      },

      {
        text: "重新開始遊戲",
        action: "restart"
      },

      {
        text: "返回主選單",
        action: "menu"
      }

    ]

  },


  /* 結局二 */

  incompleteEnding: {

    chapter: "結局・尚待拼湊的真相",
    location: "案件分析室",
    time: "17:30",
    speaker: "旁白",

    lines: [
      "你已經理解法律判斷的重要原則。",
      "不過，目前掌握的案件資訊仍然有限。",
      "有些問題需要更多資料才能進一步釐清。",
      "—— ENDING 02：尚待拼湊的真相 ——"
    ],

    choices: [

      {
        text: "繼續調查案件",
        next: "investigation"
      },

      {
        text: "返回主選單",
        action: "menu"
      }

    ]

  },


  /* 結局三 */

  reviewEnding: {

    chapter: "結局・重新思考",
    location: "案件分析室",
    time: "17:30",
    speaker: "系統",

    lines: [
      "你做出了初步判斷。",
      "但是，單一事實通常不足以直接確認特定犯罪是否成立。",
      "試著重新檢視法律要件，以及目前掌握的案件資訊。",
      "—— ENDING 03：重新思考 ——"
    ],

    choices: [

      {
        text: "重新進行法律分析",
        next: "analysis"
      },

      {
        text: "返回案件調查",
        next: "investigation"
      },

      {
        text: "返回主選單",
        action: "menu"
      }

    ]

  }

};


/* =========================================
   04. 遊戲狀態
========================================= */

let state = {
  currentScene: CONFIG.startScene,
  lineIndex: 0,
  evidence: [],
  history: [],
  finished: false
};

let typingTimer = null;
let toastTimer = null;
let isTyping = false;
let currentFullText = "";
let previousFocus = null;

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================
   05. 取得 HTML 元素
========================================= */

const $ = (id) => document.getElementById(id);

const mainMenu = $("main-menu");
const gameScreen = $("game-screen");
const aboutScreen = $("about-screen");

const chapterTitle = $("chapter-title");
const speakerName = $("speaker-name");
const dialogueText = $("dialogue-text");

const locationLabel = $("location-label");
const timeLabel = $("time-label");
const sceneProgress = $("scene-progress");

const choicesContainer = $("choices");
const nextButton = $("next-btn");

const evidencePanel = $("evidence-panel");
const evidenceList = $("evidence-list");
const evidenceCount = $("evidence-count");

const continueButton = $("continue-btn");
const toast = $("toast");


/* =========================================
   06. 畫面切換
========================================= */

function showScreen(screen) {

  stopTyping();

  evidencePanel.hidden = true;

  [mainMenu, gameScreen, aboutScreen]
    .forEach((item) => {
      item.hidden = true;
    });

  screen.hidden = false;

  if (screen === mainMenu) {
    updateContinueButton();
  }

}


/* =========================================
   07. 開始新遊戲
========================================= */

function startGame() {

  state = {
    currentScene: CONFIG.startScene,
    lineIndex: 0,
    evidence: [],
    history: [],
    finished: false
  };

  showScreen(gameScreen);

  showScene(CONFIG.startScene);

  showToast("新的故事開始了");

}


function confirmNewGame() {

  if (hasSave()) {

    const confirmed = window.confirm(
      "開始新遊戲將覆蓋原本的存檔，確定要繼續嗎？"
    );

    if (!confirmed) return;

  }

  startGame();

}


/* =========================================
   08. 載入劇情
========================================= */

function showScene(sceneId, lineIndex = 0) {

  const scene = scenes[sceneId];

  if (!scene) {

    console.error("找不到劇情：", sceneId);

    showToast("劇情載入失敗");

    return;

  }

  stopTyping();

  state.currentScene = sceneId;

  state.lineIndex = Math.max(
    0,
    Math.min(lineIndex, scene.lines.length - 1)
  );

  state.finished = sceneId.endsWith("Ending");

  chapterTitle.textContent = scene.chapter;

  speakerName.textContent = scene.speaker;

  locationLabel.textContent = scene.location;

  timeLabel.textContent = scene.time;

  choicesContainer.replaceChildren();

  updateEvidenceCount();

  renderDialogue();

  saveGame(false);

}


/* =========================================
   09. 顯示對話
========================================= */

function renderDialogue() {

  const scene = scenes[state.currentScene];

  const text = scene.lines[state.lineIndex];

  choicesContainer.replaceChildren();

  nextButton.hidden = false;

  sceneProgress.textContent =
    `${state.lineIndex + 1} / ${scene.lines.length}`;

  typeText(text);

}


/* =========================================
   10. 逐字播放效果
========================================= */

function stopTyping() {

  clearInterval(typingTimer);

  typingTimer = null;

  isTyping = false;

}


function typeText(text) {

  stopTyping();

  currentFullText = text;

  dialogueText.textContent = "";

  if (reducedMotion || text.length === 0) {

    dialogueText.textContent = text;

    onDialogueFinished();

    return;

  }

  let index = 0;

  const characters = Array.from(text);

  isTyping = true;

  typingTimer = setInterval(() => {

    dialogueText.textContent += characters[index];

    index++;

    if (index >= characters.length) {

      stopTyping();

      onDialogueFinished();

    }

  }, CONFIG.typingSpeed);

}


/* 立即顯示完整對話 */

function skipTyping() {

  stopTyping();

  dialogueText.textContent = currentFullText;

  onDialogueFinished();

}


/* =========================================
   11. 對話結束後的處理
========================================= */

function onDialogueFinished() {

  const scene = scenes[state.currentScene];

  const isLastLine =
    state.lineIndex === scene.lines.length - 1;

  if (isLastLine && scene.choices) {

    nextButton.hidden = true;

    showChoices(scene.choices);

  } else {

    nextButton.hidden = false;

  }

}


/* =========================================
   12. 下一句對話
========================================= */

function nextDialogue() {

  if (gameScreen.hidden || !evidencePanel.hidden) {
    return;
  }

  if (isTyping) {

    skipTyping();

    return;

  }

  const scene = scenes[state.currentScene];

  if (state.lineIndex < scene.lines.length - 1) {

    state.lineIndex++;

    renderDialogue();

    saveGame(false);

    return;

  }

  if (scene.choices) {

    showChoices(scene.choices);

    return;

  }

  if (scene.next) {

    showScene(scene.next);

  }

}


/* =========================================
   13. 顯示玩家選項
========================================= */

function showChoices(choices) {

  choicesContainer.replaceChildren();

  choices.forEach((choice) => {

    if (
      choice.onlyIfMissing &&
      state.evidence.includes(choice.onlyIfMissing)
    ) {
      return;
    }

    const button = document.createElement("button");

    button.type = "button";

    button.textContent = choice.text;

    button.addEventListener("click", () => {

      makeChoice(choice);

    });

    choicesContainer.appendChild(button);

  });

}


/* =========================================
   14. 玩家選擇處理
========================================= */

function makeChoice(choice) {

  state.history.push({
    scene: state.currentScene,
    choice: choice.text
  });

  if (choice.evidence) {

    collectEvidence(choice.evidence);

  }

  if (choice.action) {

    handleAction(choice.action);

    return;

  }

  if (choice.next) {

    showScene(choice.next);

  }

}


/* =========================================
   15. 特殊操作
========================================= */

function handleAction(action) {

  switch (action) {

    case "evidence":

      openEvidence();

      break;


    case "restart":

      confirmNewGame();

      break;


    case "menu":

      saveGame(false);

      showScreen(mainMenu);

      break;


    case "evaluate":

      evaluateCase();

      break;


    default:

      console.warn("未知操作：", action);

  }

}


/* =========================================
   16. 蒐集證據
========================================= */

function collectEvidence(evidenceId) {

  const evidence = evidenceData[evidenceId];

  if (!evidence) return;

  if (state.evidence.includes(evidenceId)) {

    showToast("已經取得這項證據");

    return;

  }

  state.evidence.push(evidenceId);

  updateEvidenceCount();

  showToast(`取得新證據：${evidence.name}`);

  saveGame(false);

}


function updateEvidenceCount() {

  evidenceCount.textContent = state.evidence.length;

}


/* =========================================
   17. 案件檔案系統
========================================= */

function openEvidence() {

  if (isTyping) {

    skipTyping();

  }

  previousFocus = document.activeElement;

  evidenceList.replaceChildren();

  if (state.evidence.length === 0) {

    const empty = document.createElement("li");

    empty.textContent =
      "目前尚未取得證據，請繼續探索劇情。";

    evidenceList.appendChild(empty);

  } else {

    state.evidence.forEach((id, index) => {

      const data = evidenceData[id];

      if (!data) return;

      const item = document.createElement("li");

      const title = document.createElement("strong");

      title.textContent =
        `FILE ${String(index + 1).padStart(2, "0")}｜${data.name}`;

      const type = document.createElement("p");

      type.textContent = `類型：${data.type}`;

      const description = document.createElement("p");

      description.textContent = data.description;

      item.append(title, type, description);

      evidenceList.appendChild(item);

    });

  }

  evidencePanel.hidden = false;

  $("close-evidence-btn").focus();

}


function closeEvidence() {

  evidencePanel.hidden = true;

  if (previousFocus) {

    previousFocus.focus();

  }

}


/* =========================================
   18. 案件分析與結局判斷

   此處只評估玩家的資料蒐集進度，
   不代表現實案件的法律判決。
========================================= */

function evaluateCase() {

  if (state.evidence.length >= 3) {

    showScene("goodEnding");

  } else {

    showScene("incompleteEnding");

  }

}


/* =========================================
   19. 存檔系統
========================================= */

function saveGame(showMessage = true) {

  try {

    const saveData = {

      version: CONFIG.version,

      savedAt: new Date().toISOString(),

      state: state

    };

    localStorage.setItem(
      CONFIG.saveKey,
      JSON.stringify(saveData)
    );

    updateContinueButton();

    if (showMessage) {

      showToast("遊戲進度已儲存");

    }

  } catch (error) {

    console.error("存檔失敗：", error);

    if (showMessage) {

      showToast("無法儲存遊戲進度");

    }

  }

}


/* 檢查存檔是否存在 */

function hasSave() {

  try {

    const raw = localStorage.getItem(CONFIG.saveKey);

    if (!raw) return false;

    const data = JSON.parse(raw);

    return Boolean(
      data &&
      data.version === CONFIG.version &&
      data.state &&
      Object.hasOwn(scenes, data.state.currentScene)
    );

  } catch (error) {

    return false;

  }

}


/* 更新繼續遊戲按鈕 */

function updateContinueButton() {

  continueButton.disabled = !hasSave();

}


/* =========================================
   20. 讀取存檔
========================================= */

function loadGame() {

  if (!hasSave()) {

    showToast("目前沒有可讀取的存檔");

    return;

  }

  try {

    const saveData = JSON.parse(
      localStorage.getItem(CONFIG.saveKey)
    );

    const savedState = saveData.state;

    state = {

      currentScene: savedState.currentScene,

      lineIndex:
        Number.isInteger(savedState.lineIndex)
          ? savedState.lineIndex
          : 0,

      evidence:
        Array.isArray(savedState.evidence)
          ? [...new Set(savedState.evidence)]
              .filter(id => Object.hasOwn(evidenceData, id))
          : [],

      history:
        Array.isArray(savedState.history)
          ? savedState.history
          : [],

      finished: Boolean(savedState.finished)

    };

    showScreen(gameScreen);

    showScene(
      state.currentScene,
      state.lineIndex
    );

    showToast("已讀取遊戲進度");

  } catch (error) {

    console.error("讀取失敗：", error);

    showToast("存檔讀取失敗");

  }

}


/* =========================================
   21. 系統通知
========================================= */

function showToast(message) {

  clearTimeout(toastTimer);

  toast.textContent = message;

  toast.hidden = false;

  toastTimer = setTimeout(() => {

    toast.hidden = true;

  }, 2500);

}


/* =========================================
   22. 主選單按鈕
========================================= */

$("start-btn").addEventListener(
  "click",
  confirmNewGame
);


$("continue-btn").addEventListener(
  "click",
  loadGame
);


$("about-btn").addEventListener(
  "click",
  () => showScreen(aboutScreen)
);


$("back-menu-btn").addEventListener(
  "click",
  () => showScreen(mainMenu)
);


/* =========================================
   23. 遊戲畫面按鈕
========================================= */

$("home-btn").addEventListener(
  "click",
  () => {

    saveGame(false);

    showScreen(mainMenu);

  }
);


$("save-btn").addEventListener(
  "click",
  () => saveGame(true)
);


nextButton.addEventListener(
  "click",
  nextDialogue
);


dialogueText.addEventListener(
  "click",
  nextDialogue
);


$("evidence-btn").addEventListener(
  "click",
  openEvidence
);


$("close-evidence-btn").addEventListener(
  "click",
  closeEvidence
);


/* 點擊案件檔案外側關閉 */

document.querySelector(
  "[data-close-evidence]"
).addEventListener(
  "click",
  closeEvidence
);


/* =========================================
   24. 鍵盤操作
========================================= */

document.addEventListener("keydown", (event) => {

  if (!evidencePanel.hidden) {

    if (event.key === "Escape") {

      closeEvidence();

    }

    if (event.key === "Tab") {

      event.preventDefault();

      $("close-evidence-btn").focus();

    }

    return;

  }

  if (gameScreen.hidden) return;

  if (event.repeat) return;

  if (
    event.target.closest(
      "button, input, textarea, select, a"
    )
  ) {
    return;
  }

  if (
    event.code === "Space" ||
    event.key === "Enter"
  ) {

    event.preventDefault();

    nextDialogue();

  }

});


/* =========================================
   25. 遊戲初始化
========================================= */

function initializeGame() {

  showScreen(mainMenu);

  updateContinueButton();

  updateEvidenceCount();

  console.log(
    "界線之外 Beyond the Line V1.0 已載入"
  );

}


initializeGame();


/* =========================================
   END OF GAME ENGINE
========================================= */
