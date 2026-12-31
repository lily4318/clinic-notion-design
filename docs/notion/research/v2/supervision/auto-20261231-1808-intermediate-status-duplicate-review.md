# 2026-12-31 18:08｜中間分頁截斷訊號獨立去重審查

狀態 PARTIAL；非 R1–R10 驗收，不占 slot。
來源：Notion Developers, Query large data sources, https://developers.notion.com/guides/data-apis/query-large-data-sources ，2026-12-31 查核 Detect when a query was cut off 段落；未完成全文及上游版本固定。
官方明確要求逐頁檢查 request_status；任一頁 incomplete 即代表查詢被截斷，不能以末頁狀態覆蓋先前訊號。
歷史全文比對（基線 276dfbb5180bcb4a6b11841fd8156244973e2e96）：
- docs/notion/research/notion-deep-study-auto-20261123-1239-large-data-source-query-cap.md：AUTO-148 反例2 已明列忽略中間頁 request_status。
- docs/notion/research/notion-deep-study-auto-20261124-0640-query-data-source-cap-and-archive.md：AUTO-166 契約2 已要求每頁檢查。
結論：17:10 候選與既有反例語義重複，排除新增反例認列。合成推演：第一頁 incomplete、末頁無狀態，累積 OR 為 true；只讀末頁則漏報。這是邏輯推演，不是原生 API 測試，也不是新反例。
最小充分設計：使用查詢期間的布林累積狀態即可，不新增業務欄位。
缺口：全域語義去重、完整原文深讀及原生測試未完成；正式認列 0。
下一步：停止重複研究截斷訊號，選另一待驗事件或來源；不修改正式/TEST 或規約。
