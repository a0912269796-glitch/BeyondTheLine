
/* =========================================
   界線之外 BEYOND THE LINE
   Visual Novel Engine
   Version 5.3.2
========================================= */

"use strict";


/* =========================================
   01. 遊戲基本設定
========================================= */

const CONFIG = {

  saveKey: "beyond_the_line_save_v5_text",

  textSpeed: 35,

  startScene: "start",

  characterPath: "角色立繪/",

  backgroundPath: "場景圖/"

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

      outfit_01: "紫色大學T"

    }

  }

  ,chen_yiqing: {
    name: "陳以晴",
    color: "#e3cba0",
    defaultOutfit: "outfit_01",
    defaultExpression: "neutral",
    outfits: { outfit_01: "黃色大學T" }
  }
  ,zhou_chengyou: {
    name: "周承佑", color: "#607DAB", defaultOutfit: "outfit_01",
    defaultExpression: "neutral", outfits: { outfit_01: "深藍色大學T" }
  },
  campus_officer: {
    name: "校安人員", assetFolder: "campus", color: "#78968D", defaultOutfit: "outfit_01",
    defaultExpression: "neutral", outfits: { outfit_01: "灰藍色襯衫" }
  },
  counselor: {
    name: "輔導人員", color: "#92B995", defaultOutfit: "outfit_01",
    defaultExpression: "neutral", outfits: { outfit_01: "米白色針織外套" }
  },
  police_officer: {
    name: "警方人員", assetFolder: "police", color: "#426B8E", defaultOutfit: "outfit_01",
    defaultExpression: "neutral", outfits: { outfit_01: "藏青色制服" }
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

  concerned: "擔憂",

  surprised: "驚訝",

  anxious: "不安",

  excited: "興奮"

};


/* =========================================
   04. 證據資料庫
========================================= */

const EVIDENCE = {
  "messages": {
    "title": "FILE 01 完整手機對話",
    "description": "9/12初次認識；9/16表達好感與拒絕；9/17、19、24仍有聯絡。"
  },
  "rejection": {
    "title": "FILE 02 明確拒絕",
    "description": "9/16 21:15：請不要再聯絡我，也不要特地來找我。"
  },
  "timeline": {
    "title": "FILE 03 事件時間軸",
    "description": "9/17餐廳、18圖書館、20教學區、21中庭、22操場、24訊息；部分為陳述。"
  },
  "campus_records": {
    "title": "FILE 04 校園地點紀錄",
    "description": "各地點相遇陳述，不等於已證實連續尾隨。"
  },
  "witness": {
    "title": "FILE 05-A 餐廳目擊",
    "description": "目擊者見關係人在餐廳，未見跟隨過程。"
  },
  "photo_witness": {
    "title": "FILE 05-B 中庭目擊",
    "description": "兩人描述手機朝向當事人，均未見拍攝畫面。"
  },
  "life_impact": {
    "title": "FILE 06 生活影響",
    "description": "當事人描述擔憂通知、減少前往圖書館、請朋友陪伴。"
  },
  "preservation": {
    "title": "FILE 07 資料保存",
    "description": "已經正式管道提出相關資料保存請求。"
  },
  "delayed_record": {
    "title": "FILE 07-B 後續聯絡",
    "description": "10/2仍收到訊息，部分紀錄未能保存。"
  },
  "school_report": {
    "title": "FILE 08 校方協助",
    "description": "校方依權責提供安全及就學支持。"
  },
  "police_report": {
    "title": "FILE 09 警方受理",
    "description": "警方受理並進行調查，尚非犯罪認定。"
  },
  "cctv": {
    "title": "FILE 10-A 圖書館補充",
    "description": "9/18關係人14:42入館、當事人15:18入館；不支持該次從後方跟進的推論。"
  },
  "witness_update": {
    "title": "FILE 10-B 補充陳述",
    "description": "目擊者重申未見手機畫面及照片。"
  },
  "related_statement": {
    "title": "FILE 10-C 關係人說明",
    "description": "承認讀到拒絕後仍聯絡；否認偷拍，其他說法須核對。"
  }
};

