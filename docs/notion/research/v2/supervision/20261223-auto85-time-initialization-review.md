# AUTO-85 S02｜時間選項初始化邊界補查

2026-12-23；PARTIAL；監督端獨立文字補查，非正式 R1 驗收。歷史基準 62240c0380acb6afe07d7462028a65136820d7ac，docs/notion/research/notion-deep-study-automation-run-85-2026-10-29.md。

來源：USWDS/GSA，Time picker，https://designsystem.digital.gov/components/time-picker/ ，首次發布未核。查閱主頁範例、適用情境、可用性、無障礙、屬性、初始化、程序與更新表的文字。輔助 https://designsystem.digital.gov/components/time-picker/accessibility-tests/ 僅部分文字。未操作 preview、未完整核實媒體及外部 issue。

依據：時間上下限、步距及初始值屬初始化設定；過濾規則可於初始化前後調整。2026-08-18 v3.14.0 更新修正動態新增元件的重複初始化問題。不能推論重新過濾即重新建立合法時間選項。

合成反例：管理員將某日可預約時段由 30 分鐘改為 45 分鐘，既有表單仍顯示舊選項。若僅更新搜尋過濾而未更新選項來源，舊時段可能仍被提交。正向案例：依當前排程規則重新取得候選時段，送出時核實；反向案例：舊選項仍可見但不再合法，拒絕該次預約且保留原歷史紀錄。此為推論，非 Notion 或 USWDS 原生實測。不預建額外資料庫；只有規則需要獨立保存時才考慮新增結構。

局部去重：AUTO-85 T1 是歷史時間精度、T2 是提交交易、T3 是預設與相依選單；本例聚焦初始化設定與執行中過濾的生命週期差異，仍與 T3 部分重疊。全域新穎性未證明，不占正式 slot、不自驗。下一步：核對既有 AUTO-85 索引及其他動態選項反例，補完整原文媒體或改選下一未覆蓋材料。

RESEARCH ONLY；未操作正式/TEST、部署、權限或個資。
