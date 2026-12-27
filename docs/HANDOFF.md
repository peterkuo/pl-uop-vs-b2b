# pl-uop-vs-b2b 接手紀錄

## 施工前查核與適用條件

- **建置日期**：2026-12-27（第三期全自動批次產線首建 `v001 · Beta`）
- **地區分類**：**(A) 類硬法規／硬格式地區限定** · ISO 3166-1 alpha-2：`data-region="PL"`（Poland）
- **語系政策**：依 `webapp-kit/languages.md` `(A)` 類 Beta 期豁免採雙語 `[en, pl]`，首選不支援自動回退 `en`；`#language` 收進「？」頂端（R127），`tools/directory-names.json` 已填齊全部 18 語系顯示名稱。轉正式版前須補齊 18 語系 UI 與 `PERSONA-QA`。
- **法規元資料**：`calc.js` 匯出 `LAW_META = { region: 'PL', taxYear: '2025-2026', effectiveFrom: '2026-01-01', reviewDue: '2027-01-01', authority: 'Ministerstwo Finansów, ZUS, GUS (Polska)', officialUrl: 'https://www.podatki.gov.pl/' }`。過 `reviewDue` 顯示低調黃色警示條 `#lawWarning`，維持開放試算。
- **導流與分享（R110 / R053）**：`#moreApps` 僅置於「？」底部；`#shareBtn[data-role="share"]` 置於主結果區並以 `#fragment` 編碼匿名試算參數（零個資）。

## 預覽與發布狀態

- **目前版號**：`v001`（畫面顯示 `v001 · Beta by TaiOne`，`version.js` 為 `const RELEASE = 'v001';`）
- **歷史版本**：首發 `v001 · Beta`，`history/index.json` 為 `[]`，`tools/blocked-versions.json` 為 `[]`。
- **GitHub 發布狀態**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 directory-queue**（開發對話已依 R162/R181 完成本機乾淨提交與 Local 清單登記，未執行 `gh repo create` 或 `git push`）。

## 評審團 2.1 驗收結果（2026-12-27）

- **第 1 輪**：85 / 100（發現手機 `390×844` 表格截字、`#mobileStickyBar` 重複戰報、同屏 `0.01 zł` 口徑差、列印 `[hidden]` 覆蓋與桌機右欄內捲）。
- **第 2 輪最終評分**：**94 / 100**（**0 P0 / 0 P1 / 0 P2**，底線燈號 R105 / R110 / R099 / R053 / R127 / R130 / R170 / R203 全數 **Pass**）。

## 已測項目與結果

- `node tools/prepare-preview.mjs`：PASS（產出 `v001` 與同步 `offline.html`）
- `node --test tools/verify.mjs`：21/21 PASS（含 `[en, pl]` 回退、`LAW_META`、`Date.UTC` 跨年度測試、整數 grosze 守恆、2025/2026 邊界、share hash round-trip、18 語 `directory-names.json`、`offline.html` 白名單、SW 隔離）
- `node ../webapp-kit/tools/stability-lint.mjs . --strict`：PASS（**0 error(s), 0 warn(s)**）
- `node ../webapp-kit/tools/stability-smoke.mjs pl-uop-vs-b2b`：PASS（**8/8 gates, 0 warn(s)**）
- 無頭 Edge CDP 實測：
  - `1280×800` 桌機：`<header>` 44px、`shRatio` 1.05、右欄 `rightColScrollOverflow: false`、兩表格 `overflow: false`
  - `390×844` 手機：`Parameters` 分頁 `shRatio` 1.24、`Comparison` 分頁 `shRatio` 1.46、`<header>` 44px、`scrollWidth === 390`、兩表格 `overflow: false`

## 18 語系一句話自然簡介草稿（R040，供 `webApps` 公開清單收錄）

- **en**: Compare Polish UoP employment vs B2B sole-trader net take-home pay with 2025–2026 ZUS and tax regimes (Poland).
- **zh-TW**: 比較波蘭受僱契約 UoP 與自僱 B2B（Ryczałt／線性稅／累進稅）2025–2026 ZUS 與實領淨額（適用波蘭）。
- **zh-CN**: 比较波兰受雇合同 UoP 与自雇 B2B（包税／线性税／累进税）2025–2026 ZUS 与实领净额（适用波兰）。
- **ja**: ポーランドの雇用契約（UoP）と個人事業（B2B）の 2025–2026 年 ZUS・税金・手取り額を比較（ポーランド向け）。
- **ko**: 폴란드 근로계약(UoP)과 개인사업자(B2B)의 2025–2026 ZUS·세금 및 실수령액을 비교합니다(폴란드 전용).
- **es**: Compara el sueldo neto en Polonia entre contrato UoP y autónomo B2B con ZUS e impuestos 2025–2026 (Polonia).
- **pt**: Compare o salário líquido na Polônia entre contrato UoP e autônomo B2B com ZUS e impostos 2025–2026 (Polônia).
- **fr**: Comparez le salaire net en Pologne entre contrat UoP et indépendant B2B avec ZUS et impôts 2025–2026 (Pologne).
- **de**: Vergleichen Sie polnisches Nettoeinkommen zwischen UoP-Arbeitsvertrag und B2B-Gewerbe mit ZUS 2025–2026 (Polen).
- **it**: Confronta il netto in Polonia tra contratto UoP e partita IVA B2B con ZUS e imposte 2025–2026 (Polonia).
- **ru**: Сравните чистый доход в Польше по трудовому договору UoP и B2B (JDG) с учётом ZUS и налогов 2025–2026 (Польша).
- **tr**: Polonya’da UoP iş sözleşmesi ile B2B şahıs şirketi net gelirini 2025–2026 ZUS ve vergilerine göre karşılaştırın (Polonya).
- **ar**: قارن صافي الدخل في بولندا بين عقد العمل UoP والعمل الحر B2B مع اشتراكات ZUS والضرائب 2025–2026 (بولندا).
- **hi**: पोलैंड में 2025–2026 ZUS और कर नियमों के साथ UoP रोजगार बनाम B2B स्व-रोजगार शुद्ध आय की तुलना करें (पोलैंड)।
- **bn**: পোল্যান্ডে ২০২৫–২০২৬ ZUS ও কর নিয়ম অনুযায়ী UoP চাকরি বনাম B2B নিট আয় তুলনা করুন (পোল্যান্ড)।
- **id**: Bandingkan gaji bersih di Polandia antara kontrak UoP dan B2B dengan aturan ZUS serta pajak 2025–2026 (Polandia).
- **vi**: So sánh thu nhập ròng tại Ba Lan giữa hợp đồng UoP và hộ kinh doanh B2B theo ZUS và thuế 2025–2026 (Ba Lan).
- **th**: เปรียบเทียบรายได้สุทธิในโปแลนด์ระหว่างสัญญาจ้าง UoP กับอาชีพอิสระ B2B ตามเกณฑ์ ZUS และภาษีปี 2025–2026 (โปแลนด์)

## 本機開發指令

```powershell
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs . --strict
node ../webapp-kit/tools/stability-smoke.mjs pl-uop-vs-b2b
node tools/preview.mjs
```

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T16:18:19.334Z
- **GitHub 儲存庫**：https://github.com/peterkuo/pl-uop-vs-b2b（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/pl-uop-vs-b2b/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs pl-uop-vs-b2b --sync --queue` 投遞至 `webApps` 待合批收錄。