const STORY = {
  "start": {
    "chapter": "第一章・未讀訊息",
    "location": "學生宿舍",
    "time": "9/24 21:08",
    "background": "dorm_room.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "夜色籠罩青禾大學。桌上的手機再次亮起。"
      },
      {
        "speaker": "關係人｜訊息",
        "text": "妳今天怎麼沒有回我？"
      },
      {
        "speaker": "關係人｜訊息",
        "text": "我只是想跟妳說幾句話而已。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "……又來了。不是已經說清楚了嗎？"
      },
      {
        "speaker": "旁白",
        "text": "她打開學校的求助資訊頁面。"
      }
    ],
    "next": "assignment"
  },
  "assignment": {
    "chapter": "第一章・未讀訊息",
    "location": "校安中心",
    "time": "9/25 09:00",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "校安人員",
        "text": "調查員，案件B-017涉及拒絕後聯絡與校園相遇。你的任務是釐清事實、辨識風險並提出協助建議，不是判定誰有罪。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "neutral",
        "position": "center"
      }
    ],
    "choices": [
      {
        "text": "先確認安全",
        "next": "assignment_0",
        "correct": true
      },
      {
        "text": "了解相識經過",
        "next": "assignment_1",
        "correct": true
      },
      {
        "text": "直接認定犯罪",
        "next": "assignment_2",
        "correct": false
      }
    ]
  },
  "assignment_0": {
    "chapter": "第一章・未讀訊息",
    "location": "校安中心",
    "time": "9/25 09:00",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "安全與調查可以並行。"
      }
    ],
    "next": "interview"
  },
  "assignment_1": {
    "chapter": "第一章・未讀訊息",
    "location": "校安中心",
    "time": "9/25 09:00",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "從事件起點開始，並確認安全需求。"
      }
    ],
    "next": "interview"
  },
  "assignment_2": {
    "chapter": "第一章・未讀訊息",
    "location": "校安中心",
    "time": "9/25 09:00",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "目前不能直接做出法律結論。"
      }
    ],
    "next": "interview"
  },
  "interview": {
    "chapter": "第一章・未讀訊息",
    "location": "訪談室",
    "time": "09:20",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查員",
        "text": "你們怎麼認識的？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "開學後他在教學大樓外搭話。我以為只是普通搭訕，就交換了聯絡方式。"
      },
      {
        "speaker": "調查員",
        "text": "可以查看妳願意提供的訊息嗎？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "可以。"
      }
    ],
    "next": "phone"
  },
  "phone": {
    "chapter": "第一章・未讀訊息",
    "location": "案件分析室",
    "time": "09:40",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "任務：找出拒絕時間與後續聯絡。第一階段以文字呈現手機紀錄。"
      },
      {
        "speaker": "關係人｜9/12 12:35",
        "text": "嗨！我是今天跟妳聊天的人。"
      },
      {
        "speaker": "當事人｜9/12 12:42",
        "text": "喔喔，我記得！你好。"
      },
      {
        "speaker": "關係人｜9/12 12:43",
        "text": "有空可以一起吃飯。"
      },
      {
        "speaker": "當事人｜9/12 12:48",
        "text": "好啊，有機會的話。"
      },
      {
        "speaker": "關係人｜9/14 19:22",
        "text": "週末要不要一起出去？"
      },
      {
        "speaker": "當事人｜9/14 20:01",
        "text": "應該沒辦法，我有其他安排。"
      },
      {
        "speaker": "關係人｜9/16 20:32",
        "text": "其實我對妳有好感，可以給我一次機會嗎？"
      },
      {
        "speaker": "當事人｜9/16 21:10",
        "text": "謝謝，但我沒有想發展感情。"
      },
      {
        "speaker": "關係人｜9/16 21:12",
        "text": "我們可以再多認識一點啊。"
      },
      {
        "speaker": "當事人｜9/16 21:15",
        "text": "請不要再聯絡我，也不要特地來找我。"
      },
      {
        "speaker": "關係人｜9/17 08:14",
        "text": "昨天的事情可以再談一下嗎？"
      },
      {
        "speaker": "關係人｜9/19 21:03",
        "text": "再給我一次機會不行嗎？"
      },
      {
        "speaker": "關係人｜9/24 21:08",
        "text": "妳今天怎麼沒有回我？"
      }
    ],
    "choices": [
      {
        "text": "保存完整對話與拒絕紀錄",
        "next": "first_analysis",
        "evidence": [
          "messages",
          "rejection"
        ]
      }
    ]
  },
  "first_analysis": {
    "chapter": "第一章・未讀訊息",
    "location": "案件分析室",
    "time": "10:00",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "校安人員",
        "text": "目前能確認什麼？",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "center"
      }
    ],
    "choices": [
      {
        "text": "曾同意交朋友，後續都沒問題",
        "next": "first_analysis_0",
        "correct": false
      },
      {
        "text": "拒絕後仍有聯絡；法律性質待查",
        "next": "first_analysis_1",
        "correct": true
      },
      {
        "text": "所有事件必然是犯罪",
        "next": "first_analysis_2",
        "correct": false
      }
    ]
  },
  "first_analysis_0": {
    "chapter": "第一章・未讀訊息",
    "location": "案件分析室",
    "time": "10:00",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "同意可以改變，應尊重拒絕。"
      }
    ],
    "next": "campus"
  },
  "first_analysis_1": {
    "chapter": "第一章・未讀訊息",
    "location": "案件分析室",
    "time": "10:00",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "正確。跟騷法第3條還須檢視完整要件。"
      }
    ],
    "next": "campus"
  },
  "first_analysis_2": {
    "chapter": "第一章・未讀訊息",
    "location": "案件分析室",
    "time": "10:00",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "不能只依單一線索定罪。"
      }
    ],
    "next": "campus"
  },
  "campus": {
    "chapter": "第二章・揮之不去的身影",
    "location": "校園",
    "time": "10:30",
    "background": "campus_gate.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "學生在教學大樓與圖書館間穿梭。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "除了訊息，我也常在校園遇到他。"
      },
      {
        "speaker": "系統",
        "text": "任務：檢視各地點紀錄，區分相遇與尾隨。"
      }
    ],
    "next": "locations"
  },
  "locations": {
    "chapter": "第二章・揮之不去的身影",
    "location": "校園地點紀錄",
    "time": "10:40",
    "background": "campus_gate.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "9/17 12:10 餐廳：當事人及目擊者稱見關係人。"
      },
      {
        "speaker": "系統",
        "text": "9/18 15:30 圖書館：當事人懷疑對方跟來。"
      },
      {
        "speaker": "系統",
        "text": "9/20 17:20 教學區：雙方可能都有正常活動。"
      },
      {
        "speaker": "系統",
        "text": "9/21 16:20 中庭：疑似拍攝。"
      },
      {
        "speaker": "系統",
        "text": "9/22 18:00 操場：未確認遠處人物身分。"
      },
      {
        "speaker": "系統",
        "text": "9/24 21:08 宿舍：收到訊息，不代表關係人到場。"
      }
    ],
    "choices": [
      {
        "text": "整理地點資料",
        "next": "witness_scene",
        "evidence": [
          "campus_records"
        ]
      }
    ]
  },
  "witness_scene": {
    "chapter": "第二章・揮之不去的身影",
    "location": "學生餐廳",
    "time": "11:15",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "調查員",
        "text": "妳有看見他跟著當事人進來嗎？"
      },
      {
        "text": "我看到他在餐廳，但我已經坐在裡面，沒看見進來的過程。",
        "character": "chen_yiqing",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "right"
      }
    ],
    "choices": [
      {
        "text": "保留目擊內容與限制",
        "next": "witness_scene_0",
        "correct": true
      },
      {
        "text": "直接標記跟蹤成立",
        "next": "witness_scene_1",
        "correct": false
      },
      {
        "text": "丟棄全部證詞",
        "next": "witness_scene_2",
        "correct": false
      }
    ]
  },
  "witness_scene_0": {
    "chapter": "第二章・揮之不去的身影",
    "location": "學生餐廳",
    "time": "11:15",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "相遇陳述不等於尾隨證明。"
      }
    ],
    "next": "library_scene"
  },
  "witness_scene_1": {
    "chapter": "第二章・揮之不去的身影",
    "location": "學生餐廳",
    "time": "11:15",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "目擊範圍不足。"
      }
    ],
    "next": "library_scene"
  },
  "witness_scene_2": {
    "chapter": "第二章・揮之不去的身影",
    "location": "學生餐廳",
    "time": "11:15",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "部分觀察仍有價值。"
      }
    ],
    "next": "library_scene"
  },
  "library_scene": {
    "chapter": "第二章・揮之不去的身影",
    "location": "圖書館",
    "time": "11:40",
    "background": "library.png",
    "lines": [
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "我到圖書館附近才看見他，沒有看到他一路跟來。"
      },
      {
        "speaker": "調查員",
        "text": "那就記錄相遇，進入順序尚待確認。"
      }
    ],
    "choices": [
      {
        "text": "保存證詞並重建日期",
        "next": "timeline_quiz",
        "evidence": [
          "witness"
        ]
      }
    ]
  },
  "timeline_quiz": {
    "chapter": "第二章・揮之不去的身影",
    "location": "分析室",
    "time": "12:00",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "拒絕、餐廳相遇、圖書館相遇的先後順序？"
      }
    ],
    "choices": [
      {
        "text": "9/16拒絕 → 9/17餐廳 → 9/18圖書館",
        "next": "timeline_quiz_0",
        "correct": true
      },
      {
        "text": "先圖書館，再拒絕",
        "next": "timeline_quiz_1",
        "correct": false
      }
    ]
  },
  "timeline_quiz_0": {
    "chapter": "第二章・揮之不去的身影",
    "location": "分析室",
    "time": "12:00",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "時間順序正確；跟騷法仍須綜合其他要件。"
      }
    ],
    "next": "timeline_done"
  },
  "timeline_quiz_1": {
    "chapter": "第二章・揮之不去的身影",
    "location": "分析室",
    "time": "12:00",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "請重新核對原始日期。"
      }
    ],
    "next": "timeline_done"
  },
  "timeline_done": {
    "chapter": "第二章・揮之不去的身影",
    "location": "分析室",
    "time": "12:10",
    "background": "investigation_room.png",
    "lines": [
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "等等……還有一件事，我之前沒有說。"
      }
    ],
    "choices": [
      {
        "text": "保存時間軸，繼續訪談",
        "next": "photo",
        "evidence": [
          "timeline"
        ]
      }
    ]
  },
  "photo": {
    "chapter": "第三章・鏡頭背後",
    "location": "訪談室",
    "time": "13:30",
    "background": "investigation_room.png",
    "lines": [
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "9月21日經過中庭，他拿手機朝我的方向。我不知道有沒有拍照，但很不舒服。"
      },
      {
        "speaker": "調查員",
        "text": "妳有看到照片或手機畫面嗎？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "沒有。朋友當時也在。"
      }
    ],
    "next": "photo_witness_scene"
  },
  "photo_witness_scene": {
    "chapter": "第三章・鏡頭背後",
    "location": "學生餐廳",
    "time": "14:10",
    "background": "cafeteria.png",
    "lines": [
      {
        "text": "我有看見他拿手機，但距離遠，沒看到畫面。",
        "character": "chen_yiqing",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "right"
      }
    ],
    "choices": [
      {
        "text": "保留疑似拍攝線索",
        "next": "photo_witness_scene_0",
        "correct": true
      },
      {
        "text": "確定偷拍",
        "next": "photo_witness_scene_1",
        "correct": false
      },
      {
        "text": "確定沒有偷拍",
        "next": "photo_witness_scene_2",
        "correct": false
      }
    ]
  },
  "photo_witness_scene_0": {
    "chapter": "第三章・鏡頭背後",
    "location": "學生餐廳",
    "time": "14:10",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "有觀察依據，但拍攝事實待查。"
      }
    ],
    "next": "photo_procedure"
  },
  "photo_witness_scene_1": {
    "chapter": "第三章・鏡頭背後",
    "location": "學生餐廳",
    "time": "14:10",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "沒有直接證據支持。"
      }
    ],
    "next": "photo_procedure"
  },
  "photo_witness_scene_2": {
    "chapter": "第三章・鏡頭背後",
    "location": "學生餐廳",
    "time": "14:10",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "同樣無法排除。"
      }
    ],
    "next": "photo_procedure"
  },
  "photo_procedure": {
    "chapter": "第三章・鏡頭背後",
    "location": "校安中心",
    "time": "14:30",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "校安人員",
        "text": "下一步如何查證？",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "center"
      }
    ],
    "choices": [
      {
        "text": "透過正式程序保存影像資料",
        "next": "photo_procedure_0",
        "correct": true
      },
      {
        "text": "將手機影像列為待查，交有權機關",
        "next": "photo_procedure_1",
        "correct": true
      },
      {
        "text": "私自取得對方手機",
        "next": "photo_procedure_2",
        "correct": false
      }
    ]
  },
  "photo_procedure_0": {
    "chapter": "第三章・鏡頭背後",
    "location": "校安中心",
    "time": "14:30",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "應依權限與必要範圍處理。"
      }
    ],
    "next": "photo_done"
  },
  "photo_procedure_1": {
    "chapter": "第三章・鏡頭背後",
    "location": "校安中心",
    "time": "14:30",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "不能擅自查閱他人設備。"
      }
    ],
    "next": "photo_done"
  },
  "photo_procedure_2": {
    "chapter": "第三章・鏡頭背後",
    "location": "校安中心",
    "time": "14:30",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "不可任意侵害他人隱私。"
      }
    ],
    "next": "photo_done"
  },
  "photo_done": {
    "chapter": "第三章・鏡頭背後",
    "location": "分析室",
    "time": "14:50",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "拍攝是否違法須依內容、地點、方式及相關法律判斷，不可直接等同跟騷犯罪。"
      }
    ],
    "choices": [
      {
        "text": "保存目擊紀錄",
        "next": "impact",
        "evidence": [
          "photo_witness"
        ]
      }
    ]
  },
  "impact": {
    "chapter": "第四章・界線與選擇",
    "location": "輔導中心",
    "time": "15:00",
    "background": "counseling_room.png",
    "lines": [
      {
        "speaker": "輔導人員",
        "text": "生活有受到什麼影響嗎？",
        "character": "counselor",
        "outfit": "outfit_01",
        "expression": "concerned",
        "position": "right"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "我不太敢獨自到圖書館，看到手機通知也會緊張。"
      },
      {
        "speaker": "調查員",
        "text": "我們一起討論妳希望獲得的協助。"
      }
    ],
    "choices": [
      {
        "text": "記錄生活影響",
        "next": "decision",
        "evidence": [
          "life_impact"
        ]
      }
    ]
  },
  "decision": {
    "chapter": "第四章・界線與選擇",
    "location": "校安中心",
    "time": "15:15",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "任務：選擇行動。可追加其他求助方式。安全優先，遇立即危險應尋求緊急協助。"
      }
    ],
    "choices": [
      {
        "text": "A 蒐集證據",
        "next": "route_a"
      },
      {
        "text": "B 暫緩正式處理",
        "next": "route_b"
      },
      {
        "text": "C 尋求校方協助",
        "next": "route_c"
      },
      {
        "text": "D 向警方報案",
        "next": "route_d"
      }
    ]
  },
  "route_a": {
    "chapter": "第四章・界線與選擇",
    "location": "校安中心",
    "time": "15:30",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "調查員",
        "text": "我們保留原始訊息、日期與陳述，透過正式管道請求保存相關監視器資料。"
      },
      {
        "speaker": "校安人員",
        "text": "只能在權限與必要範圍內處理，不可任意取得他人設備。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "right"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "至少我不用一直靠記憶回想。"
      }
    ],
    "choices": [
      {
        "text": "完成保存請求",
        "next": "route_a_done",
        "evidence": [
          "preservation"
        ]
      }
    ]
  },
  "route_a_done": {
    "chapter": "第四章・界線與選擇",
    "location": "校安中心",
    "time": "16:00",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "校安人員",
        "text": "圖書館時間可能與原推論不同。保存請求不保證取得所有資料。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "center"
      }
    ],
    "choices": [
      {
        "text": "追加校方協助",
        "next": "route_c"
      },
      {
        "text": "討論報案",
        "next": "route_d"
      },
      {
        "text": "先整理現有資料",
        "next": "review_gate"
      }
    ]
  },
  "route_b": {
    "chapter": "第四章・界線與選擇",
    "location": "宿舍",
    "time": "9/25 晚間",
    "background": "dorm_room.png",
    "lines": [
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "我累了，想先暫緩。"
      },
      {
        "speaker": "調查員",
        "text": "尊重妳的意願。仍可保存現有紀錄、討論安全安排與求助管道。"
      }
    ],
    "choices": [
      {
        "text": "保留紀錄與支持",
        "next": "route_b_later",
        "support": true
      },
      {
        "text": "暫不建立後續支持",
        "next": "route_b_later"
      }
    ]
  },
  "route_b_later": {
    "chapter": "第四章・界線與選擇",
    "location": "宿舍",
    "time": "10/2 18:30",
    "background": "dorm_room.png",
    "lines": [
      {
        "speaker": "關係人｜訊息",
        "text": "妳還在生氣嗎？"
      },
      {
        "speaker": "旁白",
        "text": "聯絡仍未停止，部分資料未能保存。這不是當事人的責任。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "我現在還可以求助嗎？"
      },
      {
        "speaker": "調查員",
        "text": "當然可以。"
      }
    ],
    "choices": [
      {
        "text": "保存現有資料",
        "next": "route_a",
        "evidence": [
          "delayed_record"
        ]
      },
      {
        "text": "尋求校方",
        "next": "route_c",
        "evidence": [
          "delayed_record"
        ]
      },
      {
        "text": "報案",
        "next": "route_d",
        "evidence": [
          "delayed_record"
        ]
      },
      {
        "text": "維持暫緩",
        "next": "review_gate",
        "evidence": [
          "delayed_record"
        ]
      }
    ]
  },
  "route_c": {
    "chapter": "第四章・界線與選擇",
    "location": "學務處",
    "time": "後續訪談",
    "background": "campus_security.png",
    "lines": [
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "大學到底應該找誰？"
      },
      {
        "speaker": "校安人員",
        "text": "校安中心或學務處可協調安全，導師與系辦可協助就學，輔導中心提供支持，也可詢問性平相關窗口。實際分工依各校而異。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "neutral",
        "position": "right"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "我希望能正常上課。"
      }
    ],
    "choices": [
      {
        "text": "建立安全與就學支持",
        "next": "route_c_done",
        "evidence": [
          "school_report"
        ],
        "support": true
      }
    ]
  },
  "route_c_done": {
    "chapter": "第四章・界線與選擇",
    "location": "學務處",
    "time": "後續處理",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "校安人員",
        "text": "校方協助不能取代刑事調查。我們已依程序核對圖書館出入摘要，並取得關係人說明。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "center"
      }
    ],
    "choices": [
      {
        "text": "整理補充資料",
        "next": "review_gate",
        "evidence": [
          "cctv",
          "related_statement"
        ]
      },
      {
        "text": "追加報案",
        "next": "route_d",
        "evidence": [
          "cctv",
          "related_statement"
        ]
      }
    ]
  },
  "route_d": {
    "chapter": "第四章・界線與選擇",
    "location": "警察機關",
    "time": "報案當日",
    "background": "police_station.png",
    "lines": [
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "需要先證明所有事情才能報案嗎？"
      },
      {
        "speaker": "警方人員",
        "text": "不必自行完成調查。我們會受理、記錄、調查及說明權利。",
        "character": "police_officer",
        "outfit": "outfit_01",
        "expression": "neutral",
        "position": "right"
      },
      {
        "speaker": "調查員",
        "text": "目前有訊息、時間軸與目擊者陳述，疑似拍攝尚待確認。"
      },
      {
        "speaker": "警方人員",
        "text": "我們也會評估妳的安全需求。",
        "character": "police_officer",
        "outfit": "outfit_01",
        "expression": "happy",
        "position": "right"
      }
    ],
    "choices": [
      {
        "text": "提交已取得的資料",
        "next": "police_law",
        "evidence": [
          "police_report"
        ],
        "support": true
      }
    ]
  },
  "police_law": {
    "chapter": "第四章・界線與選擇",
    "location": "警察機關",
    "time": "法律說明",
    "background": "police_station.png",
    "lines": [
      {
        "speaker": "警方人員",
        "text": "跟騷法第3條須綜合特定對象、反覆或持續、違反意願、性或性別關聯、法定行為類型及畏怖與生活影響。本案採第1項架構。",
        "character": "police_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "right"
      },
      {
        "speaker": "警方人員",
        "text": "依第4條，受理後應調查、記錄及告知權利；經調查有犯罪嫌疑時依法核發書面告誡，必要時採其他保護措施。",
        "character": "police_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "right"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "報案就有保護令嗎？"
      },
      {
        "speaker": "警方人員",
        "text": "不是。依第5條，告誡後兩年內再有跟騷行為，可依法聲請保護令；警方、檢察官也有聲請權。法院依第12條審理事實及必要性。",
        "character": "police_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "right"
      },
      {
        "speaker": "系統",
        "text": "法規來源：全國法規資料庫，跟蹤騷擾防制法第3、4、5、12條。"
      }
    ],
    "next": "police_result"
  },
  "police_result": {
    "chapter": "第四章・界線與選擇",
    "location": "警察機關",
    "time": "數日後",
    "background": "police_station.png",
    "lines": [
      {
        "speaker": "警方人員",
        "text": "我們取得圖書館時間摘要與關係人說明，部分時間與原先推測不同。偷拍仍未確認。",
        "character": "police_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "center"
      }
    ],
    "choices": [
      {
        "text": "查閱補充資料",
        "next": "review_gate",
        "evidence": [
          "cctv",
          "related_statement"
        ]
      }
    ]
  },
  "review_gate": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "後續調查",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "重新檢視證據。只有已取得的補充資料才會顯示。"
      }
    ],
    "conditionalNext": {
      "evidence": "cctv",
      "next": "review_full"
    },
    "next": "review_limited"
  },
  "review_full": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "時間比對",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "9/18 關係人14:42進館，當事人15:18進館，相差36分鐘。"
      },
      {
        "speaker": "調查員",
        "text": "這不支持原本從後方跟進圖書館的推論。"
      }
    ],
    "choices": [
      {
        "text": "修正該次推論，保留其他事件",
        "next": "review_full_0",
        "correct": true
      },
      {
        "text": "所有事件都是誤會",
        "next": "review_full_1",
        "correct": false
      },
      {
        "text": "忽略新資料",
        "next": "review_full_2",
        "correct": false
      }
    ]
  },
  "review_full_0": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "時間比對",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "新資料只能修正其支持範圍。"
      }
    ],
    "next": "review_witness"
  },
  "review_full_1": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "時間比對",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "不能由一項紀錄否定其他事件。"
      }
    ],
    "next": "review_witness"
  },
  "review_full_2": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "時間比對",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查指引",
        "text": "應重新核對矛盾。"
      }
    ],
    "next": "review_witness"
  },
  "review_limited": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "時間比對",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查員",
        "text": "未取得圖書館出入摘要，不能確認進入順序。"
      }
    ],
    "next": "review_witness"
  },
  "review_witness": {
    "chapter": "第五章・拼湊真相",
    "location": "學生餐廳",
    "time": "補充訪談",
    "background": "cafeteria.png",
    "lines": [
      {
        "text": "我再確認一次：我只看到他拿手機，沒看到拍攝結果。",
        "character": "chen_yiqing",
        "outfit": "outfit_01",
        "expression": "neutral",
        "position": "right"
      },
      {
        "speaker": "調查員",
        "text": "我們補充觀察範圍，不將猜測當作證明。"
      }
    ],
    "choices": [
      {
        "text": "更新證詞",
        "next": "related_gate",
        "evidence": [
          "witness_update"
        ]
      }
    ]
  },
  "related_gate": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "補充紀錄",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "檢查是否已取得關係人的說明。"
      }
    ],
    "conditionalNext": {
      "evidence": "related_statement",
      "next": "related_full"
    },
    "next": "related_limited"
  },
  "related_full": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "補充紀錄",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "關係人｜陳述",
        "text": "我看到拒絕訊息了，但還是想解釋。圖書館那次我本來就在裡面。中庭我有拿手機，但沒有拍她。",
        "character": "zhou_chengyou",
        "outfit": "outfit_01",
        "expression": "neutral",
        "position": "center"
      },
      {
        "speaker": "調查員",
        "text": "承認後續聯絡與訊息一致，其餘說法仍需檢視。"
      }
    ],
    "next": "board_intro"
  },
  "related_limited": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "補充紀錄",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "調查員",
        "text": "尚未取得關係人的完整說明，不能替他推定動機。"
      }
    ],
    "next": "board_intro"
  },
  "board_intro": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "證據判讀",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "文字版調查桌：逐張分類。已確認事實、合理推測、尚待查證、存在矛盾。錯誤可重新修正。"
      }
    ],
    "next": "card0"
  },
  "card0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "拒絕訊息"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "card0_feedback0",
        "classification": {
          "id": "0",
          "value": "已確認事實",
          "correct": true
        }
      },
      {
        "text": "合理推測",
        "next": "card0_feedback1",
        "classification": {
          "id": "0",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "card0_feedback2",
        "classification": {
          "id": "0",
          "value": "尚待查證",
          "correct": false
        }
      },
      {
        "text": "存在矛盾",
        "next": "card0_feedback3",
        "classification": {
          "id": "0",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "card0_feedback0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。原始訊息支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card1"
      },
      {
        "text": "重新分類",
        "next": "card0"
      }
    ]
  },
  "card0_feedback1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。原始訊息支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card1"
      },
      {
        "text": "重新分類",
        "next": "card0"
      }
    ]
  },
  "card0_feedback2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。原始訊息支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card1"
      },
      {
        "text": "重新分類",
        "next": "card0"
      }
    ]
  },
  "card0_feedback3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。原始訊息支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card1"
      },
      {
        "text": "重新分類",
        "next": "card0"
      }
    ]
  },
  "card1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "拒絕後多日聯絡"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "card1_feedback0",
        "classification": {
          "id": "1",
          "value": "已確認事實",
          "correct": true
        }
      },
      {
        "text": "合理推測",
        "next": "card1_feedback1",
        "classification": {
          "id": "1",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "card1_feedback2",
        "classification": {
          "id": "1",
          "value": "尚待查證",
          "correct": false
        }
      },
      {
        "text": "存在矛盾",
        "next": "card1_feedback3",
        "classification": {
          "id": "1",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "card1_feedback0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。原始紀錄支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card2"
      },
      {
        "text": "重新分類",
        "next": "card1"
      }
    ]
  },
  "card1_feedback1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。原始紀錄支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card2"
      },
      {
        "text": "重新分類",
        "next": "card1"
      }
    ]
  },
  "card1_feedback2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。原始紀錄支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card2"
      },
      {
        "text": "重新分類",
        "next": "card1"
      }
    ]
  },
  "card1_feedback3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。原始紀錄支持。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card2"
      },
      {
        "text": "重新分類",
        "next": "card1"
      }
    ]
  },
  "card2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "後續聯絡可能與追求有關"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "card2_feedback0",
        "classification": {
          "id": "2",
          "value": "已確認事實",
          "correct": false
        }
      },
      {
        "text": "合理推測",
        "next": "card2_feedback1",
        "classification": {
          "id": "2",
          "value": "合理推測",
          "correct": true
        }
      },
      {
        "text": "尚待查證",
        "next": "card2_feedback2",
        "classification": {
          "id": "2",
          "value": "尚待查證",
          "correct": false
        }
      },
      {
        "text": "存在矛盾",
        "next": "card2_feedback3",
        "classification": {
          "id": "2",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "card2_feedback0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：合理推測。表達好感提供背景，仍須綜合判斷。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card3"
      },
      {
        "text": "重新分類",
        "next": "card2"
      }
    ]
  },
  "card2_feedback1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。表達好感提供背景，仍須綜合判斷。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card3"
      },
      {
        "text": "重新分類",
        "next": "card2"
      }
    ]
  },
  "card2_feedback2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：合理推測。表達好感提供背景，仍須綜合判斷。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card3"
      },
      {
        "text": "重新分類",
        "next": "card2"
      }
    ]
  },
  "card2_feedback3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：合理推測。表達好感提供背景，仍須綜合判斷。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card3"
      },
      {
        "text": "重新分類",
        "next": "card2"
      }
    ]
  },
  "card3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "確實偷拍"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "card3_feedback0",
        "classification": {
          "id": "3",
          "value": "已確認事實",
          "correct": false
        }
      },
      {
        "text": "合理推測",
        "next": "card3_feedback1",
        "classification": {
          "id": "3",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "card3_feedback2",
        "classification": {
          "id": "3",
          "value": "尚待查證",
          "correct": true
        }
      },
      {
        "text": "存在矛盾",
        "next": "card3_feedback3",
        "classification": {
          "id": "3",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "card3_feedback0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。未取得拍攝結果。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card4"
      },
      {
        "text": "重新分類",
        "next": "card3"
      }
    ]
  },
  "card3_feedback1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。未取得拍攝結果。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card4"
      },
      {
        "text": "重新分類",
        "next": "card3"
      }
    ]
  },
  "card3_feedback2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。未取得拍攝結果。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card4"
      },
      {
        "text": "重新分類",
        "next": "card3"
      }
    ]
  },
  "card3_feedback3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。未取得拍攝結果。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card4"
      },
      {
        "text": "重新分類",
        "next": "card3"
      }
    ]
  },
  "card4": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "目擊者表示看見手機"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "card4_feedback0",
        "classification": {
          "id": "4",
          "value": "已確認事實",
          "correct": true
        }
      },
      {
        "text": "合理推測",
        "next": "card4_feedback1",
        "classification": {
          "id": "4",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "card4_feedback2",
        "classification": {
          "id": "4",
          "value": "尚待查證",
          "correct": false
        }
      },
      {
        "text": "存在矛盾",
        "next": "card4_feedback3",
        "classification": {
          "id": "4",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "card4_feedback0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。確認其陳述，不等於確認偷拍。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card5"
      },
      {
        "text": "重新分類",
        "next": "card4"
      }
    ]
  },
  "card4_feedback1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。確認其陳述，不等於確認偷拍。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card5"
      },
      {
        "text": "重新分類",
        "next": "card4"
      }
    ]
  },
  "card4_feedback2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。確認其陳述，不等於確認偷拍。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card5"
      },
      {
        "text": "重新分類",
        "next": "card4"
      }
    ]
  },
  "card4_feedback3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。確認其陳述，不等於確認偷拍。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card5"
      },
      {
        "text": "重新分類",
        "next": "card4"
      }
    ]
  },
  "card5": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "操場人物身分及尾隨"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "card5_feedback0",
        "classification": {
          "id": "5",
          "value": "已確認事實",
          "correct": false
        }
      },
      {
        "text": "合理推測",
        "next": "card5_feedback1",
        "classification": {
          "id": "5",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "card5_feedback2",
        "classification": {
          "id": "5",
          "value": "尚待查證",
          "correct": true
        }
      },
      {
        "text": "存在矛盾",
        "next": "card5_feedback3",
        "classification": {
          "id": "5",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "card5_feedback0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。身分與行為均未確認。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card6"
      },
      {
        "text": "重新分類",
        "next": "card5"
      }
    ]
  },
  "card5_feedback1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。身分與行為均未確認。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card6"
      },
      {
        "text": "重新分類",
        "next": "card5"
      }
    ]
  },
  "card5_feedback2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。身分與行為均未確認。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card6"
      },
      {
        "text": "重新分類",
        "next": "card5"
      }
    ]
  },
  "card5_feedback3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。身分與行為均未確認。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "card6"
      },
      {
        "text": "重新分類",
        "next": "card5"
      }
    ]
  },
  "card6": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "當事人表示生活受影響"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "card6_feedback0",
        "classification": {
          "id": "6",
          "value": "已確認事實",
          "correct": true
        }
      },
      {
        "text": "合理推測",
        "next": "card6_feedback1",
        "classification": {
          "id": "6",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "card6_feedback2",
        "classification": {
          "id": "6",
          "value": "尚待查證",
          "correct": false
        }
      },
      {
        "text": "存在矛盾",
        "next": "card6_feedback3",
        "classification": {
          "id": "6",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "card6_feedback0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。有訪談陳述。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "conflict_gate"
      },
      {
        "text": "重新分類",
        "next": "card6"
      }
    ]
  },
  "card6_feedback1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。有訪談陳述。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "conflict_gate"
      },
      {
        "text": "重新分類",
        "next": "card6"
      }
    ]
  },
  "card6_feedback2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。有訪談陳述。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "conflict_gate"
      },
      {
        "text": "重新分類",
        "next": "card6"
      }
    ]
  },
  "card6_feedback3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：已確認事實。有訪談陳述。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "conflict_gate"
      },
      {
        "text": "重新分類",
        "next": "card6"
      }
    ]
  },
  "conflict_gate": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "補充分類",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "依已取得資料決定最後一張卡。"
      }
    ],
    "conditionalNext": {
      "evidence": "cctv",
      "next": "conflict_full"
    },
    "next": "conflict_limited"
  },
  "conflict_full": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "圖書館出入摘要與原尾隨推論不一致"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "conflict_full_0",
        "classification": {
          "id": "7",
          "value": "已確認事實",
          "correct": false
        }
      },
      {
        "text": "合理推測",
        "next": "conflict_full_1",
        "classification": {
          "id": "7",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "conflict_full_2",
        "classification": {
          "id": "7",
          "value": "尚待查證",
          "correct": false
        }
      },
      {
        "text": "存在矛盾",
        "next": "conflict_full_3",
        "classification": {
          "id": "7",
          "value": "存在矛盾",
          "correct": true
        }
      }
    ]
  },
  "conflict_full_0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：存在矛盾。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_full"
      }
    ]
  },
  "conflict_full_1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：存在矛盾。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_full"
      }
    ]
  },
  "conflict_full_2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：存在矛盾。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_full"
      }
    ]
  },
  "conflict_full_3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_full"
      }
    ]
  },
  "conflict_limited": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "分類任務",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "圖書館進入順序未取得紀錄"
      }
    ],
    "choices": [
      {
        "text": "已確認事實",
        "next": "conflict_limited_0",
        "classification": {
          "id": "7",
          "value": "已確認事實",
          "correct": false
        }
      },
      {
        "text": "合理推測",
        "next": "conflict_limited_1",
        "classification": {
          "id": "7",
          "value": "合理推測",
          "correct": false
        }
      },
      {
        "text": "尚待查證",
        "next": "conflict_limited_2",
        "classification": {
          "id": "7",
          "value": "尚待查證",
          "correct": true
        }
      },
      {
        "text": "存在矛盾",
        "next": "conflict_limited_3",
        "classification": {
          "id": "7",
          "value": "存在矛盾",
          "correct": false
        }
      }
    ]
  },
  "conflict_limited_0": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_limited"
      }
    ]
  },
  "conflict_limited_1": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_limited"
      }
    ]
  },
  "conflict_limited_2": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "正確。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_limited"
      }
    ]
  },
  "conflict_limited_3": {
    "chapter": "第五章・拼湊真相",
    "location": "調查桌",
    "time": "判讀回饋",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "建議分類：尚待查證。請以實際取得的資料為準。"
      }
    ],
    "choices": [
      {
        "text": "繼續",
        "next": "final_interview"
      },
      {
        "text": "重新分類",
        "next": "conflict_limited"
      }
    ]
  },
  "final_interview": {
    "chapter": "第五章・拼湊真相",
    "location": "校安中心",
    "time": "最後訪談",
    "background": "campus_security.png",
    "lines": [
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "所以之前的感受都是我想太多嗎？"
      },
      {
        "speaker": "調查員",
        "text": "不是。修正推論不等於否定妳的感受或已確認的紀錄。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "我只是希望正常生活。"
      },
      {
        "speaker": "調查員",
        "text": "我們會誠實記錄事實和未解疑問，並保留協助。"
      }
    ],
    "next": "report"
  },
  "report": {
    "chapter": "第五章・拼湊真相",
    "location": "分析室",
    "time": "提交報告",
    "background": "investigation_room.png",
    "lines": [
      {
        "speaker": "系統",
        "text": "請選擇最終報告方向。證據判讀與支持措施將影響結局，不代表司法判決。"
      }
    ],
    "choices": [
      {
        "text": "依證據提出分析及適當支持",
        "action": "evaluate",
        "report": "balanced"
      },
      {
        "text": "所有行為已構成犯罪",
        "action": "evaluate",
        "report": "guilty"
      },
      {
        "text": "部分不能證實，所以沒有任何問題",
        "action": "evaluate",
        "report": "dismiss"
      },
      {
        "text": "誠實說明資料不足，保留後續協助",
        "action": "evaluate",
        "report": "limited"
      }
    ]
  },
  "ending_good": {
    "chapter": "終章・界線之外",
    "location": "青禾大學",
    "time": "終章",
    "background": "campus_gate.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "數週後，當事人逐步恢復生活，後續程序仍在進行。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "今天，我又去圖書館了。"
      },
      {
        "speaker": "調查員",
        "text": "我們沒有替所有問題找到答案，但沒有讓猜測取代證據。"
      },
      {
        "speaker": "系統",
        "text": "ENDING 01｜理解界線"
      }
    ],
    "ending": true,
    "choices": [
      {
        "text": "返回調查桌",
        "next": "board_intro"
      },
      {
        "text": "重新開始",
        "action": "restart"
      },
      {
        "text": "返回主選單",
        "action": "home"
      }
    ]
  },
  "ending_incomplete": {
    "chapter": "終章・界線之外",
    "location": "青禾大學",
    "time": "終章",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "校安人員",
        "text": "部分資料仍不足，但協助不必停止。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "concerned",
        "position": "center"
      },
      {
        "speaker": "旁白",
        "text": "承認不知道，也是負責任的判斷。"
      },
      {
        "speaker": "系統",
        "text": "ENDING 02｜尚待拼湊的真相"
      }
    ],
    "ending": true,
    "choices": [
      {
        "text": "返回調查桌",
        "next": "board_intro"
      },
      {
        "text": "重新開始",
        "action": "restart"
      },
      {
        "text": "返回主選單",
        "action": "home"
      }
    ]
  },
  "ending_delayed": {
    "chapter": "終章・界線之外",
    "location": "青禾大學",
    "time": "終章",
    "background": "campus_gate.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "後續聯絡仍發生，部分紀錄未能保存。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "現在還來得及求助嗎？"
      },
      {
        "speaker": "調查員",
        "text": "可以。這不是妳的責任。"
      },
      {
        "speaker": "系統",
        "text": "ENDING 03｜錯失介入時機"
      }
    ],
    "ending": true,
    "choices": [
      {
        "text": "返回調查桌",
        "next": "board_intro"
      },
      {
        "text": "重新開始",
        "action": "restart"
      },
      {
        "text": "返回主選單",
        "action": "home"
      }
    ]
  },
  "ending_review": {
    "chapter": "終章・界線之外",
    "location": "青禾大學",
    "time": "終章",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "校安人員",
        "text": "報告部分結論超出證據支持範圍，請重新檢視。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "center"
      },
      {
        "speaker": "旁白",
        "text": "有時候，調查者太早相信自己已找到答案。"
      },
      {
        "speaker": "系統",
        "text": "ENDING 04｜重新思考"
      }
    ],
    "ending": true,
    "choices": [
      {
        "text": "返回調查桌",
        "next": "board_intro"
      },
      {
        "text": "重新開始",
        "action": "restart"
      },
      {
        "text": "返回主選單",
        "action": "home"
      }
    ]
  },
  "visit_cafeteria": {
    "chapter": "第二章・校園探索",
    "location": "學生餐廳",
    "time": "9/17 12:10",
    "background": "cafeteria.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "午餐時間，餐廳裡傳來餐具碰撞與學生交談的聲音。"
      },
      {
        "speaker": "調查員",
        "text": "這裡就是妳那天用餐的地方？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "對，我和朋友坐在一起。那時我看見周承佑也在附近。"
      },
      {
        "speaker": "調查員",
        "text": "妳有看見他跟著妳進來嗎？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "left",
        "text": "沒有，我只知道他當時在餐廳。"
      },
      {
        "character": "chen_yiqing",
        "outfit": "outfit_01",
        "expression": "serious",
        "position": "right",
        "text": "我當時已經坐在餐廳裡，有看見他在附近，但沒看見他進來的過程。"
      },
      {
        "speaker": "系統",
        "text": "已記錄：餐廳相遇；是否尾隨仍待查證。"
      }
    ],
    "choices": [
      {
        "text": "記錄線索並返回校園地圖",
        "action": "campusReturn",
        "campusId": "cafeteria"
      }
    ]
  },
  "visit_library": {
    "chapter": "第二章・校園探索",
    "location": "圖書館",
    "time": "9/18 15:30",
    "background": "library.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "圖書館外，玻璃門映著午後樹影。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "就是這裡。我到圖書館附近才看見他。"
      },
      {
        "speaker": "調查員",
        "text": "有看到他走在妳後面，或跟著妳進館嗎？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "沒有，我不知道他是什麼時候來的。"
      },
      {
        "speaker": "系統",
        "text": "已記錄：圖書館進入順序尚未確認。"
      }
    ],
    "choices": [
      {
        "text": "記錄線索並返回校園地圖",
        "action": "campusReturn",
        "campusId": "library"
      }
    ]
  },
  "visit_academic": {
    "chapter": "第二章・校園探索",
    "location": "教學大樓",
    "time": "9/20 17:20",
    "background": "academic_building.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "下課鈴聲響起，學生陸續離開教室。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "那天我走出教室，又看見周承佑。"
      },
      {
        "speaker": "調查員",
        "text": "這裡是大家都可能經過的地方，我們先記下時間與位置。"
      },
      {
        "speaker": "系統",
        "text": "已記錄：教學區相遇，可能有正常動線重疊。"
      }
    ],
    "choices": [
      {
        "text": "記錄線索並返回校園地圖",
        "action": "campusReturn",
        "campusId": "academic"
      }
    ]
  },
  "visit_courtyard": {
    "chapter": "第二章・校園探索",
    "location": "中央中庭",
    "time": "9/21 16:20",
    "background": "courtyard.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "中庭的噴泉持續運轉，長椅旁有學生休息。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "那天下午，我和朋友從這裡走過。我好像看見他拿手機朝我的方向。"
      },
      {
        "speaker": "調查員",
        "text": "妳有看清手機畫面嗎？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "沒有。"
      },
      {
        "speaker": "系統",
        "text": "已記錄：疑似拍攝，證據限制將於第三章進一步調查。"
      }
    ],
    "choices": [
      {
        "text": "記錄線索並返回校園地圖",
        "action": "campusReturn",
        "campusId": "courtyard"
      }
    ]
  },
  "visit_sports": {
    "chapter": "第二章・校園探索",
    "location": "操場",
    "time": "9/22 18:00",
    "background": "sports_field.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "傍晚的操場，還有人在跑道上運動。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "我記得遠處有個身影很像他。"
      },
      {
        "speaker": "調查員",
        "text": "妳能確認是周承佑嗎？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "不能，距離太遠了。"
      },
      {
        "speaker": "系統",
        "text": "已記錄：人物身分與行為皆尚待查證。"
      }
    ],
    "choices": [
      {
        "text": "記錄線索並返回校園地圖",
        "action": "campusReturn",
        "campusId": "sports"
      }
    ]
  },
  "visit_dorm": {
    "chapter": "第二章・校園探索",
    "location": "學生宿舍",
    "time": "9/24 21:08",
    "background": "dorm_exterior.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "宿舍的窗戶透出暖光。此處只重建事件，並非即時位置。"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "那天晚上，我在宿舍又收到他的訊息。"
      },
      {
        "speaker": "調查員",
        "text": "有資料顯示他當時出現在宿舍嗎？"
      },
      {
        "character": "lin_yuan",
        "expression": "serious",
        "position": "center",
        "text": "沒有，我只收到訊息。"
      },
      {
        "speaker": "系統",
        "text": "已記錄：後續聯絡，不代表關係人曾到場。"
      }
    ],
    "choices": [
      {
        "text": "記錄線索並返回校園地圖",
        "action": "campusReturn",
        "campusId": "dorm"
      }
    ]
  },
  "visit_admin": {
    "chapter": "第二章・校園探索",
    "location": "行政大樓／校安中心",
    "time": "9/25 09:00",
    "background": "campus_security.png",
    "lines": [
      {
        "speaker": "旁白",
        "text": "行政大樓內，校安中心的門牌清楚可見。"
      },
      {
        "speaker": "校安人員",
        "text": "案件 B-017 已建立。我們會依程序協助整理資訊。",
        "character": "campus_officer",
        "outfit": "outfit_01",
        "expression": "neutral",
        "position": "center"
      },
      {
        "speaker": "調查員",
        "text": "先完成各地點的紀錄，再進一步訪談目擊者。"
      },
      {
        "speaker": "系統",
        "text": "已記錄：初步受理並非犯罪認定。"
      }
    ],
    "choices": [
      {
        "text": "記錄線索並返回校園地圖",
        "action": "campusReturn",
        "campusId": "admin"
      }
    ]
  }
};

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

  characters: {},
  classifications: {},
  support: false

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
  if (screen !== "game") { backgroundToken++; sceneLoading = false; closePhone(); closeCampus(); }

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

    (CHARACTERS[character]?.assetFolder || character) + "/" +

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

  outfit = Object.hasOwn(info.outfits, outfit) ? outfit : info.defaultOutfit;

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
let sceneLoading = false;
let activeBackground = "";
const backgroundCache = new Map();
const backgroundLegacy = {
  "cafeteria.png":"campus_cafeteria.svg", "library.png":"campus_library.svg",
  "academic_building.png":"campus_academic.svg", "courtyard.png":"campus_courtyard.svg",
  "sports_field.png":"campus_sports.svg", "dorm_exterior.png":"campus_dorm.svg",
  "campus_security.png":"campus_admin.svg"
};

