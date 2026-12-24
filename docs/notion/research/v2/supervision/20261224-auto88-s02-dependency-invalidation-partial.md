# AUTO-88 S02｜依賴失效補查（2026-12-24）

狀態 PARTIAL；canonical uswds:components/step-indicator；R1 候選補查，不占槽、不自驗。歷史來源 docs/notion/research/notion-deep-study-automation-run-88-2026-10-29.md；讀取基線 9d2a769ac186b297e2cb8feb0b8cb38d57202f4f。

2026-12-24 獨立取得 USWDS/GSA 官方 https://designsystem.digital.gov/components/step-indicator/ 的適用、替代及可用性指引；輔助 https://designsystem.digital.gov/patterns/complete-a-complex-form/progress-easily/ 的 About、Guidance、Usability、Accessibility、References、更新表（2022-11-14 發布，2024-10-15 更新）。主元件完整 HTML、視覺、互動及無障礙測試未覆蓋；輔助引用文獻未逐篇閱讀，不另計來源。

證據：線性進度元件不適用步數隨輸入改變的流程；輔助指引要求先告知修改前置答案對已完成步驟的影響，並在使舊答案失效前確認。蒸餾：區分導航位置、資料依賴失效與業務核准；僅使實際受影響的衍生結果待重核，保留原始輸入與歷史核准，不把介面確認視為核准。

合成反例：更改補助期別後，當期額度計算需重核，但既有服務紀錄與已核准歷史交易不能因此清除；若只改顯示名稱而不改期別識別碼，則不應觸發額度重核。最小充分設計先用既有關聯與計算判定依賴，不預建流程資料庫。此為研究假設，未做 Notion 原生測試。

局部去重：AUTO-88 S2 已指出修改後線性狀態不可靠，本次新增的是局部失效與保留歷史的具體判斷，存在語義重疊；S01 文件邊界另有紀錄。最新樹檔名查核未見 S02 專屬成果；未完成全域語義去重，正式認列 +0。下一步：核對 S02 與既有依賴反例，完成 AUTO-88 歷史索引後接續新材料。僅研究檔。
