# AUTO-91 N07 欄位權限與 Agent 診斷補查｜2026-12-24
狀態 PARTIAL；監督補查，不占正式 slot。歷史原文 docs/notion/research/notion-deep-study-automation-run-91-2026-10-29.md，blob c6c199a36685d9c7dfbfbf4ec840cbd40849c68e；讀取基線 07f4f00cd1948d8b2c0a596650f413af8f564cd3。
來源 Notion Help Center / Notion Labs，https://www.notion.com/help/database-property-access ，canonical notion-help:database-property-access (N07)，發布日期未核。2026-12-24 讀取搜尋返回的主要正文：設定前提、設定步驟、權限層級、人員例外、交互規則、限制、疑難排解；圖片及原生互動未讀驗，非完整深讀。
原文補證：Agent 亦可有欄位權限，Notion AI 通常繼承使用者權限；看不到欄位時可能回報欄位不存在。還原資料庫版本不會回復舊欄位權限。
蒸餾：區分 schema 真實不存在、角色不可見、Agent 執行身分不可見。不能因 Agent 回報缺欄位即建立替代欄位；先以授權可見的既有 schema 證據辨別，避免重複資料來源。合成候選反例：財務欄位存在但 Agent 無讀取權，若自動建立第二個金額欄位，會造成同一金額兩個真值；預期停止 schema 修改並回報權限依賴，不把不可見當零。此為推導，未原生測試。
局部去重：AUTO-91 R1 已有隱藏不等於保密，R2 已有角色例外，R3 已有公式及自動化依賴；本候選聚焦錯誤診斷引起重複 schema，與 R3 部分重疊，未證明全域新穎。N07 既有來源，不新增來源或正式 R1–R10。未驗圖片、全部歷史語義、獨立驗收。下一步：比對 Agent schema 誤判歷史反例並索引 AUTO-91；不操作正式或 TEST、權限、部署，不增加費用。