function backgroundURL(filename) {
  return CAMPUS_BACKGROUNDS[filename] || CONFIG.backgroundPath + filename;
}

// 共用載入中的圖片與已解碼圖片，避免同一張重複下載。
function getBackground(filename) {
  if (backgroundCache.has(filename)) return backgroundCache.get(filename);
  const image = new Image();
  let timer;
  const entry = {image, ready: false, promise: null};
  entry.promise = new Promise(resolve => {
    let settled = false;
    function finish(ok) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      entry.ready = ok;
      if (!ok && backgroundCache.get(filename) === entry) backgroundCache.delete(filename);
      resolve(ok);
    }
    image.onload = () => {
      if (typeof image.decode === "function") image.decode().then(() => finish(true), () => finish(true));
      else finish(true);
    };
    image.onerror = () => finish(false);
    timer = setTimeout(() => finish(false), 12000);
    image.src = backgroundURL(filename);
  });
  backgroundCache.set(filename, entry);
  return entry;
}

// 主選單先載入開場，再以低併發預載其他場景。
function preloadBackgrounds() {
  const files = [...new Set(Object.values(STORY).map(scene => scene.background).filter(Boolean))];
  const first = STORY[CONFIG.startScene].background;
  const priority = [first, "campus_security.png", "investigation_room.png", "campus_gate.png"];
  const queue = [...new Set([...priority, ...files])].filter(Boolean);
  async function worker() {
    while (queue.length) await getBackground(queue.shift()).promise;
  }
  worker(); worker();
}

