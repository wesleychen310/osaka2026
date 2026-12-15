# Exam PA｜Muse 版（SOA 考試英文註解版）

建立：2026-12-14。取代同日移除的舊 `learning/actex-pa/` 研讀稿，內容重新製作，不沿用舊進度。

- 網址：https://wesleychen310.github.io/osaka2026/learning/pa/ （深連結 `?s=1.1`／`?s=1.2`／`?s=1.3`／`?s=1.4`／`?s=1.5`／`?s=2.1`）
- 架構：依總 README。GitHub 只放公開 shell（`index.html`、`reader.css`、`reader.js`、`manifest.json`、本 README），**無講義正文**；講義 HTML 在 Google Drive owner-only 資料夾 `PA/PA_SOA_lectures`（Folder ID `1yAPGnyFam-Bkj1nRagXpiP2hmpaifU5b`），瀏覽器經 Google OAuth（沿用 atpa-modules 的 client 與 `drive.readonly` 模式、共用 session token 與 `/osaka2026/private-auth-hint.js`）以 `files.get?alt=media` 抓取。
- 講義是完整 standalone HTML（自帶 CSS、內嵌圖），shell 以 Blob URL 載入 iframe 原樣呈現，不解析或改寫正文；shell 只負責章節選單、深連結、回入口、載入／錯誤／重試／切換帳號。

## 內容（File ID 見 manifest.json）

| 節 | 主題 | Drive 檔名 | bytes |
|---|---|---|---|
| 1.1 | Basic Terminology | PA-1-1-SOA-exam-English-semantic-chunks-20261214.html | 165,316 |
| 1.2 | The Model Building Process | PA-1-2-SOA-exam-English-semantic-chunks-20261214.html | 283,092 |
| 1.3 | The Bias-Variance Trade-off | PA-1-3-SOA-exam-English-semantic-chunks-20261214.html | 250,780 |
| 1.4 | Feature Generation and Selection | PA-1-4-SOA-exam-English-semantic-chunks-20261214.html | 211,464 |
| 1.5 | Review Problems | PA-1-5-SOA-exam-English-semantic-chunks-20261214.html | 213,632 |
| 2.1 | Univariate Data Exploration | PA-2-1-SOA-exam-English-semantic-chunks-20261216.html | 1,014,372 |

權限：資料夾與六檔均 owner-only（shared=false，上傳後讀回確認，大小與本機一致）。

## 維護

- 新增章節：HTML 上傳同一 Drive 資料夾，`manifest.json` 加一列，更新 `reader.js` 內 manifest 的 `?v=` 與 `index.html` 的 CSS/JS `?v=`。
- 覆寫既有 Drive 講義：先在同層 `_backup` 備份，保留原 File ID、名稱、父資料夾與權限（總 README 第 6 節）。
- GitHub 寫入前取得最新 SHA。

## QA 與狀態

- 2026-12-14：JS 語法與 manifest JSON 檢查通過；本機 mock Drive 回應驗證深連結 `?s=1.3` 載入正確講義、章節切換至 1.4、403 時顯示錯誤與重試。本機無瀏覽器，390／768px 未做像素量測；shell 為 flex＋wrap 工具列與全寬 iframe，講義本身已是手機友善 standalone。
- 狀態：SHELL＋CONTENT；UI-QA 僅邏輯 mock，**PRIVATE-E2E 與實機版面待使用者 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。

- 2026-12-14：首頁與 shell 明確標示「Muse 版」；GPT 製作的講義另在 `learning/pa-gpt/` 與 Drive `PA/PA_GPT_lectures`，兩區選單、manifest／設定與 Drive 資料夾完全分開。本區網址、Drive 資料夾與講義本體未搬動、未修改。

- 2026-12-14：補做 1.1 Basic Terminology（基本術語）新版講義並上站。manifest `20261214-2`，1.1 排第一，選單順序 1.1／1.2／1.3／1.4，未帶 `?s=` 時預設改為 1.1；`reader.js` manifest `?v=20261214-2`、`index.html` CSS/JS `?v=20261214-3`。Drive 新檔上傳後讀回：text/html、228,984 bytes、MD5 與本機一致、shared=false、權限僅 owner；既有 1.2／1.3／1.4 講義本體未修改，GPT 版未動。QA：manifest JSON 解析、順序與 id 唯一、reader.js 語法、`?v=` 一致與本機 mock（`?s=1.1`、預設 1.1、切換）檢查。狀態仍為 SHELL＋CONTENT，**PRIVATE-E2E 與實機版面待使用者 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。Rollback：revert 本次 GitHub commit 即回復 1.2／1.3／1.4 manifest 與舊 `?v=`（預設回 1.2）；Drive 1.1 檔可留存或移至垃圾桶，不影響其他講義。

- 2026-12-15：補上 1.5 Review Problems（章末複習）原創章末複習講義並上站。manifest `20261215-1`，1.5 排最後，選單順序 1.1／1.2／1.3／1.4／1.5，深連結 `?s=1.5`，未帶 `?s=` 時預設仍為 1.1；`reader.js` manifest `?v=20261215-1`、`index.html` CSS/JS `?v=20261215-1`。Drive 新檔上傳後讀回：text/html、250,115 bytes、MD5 與本機一致、shared=false、權限僅 owner；既有 1.1／1.2／1.3／1.4 講義本體與 MD5 未修改，GPT 版未動。QA：manifest JSON 解析、順序與 id 唯一、reader.js 語法、`?v=` 一致與本機 mock（`?s=1.5`、預設 1.1、切換）檢查。狀態仍為 SHELL＋CONTENT，**PRIVATE-E2E 與實機版面待使用者 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。Rollback：revert 本次 GitHub commit 即回復 1.1／1.2／1.3／1.4 manifest 與舊 `?v=`；Drive 1.5 檔可留存或移至垃圾桶，不影響其他講義。

