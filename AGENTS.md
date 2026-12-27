# pl-uop-vs-b2b 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 `../webapp-kit/AGENTS.md` 與 `../webapp-kit/NEW-APP-PLAYBOOK.md`。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。用繁體中文溝通。

## 本專案特有需求

- **地區與法規分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="PL"`（Poland）。
- **語系政策（R127 + Beta 期豁免）**：`Beta` 期介面採雙語 `[en, pl]`（瀏覽器首選不支援時自動回退 `en`），`#language` 收折於「？」彈窗頂端，`<header>` 維持單行 `≤ 56px`；摘除 `Beta` 轉正式版前必補齊全 18 語系 UI 與 `PERSONA-QA` 驗收。`tools/directory-names.json` 已填齊全部 18 語系公開顯示名稱。
- **法規與精度底線（R130 / R132）**：
  - 純邏輯檔 `calc.js` 導出標準 `LAW_META`（`region: 'PL'`、`taxYear: '2025-2026'`、`effectiveFrom: '2026-01-01'`、`reviewDue: '2027-01-01'`）。
  - 過 `reviewDue` 顯示 `#lawWarning` 低調黃色警示條，仍維持開放試算。
  - 所有金額採整數分（grosze，1 PLN = 100 gr）12 個月計算，維持零尾差守恆；時間比較採 `Date.UTC()`。
  - 結果區底部與「？」彈窗皆具備免責三要素（僅供本機試算參考／非正式法律或稅務意見／2025–2026 年波蘭主管機關來源）。
- **雙導流規則（R110 / R053）**：`#moreApps` 僅置於「？」彈窗底部；`#shareBtn[data-role="share"]` 置於主頁結果區並僅編碼匿名參數於 URL `#fragment`。
- **GH 單線發布原則**：本專案首發由「GH 發布員」統一執行遠端建倉、推送、啟用 Pages 與投遞 `directory-queue`，開發對話僅做乾淨本機提交與 Local `catalog.mjs` 登記。
