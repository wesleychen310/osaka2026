# Exam PA｜Muse 版（SOA 考試英文雙語講義）

建立：2026-12-14。取代同日移除的舊 `learning/actex-pa/` 研讀稿，內容重新製作，不沿用舊進度。

- 網址：https://wesleychen310.github.io/osaka2026/learning/pa/ （深連結 `?s=1.2`／`?s=1.3`／`?s=1.4`）
- 架構：依總 README。GitHub 只放公開 shell（`index.html`、`reader.css`、`reader.js`、`manifest.json`、本 README），**無講義正文**；講義 HTML 在 Google Drive owner-only 資料夾 `PA/PA_SOA_lectures`（Folder ID `1yAPGnyFam-Bkj1nRagXpiP2hmpaifU5b`），瀏覽器經 Google OAuth（沿用 atpa-modules 的 client 與 `drive.readonly` 模式、共用 session token 與 `/osaka2026/private-auth-hint.js`）以 `files.get?alt=media` 抓取。
- 講義是完整 standalone HTML（自帶 CSS、內嵌圖），shell 以 Blob URL 載入 iframe 原樣呈現，不解析或改寫正文；shell 只負責章節選單、深連結、回入口、載入／錯誤／重試／切換帳號。

## 內容（File ID 見 manifest.json）

| 節 | 主題 | Drive 檔名 | bytes |
|---|---|---|---|
| 1.2 | The Model Building Process | PA-1-2-SOA-exam-English-semantic-chunks-20261214.html | 452,424 |
| 1.3 | The Bias-Variance Trade-off | PA-1-3-SOA-exam-English-semantic-chunks-20261214.html | 376,816 |
| 1.4 | Feature Generation and Selection | PA-1-4-SOA-exam-English-semantic-chunks-20261214.html | 286,023 |

權限：資料夾與三檔均 owner-only（shared=false，上傳後讀回確認，大小與本機一致）。

## 維護

- 新增章節：HTML 上傳同一 Drive 資料夾，`manifest.json` 加一列，更新 `reader.js` 內 manifest 的 `?v=` 與 `index.html` 的 CSS/JS `?v=`。
- 覆寫既有 Drive 講義：先在同層 `_backup` 備份，保留原 File ID、名稱、父資料夾與權限（總 README 第 6 節）。
- GitHub 寫入前取得最新 SHA。

## QA 與狀態

- 2026-12-14：JS 語法與 manifest JSON 檢查通過；本機 mock Drive 回應驗證深連結 `?s=1.3` 載入正確講義、章節切換至 1.4、403 時顯示錯誤與重試。本機無瀏覽器，390／768px 未做像素量測；shell 為 flex＋wrap 工具列與全寬 iframe，講義本身已是手機友善 standalone。
- 狀態：SHELL＋CONTENT；UI-QA 僅邏輯 mock，**PRIVATE-E2E 與實機版面待使用者 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。

- 2026-12-14：首頁與 shell 明確標示「Muse 版」；GPT 製作的講義另在 `learning/pa-gpt/` 與 Drive `PA/PA_GPT_lectures`，兩區選單、manifest／設定與 Drive 資料夾完全分開。本區網址、Drive 資料夾與講義本體未搬動、未修改。