function setBackground(filename, onReady = () => {}) {
  const token = ++backgroundToken;
  function display(path, name) {
    if (token !== backgroundToken) return;
    if (path) {
      DOM.background.src = path;
      DOM.background.hidden = false;
      DOM.defaultScene.hidden = true;
      activeBackground = name;
    } else {
      DOM.background.hidden = true;
      DOM.defaultScene.hidden = false;
      activeBackground = "";
    }
    onReady();
  }
  if (!filename) return display("", "");
  if (filename === activeBackground && !DOM.background.hidden) return onReady();
  const entry = getBackground(filename);
  if (entry.ready) return display(backgroundURL(filename), filename);
  entry.promise.then(ok => {
    if (token !== backgroundToken) return;
    if (ok) return display(backgroundURL(filename), filename);
    console.warn("找不到背景圖片：", backgroundURL(filename));
    display(CAMPUS_BACKGROUNDS[backgroundLegacy[filename]] || "", "");
  });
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

  DOM.nextBtn.hidden = true;
  sceneLoading = true;
  DOM.dialogueText.textContent = "場景載入中…";
  DOM.speakerName.textContent = "系統";
  DOM.speakerTag.style.color = "";
  closeCampus();
  closePhone();
  setBackground(scene.background, () => {
    if (currentScreen !== "game" || state.scene !== sceneId) return;
    sceneLoading = false;
    if (sceneId === "phone") { openPhone(); return; }
    if (sceneId === "locations") { openCampus(); return; }
    showLine();
  });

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

  if (sceneLoading || currentScreen !== "game" || phoneDialog?.open || campusDialog?.open) return;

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

    showScene(scene.conditionalNext && state.evidence.includes(scene.conditionalNext.evidence) ? scene.conditionalNext.next : scene.next);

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

      if (choice.classification) state.classifications[choice.classification.id] = choice.classification;
      if (choice.support) state.support = true;
      if (choice.action === "campusReturn") {
        campusProgress();
        if (!state.campusSeen.includes(choice.campusId)) state.campusSeen.push(choice.campusId);
        showScene("locations");
      } else if (choice.action === "evaluate") {
        evaluateReport(choice.report);
      } else if (choice.action === "restart") {
        startGame();
      } else if (choice.action === "home") {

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
      classifications: state.classifications,
      support: state.support,
      campusSeen: state.campusSeen || [],
      phoneMarks: state.phoneMarks || [],
      phoneVisited: state.phoneVisited || [],
      phoneDay: state.scene === "phone" ? phoneDay : state.phoneDay,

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

    characters: {},
  classifications: {},
  support: false

  };

  state.classifications = data.classifications && typeof data.classifications === "object" ? data.classifications : {};
  state.support = Boolean(data.support);
  state.campusSeen = Array.isArray(data.campusSeen) ? data.campusSeen.filter(id=>CAMPUS_RECORDS.some(r=>r.id===id)) : [];
  state.phoneMarks = Array.isArray(data.phoneMarks) ? data.phoneMarks.filter(id=>PHONE_MESSAGES.some(m=>m.id===id)) : [];
  state.phoneVisited = Array.isArray(data.phoneVisited) ? data.phoneVisited.filter(d=>PHONE_DATES.includes(d)) : [];
  state.phoneDay = data.phoneDay;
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

    characters: {},
  classifications: {},
  support: false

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

  if (currentScreen !== "game" || phoneDialog?.open || campusDialog?.open) return;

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
  preloadBackgrounds();

  console.log(

    "Beyond the Line — Visual Novel Engine V2.0"

  );

}

