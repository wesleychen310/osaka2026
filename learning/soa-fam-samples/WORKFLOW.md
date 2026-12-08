# SOA FAM 題庫建置與維護

## 更新來源

1. 從現行 [SOA FAM 考試準備頁](https://www.soa.org/education/exam-req/edu-exam-fam/study/) 開啟適用考綱，再循考綱的 Sample Questions 與 Solutions 連結下載四份 PDF。以封面、Versions 及 SHA-256 為準。
2. 四份檔案存於 Git checkout 外，保持 SOA 檔名。比較新舊頁面、題號、刪題、Key、替代解法與附註。既有題號及網址具有永久性，保留原精確字串。
3. 只有確認官方變更後才更新 `SOURCE_REVISIONS`、`EXCLUDED` 與版本。若精確來源或配對改變，腳本會報錯。持有前版匯入檔可作版本備份。

## 批次建置

需 Python、PyMuPDF、Pillow；瀏覽器測試另需 Playwright 與瀏覽器。從 `learning/soa-fam-samples/` 執行：

```bash
python tools/build.py --source /path/soa-pdfs --private-output /path/private-release
python tools/verify_source.py /path/soa-pdfs /path/private-release
python tools/offline.py /path/private-release
python tools/qa_browser.py --url http://localhost:8812/learning/soa-fam-samples/ \
  --pack /path/private-release/SOA-FAM-Import.json \
  --offline /path/private-release/SOA-FAM-Offline.html \
  --result /path/private-release/QA-chromium.json
```

先用 `--metadata-only` 檢查題號與 Key，再完成整批裁切。生成器用 PDF 文字層定位題目、官方解答、Key 及選項，用頁面影像擷取教材。像素驗證回到原 PDF 獨立重渲染，檢查每一裁圖及題目範圍內的原始像素覆蓋。所有裁圖以原題號和實體 PDF 頁碼列帳。來源有衝突時保留原版，將其記錄在私人 QA。

用 `--engine webkit` 重跑 WebKit。新的 LaTeX/MathML 必須逐式核對原圖再加入。只替換已驗證項目並保留舊版資料包、QA ledger 和各裁圖版本。所有瀏覽器 QA 須記載實際執行環境。

## 發布、驗證、Rollback

- 版本有變時同步更新 HTML CSS/JS 查詢版號、reader.js 與 sw.js 快取版號，私有資料匯入版本則與 catalog release 同步。
- 只提交 `learning/index.html`、`learning/README.md` 與本目錄內白名單的公開頁面、程式、schema、題號索引及說明文件。私人輸出、下載 PDF、瀏覽器截圖與含 Key 的 QA 不可進 Git。
- 以最新 main SHA 建立同一 commit，使用快轉更新分支。用正式 Pages 網址驗證學習首頁新卡片、目錄、題號路由、既有學習入口與資產版本。私有測試只在瀏覽器本機匯入檔案。
- 發布出現問題時，在 main 建立 revert commit，保持既有閱讀器路徑及內容。若需恢復上一版內容，隨 shell 版本恢復後重新匯入對應私人備份。Service Worker 只管自己的路徑和快取，回退公開程式不會清除 IndexedDB 教材。
- 原 Google Drive 若未參與更新，無需執行備份程序。日後若要修改既有 Drive 資料，先按學習網站 README 在同層 `_backup` 建立原始備份並驗證。