- 2026-12-15：1.1／1.2／1.3／1.4／1.5 五節稽核修正後重新上站。manifest `20261215-2`（五檔 bytes 更新、File ID／順序／深連結不變，未帶 `?s=` 預設仍為 1.1）；`reader.js` manifest `?v=20261215-2`、`index.html` CSS/JS `?v=20261215-2`。覆寫前 Drive 同層 `_backup` 已備份五檔（檔名含 `20261215-0107_before-audit-fix`，大小／MD5 與舊檔一致）；以 files update 保留原 File ID、名稱、父資料夾與權限，讀回五檔大小／MD5 與本機一致、shared=false、權限僅 owner。GPT 版未動。QA：五檔 HTML parse、EN=ZH、details 預設關閉、外部資源 0、`.en` 均有 `.sent` 切塊、code blocks 存在且無硬編暫存圖路徑、viewport／overflow CSS 靜態檢查；本機無無頭瀏覽器，未做像素量測。狀態仍為 SHELL＋CONTENT，**PRIVATE-E2E 與實機版面待使用者 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。Rollback：Drive 五檔以 `_backup` 的 `20261215-0107_before-audit-fix` 版覆寫回原 File ID，並 revert 本次 GitHub commit 回復舊 manifest bytes 與 `?v=`。

- 2026-12-15：1.3 改為英文版（正常英文段落、無切塊縮排、無整段中文翻譯，只留重要語塊粗體＋括號簡短繁中註解）；其他節仍舊版雙語切塊。manifest `20261215-3`，File ID／順序／深連結不變，1.3 bytes 更新為 250,780；`reader.js` 與 `index.html` `?v=20261215-3`。覆寫前 Drive 同層 `_backup` 備份舊 1.3（檔名含 `20261215-1200_before-english-only`，大小／MD5 與舊檔一致）；更新後讀回大小／MD5 與本機一致、shared=false、owner-only。GPT 版未動。狀態仍為 SHELL＋CONTENT，**PRIVATE-E2E 與實機版面待 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。Rollback：以 `_backup` 舊版覆寫回原 File ID，並 revert 本次 GitHub commit。

- 2026-12-15：1.1／1.2／1.4／1.5 亦改為英文註解版（正常英文段落、無切塊縮排、無整段中文翻譯，只留重要語塊粗體＋括號簡短繁中註解）；連同先前已上線的 1.3，**五份皆為英文註解版**。manifest `20261215-4`，File ID／名稱／順序／深連結不變，未帶 `?s=` 預設仍為 1.1，bytes 更新為 1.1 165,316／1.2 283,092／1.3 250,780／1.4 211,464／1.5 213,632；`reader.js` 與 `index.html` `?v=20261215-4`，shell 與學習首頁 Muse 卡同步改標英文註解版。覆寫前 Drive 同層 `_backup` 備份舊 1.1／1.2／1.4／1.5（檔名含 `20261215-1236_before-english-only`，大小／MD5 與舊檔一致）；以 files update 保留原 File ID、名稱、父資料夾與權限，讀回四檔大小／MD5 與本機一致、shared=false、owner-only，1.3 未再修改。GPT 版未動。QA：manifest JSON 解析、順序與 id 唯一、reader.js 語法、`?v=` 一致與本機 mock 深連結 `?s=1.1`／`?s=1.2`／`?s=1.4`／`?s=1.5` 檢查；公開 repo 無講義正文。狀態仍為 SHELL＋CONTENT，**PRIVATE-E2E 與實機版面待 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。Rollback：以 `_backup` 的 `20261215-1236_before-english-only` 四檔覆寫回原 File ID，並 revert 本次 GitHub commit。

- 2026-12-16：新增 2.1 Univariate Data Exploration（單變量資料探索）原創英文註解版講義並上站。manifest `20261216-1`，2.1 排最後，選單順序 1.1／1.2／1.3／1.4／1.5／2.1，深連結 `?s=2.1`，未帶 `?s=` 時預設仍為 1.1；`reader.js` manifest `?v=20261216-1`、`index.html` CSS/JS `?v=20261216-1`。Drive 新檔上傳後讀回：text/html、1,014,372 bytes、MD5 與本機一致、shared=false、權限僅 owner；既有 1.1／1.2／1.3／1.4／1.5 講義本體與 MD5 未修改，GPT 版未動。QA：manifest JSON 解析、順序與 id 唯一、reader.js 語法、`?v=` 一致與本機 mock（`?s=2.1` 請求 2.1 檔案且標題正確、預設 1.1）檢查；公開 repo 無講義正文。狀態仍為 SHELL＋CONTENT，**PRIVATE-E2E 與實機版面待使用者 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。Rollback：revert 本次 GitHub commit 即回復 1.1／1.2／1.3／1.4／1.5 manifest 與舊 `?v=`；Drive 2.1 檔可留存或移至垃圾桶，不影響其他講義。
