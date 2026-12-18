# SUP-20261219-AUTO64-S01 — Service navigation
狀態 PARTIAL；正式認列 0；slot 未占用。2026-12-19 獨立文字查核，維護者 GOV.UK Design System team，首發日期未核（元件於2024-08 v5.6.0引入）。
原文：https://design-system.service.gov.uk/components/service-navigation/
參數：https://design-system.service.gov.uk/components/service-navigation/nunjucks/
歷史：https://design-system.service.gov.uk/components/service-navigation/history/
輔助（不另計）：https://design-system.service.gov.uk/patterns/navigate-a-service/
閱讀範圍：搜尋回傳主要正文、服務名稱、導覽、slots、語言、inline、aria-label、升級、HTML/Nunjucks及歷史表。未操作獨立示例、未核實全部圖像或互動。
依據：current 指目前頁面，active 指所在頁面群組；current 優先。2026-08 v6.5.0 增加 end slot align。官方要求自訂 slot 自行維護樣式與腳本並於升級後測試。
蒸餾：導覽位置不能作為業務篩選真值。合成反例：第二期補助明細仍位於補助管理群組；若以群組 active 直接決定查詢期別，可能讀取第一期或全部期別。正測：明細以實際期別識別值查詢；反測：切換導覽標示而不變更期別，資料不應改變。若導覽本身明確指定期別且映射已驗證，則可作為輸入，不需額外欄位。優先既有 linked view 與資料關聯；不推定 Notion 支援 GOV.UK 元件。
局部比對：AUTO64 原文反例 A 已涉及跨 view 篩選遺忘，B 涉及權限；本候選為群組狀態被當作查詢參數，與 A 有語義重疊風險，不認列新穎性。既有 auto64 shard 審查為 skip link 稽核誤報，非本來源。最新 tree 路徑比對未見同名審查；非全域去重。
下一步：比對既有篩選範圍事件，或接續未覆蓋歷史材料；視覺互動、全域去重、獨立驗收仍缺。僅 GitHub 研究檔，無正式/TEST 寫入。