// =========================================
// V5.1 第一章：互動手機證物
// 待辦：其他人物立繪、各章正式背景尚未整合。
// =========================================
const PHONE_MESSAGES = STORY.phone.lines.slice(1).map((line, i) => {
  const [role, stamp] = line.speaker.split("｜");
  const [date, time] = stamp.split(" ");
  return {id: "m"+i, sender: role === "當事人" ? "林予安" : "周承佑", date, time, text: line.text};
});
// 補齊原劇本中同日的後續聯絡。
PHONE_MESSAGES.push({id:"m13",sender:"周承佑",date:"9/24",time:"21:09",text:"我只是想跟妳說幾句話而已。"});
const PHONE_DATES = [...new Set(PHONE_MESSAGES.map(m=>m.date))];
let phoneDialog = null;
let phoneDay = PHONE_DATES[0];

function getPhoneProgress() {
  if (!Array.isArray(state.phoneMarks)) state.phoneMarks = [];
  if (!Array.isArray(state.phoneVisited)) state.phoneVisited = [];
  return {
    rejection: state.phoneMarks.includes("m9"),
    followup: new Set(PHONE_MESSAGES.filter(m => state.phoneMarks.includes(m.id) && ["9/17","9/19","9/24"].includes(m.date)).map(m=>m.date)).size,
    visited: PHONE_DATES.filter(d=>state.phoneVisited.includes(d)).length
  };
}

function makePhoneElement(tag, cls, content) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (content !== undefined) el.textContent = content;
  return el;
}
function phoneButton(label, cls, callback) {
  const el = makePhoneElement("button", cls, label);
  el.type = "button";
  el.addEventListener("click", callback);
  return el;
}

function initPhoneUI() {
  if (phoneDialog) return;
  const style = document.createElement("style");
  style.textContent = `
    #phone-investigation { color:#f0f3f6; background:#142333; border:1px solid #577269; border-radius:24px; padding:0; width:min(940px,96vw); max-width:none; max-height:94dvh; overflow:auto; box-shadow:0 22px 70px #0009; font:inherit; }
    #phone-investigation::backdrop {background:#080f1be8; backdrop-filter:blur(6px);}
    #phone-investigation * {box-sizing:border-box;}
    #phone-investigation button {font:inherit; cursor:pointer; color:inherit;}
    #phone-investigation button:focus-visible {outline:3px solid #e3cba0; outline-offset:2px;}
    #phone-investigation button:disabled {opacity:.45;cursor:not-allowed;}
    .ph-head {display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 22px;border-bottom:1px solid #324654;}
    .ph-head h2 {font-size:1.2rem;margin:4px 0;}
    .ph-kicker {font-size:.72rem;color:#a8dfce;letter-spacing:.15em;}
    .ph-layout {display:grid; grid-template-columns:minmax(0,380px) minmax(0,1fr); gap:26px; padding:22px; align-items:start;}
    .ph-device {background:#0a111b;border:6px solid #090f16;border-radius:34px;box-shadow:0 0 0 1px #66818a,0 15px 35px #0007;overflow:hidden;min-width:0;}
    .ph-notch {width:78px;height:12px;background:#02060b;border-radius:0 0 9px 9px;margin:0 auto;}
    .ph-contact {padding:12px 16px;background:#172a3a;border-bottom:1px solid #2e4751;display:flex;gap:12px;align-items:center;}
    .ph-avatar {width:38px;height:38px;border-radius:50%;background:#53646b;display:grid;place-items:center;color:white;}
    .ph-contact small {display:block;color:#bacacc;font-size:.75rem;}
    .ph-dates {display:flex;gap:6px;overflow-x:auto;padding:10px;background:#172535;}
    .ph-date {white-space:nowrap;background:#203342;border:1px solid #435b66;border-radius:8px;padding:7px 10px;font-size:.78rem!important;}
    .ph-date[aria-pressed=true] {background:#a8dfce;color:#132b27!important;border-color:#a8dfce;}
    .ph-chat {height:clamp(215px,43vh,405px);overflow-y:auto;background:radial-gradient(ellipse at 15% 0%,#233e43,#101b28 70%);padding:14px;display:flex;flex-direction:column;gap:12px;}
    .ph-day {color:#a2b6bf;text-align:center;font-size:.75rem;margin:2px 0 6px;}
    .ph-message {display:flex;flex-direction:column;align-items:flex-start;gap:4px;}
    .ph-message.mine {align-items:flex-end;}
    .ph-sender {font-size:.72rem;color:#b8c9d2;}
    .ph-bubble {max-width:88%;border:1px solid #486071;background:#293b4b;text-align:left;border-radius:16px 16px 16px 4px;padding:10px 12px;line-height:1.6;overflow-wrap:anywhere;}
    .ph-message.mine .ph-bubble {background:#36665f;border-color:#568d80;border-radius:16px 16px 4px 16px;}
    .ph-bubble[aria-pressed=true] {outline:2px solid #e3cba0;outline-offset:1px;}
    .ph-time {font-size:.72rem;color:#d0dce0;display:block;margin-top:5px;}
    .ph-homebar {height:5px;width:88px;border-radius:8px;background:#6f7b84;margin:9px auto;}
    .ph-side {min-width:0;display:grid;gap:12px;}
    .ph-panel {background:#1b2d3c;border:1px solid #344c56;border-radius:14px;padding:15px;}
    .ph-panel h3 {margin:0 0 10px;font-size:1rem;color:#a8dfce;}
    .ph-panel p {font-size:.88rem;line-height:1.65;margin:6px 0;}
    .ph-marked {max-height:180px;overflow:auto;font-size:.82rem;display:grid;gap:7px;}
    .ph-note {border-left:2px solid #e3cba0;padding:5px 9px;}
    .ph-action {border-radius:10px;padding:12px;background:#a8dfce!important;color:#142d28!important; border:0;font-weight:bold!important;}
    .ph-secondary {background:transparent;border:1px solid #526976;border-radius:9px;padding:9px 12px;}
    .ph-status {color:#e3cba0;font-size:.86rem;}
    @media(max-width:700px){.ph-layout{grid-template-columns:1fr;gap:14px;padding:12px;}.ph-device{max-width:420px;width:100%;margin:auto;}.ph-head{padding:12px;}.ph-chat{height:255px;}.ph-marked{max-height:110px;}}
  `;
  document.head.appendChild(style);
  phoneDialog = makePhoneElement("dialog");
  phoneDialog.id = "phone-investigation";
  phoneDialog.setAttribute("aria-labelledby","phone-heading");
  phoneDialog.addEventListener("cancel",e=>{e.preventDefault();});
  document.body.appendChild(phoneDialog);
}

