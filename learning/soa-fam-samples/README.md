# SOA FAM 官方題庫

[正式入口](https://wesleychen310.github.io/osaka2026/learning/soa-fam-samples/) · [學習首頁](../) · [建置與維護](WORKFLOW.md) · [QA report](QA.md)

| 類別 | 有效題數 | Questions 封面 | Solutions 封面 |
|---|---:|---|---|
| FAM-S · Topics 1–6 | 103 | June 15, 2026 | July 17, 2026 |
| FAM-L · Topics 7–10 | 165 | August 18, 2026 | August 18, 2026 |

題號與 [2027 年 2 月 SOA FAM 考綱](https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-2-fam-syllabus.pdf) 所列官方資源逐題配對。短期題以 1–110 為母體，略過 SOA 標記刪除的 5、62、65、66、67、79、80。長期題沿用 AMLCR Chapters 1–7 的原題號，略過 3.10、3.17；已移除的 18.1–18.11 未列入官方新版正文。來源 SHA-256、頁數、日期與原始網址放在私人資料包。

## 閱讀與離線

1. 解壓縮私人資料包。在網站開啟「本機資料」，選取 `SOA-FAM-Import.json`。各瀏覽器匯入一次。
2. 每題使用固定連結，例如 [FAM-S Q6](https://wesleychen310.github.io/osaka2026/learning/soa-fam-samples/?part=s&q=6) 或 [FAM-L Q3.12](https://wesleychen310.github.io/osaka2026/learning/soa-fam-samples/?part=l&q=3.12)。依題號開啟原題與選項，按「展開官方解答」才顯示答案和推導。
3. 「放大原版」在裁圖容器內捲動。題幹與解答採 SOA PDF 無損裁圖，單行純文字選項可選字；放大時可看該選項原版。複雜公式、圖表、選項及註腳保留原始像素。未重排的公式和英文字仍以裁圖呈現。
4. 顯示「離線介面已就緒」後，同一瀏覽器可離線開題。另一種方式是用瀏覽器開啟資料包內的 `SOA-FAM-Offline.html`。iPhone 與 iPad 優先用匯入後的 Safari 網頁離線模式，因為「檔案」App 預覽對本機 HTML 的互動支援因系統版本而異。
5. 用「匯出備份」將 IndexedDB 內容存成可重新匯入的檔案。Safari 若清除網站資料或回收空間，可從備份恢復。

GitHub Pages 供應公開的頁面、題號索引與程式。題目、答案、原圖與私人清冊由使用者選取的檔案匯入 IndexedDB；Service Worker 只快取公開介面。無需 OAuth、外部數學 CDN 或 Google Drive 傳輸。使用私人資料包時請只在自己的瀏覽器或離線檔使用。

## 交付內容

私人資料包含匯入 JSON、獨立離線 HTML、四份正式來源 PDF、題號與網址 CSV、含 Key 的逐題 QA manifest 和相關測試結果。公開儲存庫包含 [schema](manifest.schema.json)、[批次產生器](tools/build.py)、[來源像素驗證](tools/verify_source.py)、[離線建置](tools/offline.py) 和 [瀏覽器測試](tools/qa_browser.py)。
