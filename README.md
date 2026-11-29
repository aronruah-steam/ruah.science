# RUAH 物理與地球科學教學網站

以 GitHub Pages 託管的靜態教學入口網站。無須建置工具、套件安裝或伺服器。

## 專案結構

```text
ruah-science-teaching/
├── index.html
├── README.md
└── assets/
    ├── styles.css
    ├── config.js
    └── app.js
```

## 部署到 GitHub Pages

1. 將整個專案內的檔案上傳到 Repository 根目錄，保留 `assets` 資料夾。
2. 進入 Repository 的 **Settings → Pages**。
3. 在 **Build and deployment** 選擇 **Deploy from a branch**。
4. Branch 選擇 `main`，資料夾選 `/ (root)`，按 **Save**。
5. 等待 GitHub Pages 部署完成，從 Pages 設定頁提供的網址開啟網站。
6. 之後更新檔案並 commit 到 `main`，GitHub Pages 會自動重新發布。

## 更新八個教學系統的網址

編輯 `assets/config.js`，找到 `courses` 陣列，將對應項目的 `url: ""` 改為實際網址，例如：

```js
{ title: "高中基礎物理", category: "高中物理",
  icon: "⚛", description: "課程說明", url: "https://你的實際網址",
  order: 1 }
```

請保留有效的 `https://` 網址。未設定網址時，首頁會顯示「連結待設定」。

## 編輯公告與相關資訊

所有預設資料都在 `assets/config.js`：

- `courses`：課程名稱、分類、圖示、說明、網址、排序。
- `announcements`：日期、標題、內容、顯示狀態（`active: true/false`）。
- `resources`：名稱、說明、網址、圖示、分類。

新增資料時，複製同一類型的一筆物件，修改欄位即可。刪除時移除該物件。修改後 commit 到 GitHub。

## 選用 Google Sheets 作為資料來源

此功能是選配；不設定時，網站會使用 `assets/config.js` 的資料。

### 試算表欄位

建立一張工作表，第一列使用以下欄位名稱：

`type | title | category | icon | description | url | order | date | active`

`type` 只使用以下三種值：

- `course`：教學系統。使用 `title, category, icon, description, url, order`。
- `announcement`：公告。使用 `title, date, description, active`；公告內容放在 `description`。
- `resource`：相關資訊。使用 `title, category, icon, description, url`。

範例資料：

| type | title | category | icon | description | url | order | date | active |
|---|---|---|---|---|---|---:|---|---|
| course | 高中基礎物理 | 高中物理 | ⚛ | 基礎課程 | https://example.com/physics | 1 | | true |
| announcement | 網站公告 | | ▤ | 網站內容更新中 | | | 2026-11-29 | true |
| resource | NASA | 天文 | ✧ | 太空探索資訊 | https://www.nasa.gov/ | | | true |

請以真實網址取代範例網址。若使用 Google Sheets：

1. 在 Google Sheets 建立工作表並填入上述欄位。
2. 使用 Google Sheets 的「檔案 → 共用 → 發布到網路」功能，選擇該工作表並發布為 CSV（不同介面文字可能略有差異）。
3. 複製發布後的 CSV 網址。
4. 編輯 `assets/config.js`，將 `googleSheetsCsvUrl: ""` 改成 `googleSheetsCsvUrl: "你的CSV發布網址"`。
5. commit 並重新部署，檢查瀏覽器是否成功載入資料。

注意事項：

- 發布的試算表資料會公開給能取得網址的人，不可放學生個資、密碼或內部資料。
- 這是公開讀取資料，不是登入式管理後台。要編輯試算表仍需有 Google Sheets 編輯權限。
- 若 CSV 載入失敗，首頁會退回 `config.js` 的預設資料；請用瀏覽器開發者工具 Console 檢查錯誤。
- 當試算表提供某一類資料時，該類資料會以試算表內容為準；請將需要顯示的該類項目都放在表內。
- 此功能依賴公開 CSV 的可存取性與瀏覽器跨來源政策；若來源格式或權限設定不正確，請先使用 `config.js` 管理內容。

## 網站功能

- 深藍色物理與宇宙風格首頁。
- 八個預設教學入口，支援分類篩選與關鍵字搜尋。
- 消息公告與相關資訊連結。
- 桌面與手機響應式版面、手機導覽選單。
- 基本 HTML 安全處理，外部連結使用 `noopener noreferrer`。
- 不需安裝任何 JavaScript 套件。

## 圖片說明

首頁背景使用 Unsplash 的外部圖片網址，需要網路連線。若要自託管圖片，請將具有適當使用授權的圖片放入 `assets/`，並修改 `assets/styles.css` 的 `.hero` 背景網址。

## 驗收清單

- [ ] GitHub Pages 網址可以開啟。
- [ ] 首頁標題正確，背景圖可顯示。
- [ ] 八個課程卡片均出現。
- [ ] 分類篩選及搜尋正常。
- [ ] 已設定的課程網址可開啟；未設定的課程顯示「連結待設定」。
- [ ] 公告及相關資訊可顯示。
- [ ] 手機版導覽選單正常。
- [ ] 修改 `assets/config.js` 後，commit 可更新網站。