function renderPhone() {
  initPhoneUI();
  if (!state.phoneVisited.includes(phoneDay)) state.phoneVisited.push(phoneDay);
  const progress = getPhoneProgress();
  const ready = progress.visited === PHONE_DATES.length && progress.rejection && progress.followup >= 2;
  const priorScroll = phoneDialog.querySelector(".ph-chat")?.scrollTop || 0;
  const focusedId = document.activeElement?.dataset?.messageId;
  phoneDialog.replaceChildren();
  const head=makePhoneElement("div","ph-head");
  const title=makePhoneElement("div");
  title.append(makePhoneElement("div","ph-kicker","CASE B-017 / FILE 01–02"));
  const h=makePhoneElement("h2",null,"手機訊息調查"); h.id="phone-heading";title.append(h);
  head.append(title,phoneButton("儲存並返回主選單","ph-secondary",()=>{saveGame();closePhone();returnHome();}));
  const layout=makePhoneElement("div","ph-layout");
  const device=makePhoneElement("div","ph-device");
  device.append(makePhoneElement("div","ph-notch"));
  const contact=makePhoneElement("div","ph-contact");
  const contactInfo=makePhoneElement("div");
  contactInfo.append(makePhoneElement("strong",null,"周承佑"),makePhoneElement("small",null,"林予安的手機 · 虛構對話紀錄"));
  contact.append(makePhoneElement("span","ph-avatar","周"),contactInfo);
  const tabs=makePhoneElement("div","ph-dates");tabs.setAttribute("aria-label","訊息日期");
  for(const date of PHONE_DATES){
    const b=phoneButton(date,"ph-date",()=>{phoneDay=date;renderPhone();phoneDialog.querySelector(".ph-chat").scrollTop=0;phoneDialog.querySelector('.ph-date[aria-pressed="true"]').focus();});
    b.setAttribute("aria-pressed",String(date===phoneDay));tabs.append(b);
  }
  const chat=makePhoneElement("div","ph-chat");chat.append(makePhoneElement("div","ph-day",phoneDay));
  for(const msg of PHONE_MESSAGES.filter(m=>m.date===phoneDay)){
    const row=makePhoneElement("div","ph-message"+(msg.sender==="林予安"?" mine":""));
    row.append(makePhoneElement("span","ph-sender",msg.sender));
    const marked=state.phoneMarks.includes(msg.id);
    const bubble=phoneButton(msg.text,"ph-bubble",()=>{
      state.phoneMarks=marked?state.phoneMarks.filter(id=>id!==msg.id):[...state.phoneMarks,msg.id];
      renderPhone();
    });
    bubble.dataset.messageId=msg.id;
    bubble.setAttribute("aria-pressed",String(marked));
    bubble.append(makePhoneElement("span","ph-time",msg.time+(marked?" · 已標記":" · 點擊標記")));
    row.append(bubble);chat.append(row);
  }
  device.append(contact,tabs,chat,makePhoneElement("div","ph-homebar"));
  const side=makePhoneElement("div","ph-side");
  const mission=makePhoneElement("div","ph-panel");
  mission.append(makePhoneElement("h3",null,"01 / 調查任務"),
    makePhoneElement("p",null,"閱讀各日期的訊息，點擊你認為重要的對話。標記不是定罪，而是保存可比對的資料。"),
    makePhoneElement("p","ph-status",(progress.visited===PHONE_DATES.length?"✓ ":"○ ")+"已查看日期："+progress.visited+"/"+PHONE_DATES.length),
    makePhoneElement("p","ph-status",(progress.rejection?"✓ ":"○ ")+"找出明確要求停止聯絡的訊息"),
    makePhoneElement("p","ph-status",(progress.followup>=2?"✓ ":"○ ")+"標記拒絕後至少兩個日期的聯絡："+Math.min(progress.followup,2)+"/2"));
  const notes=makePhoneElement("div","ph-panel");notes.append(makePhoneElement("h3",null,"02 / 已標記的線索"));
  const list=makePhoneElement("div","ph-marked");
  for(const msg of PHONE_MESSAGES.filter(m=>state.phoneMarks.includes(m.id))) list.append(makePhoneElement("div","ph-note",msg.date+" "+msg.time+"｜"+msg.sender+"："+msg.text));
  if(!list.children.length) list.append(makePhoneElement("p",null,"目前沒有標記。"));
  notes.append(list);
  const hint=makePhoneElement("div","ph-panel");hint.append(makePhoneElement("h3",null,"03 / 調查提示"),makePhoneElement("p",null,ready?"已找到拒絕紀錄和多日聯絡。可以確認這些訊息存在，但法律判斷仍需其他資料。":"先辨識雙方何時表達不同意願，再比對那之後的聯絡。"));
  const submit=phoneButton("保存證據並繼續劇情","ph-action",()=>{
    if(!ready)return;
    collectEvidence("messages");collectEvidence("rejection");closePhone();showScene("first_analysis");
  });submit.disabled=!ready;
  side.append(mission,notes,hint,submit);
  layout.append(device,side);phoneDialog.append(head,layout);
  chat.scrollTop=priorScroll;
  if(focusedId) phoneDialog.querySelector('[data-message-id="'+focusedId+'"]')?.focus({preventScroll:true});
}
function openPhone() {
  stopTyping();DOM.nextBtn.hidden=true;DOM.choices.replaceChildren();
  getPhoneProgress();
  phoneDay=PHONE_DATES.includes(state.phoneDay)?state.phoneDay:PHONE_DATES[0];
  renderPhone();
  if(!phoneDialog.open)phoneDialog.showModal();
}
function closePhone() {
  if(phoneDialog?.open)phoneDialog.close();
}


