# Exam PA｜GPT 版

建立：2026-12-14。使用者要求 GPT 製作的 PA 講義另開一區，與 Muse 版完全分開。

- 網址：https://wesleychen310.github.io/osaka2026/learning/pa-gpt/ （深連結 `?f=<檔名>`）
- Drive：owner-only `PA/PA_GPT_lectures`（Folder ID `1hTB2eADkvJy4ZkaymWa5_ie6YgKEtKM9`，shared=false，2026-12-14 讀回確認；建立時為空）。
- GitHub 只放公開 shell（`index.html`、`reader.css`、`reader.js`、本 README），**無講義正文、無 manifest**。OAuth 沿用既有 client、`drive.readonly`、共用 session token 與 `/osaka2026/private-auth-hint.js`。
- 登入後動態查詢該資料夾內未刪除的 `text/html`，依檔名自然排序（numeric），點選後以 `files.get?alt=media` 抓取、Blob URL iframe 原樣呈現自帶 CSS／圖，不解析改寫正文。

## 兩區對照

|  | Muse 版 | GPT 版 |
|---|---|---|
| URL | `learning/pa/` | `learning/pa-gpt/` |
| Drive | `PA/PA_SOA_lectures` | `PA/PA_GPT_lectures` |
| 清單 | `manifest.json`（1.2／1.3／1.4） | 登入後動態列出資料夾 HTML |
| 目前內容 | 1.2、1.3、1.4 | 空，待 GPT 講義入住 |

## 入住（日後只要做這一步）

把 GPT 做好的 standalone HTML 放進 Drive `PA/PA_GPT_lectures`，重新整理頁面即自動出現；不必改 GitHub、manifest 或程式。檔名即選單名稱，建議 `1.2-主題.html`。注意：只認資料夾直屬、未刪除、`text/html` 的檔案（子資料夾、PDF、Google Doc 不會列出）；講義若引用外部相對路徑圖片會失效，應做成 standalone（圖內嵌）。覆寫既有講義仍依總 README：先同層 `_backup` 備份、保留 File ID／權限——但 `_backup` 是子資料夾，不會被列出。

## QA 與狀態

- 2026-12-14：JS 語法檢查通過；本機 mock Drive 驗證空資料夾顯示「尚無 GPT 講義」與入住說明、兩份假 HTML 自然排序與切換、403 錯誤與重試（假資料只在本機，未上傳）。公開 shell 無講義正文。
- 狀態：**SHELL；CONTENT 空；PRIVATE-E2E 待使用者 iPhone Safari 真實 Google OAuth 驗收**，未標 COMPLETE。

## 2026-12-15｜GPT 版 1.1–1.5 改英文閱讀版

- 五份 Drive 講義移除整段繁中翻譯與 semantic-chunk 縮排切塊，英文還原正常段落；重要語塊保留／補充粗體與括號簡短繁中註解。原英文逐段驗證完整保留，中文獨有的實質條件與例子轉為簡潔英文補入，未默默刪除。
- 表、圖、公式、R code/output、考題與答案、字卡、TTS 與互動 widget 數量不變；字卡中文釋義保留，講義正文括號外中文 0。
- Drive 覆寫前同層 `_backup` 備份五份（檔名含 `20261215-before-english-only`）並驗 MD5，保留原 File ID／名稱／權限，更新後讀回 MD5 一致、shared=false。Rollback：以 `_backup` 對應舊版覆寫原檔。
- 狀態 **SHELL＋CONTENT**；JS 語法與 HTML parse 通過，PRIVATE-E2E 待 iPhone Safari 真實 OAuth，未標 COMPLETE。
