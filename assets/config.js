/*
 * RUAH 網站設定
 * 1. 若有既有教材網址，填入對應課程的 url。
 * 2. 尚未有網址時，保留空字串，首頁會顯示「連結待設定」。
 * 3. 如要使用 Google Sheets，請先將試算表發布為 CSV，並把 CSV 網址填入
 *    googleSheetsCsvUrl。空白時會使用本檔內的預設資料。
 *
 * Google Sheets CSV 欄位格式與範例請參考 README.md。
 */
window.RUAH_CONFIG = {
  siteTitle: "RUAH物理與地球科學教學",
  // 可留空。只有發布為「任何人可檢視」的 CSV 才能供公開網站讀取。
  googleSheetsCsvUrl: "",
  courses: [
    { title: "高中基礎物理", category: "高中物理", icon: "⚛", description: "建立物理核心概念，探索力學、能量、波動與電磁現象。", url: "", order: 1 },
    { title: "高中物理學測複習", category: "複習", icon: "✦", description: "統整重要觀念與常見題型，協助考前複習與自我檢核。", url: "", order: 2 },
    { title: "高中選修物理", category: "高中物理", icon: "◉", description: "延伸高中物理知識，深化模型理解、推理與科學應用。", url: "", order: 3 },
    { title: "高中地球科學", category: "高中地科", icon: "🌍", description: "從地球內部、天氣氣候到宇宙，理解彼此連動的地球系統。", url: "", order: 4 },
    { title: "國中物理", category: "國中物理", icon: "〰", description: "以生活現象連結自然科學概念，培養觀察、推理與探究能力。", url: "", order: 5 },
    { title: "國中地球科學", category: "國中地科", icon: "🪐", description: "認識地球環境、天氣變化、地質現象與我們所處的宇宙。", url: "", order: 6 },
    { title: "國中物理會考複習", category: "複習", icon: "◎", description: "整理會考常見觀念與重點，協助建立解題策略與複習節奏。", url: "", order: 7 },
    { title: "國中地科會考複習", category: "複習", icon: "✧", description: "統整地球科學重點概念，連結圖表判讀、現象理解與應用。", url: "", order: 8 }
  ],
  announcements: [
    { date: "網站公告", title: "RUAH 教學入口網站建置中", content: "教學系統連結與公告內容將陸續更新，請以各教學系統的最新資訊為準。", active: true },
    { date: "課程資訊", title: "教學資源持續整理中", content: "本網站將逐步整合國中、高中物理與地球科學教材。", active: true }
  ],
  resources: [
    { title: "YouTube", description: "科學影片與教學影音資源", url: "https://www.youtube.com/", icon: "▶", category: "影音" },
    { title: "NASA", description: "太空探索與天文科學資訊", url: "https://www.nasa.gov/", icon: "✧", category: "天文" },
    { title: "中央氣象署地震測報中心", description: "地震資訊與地球科學資料", url: "https://scweb.cwa.gov.tw/", icon: "☁", category: "地球科學" }
  ]
};

window.ARON_API_URL = 'https://script.google.com/macros/s/AKfycbx0pmXxFKBcPbp2aDqp1LJkcmL0XxFbebTwV0THqzm7FJztRDv8z-1dGgaqG1FSVSu7/exec';