// V5.2 校園探索：虛構校園，資料為事件摘要，而非即時定位。
const CAMPUS_BACKGROUNDS = {"campus_cafeteria.svg": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201280%20720%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a9c9d3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f1dfb9%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22grass%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%238ba579%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23536f55%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221280%22%20height%3D%22470%22%20fill%3D%22%23d8cdb8%22%20%2F%3E%3Cpath%20d%3D%22M0%20470%20H1280%20V720%20H0Z%22%20fill%3D%22%23aaa28e%22%2F%3E%3Crect%20x%3D%2280%22%20y%3D%2290%22%20width%3D%22180%22%20height%3D%22240%22%20fill%3D%22%23789d9d%22%20%2F%3E%3Crect%20x%3D%2288%22%20y%3D%2298%22%20width%3D%22164%22%20height%3D%22224%22%20fill%3D%22%23bfd3c0%22%20%2F%3E%3Cpath%20d%3D%22M170%2098%20V322%22%20stroke%3D%22%23789d9d%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%22300%22%20y%3D%2290%22%20width%3D%22180%22%20height%3D%22240%22%20fill%3D%22%23789d9d%22%20%2F%3E%3Crect%20x%3D%22308%22%20y%3D%2298%22%20width%3D%22164%22%20height%3D%22224%22%20fill%3D%22%23bfd3c0%22%20%2F%3E%3Cpath%20d%3D%22M390%2098%20V322%22%20stroke%3D%22%23789d9d%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%22520%22%20y%3D%2290%22%20width%3D%22180%22%20height%3D%22240%22%20fill%3D%22%23789d9d%22%20%2F%3E%3Crect%20x%3D%22528%22%20y%3D%2298%22%20width%3D%22164%22%20height%3D%22224%22%20fill%3D%22%23bfd3c0%22%20%2F%3E%3Cpath%20d%3D%22M610%2098%20V322%22%20stroke%3D%22%23789d9d%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%22740%22%20y%3D%2290%22%20width%3D%22180%22%20height%3D%22240%22%20fill%3D%22%23789d9d%22%20%2F%3E%3Crect%20x%3D%22748%22%20y%3D%2298%22%20width%3D%22164%22%20height%3D%22224%22%20fill%3D%22%23bfd3c0%22%20%2F%3E%3Cpath%20d%3D%22M830%2098%20V322%22%20stroke%3D%22%23789d9d%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%2290%22%20width%3D%22180%22%20height%3D%22240%22%20fill%3D%22%23789d9d%22%20%2F%3E%3Crect%20x%3D%22968%22%20y%3D%2298%22%20width%3D%22164%22%20height%3D%22224%22%20fill%3D%22%23bfd3c0%22%20%2F%3E%3Cpath%20d%3D%22M1050%2098%20V322%22%20stroke%3D%22%23789d9d%22%20stroke-width%3D%225%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221280%22%20height%3D%2242%22%20fill%3D%22%23827c6e%22%20%2F%3E%3Cg%3E%3Cpath%20d%3D%22M120%20470%20L110%20570%20M350%20470%20L360%20570%22%20stroke%3D%22%23515d56%22%20stroke-width%3D%229%22%2F%3E%3Cpath%20d%3D%22M100%20470%20H370%20L390%20512%20H80%20Z%22%20fill%3D%22%23b89d77%22%2F%3E%3Crect%20x%3D%22108%22%20y%3D%22518%22%20width%3D%22254%22%20height%3D%2216%22%20fill%3D%22%237d8e80%22%2F%3E%3C%2Fg%3E%3Cg%3E%3Cpath%20d%3D%22M520%20470%20L510%20570%20M750%20470%20L760%20570%22%20stroke%3D%22%23515d56%22%20stroke-width%3D%229%22%2F%3E%3Cpath%20d%3D%22M500%20470%20H770%20L790%20512%20H480%20Z%22%20fill%3D%22%23b89d77%22%2F%3E%3Crect%20x%3D%22508%22%20y%3D%22518%22%20width%3D%22254%22%20height%3D%2216%22%20fill%3D%22%237d8e80%22%2F%3E%3C%2Fg%3E%3Cg%3E%3Cpath%20d%3D%22M920%20470%20L910%20570%20M1150%20470%20L1160%20570%22%20stroke%3D%22%23515d56%22%20stroke-width%3D%229%22%2F%3E%3Cpath%20d%3D%22M900%20470%20H1170%20L1190%20512%20H880%20Z%22%20fill%3D%22%23b89d77%22%2F%3E%3Crect%20x%3D%22908%22%20y%3D%22518%22%20width%3D%22254%22%20height%3D%2216%22%20fill%3D%22%237d8e80%22%2F%3E%3C%2Fg%3E%3Cg%3E%3Cpath%20d%3D%22M270%20610%20L260%20710%20M500%20610%20L510%20710%22%20stroke%3D%22%23515d56%22%20stroke-width%3D%229%22%2F%3E%3Cpath%20d%3D%22M250%20610%20H520%20L540%20652%20H230%20Z%22%20fill%3D%22%23b89d77%22%2F%3E%3Crect%20x%3D%22258%22%20y%3D%22658%22%20width%3D%22254%22%20height%3D%2216%22%20fill%3D%22%237d8e80%22%2F%3E%3C%2Fg%3E%3Cg%3E%3Cpath%20d%3D%22M780%20610%20L770%20710%20M1010%20610%20L1020%20710%22%20stroke%3D%22%23515d56%22%20stroke-width%3D%229%22%2F%3E%3Cpath%20d%3D%22M760%20610%20H1030%20L1050%20652%20H740%20Z%22%20fill%3D%22%23b89d77%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22658%22%20width%3D%22254%22%20height%3D%2216%22%20fill%3D%22%237d8e80%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "campus_library.svg": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201280%20720%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a9c9d3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f1dfb9%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22grass%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%238ba579%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23536f55%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221280%22%20height%3D%22720%22%20fill%3D%22url%28%23sky%29%22%2F%3E%3Cpath%20d%3D%22M0%20440%20Q220%20400%20490%20450%20T1280%20430%20V720%20H0Z%22%20fill%3D%22url%28%23grass%29%22%2F%3E%3Cpath%20d%3D%22M130%20720%20L470%20415%20H810%20L1150%20720%22%20fill%3D%22%23d5c8aa%22%2F%3E%3Crect%20x%3D%22185%22%20y%3D%22190%22%20width%3D%22910%22%20height%3D%22270%22%20fill%3D%22%23d6d7cf%22%20%2F%3E%3Crect%20x%3D%22165%22%20y%3D%22172%22%20width%3D%22950%22%20height%3D%2224%22%20fill%3D%22%237c989f%22%20%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22575%22%20y%3D%22350%22%20width%3D%22130%22%20height%3D%22110%22%20fill%3D%22%23344c56%22%20%2F%3E%3Crect%20x%3D%22585%22%20y%3D%22360%22%20width%3D%22110%22%20height%3D%22100%22%20fill%3D%22%238ba8ad%22%20%2F%3E%3Crect%20x%3D%22470%22%20y%3D%22192%22%20width%3D%22340%22%20height%3D%2237%22%20rx%3D%223%22%20fill%3D%22%23f3e9d2%22%2F%3E%3Ctext%20x%3D%22640%22%20y%3D%22219%22%20text-anchor%3D%22middle%22%20font-size%3D%2223%22%20fill%3D%22%23324c4a%22%20font-family%3D%22sans-serif%22%3E%E5%9C%96%E6%9B%B8%E9%A4%A8%3C%2Ftext%3E%3Cg%20transform%3D%22translate%2890%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%281180%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "campus_academic.svg": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201280%20720%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a9c9d3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f1dfb9%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22grass%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%238ba579%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23536f55%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221280%22%20height%3D%22720%22%20fill%3D%22url%28%23sky%29%22%2F%3E%3Cpath%20d%3D%22M0%20440%20Q220%20400%20490%20450%20T1280%20430%20V720%20H0Z%22%20fill%3D%22url%28%23grass%29%22%2F%3E%3Cpath%20d%3D%22M130%20720%20L470%20415%20H810%20L1150%20720%22%20fill%3D%22%23d5c8aa%22%2F%3E%3Crect%20x%3D%22185%22%20y%3D%22190%22%20width%3D%22910%22%20height%3D%22270%22%20fill%3D%22%23d1bca1%22%20%2F%3E%3Crect%20x%3D%22165%22%20y%3D%22172%22%20width%3D%22950%22%20height%3D%2224%22%20fill%3D%22%23aa8d73%22%20%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22575%22%20y%3D%22350%22%20width%3D%22130%22%20height%3D%22110%22%20fill%3D%22%23344c56%22%20%2F%3E%3Crect%20x%3D%22585%22%20y%3D%22360%22%20width%3D%22110%22%20height%3D%22100%22%20fill%3D%22%238ba8ad%22%20%2F%3E%3Crect%20x%3D%22470%22%20y%3D%22192%22%20width%3D%22340%22%20height%3D%2237%22%20rx%3D%223%22%20fill%3D%22%23f3e9d2%22%2F%3E%3Ctext%20x%3D%22640%22%20y%3D%22219%22%20text-anchor%3D%22middle%22%20font-size%3D%2223%22%20fill%3D%22%23324c4a%22%20font-family%3D%22sans-serif%22%3E%E6%95%99%E5%AD%B8%E5%A4%A7%E6%A8%93%3C%2Ftext%3E%3Cg%20transform%3D%22translate%2890%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%281180%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "campus_courtyard.svg": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201280%20720%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a9c9d3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f1dfb9%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22grass%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%238ba579%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23536f55%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221280%22%20height%3D%22720%22%20fill%3D%22url%28%23sky%29%22%2F%3E%3Cpath%20d%3D%22M0%20440%20Q220%20400%20490%20450%20T1280%20430%20V720%20H0Z%22%20fill%3D%22url%28%23grass%29%22%2F%3E%3Cpath%20d%3D%22M380%20720%20L560%20420%20H720%20L900%20720Z%22%20fill%3D%22%23d8ccb5%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22465%22%20rx%3D%22225%22%20ry%3D%2265%22%20fill%3D%22%23b6b9a6%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22453%22%20rx%3D%22200%22%20ry%3D%2246%22%20fill%3D%22%2383b5b5%22%2F%3E%3Cpath%20d%3D%22M640%20452%20Q565%20300%20640%20310%20Q715%20300%20640%20452%22%20stroke%3D%22%23d9efea%22%20stroke-width%3D%227%22%20fill%3D%22none%22%2F%3E%3Cg%20transform%3D%22translate%28160%20470%29%20scale%281.3%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28330%20470%29%20scale%281.3%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28950%20470%29%20scale%281.3%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%281120%20470%29%20scale%281.3%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Crect%20x%3D%22180%22%20y%3D%22510%22%20width%3D%22170%22%20height%3D%2218%22%20fill%3D%22%238f7152%22%20%2F%3E%3Crect%20x%3D%22930%22%20y%3D%22510%22%20width%3D%22170%22%20height%3D%2218%22%20fill%3D%22%238f7152%22%20%2F%3E%3C%2Fsvg%3E", "campus_sports.svg": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201280%20720%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a9c9d3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f1dfb9%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22grass%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%238ba579%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23536f55%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221280%22%20height%3D%22720%22%20fill%3D%22url%28%23sky%29%22%2F%3E%3Cpath%20d%3D%22M0%20440%20Q220%20400%20490%20450%20T1280%20430%20V720%20H0Z%22%20fill%3D%22url%28%23grass%29%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22555%22%20rx%3D%22590%22%20ry%3D%22185%22%20fill%3D%22%23af7360%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22555%22%20rx%3D%22400%22%20ry%3D%22116%22%20fill%3D%22%2382a76d%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22555%22%20rx%3D%22560%22%20ry%3D%22172%22%20stroke%3D%22%23f0d9ba%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22555%22%20rx%3D%22526%22%20ry%3D%22160%22%20stroke%3D%22%23f0d9ba%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22555%22%20rx%3D%22492%22%20ry%3D%22148%22%20stroke%3D%22%23f0d9ba%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22640%22%20cy%3D%22555%22%20rx%3D%22458%22%20ry%3D%22136%22%20stroke%3D%22%23f0d9ba%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M640%20450V665%20M430%20480H850V620H430Z%22%20stroke%3D%22%23dce7c9%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3Cg%20transform%3D%22translate%2890%20410%29%20scale%280.8%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28270%20410%29%20scale%280.8%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%281010%20410%29%20scale%280.8%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%281190%20410%29%20scale%280.8%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E", "campus_dorm.svg": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201280%20720%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a9c9d3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f1dfb9%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22grass%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%238ba579%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23536f55%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221280%22%20height%3D%22720%22%20fill%3D%22%2326374c%22%2F%3E%3Ccircle%20cx%3D%221090%22%20cy%3D%22100%22%20r%3D%2243%22%20fill%3D%22%23dcd3aa%22%2F%3E%3Cpath%20d%3D%22M0%20470H1280V720H0Z%22%20fill%3D%22%2343594d%22%2F%3E%3Cpath%20d%3D%22M130%20720%20L470%20415%20H810%20L1150%20720%22%20fill%3D%22%23d5c8aa%22%2F%3E%3Crect%20x%3D%22185%22%20y%3D%22190%22%20width%3D%22910%22%20height%3D%22270%22%20fill%3D%22%236c7885%22%20%2F%3E%3Crect%20x%3D%22165%22%20y%3D%22172%22%20width%3D%22950%22%20height%3D%2224%22%20fill%3D%22%23465469%22%20%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22575%22%20y%3D%22350%22%20width%3D%22130%22%20height%3D%22110%22%20fill%3D%22%23344c56%22%20%2F%3E%3Crect%20x%3D%22585%22%20y%3D%22360%22%20width%3D%22110%22%20height%3D%22100%22%20fill%3D%22%238ba8ad%22%20%2F%3E%3Crect%20x%3D%22470%22%20y%3D%22192%22%20width%3D%22340%22%20height%3D%2237%22%20rx%3D%223%22%20fill%3D%22%23f3e9d2%22%2F%3E%3Ctext%20x%3D%22640%22%20y%3D%22219%22%20text-anchor%3D%22middle%22%20font-size%3D%2223%22%20fill%3D%22%23324c4a%22%20font-family%3D%22sans-serif%22%3E%E5%AD%B8%E7%94%9F%E5%AE%BF%E8%88%8D%3C%2Ftext%3E%3Cg%20transform%3D%22translate%2890%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%281180%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Crect%20x%3D%22234%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3Crect%20x%3D%22339%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3Crect%20x%3D%22444%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3Crect%20x%3D%22549%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3Crect%20x%3D%22654%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3Crect%20x%3D%22759%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3Crect%20x%3D%22864%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3Crect%20x%3D%22969%22%20y%3D%22235%22%20width%3D%2254%22%20height%3D%2246%22%20fill%3D%22%23e0ca95%22%20%2F%3E%3C%2Fsvg%3E", "campus_admin.svg": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201280%20720%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sky%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a9c9d3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f1dfb9%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22grass%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%238ba579%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23536f55%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221280%22%20height%3D%22720%22%20fill%3D%22url%28%23sky%29%22%2F%3E%3Cpath%20d%3D%22M0%20440%20Q220%20400%20490%20450%20T1280%20430%20V720%20H0Z%22%20fill%3D%22url%28%23grass%29%22%2F%3E%3Cpath%20d%3D%22M130%20720%20L470%20415%20H810%20L1150%20720%22%20fill%3D%22%23d5c8aa%22%2F%3E%3Crect%20x%3D%22185%22%20y%3D%22190%22%20width%3D%22910%22%20height%3D%22270%22%20fill%3D%22%23bfcbbd%22%20%2F%3E%3Crect%20x%3D%22165%22%20y%3D%22172%22%20width%3D%22950%22%20height%3D%2224%22%20fill%3D%22%23768d7e%22%20%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22230%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22235%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20235V290%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22225%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22230%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M261%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22330%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22335%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M366%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22435%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22440%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M471%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22540%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22545%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M576%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22645%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M681%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22750%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22755%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M786%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22855%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22860%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M891%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22960%22%20y%3D%22330%22%20width%3D%2272%22%20height%3D%2265%22%20fill%3D%22%2363858b%22%20%2F%3E%3Crect%20x%3D%22965%22%20y%3D%22335%22%20width%3D%2262%22%20height%3D%2255%22%20fill%3D%22%23b1c6c5%22%20%2F%3E%3Cpath%20d%3D%22M996%20335V390%22%20stroke%3D%22%2363858b%22%20stroke-width%3D%223%22%2F%3E%3Crect%20x%3D%22575%22%20y%3D%22350%22%20width%3D%22130%22%20height%3D%22110%22%20fill%3D%22%23344c56%22%20%2F%3E%3Crect%20x%3D%22585%22%20y%3D%22360%22%20width%3D%22110%22%20height%3D%22100%22%20fill%3D%22%238ba8ad%22%20%2F%3E%3Crect%20x%3D%22470%22%20y%3D%22192%22%20width%3D%22340%22%20height%3D%2237%22%20rx%3D%223%22%20fill%3D%22%23f3e9d2%22%2F%3E%3Ctext%20x%3D%22640%22%20y%3D%22219%22%20text-anchor%3D%22middle%22%20font-size%3D%2223%22%20fill%3D%22%23324c4a%22%20font-family%3D%22sans-serif%22%3E%E8%A1%8C%E6%94%BF%E5%A4%A7%E6%A8%93%E3%83%BB%E6%A0%A1%E5%AE%89%E4%B8%AD%E5%BF%83%3C%2Ftext%3E%3Cg%20transform%3D%22translate%2890%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%281180%20510%29%20scale%281.4%29%22%3E%3Cpath%20d%3D%22M0%200%20L-10%20-108%20L12%20-108%20L9%200%22%20fill%3D%22%23665d45%22%2F%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-110%22%20rx%3D%2278%22%20ry%3D%2268%22%20fill%3D%22%2354765a%22%2F%3E%3Cellipse%20cx%3D%22-35%22%20cy%3D%22-136%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%237da275%22%2F%3E%3Cellipse%20cx%3D%2239%22%20cy%3D%22-117%22%20rx%3D%2251%22%20ry%3D%2246%22%20fill%3D%22%23689267%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E"};
function enterCampusLocation(id){closeCampus();showScene("visit_"+id);}
const CAMPUS_RECORDS = [
 {id:"cafeteria",name:"學生餐廳",date:"9/17",time:"12:10",x:218,y:305,person:"both",source:"林予安、目擊者陳述",detail:"兩人表示在餐廳看見周承佑；目擊者未看到他進入餐廳的過程。",limit:"相遇陳述不能直接證明尾隨。"},
 {id:"library",name:"圖書館",date:"9/18",time:"15:30",x:205,y:122,person:"both",source:"林予安陳述",detail:"林予安表示在圖書館附近看見周承佑，懷疑對方跟來。",limit:"進館順序尚未確認，後續可能有新資料。"},
 {id:"academic",name:"教學大樓",date:"9/20",time:"17:20",x:575,y:109,person:"both",source:"林予安陳述",detail:"林予安離開教學區時表示看見周承佑。",limit:"雙方可能有正常校園動線重疊。"},
 {id:"courtyard",name:"中央中庭",date:"9/21",time:"16:20",x:386,y:255,person:"both",source:"林予安初步陳述",detail:"她表示看見周承佑拿手機朝向自己。",limit:"是否實際拍攝、拍攝內容均尚未確認。"},
 {id:"sports",name:"操場",date:"9/22",time:"18:00",x:172,y:490,person:"uncertain",source:"林予安陳述",detail:"林予安表示看到疑似周承佑的身影。",limit:"遠處人物身分及是否尾隨均待確認。"},
 {id:"dorm",name:"學生宿舍",date:"9/24",time:"21:08",x:653,y:399,person:"p",source:"手機紀錄、林予安陳述",detail:"在宿舍收到後續訊息。",limit:"沒有資料顯示周承佑當時在宿舍。"},
 {id:"admin",name:"行政大樓／校安中心",date:"9/25",time:"09:00",x:620,y:249,person:"p",source:"案件委託紀錄",detail:"校安中心建立案件B-017，開始整理資料。",limit:"校方初步受理不等於司法認定。"}
];
let campusDialog=null;
let campusDate="all";
let campusMode="both";
let campusFocus="";
const mapNS="http://www.w3.org/2000/svg";
function mapEl(tag,attrs={},parent){
 const e=document.createElementNS(mapNS,tag);
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
 if(parent)parent.append(e);return e;
}
function campusProgress(){
 if(!Array.isArray(state.campusSeen))state.campusSeen=[];
 return CAMPUS_RECORDS.filter(r=>state.campusSeen.includes(r.id)).length;
}
function closeCampus(){if(campusDialog?.open)campusDialog.close();}
function initCampus(){
 if(campusDialog)return;
 const style=document.createElement("style");
 style.textContent=`
 #campus-investigation{background:#142333;color:#eef5ed;border:1px solid #54736c;border-radius:22px;padding:0;width:min(1190px,97vw);max-width:none;max-height:94dvh;overflow:auto;font:inherit;box-shadow:0 24px 70px #0009}
 #campus-investigation::backdrop{background:#080f1be8;backdrop-filter:blur(6px)}
 #campus-investigation button{font:inherit;cursor:pointer;color:inherit}
 #campus-investigation button:disabled{opacity:.45;cursor:not-allowed}
 #campus-investigation button:focus-visible,#campus-investigation svg [role=button]:focus-visible{outline:3px solid #e3cba0;outline-offset:2px}
 .cp-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid #324654}
 .cp-head h2{margin:4px 0;font-size:1.2rem}.cp-kicker{color:#a8dfce;font-size:.72rem;letter-spacing:.14em}
 .cp-layout{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(250px,1fr);gap:16px;padding:16px}
 .cp-mapbox{min-width:0}.cp-mapbox svg{width:100%;height:auto;display:block;border-radius:14px;background:#dbe7c7}
 .cp-filters{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 9px}.cp-btn{background:#263b48;border:1px solid #506b72;border-radius:8px;padding:7px 10px;font-size:.8rem!important}
 .cp-btn[aria-pressed=true]{background:#a8dfce;color:#142d28!important}
 .cp-legend{display:flex;flex-wrap:wrap;gap:12px;font-size:.76rem;color:#c3d3d7;padding:8px 0}
 .cp-side{display:grid;gap:10px;align-content:start}.cp-panel{background:#1b2d3c;border:1px solid #344c56;border-radius:13px;padding:13px}
 .cp-panel h3{margin:0 0 8px;color:#a8dfce;font-size:1rem}.cp-panel p{margin:5px 0;line-height:1.65;font-size:.86rem}
 .cp-list{display:grid;grid-template-columns:1fr 1fr;gap:6px}.cp-list button{text-align:left}
 .cp-action{background:#a8dfce!important;color:#142d28!important;border:0;border-radius:10px;padding:12px;font-weight:bold!important}
 .cp-note{color:#e3cba0}.cp-hit{cursor:pointer}.cp-hit:hover .cp-pin,.cp-hit:focus .cp-pin{stroke:#fff;stroke-width:4}
 @media(max-width:760px){.cp-layout{grid-template-columns:1fr;padding:10px}.cp-head{padding:10px}.cp-head h2{font-size:1rem}.cp-panel{padding:10px}}
 `;
 document.head.append(style);
 campusDialog=makePhoneElement("dialog");campusDialog.id="campus-investigation";campusDialog.setAttribute("aria-labelledby","cp-title");
 campusDialog.addEventListener("cancel",e=>e.preventDefault());document.body.append(campusDialog);
}
function drawCampus(){
 const svg=mapEl("svg",{viewBox:"0 0 800 590",role:"group","aria-label":"青禾大學虛構校園導覽地圖"});
 const rect=(x,y,w,h,fill,r=0,stroke="none",parent=svg)=>mapEl("rect",{x,y,width:w,height:h,rx:r,fill,stroke},parent);
 const line=(d,stroke,width=1,extra={},parent=svg)=>mapEl("path",{d,stroke,"stroke-width":width,fill:"none","stroke-linecap":"round","stroke-linejoin":"round",...extra},parent);
 const label=(x,y,t,size=12,fill="#31483d",parent=svg)=>{const e=mapEl("text",{x,y,"font-size":size,fill,"text-anchor":"middle","font-weight":"600"},parent);e.textContent=t;return e;};
 const circle=(x,y,r,fill,parent=svg)=>mapEl("circle",{cx:x,cy:y,r,fill},parent);
 rect(0,0,800,590,"#dce8cc",15);
 rect(20,26,760,535,"#c9dcaf",24,"#9eb797");
 // 外圍道路、校園主幹道、步行小徑。
 for(const d of ["M30 565 H770","M53 36 V565","M748 36 V565","M55 194 H748","M55 358 H748","M388 38 V560","M318 358 V560"]){line(d,"#b3b8a2",25);line(d,"#f2e9d5",20);}
 for(const d of ["M120 194 V356","M290 194 V226 H388","M490 194 V358","M570 358 V510 H748","M388 510 H570"]){line(d,"#e6ddc3",11);}
 // 草坪、花圃與中央廣場
 rect(95,44,235,125,"#bfd3a2",20);rect(455,44,245,125,"#c6d8ae",20);
 rect(318,213,145,123,"#a9ca94",20);circle(386,255,47,"#e8deca");circle(386,255,34,"#9db9b8");circle(386,255,27,"#79b4bd");circle(386,255,8,"#e0e9d7");
 for(let i=0;i<6;i++){const a=i*Math.PI/3;circle(386+53*Math.cos(a),255+53*Math.sin(a),6,"#d3a3a0");}
 // 操場細節
 rect(83,390,220,148,"#ad705c",68,"#945744");
 for(let i=0;i<4;i++)rect(90+i*5,397+i*5,206-i*10,134-i*10,"none",63-i*5,"#f3d7ba");
 rect(116,424,154,80,"#81ac6e",37);
 line("M193 424 V504 M130 438 H256 V490 H130 Z","#e5edce",1.5);circle(193,464,11,"none");mapEl("circle",{cx:193,cy:464,r:11,fill:"none",stroke:"#e5edce"},svg);
 // 校舍以立體屋頂、側牆、入口與窗戶繪製
 function building(x,y,w,h,roof,wall,name){
   const g=mapEl("g",{},svg);rect(x+6,y+9,w,h,"#84967d",5,"none",g);
   rect(x,y+11,w,h,wall,4,"#829086",g);rect(x,y,w,h-9,roof,4,"#728779",g);
   rect(x+8,y+8,w-16,h-25,"none",2,"#ffffff88",g);
   for(let i=0;i<Math.max(3,Math.floor(w/23));i++)rect(x+9+i*(w-18)/Math.max(3,Math.floor(w/23)),y+h-9,13,9,"#879b9d",1,"none",g);
   rect(x+w/2-12,y+h-11,24,20,"#596f76",2,"none",g);
   label(x+w/2,y+24,name,13,"#263d3b",g);
 }
 building(118,67,172,83,"#9fb6c0","#d7ddd7","圖書館");
 building(470,55,211,94,"#c7ad91","#e8dcc7","教學大樓");
 building(117,251,190,83,"#d4b98c","#eadbc1","學生餐廳");
 building(530,210,174,72,"#b7c4ba","#e5e5d5","行政大樓");
 building(597,376,118,69,"#b7a9c4","#e2d7e6","學生宿舍");
 building(597,465,118,58,"#c7b6c7","#e6dbe6","宿舍 B 棟");
 building(422,410,106,72,"#b4bfaa","#dfe4d4","活動中心");
 // 自行車架、長椅、花園和樹蔭
 for(let i=0;i<9;i++){rect(119+i*15,164,12,5,"#7d9692",2);circle(122+i*15,169,3,"#4f6a66");}
 for(const [x,y] of [[335,223],[438,223],[335,310],[438,310],[490,328],[111,365],[558,155]]){rect(x-15,y,30,6,"#977a55",2);rect(x-12,y+6,3,4,"#5e6b55");rect(x+9,y+6,3,4,"#5e6b55");}
 let seed=17;const rnd=()=>{seed=(seed*48271)%2147483647;return seed/2147483647;};
 const trees=[];
 for(let i=0;i<19;i++){trees.push([79+i*35,35],[79+i*35,550]);}
 for(let i=0;i<13;i++){trees.push([30,65+i*38],[770,65+i*38]);}
 for(const p of [[98,80],[98,140],[317,75],[317,142],[455,155],[702,65],[702,152],[90,222],[90,312],[312,270],[472,235],[470,302],[514,378],[545,441],[550,522],[341,420],[342,480],[105,377],[287,380],[711,325],[680,535]])trees.push(p);
 for(const [x,y] of trees){const r=8+rnd()*6;circle(x+3,y+4,r,"#8ba18a");circle(x,y,r,"#648f5c");circle(x-3,y-3,r*.7,"#8fb778");}
 // 校園門牌與指北針
 rect(332,539,112,18,"#dae3c9",3);label(388,552,"青禾大學・正門",11);
 line("M730 55 L730 29","#425d4b",2);mapEl("path",{d:"M730 24 L724 37 L730 34 L736 37 Z",fill:"#425d4b"},svg);label(730,20,"N",11);
 label(400,17,"QINGHE UNIVERSITY  ·  CAMPUS GUIDE",11);
 // 各地點是可點擊的 SVG 群組；點位只呈現現有陳述，不虛構連續追蹤路徑。
 for(const r of CAMPUS_RECORDS){
   const dateMatch=campusDate==="all"||campusDate===r.date;
   const modeMatch=campusMode!=="r"||r.person==="both"||r.person==="uncertain";
   const active=dateMatch&&modeMatch;
   const g=mapEl("g",{class:"cp-hit",role:"button",tabindex:"0","aria-label":r.name+" "+r.date,"data-campus-id":r.id,opacity:active?1:.27},svg);
   const boxes={library:[115,64,178,103],academic:[467,52,217,110],cafeteria:[114,248,196,103],courtyard:[318,207,145,131],sports:[79,387,228,155],dorm:[590,370,130,160],admin:[527,207,180,96]};
   const z=boxes[r.id];rect(...z,"transparent",8,"none",g);
   const seen=state.campusSeen.includes(r.id), selected=campusFocus===r.id;
   const pin=mapEl("circle",{cx:r.x,cy:r.y,r:selected?14:11,fill:seen?"#397f70":"#335f7d",stroke:"#fff","stroke-width":selected?4:2,class:"cp-pin"},g);
   label(r.x,r.y+4,seen?"✓":"!",13,"white",g);
   if(active){
     if(campusMode!=="r")circle(r.x-17,r.y-13,5,"#2778d8",g);
     if(campusMode!=="p"&&r.person!=="p")circle(r.x+17,r.y-13,5,r.person==="uncertain"?"#9576af":"#d99131",g);
   }
   const click=()=>{enterCampusLocation(r.id);};
   g.addEventListener("click",click);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();click();}});
 }
 return svg;
}
function renderCampus(){
 initCampus();const count=campusProgress();campusDialog.replaceChildren();
 const head=makePhoneElement("div","cp-head"),title=makePhoneElement("div"),h=makePhoneElement("h2",null,"青禾大學｜校園探索");h.id="cp-title";
 title.append(makePhoneElement("div","cp-kicker","CASE B-017 / CHAPTER 02"),h);
 head.append(title,phoneButton("儲存並返回主選單","cp-btn",()=>{saveGame();closeCampus();returnHome();}));
 const layout=makePhoneElement("div","cp-layout"),mapbox=makePhoneElement("div","cp-mapbox");
 const dates=makePhoneElement("div","cp-filters");
 for(const d of ["all",...CAMPUS_RECORDS.map(r=>r.date)]){
 const b=phoneButton(d==="all"?"全部日期":d,"cp-btn",()=>{campusDate=d;renderCampus();});b.setAttribute("aria-pressed",String(campusDate===d));dates.append(b);}
 const modes=makePhoneElement("div","cp-filters");
 for(const [mode,n] of [["both","雙方紀錄"],["p","林予安"],["r","周承佑"]]){
 const b=phoneButton(n,"cp-btn",()=>{campusMode=mode;renderCampus();});b.setAttribute("aria-pressed",String(campusMode===mode));modes.append(b);}
 mapbox.append(dates,modes,drawCampus(),makePhoneElement("div","cp-legend","🔵 林予安紀錄　🟠 周承佑相關陳述　🟣 身分未確認　✓ 已探索"));
 mapbox.append(makePhoneElement("div","cp-legend","依日期呈現事件位置；未取得連續移動資料，不將不同日期的點連成已證實的路線。"));
 const side=makePhoneElement("div","cp-side"),mission=makePhoneElement("div","cp-panel");
 mission.append(makePhoneElement("h3",null,"調查任務 "+count+"/7"),makePhoneElement("p",null,"點擊建築進入場景，閱讀訪談及線索；完成後返回地圖。探索全部地點才能保存紀錄。"));
 const info=makePhoneElement("div","cp-panel"),r=CAMPUS_RECORDS.find(x=>x.id===campusFocus);
 if(r)info.append(makePhoneElement("h3",null,r.name),makePhoneElement("p",null,r.date+" "+r.time+"｜"+r.source),makePhoneElement("p",null,r.detail),makePhoneElement("p","cp-note",r.limit));
 else info.append(makePhoneElement("h3",null,"選擇地點"),makePhoneElement("p",null,"點擊校舍即可進入該地點的背景與角色對話。"));
 const list=makePhoneElement("div","cp-list");
 CAMPUS_RECORDS.forEach(r=>list.append(phoneButton((state.campusSeen.includes(r.id)?"✓ ":"")+r.name,"cp-btn",()=>{enterCampusLocation(r.id);})));
 const submit=phoneButton("保存校園紀錄並繼續","cp-action",()=>{if(campusProgress()!==7)return;collectEvidence("campus_records");closeCampus();showScene("witness_scene");});submit.disabled=count!==7;
 side.append(mission,info,list,submit);layout.append(mapbox,side);campusDialog.append(head,layout);
}
function openCampus(){
 stopTyping();DOM.nextBtn.hidden=true;DOM.choices.replaceChildren();campusProgress();campusDate="all";campusMode="both";campusFocus="";renderCampus();if(!campusDialog.open)campusDialog.showModal();
}


init();


/* =========================================
   END OF SCRIPT.JS
========================================= */

// V5: 結局僅評估學習與支持，不判定犯罪。
function evaluateReport(report) {
  const accurate = Object.values(state.classifications).filter(x => x && x.correct).length;
  if (report === "guilty" || report === "dismiss" || accurate < 6) return showScene("ending_review");
  if (state.evidence.includes("delayed_record") && !state.support && !state.evidence.includes("preservation")) return showScene("ending_delayed");
  if (report === "balanced" && accurate === 8 && state.support && state.evidence.includes("cctv")) return showScene("ending_good");
  showScene("ending_incomplete");
}
