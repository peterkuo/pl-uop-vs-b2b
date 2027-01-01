# pl-uop-vs-b2b 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `pl-uop-vs-b2b` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 為波蘭工作者與工程師提供 100% 本機離線、零上傳的「受僱契約 UoP vs 自僱接案 B2B（JDG）」實領對比工具，涵蓋 2025–2026 年 ZUS 分級、Składka zdrowotna、30× ZUS 上限與 Ryczałt／Liniowy／Skala 三種稅制一次橫向對齊。

### 🏛️ 不可動憲法原則
- 屬於 `(A)` 類波蘭地區限定 App（`data-region="PL"`），必須具備 `LAW_META`、跨年度預警黃條 `#lawWarning`（仍開放試算）及免責三要素雙錨點。
- 金額一律以整數分（grosze，1 PLN = 100 gr）12 個月計算，維持淨額＋稅費＝總額零尾差守恆。
- Beta 期採雙語 `[en, pl]`，轉正式版前必補全 18 語系 UI 與 `PERSONA-QA`。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-27`：「真人比評審團更貴。減少真人的介入」— 新 App 出廠前於 AI 內部完成硬防線全綠 ⇄ 獨立唯讀評審團 2.1（≥ 90 分且零 P0/P1）閉環。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-27`｜**2026 年波蘭 ZUS 與健康保險新制口徑**｜2026 年最低薪資為 4,806 zł，且最低 Składka zdrowotna（Skala/Liniowy）回歸 100% 最低薪資之 9%（432.54 zł/月），不再沿用 2025 年 75% 暫行基準；Liniowy 健康保險扣抵上限升為 14,100 zł/年；Ryczałt 依 Q4 2025 平均薪資 9,228.64 zł 計算三級距（498.35 / 830.58 / 1,495.04 zł/月）。
- `2026-12-27`｜**月差額與表列一致性**｜`annualDiffGr / 12` 與 `b2b.monthlyNet - uop.monthlyNet` 在四捨五入至 1 grosz 時偶有 0.01 zł 差異（如 690.41 vs 690.42）。本專案統一以「表列月淨額差」作為所有月差額顯示口徑，確保看板與明細表加總目視 100% 一致。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-27`｜**12 個月逐月模擬 + 整數 grosze**｜UoP 的 30× ZUS 上限（2026 年 282,600 zł）與 120,000 zł PIT 32% 門檻皆為年度累計觸發，單月靜態公式會在高薪情境失真；採 12 個月累計模擬可同時精準回報觸發月份。
- `2026-12-27`｜**手機 2 分頁 + `Results` 自動隱藏 `#mobileStickyBar`**｜輸入頁頂部保留精簡即時戰報條避免盲調參數；切入 `Comparison` 結果頁時自動隱藏戰報條，避免與 `#verdictBanner` 重複並消滅無效跳轉按鈕。

### 踩坑與解法（防重踩）
- `2026-12-27`｜**`stability-smoke` `SCROLL_UNDER_TOP_STICKY` 警告與 `390px` 表格截字**｜手機 `.mobile-sticky-bar` 改為靜態排列（免遮擋下方按鈕）；`@media (max-width: 559px)` 將表格縮緊並把 5 欄矩陣之年淨額收併為 `Net / mo` 副標（`12m: ... zł`），實現 `390×844` 零橫向截斷。
- `2026-12-27`｜**`@media print` `[hidden]` 覆蓋問題**｜R105 `[hidden]` 限縮在 `@media screen`（R161）後，具有 `display: flex` 的 `.law-warning[hidden]` 在列印態會顯露；於 `@media print` 加回 `[hidden]:not(.panel) { display: none !important; }` 徹底根除。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- `2026-12-27`｜不做 Mały ZUS Plus 手動計算精靈｜涉及前一年收入與 36/60 個月累計期別，對多數受僱轉 B2B 對比用戶屬於低頻邊緣規則，維持 Duży / Preferencyjny / Ulga na start 三段最清晰的 80/20 模型。

## 📥 第四層：近期討論收件區（待壓縮）

- `2027-01-01`｜**A 軌 `calculator-kit` 同位取代（`v003`）踩坑備忘**｜
  1. **常數月薪 12 個月 DAG 壓縮**：`descriptor.json` 上限 `maxNodes: 500, maxDagDepth: 32`。改採平行月節點（以 `(m-1)*mGross` 取代跨月串行）＋ `round.clamp` 夾限＋ `agg.sum` 併項，並以 `logic.if(nePos, baz, 0)` 攔截「`uopPit0=true` 且 `uopPpk=true` 且 `nonExemptGross=0` 時誤耗 50% KUP 年度額度」邊界，最終壓在 `477` 節點、深度 `≤ 31` 且 1,300 組三方對拍零未決差異。
  2. **`privacy-share-leak`（R276）與匿名 `#fragment` 分享**：當既有 App 依 R053 保留 `#shareBtn` 匿名參數連結時，`descriptor.json` 須誠實宣告 `privacy.share: "allowlist"` 與白名單欄位（禁用 `share: "none"`）。
  3. **負淨額 `-0.5` grosz 捨入差異**：極端低薪＋Duży ZUS 使 `b2bAnnualNet < 0` 且餘 `-6` grosz 時，舊版 JS `Math.round(-0.5)` 朝 `+∞` 捨入，新版 `calculator-kit` `HALF_UP` 對稱遠離零（更符合一般會計四捨五入），屬 `0.01 zł` 改善。
  4. **整合 `origin/main` 驚險攔截**：`origin/main` 提前推入 `dfa57f8`（`#helpShareApp` 內含被禁用的 `window.prompt()`）與 `a173aee`（`v002`），rebase 合併並進版 `v003`，同時改用 toast 安全複製 fallback 通過 `stability-lint --strict` 0/0。
  5. **`LAW-SPEC.md` `reviewDue` 差異留痕**：`LAW-SPEC.md` 寫 `2027-01-15`，既有 `calc.js`／`verify.mjs` 為 `2027-01-01`；換代不自動順延，維持 `2027-01-01` 待跨年法規覆核。
