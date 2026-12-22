# AUTO-78 S02 獨立文字審查｜2026-12-22
狀態：PARTIAL；正式認列 0；非 R1 占槽。
基準：0bec6ae3418ecffb1713a9b659966b128d398ac6
歷史：docs/notion/research/notion-deep-study-automation-run-78-2026-10-28.md
來源：GOV.UK Design System team，https://design-system.service.gov.uk/patterns/confirmation-pages/ ，2026-12-22 查閱；首發及更新日期未核實。讀取搜尋返回的正文、HTML/Nunjucks 範例、回訪及 known gaps；未開啟原生示例、外鏈研究或實測可及性。
佐證：https://design-system.service.gov.uk/components/notification-banner/ 同日查閱相關正文；局部交易結果可使用通知，但線性流程不宜任意採用。
蒸餾：官方範例的申請送出與後續登記確認分離；完成語義應限定交易範圍。官方亦承認較大任務中局部交易確認仍需研究。不能將通知元件視為交易成功證據。
合成反例：批次核銷三筆，兩筆成功、一筆失敗。若僅因批次請求返回而顯示全部完成，使用者可能漏掉第三筆；若重送全部，又可能重複前兩筆。最小充分方案先利用既有逐筆交易識別與狀態呈現成功/失敗，僅在可驗證防重條件下重試失敗項；不預設新增資料庫或欄位。正例：兩筆成功、一筆待處理，顯示 2/3 並保留待處理入口；反例：3/3 或整批無條件重送。非原生測試。
局部去重：AUTO-78 已涵蓋暫存/核准混淆、重複建立及歷史回訪；本案例是其延伸，不能宣稱全域新穎。最新 tree 檔名針對 confirmation/auto78/notification-banner 比對，已有 20261220-auto78 shard；其存在不等於全域語義去重。未自驗。
下一步：合併已有效的 AUTO-78 shard 以避免重複選材，並轉其他待驗來源；補完整原文示例與全域去重才可獨立驗收。
僅 GitHub 研究檔；無正式/TEST/部署/權限變更。
