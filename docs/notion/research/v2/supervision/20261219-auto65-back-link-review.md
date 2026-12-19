# SUP-20261219-AUTO65-S02 — Back link
狀態 PARTIAL；slot 未占用；正式認列 0。2026-12-19 獨立文字查核，GOV.UK Design System team；元件2018-06引入，文章首發未核。
原文：https://design-system.service.gov.uk/components/back-link/
歷史：https://design-system.service.gov.uk/components/back-link/history/
參數：https://design-system.service.gov.uk/components/back-link/nunjucks/
閱讀範圍：搜尋回傳用途、禁用情境、位置、前頁狀態、無JS退化、複雜旅程標籤、反色對比、已知稽核問題、HTML/Nunjucks文字示例及完整變更表與參數表。未操作示例、未逐圖核實。
依據：官方要求盡可能在無JS時仍可返回，若做不到則隱藏該連結；macro 的 href 必填，示例使用 #，不能視為已實作返回功能。2021-11補充複雜旅程標籤指引；2025-12補充landmark稽核誤報。
反例候選：合成多期補助明細的返回連結僅有 href="#"，依賴JS攔截；腳本未載入時仍顯示可操作連結，點擊可能只跳頁頂，沒有回到清單。正測：停用JS後仍能以有效URL返回原工作上下文，或不顯示失效控制；反測：僅驗證啟用JS時成功不代表退化路徑有效。適用自訂網頁，不能推定Notion原生連結有此行為；若無法安全恢復草稿，需清楚提示而非假裝恢復。優先既有連結及視圖，不增加資料庫。
局部比對：實讀 AUTO65 歷史全文及其 shard、AUTO64 service-navigation review。AUTO65 已涵蓋返回篩選遺失、入口歧義及無JS測試建議；本候選聚焦無JS時仍顯示失效控制，屬既有測試建議的具體化，不能認定全新反例。AUTO64 群組狀態與查詢範圍不同；landmark誤報亦與先前 Skip link 重疊，不另認列。最新 main 7076f3dc88ef24006019ea39f1fbce95ec88a924 相關路徑未見同名審查；非全域去重。
下一步：接續未覆蓋歷史材料，或比對退化操作既有事件；完整視覺互動、原生測試、全域去重與獨立驗收仍缺。僅GitHub研究檔。
