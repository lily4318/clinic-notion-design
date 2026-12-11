# 設計決策與變更日誌

## 2026-10-26｜方案參與模型與已同意清理完成

目前模型以 Price Plans 保存方案與核定期規則；「補助方案用量」按個案＋方案期別保存用量；新增的「心理師方案額度」按心理師＋方案期別保存接案確認與本週摘要，沿用既有週回報。主檔僅保留通用關聯，新增方案／年度不再增加專用輸入欄位或改年度常數。服務歷程依個案與收費方案查閱。

使用者已明確同意精確清理範圍；Staff 的「額度查閱方案、補助本週摘要_自動、免週回報方案、他處接案情形、他處接案確認日、免週回報有效至」六欄及兩補助頁的四個舊人員檢視均已實際移除並回查。各頁只保留新來源的「各方案｜本週額度」「各方案｜他處回報設定」。人員、週回報與會談來源未刪除。其他有相依的歷史青壯欄位不在此次六欄清理範圍，新方案不用它們。

原生現有資料計算已回查；9 個離線合成模型情境通過，不等於多個真實方案整合、真人 UX、角色權限或載入速度通過。詳[資料歸屬修正報告](audits/subsidy-ownership-model-2026-10-26.md)；舊階段與舊 Staff 摘要公式僅作歷史／回復依據。

## 2026-10-25 實作／2026-10-26 清除回查｜獨立方案用量與通用查閱已套用
使用者要求用量移出歷程，另建跨方案共用資料庫；已新增「補助方案用量」，以個案ID＋方案實例ID歸屬，移轉20筆並原生逐筆核對。歷程原額度公式按個案及收費方案查閱；沒有新增逐年／逐方案用量欄位。心理師週上限與週起算日取方案設定，他處維持單一回報數字，未確認不當零；日期／間隔另核對。兩原網址保留且同源，三日常區直接顯示。此最新授權取代先前0新DB與歷程存用量提案，不擴大其他模組。

2026-10-26使用者明確同意精確14筆合成測試紀錄移到垃圾桶；已執行並逐筆回查14/14。移除其暫時篩選後，兩補助頁各20筆用量、2位心理師、1個啟用中政府方案，無分頁遺漏。其他歷史測試資料未刪。舊年度相依欄保留，13筆過期預約仍待人工查實；真人UX與載入速度未通過新驗收。[實作、驗收與回復](audits/subsidy-usage-ledger-implementation-2026-10-25.md)。

## 2026-10-25｜唯讀精簡審查完成：資料狀態優先於新功能
已完成[本次精簡審查](audits/subsidy-minimum-design-review-2026-10-25.md)：兩補助頁7種來源重疊、歷史檢視依賴公式狀態文字、免報提案矛盾；13筆預約日已過仍標已預約須人工核對。保留三區同頁、單一計數來源、少填寫；暫緩自動規則與額外必填。Notion零寫入，公式值與載入秒數未測，不宣稱修正PASS。GitHub曾遇409並行衝突，本次從最新SHA重新讀取並只新增本節，保留其他增量。


## 2026-10-25｜同頁方向符合期待；僅本所常見情況與複雜度審查
使用者確認目前版面方向符合期待，補充部分心理師只本所接青壯、多數個案只本所使用。已唯讀核對Staff免回報三欄、Care Episodes他處確認三欄及原週回報。設計收斂為有效確認內免零週報、個案核實0後不重複填另一套表；空白/未知不自動0，矛盾或跨期重核。第一階段0新DB、0新人工必填；候選0–2欄（可核實首次服務的截止顯示、真正跨方案的免報範圍），需先查既有能力，非決定現在新增。[更新後提案](proposals/subsidy-workflow-design-2026-10-25.md)。Notion零寫入；方向確認不等同公式/UX/效能/合規全部通過。


## 2026-10-25｜青壯額度管理周全設計：提案已完成、Notion未修改
本次使用者要求以使用場景、操作習慣與跨年方案維護重新設計。已Fetch兩補助頁與四個核心Schema，確認既有青壯人工核對後在服務歷程選方案、同頁直顯、單一歷程習慣。交付[完整設計提案](proposals/subsidy-workflow-design-2026-10-25.md)與對話內合成資料示意：院所本期、個案下一步、心理師本週三區直接顯示；低頻維護同頁相鄰。個案年度參與表不新增為必填；跨期以Price Plan實例隔離，舊115公式不得冒稱通用。明示普通Notion頁無單一年度下拉同步多表的保證；未取得完整公式原文不改共用計數。含10情境驗收、效能前後實測與回復條件。**此為設計，非已實作；本輪Notion零寫入、公式/UX/效能均無新PASS**。GitHub保留所有歷史修改記錄，前輪復原範圍另依其專項報告。


## 2026-10-25｜本輪直接授權：首頁減載與補助操作精簡已實作
使用者明確要求一次完成首頁與政府補助改版；本輪直接實作授權優先於舊研究門檻，不宣稱萬篇研究完成。首頁22→4張inline，18張原檢視移至按需查詢頁；原22個View設定22/22不變。補助日常7→3張inline，待核對/額度零/選方案整合至個案表tab；設定頁改5個fullpage入口，6個重複linked blocks已deleted且原Data Sources存活。年度參與表回歸歷史，不作青壯日常前置。修正115方案備註官方規則文字，沒有改原額度Formula/資料關聯/業務列。原生公式值、載入秒數及真人UX未驗收；Windows畫面檢查逾時。詳細實作、回復及6題驗收：[本輪報告](audits/home-subsidy-simplification-2026-10-25.md)。


本檔區分「已由使用者明確確認」與「設計草案／尚未核准」。新紀錄應附日期、影響範圍、來源及實際回查證據；勿默默覆寫既有決策。

## 2026-10-24｜多政府方案 × 年度／核定期別（已確認）

- 目前僅青壯，但需容納多種政府補助及每期不同規則；通用模型、公式、View、統計不可寫死青壯或115等具體年度、次數、期限。
- 各獨立核定期別用 Price Plans Page ID 辨識；同案可在同年度參加多種方案。參與紀錄候選鍵「個案ID＋方案實例ID」；不同方案與期別不混算，除非有明確共用規則。
- 現有青壯跨年度 Google Docs v3.4 後追加第十一節 v3.5 設計補充，有修改前備份和讀回確認。沒有同步修改 Notion Schema。

## 2026-10-24｜只針對 Notion 的階段界線（已確認）

- 青壯啟用 TEST 與全面 UX／資料庫研究：僅 Notion。正式 GAS、Cloud Run、中央 Session、部署非此次修改範圍。
- 原有非青壯功能優先最小修正；較大結構／公式／操作變更先提出比較和回復方案，取得使用者同意後才動。

## 2026-10-24｜資料庫、工作台和 UX 共同研究（已確認研究方向）

- 研究至少10,000篇 Notion 官方文件、模板、網路教學、資料庫架構與 UX 文獻；實讀數尚未達標，須做可追溯研究清冊。原有十個功能頁也列入盤點。
- 初查10頁有76個資料庫區塊（非76個唯一資料庫），五個核心資料庫共有251欄、70 Formula、53 Relation、38 Rollup（2026-10-24當次Schema快照）。未證明需要大幅重構，僅為稽核起點。

## 先前仍適用的已確認決策

- 首頁主要顯示治療所本期額度、心理師本週額度、個案當期額度，深入歷史與調整收合。
- 補助到期但 Care Episode 尚進行中仍顯示異常提醒，不能自動結案或隱藏。
- Cases 不應不斷新增專年通用欄位；Sessions 依實際 Price Plan Relation 判定候選占用，收費方案矛盾先待人工核對。
- TEST 字首不構成隔離性保證；未確認他處回報與日期不得視為0或合格。

## 尚未核准

舊模組大規模重構、增加大量 Schema、全面替換原工作台、批量關聯既有真實會談、未經核實的跨方案共用配額實作，皆非已獲批准事項。

## 後續追加模板

日期｜狀態（決策／唯讀／TEST PASS／PARTIAL／BLOCKED／修改）｜模組｜原因｜已核可範圍｜影響項目｜驗收／回復證據｜GitHub commit／PR｜Google Docs 同步狀態。


## 2026-10-24｜設計知識庫跨系統擴充（保留 Notion-only 執行範圍）

為符合專案指示 8,000 字限制，沿用私人 GitHub 本儲存庫，新增 docs/system 與 docs/gas；舊 Notion 專屬 AGENTS 全文保留在 docs/notion/AGENTS.md，根 AGENTS 只做跨系統分流。此次僅整理文件，**沒有改 Notion 資料／Schema／View 或正式 GAS**。青壯方案啟用 TEST 仍嚴格 Notion-only。


## 2026-10-24｜首屏提示最小修正（已實作，非重大 UX 重構）

為降低現有 TEST 首頁將未核實補助額度視為已核准的風險，僅在青壯年度額度標題下新增一個黃色 ⚠️「TEST／尚待核對」提示與既有年度參與表連結；同時說明目前各 Linked View **沒有同步的政府方案／年度／期別選擇器**，不同 Price Plan 實例不可混算。這符合既有「未知視為待核對」「異常優先」設計決策，沒有引入新資料庫、公式或關聯，也沒有改動非青壯舊模組。

已從 Notion 原頁回讀確認新增提醒恰有一個、五個嵌入資料庫及共用導覽均保留。既有 03 待核對22、04全部22、01續用0的查詢結果在修改前後一致。TEST UI 警示**不是核准權限保證**；全面 UX／資料模型改版仍須完成研究及使用者核可。

恢復方法：只刪除新增的黃色 Callout；原來的年度額度標題與其後的治療所用量小標保留。詳細驗收見 acceptance-status.md。

## 2026-10-24｜依使用者要求移除黃色提醒（最新 UI 決策）

- 使用者明確表示「不需要黃色提醒的部分，請移除」，因此先前 2026-10-24 的黃色 ⚠️ TEST Callout 屬**已撤回的歷史實作**，不可當成最新需求。禁止未經使用者同意再次加回該提醒。
- Notion TEST「補助方案管理」已僅移除年度額度標題下的黃色 Callout；重新 Fetch 已確認其文字與黃底區塊不存在，主標題直接接「🏢 ① 治療所年度用量」。側欄共用導覽、5 個嵌入資料庫區塊、三個主要區域、年度個案入口、115 舊版額度對照和備查均保留。
- 現有補助規則、待核對資料及未驗收的公式／關聯仍依原規則保留，這次只是介面取捨，不表示已核准補助使用，也不應以另一種同樣醒目的黃色警示替代。
- Notion TEST 驗收日誌已新增「撤回 TEST 主頁黃色提醒（依使用者最新決定）」；Google Docs 青壯 UX 規格已追加第十三節覆蓋第十二節的現行 UI 決定，並有修改前備份；其他資料庫、Schema、Formula、Relation、View、權限及正式系統未修改。

## 2026-10-24｜政府補助工作台 vNext 一次性改版（已實作，Notion TEST）

依使用者要求，不再小幅加警示，而是一次重整原「補助方案管理｜TEST」主頁：①政府方案與核定期別（通用補助方案篩選）；②個案參與與期限（新增1個 linked database、3個 View）；③心理師週額度（現有青壯115專用並修正缺週回報 Relation 漏列條件）；④額度調整與歷史（原週回報／額度調整／115專用 Cases 與驗收紀錄收合）。保留側欄、原5個資料庫區塊與既有業務資料，不新增黃色提醒。新主頁6個 linked database。

已使用 Notion 原生複製備份舊主頁（https://app.notion.com/p/4038ca66aa4d816480bad8a54db6aeab），讀回新頁及View：方案1、參與22、資格待核22、關聯／期限待補22、在職心理師2、115舊個案22，各無下一頁。Google Docs UX 規格第十四節已追加並另建備份。這是 UI／View 修改，不是通用年度公式、跨方案額度或10,000篇研究已驗收。受影響 View 和回復見 workbench-vnext-2026-10-24.md。



## 2026-10-24｜Notion／資料庫／UX 研究結果系統化保存（文件同步；無新重大設計核准）

依使用者「繼續」要求，把前次未完整保存的設計研究轉成 GitHub [docs/notion/research](research/README.md) 知識庫。首批登錄16個去重 URL，14個取得正文並查核相關段落，2個僅搜到摘要；深度精讀0篇、10,000篇目標未達。綜合 Notion 官方效能／View／Relation／Formula／Free權限、NN/g UX、Microsoft／IBM 正規化文件形成設計研究摘要。

本回合只新增／更新 GitHub 研究及索引文件，**沒有修改 Notion TEST 工作台、Schema、Relation、Formula、View 或正式程式**。研究原則僅提供日後比較與驗收參考；青壯115不可通用硬編碼、其他既有模組只做最小修正、重大重構需使用者批准、不要黃色警示等既有決策維持不變。


## 2026-10-24｜十個既有行政模組完整唯讀稽核（稽核結果，**不是新的重大修改授權**）

依上一輪 GitHub 研究的接續計畫，已完成原十個行政模組的頁面、Linked Database View 與直接資料來源 Schema **唯讀**稽核。合計76個嵌入區塊、177個 View 定義、23個不同資料來源，636欄，其中152 Formula、147 Relation、48 Rollup。發現活動「報名中」篩選反向、進行中活動排除群組過廣、專案／會議區域標籤含未設本週篩選、表格 ALL 命名不精確等問題／風險，分類為 B 類整批改善候選。**沒有修改 Notion 頁面、檢視、業務資料或公式**。後續重大資料庫／權限／UX 改造仍須使用者同意，不恢復黃色警示。

完整頁面盤點、反例、差異、影響與回復方案：[2026-10-24 十模組稽核報告](audits/ten-module-structure-ux-audit-2026-10-24.md)。


## 2026-10-24｜B1～B3 獨立 TEST 預覽與狀態驗證（TEST 預覽／B1 已驗證，尚非正式管理 View 修改）

接續十模組唯讀稽核，新增位於 TEST 行政管理下的「十模組 B1～B3 整批優化預覽」，以任務流程整合所有十模組的導覽提案，並保留所有原始行政頁。另建立四欄、零 Relation、五筆完全合成狀態的獨立 Notion TEST 資料庫：開放報名篩選1筆、進行中開放報名＋已額滿2筆、所有狀態5筆，與預期完全一致。此為**獨立 TEST 邏輯通過**；原 Events「報名中」仍是反向 filter、進行中仍排除 Complete 群組，均未改。B2、B3 僅預覽尚未在原頁落實，正式業務列、Schema、Formula、Relation、權限、GAS 與其他模組均未變更。不恢復黃色提醒。詳見 [TEST 報告](audits/b1-b3-test-preview-2026-10-24.md)。


## 2026-10-24｜B1–B3 行政頁整批 B 級修正與回查｜最新執行決策

接續前次 B1 獨立 TEST 1／2／5 筆 PASS，在 TEST 行政管理的原工作頁一次做有證據的 B 級批次改善：Billing／Events／Staff 以小標區分相近資料庫工作階段；Tasks、Documents 把誤導的 `ALL` 改成精確名稱；Events 因 `CLEAR FILTER` 不會刪除現有 `simpleFilters`，未強行覆寫，而是在原 Linked DB 新增精確活動篩選的2個 View（原簡易篩選0、正確 advancedFilter），原2個錯誤 View 標「停用」保留供回復。五個原頁複本備份完成，原 DB block 數、同步選單、業務資料及權限不變。真實 Events 新 View 查到0筆，尚無業務案例驗收。**更正先前 F-03：會議與專案本來已有獨立 h3/h2 分區，無須修改 Projects 頁。** 具體差異／回復見 [本輪報告](audits/b1-b3-legacy-batch-2026-10-24.md)。

## 2026-10-24｜研究成果完整性核對、TEST 工作台 v2 與長期目標修訂

使用者要求再次確認先前的 Notion／資料庫／UX 學習都有存 GitHub，缺少的補入，並依研究設計實作 Notion 及**修正長期目標**。已重新核對全部六份既有研究文件、16筆去重來源清冊、政府補助多方案架構、10模組稽核、B1～B3驗收與備份記錄；其中確有文件，但缺乏「來源→決策→Notion實作／未驗收」的逐項追溯，故新增 research-to-implementation-matrix.md。歷史「至少1000份模板」與 GitHub 續寫「10,000篇跨範疇研究」互有範圍／數字差異，保留原需求未完成之事實，不冒稱已讀，也不自行把兩者等同。

Notion 中已將「十模組 B1～B3 TEST 預覽」改版為 [TEST 行政任務工作台 v2](https://app.notion.com/p/4038ca66aa4d814297a2dbe27e8d054d)：工作先後、個案會談／帳務／補助、人員營運、驗收歷史四區，兩組左右欄及三個收合區；原獨立活動測試 DB 保留；原十行政頁及其業務資料、Schema／View／Formula／Relation／權限無改動。已建立原生頁備份並 Fetch 驗證。正式使用者工作步數、效能與角色隔離尚未測。長期目標改以**操作效率、正確性、安全、效能、可回復／可追溯**驗收，不以無證據篇數當作上線門檻；詳見 [long-term-goals.md](long-term-goals.md)。


## 2026-10-24｜行政任務工作台 11 情境路徑驗收（非真人驗收核准）
依長期目標 G1 新建 TEST v2 [11項任務驗收子頁](https://app.notion.com/p/4038ca66aa4d81a0834efc417b08fd1b)。工作台11個目標入口與目的頁均可 Fetch；部分關鍵 View 實際篩選已回查（活動進行中 OR、未完成 Done=false、文件待更新＋草稿、收據待審核／處理失敗）。真人0/11，角色、時間及真實業務流程未測；既有行政頁、Schema、Formula、Relation、財務病歷、正式GAS均不改。完整 [路徑稽核](audits/administrative-task-path-acceptance-2026-10-24.md)。


## 2026-10-24｜政府補助 TEST 唯讀隔離與資料完整性
最新唯讀來源顯示：TEST管理分類只在View隱藏一筆紀錄，該列仍連到啟用補助方案及3筆Sessions。一般22筆缺參與會談Relation、期限及他處使用次數；尚不能自動核准或把空白當0。Formula真值未取回、未改原資料。下次須先取得00.config_notion及真正隔離的測試環境，再依核准方案驗收。[詳報](audits/subsidy-readonly-integrity-2026-10-24.md)。


## 青壯人工核對後於服務歷程選方案｜2026-10-24｜使用者已確認並實作 TEST UX
使用者明確決定：青壯資格不複雜，人工核對後在 Care Episodes「💲收費方案」直接選適用 Price Plan，**不另建立資格核對清單、不把補助參與紀錄設為使用前置**。此決策覆蓋歷史「以青壯資格待核對 View 作日常操作入口」的設計，不覆蓋其他政府方案及額度計算規則。已查核既有 Care Episodes→Price Plans Relation；TEST 補助首頁新增服務歷程入口，原參與表收合成歷史備查、資格 View 更名但所有篩選保持原樣。修改前 Notion 已備份，Google Docs 第十五節及 Notion 驗收歷史已同步。**未修改任何原始資料、Schema、Relation、Formula、角色權限、GAS**。詳見 [本輪驗收](audits/youth-manual-eligibility-episode-plan-2026-10-24.md)。


## 2026-10-24｜使用者確認青壯測試資料符合實際使用情境

使用者明確表示「測試資料符合使用狀況」。此為使用者對**現有青壯 TEST 情境與實際工作需要相符**的確認，沿用既定「人工確認資格 → Care Episodes『💲收費方案』選擇對應 Price Plan」操作設計；**不要求重建測試資料或另外建立青壯資格核對清單**。此回覆不等於已由真人完成每個 UI 操作、驗證 Sessions 方案歸屬、Notion 原生 Formula／Rollup 占用、跨政府方案／核定期別及角色權限。沒有 Notion 頁面、Schema、Relation、Formula、真實資料或 GAS 寫入。詳見 [原 TEST 變更及本次確認](audits/youth-manual-eligibility-episode-plan-2026-10-24.md)。


## 2026-10-24｜服務歷程與會談方案對照：唯讀驗證｜僅實證紀錄，無核心模型變更授權
承接使用者確認青壯 TEST 資料符合實際使用及「人工確認→服務歷程💲收費方案」流程，進行唯讀關聯回歸測試。Care Episodes 57筆、Sessions 295筆皆有歷程關聯且雙向完整；287筆主方案與歷程相同，另8筆不同（雙方向各4），不能不經確認直接改掉。啟用青壯方案所連41筆 Sessions 與 Sessions 直接 Price Plan Relation 完全一致，狀態23完成、13預約、2取消、2改期、1 no-show。這些事實證明當次**關聯結構**，但實際 Formula/rollup 返回指標而非數值，原生計次/剩餘額度未驗收。無Notion業務列或Schema變更，保留未來需核准的C級改動界線。[唯讀報告](audits/episode-session-plan-consistency-2026-10-24.md)。

## 2026-10-24｜青壯／自費 8 筆方案差異之情境分類回查｜保留個別會談方案差異，不擅自認定錯誤
在使用者先前確認「測試資料符合使用狀況」前提下，進一步做即時Notion唯讀分類：8筆不同主方案的Sessions實際集中4筆服務歷程，且只有青壯政府方案與另一個已啟用的自費個別方案互換；方向各4筆，各有一組已預約／完成／改期3筆及另1筆已完成。這可能是在驗收個別會談採不同收費方案的場景，但意圖尚未有逐筆業務證據。**決議仍為不修改任何Session或Episode主方案，也不建立新審核清單**；僅整理待核對的Episode預設方案與Session單次方案有效性規則，避免把已有測試組合當成錯誤批次修正。原生Formula/rollup值尚未可讀，無額度驗收宣稱。Notion驗收歷史已追加並回查；詳見[驗證報告](audits/episode-session-plan-consistency-2026-10-24.md)。


## 2026-10-24｜政府補助計數 Rollup 直接相依驗證｜數值未取得，維持原業務決策
已唯讀核實 Price Plans 三個計數 Rollup 使用 Price Plans ↔ Sessions Relation，直接加總 Sessions 已完成、已預約、待確認計數 Formula；Care Episodes 本歷程計數另外沿 Episode ↔ Sessions Relation 加總相同來源 Formula。因計數 Formula 定義與原生值無法從目前 Notion 連接器取回，**此依賴證據不是「以單次 Session Price Plan 為唯一計次權威」的核准，也不是政府額度已正確的驗收**。保留使用者的青壯人工確認→服務歷程選方案、符合使用情境的TEST資料，以及先前8筆青壯／自費切換差異；任何自動同步與共用 Formula 修改仍不授權。本輪只追加 Notion TEST 驗收文字及 GitHub 文件；詳見[結構與限制](audits/episode-session-plan-consistency-2026-10-24.md)。



## 2026-10-24｜原生公式數值驗收：替代唯讀入口與重試門檻｜取得原生數值前停止推論與寫入
這一回合額外核實已啟用方案的原生 Notion 頁和 Saved View 仍只回傳 Formula/Rollup 結果參照；`rows/SQL` 暫時配額耗盡但可在一段時間後重置，不是永久不支援。Google Drive 中的歷史 Sessions 收據公式文件不可冒充當前補助計數公式。決策不變：青壯人工核對後於 Care Episodes 選主方案，現有8筆青壯／自費切換不自動同化；沒有可信原生數值前，不判定 Session 計數或 Price Plan 餘額正確，不操作既有業務資料或共享公式。已為配額恢復後整理 [最小數值驗收協定](audits/episode-session-plan-consistency-2026-10-24.md)，待實際讀值才能進行下一步。此次僅 GitHub 記錄，無 Notion 寫入。


## 2026-10-24｜青壯額度原生數值續作前置核對（唯讀／非新決策）
- 本輪依上次驗收停點只重驗 Price Plans／Sessions／Care Episodes Schema、Notion TEST 工作台與政府方案 View；三個 Price Plans 計數 Rollup 來源保持不變、工作台6個 linked database 與撤回黃色提醒的決策保持不變，現有啟用政府方案 View 僅1筆。
- Price Plans「已占用_自動」「剩餘額度_自動」仍沒有原生數值，而是不可直接驗證的 `formulaResult://` 指標；計數 Rollup 也是指標。原生計數、8筆青壯／自費方案差異的計數影響、跨期／跨方案、真人權限及效能仍**未通過**。本輪沒有重新跑完整295筆會談對照，也沒有用狀態筆數冒充公式驗收。
- **未形成新業務決策**，既有青壯人工核對→Care Episodes 先選方案與不得自動同化8筆差異的原則不變。沒有改 Notion Schema／資料／View、Google Docs 或正式服務；僅將這次前置回查記入 GitHub，詳見 [驗收紀錄](acceptance-status.md)。

## 2026-10-24｜青壯方案測試續作：完整會談回歸（未新增業務決策）
- 本輪再次完整核實現行57筆 Care Episodes、295筆 Sessions、啟用政府方案1筆之既存 View，與原生 Price Plans↔Sessions 41/41 完整雙向關聯；287筆主方案一致、8筆差異仍待業務確認，分布4個歷程。只更新匿名測試證據，未新增「一律以歷程／單次會談計次」決策。
- Notion SQL/rows 共用配額仍用盡，Formula／Rollup 值只有參照，原生額度與跨期仍 BLOCKED；不可將狀態筆數當成扣額結果。保留原人工核對→Care Episodes選方案流程與禁止自行同化8筆差異。
- 所有 Notion 資料、Schema、View、角色權限、Google Docs、正式 GAS／Cloud Run／Session／部署保持不變；本回合只同步 GitHub 驗收與稽核文件。詳見 [驗收狀態](acceptance-status.md) 與 [技術稽核](audits/episode-session-plan-consistency-2026-10-24.md)。

## 2026-10-24｜配額恢復後額度數值讀取仍受阻（唯讀驗收，非新業務核准）
- Notion `query_data_sources(mode=rows)` 已恢復可讀，證實前輪 SQL/rows 配額阻擋非永久；惟原生 Price Plans 已占用與剩餘欄位依然僅返回 `formulaResult://`、計數 Rollup 為 `rollupResult://`，本輪 Formula 精確數值篩選尚無符合連接器參數 schema 的有效呼叫。現有政府方案 Saved View 回傳1筆已啟用政府方案，並非公式驗收。
- 這是**讀取能力與驗收阻礙更新**，未形成新的方案計次／資格業務決策。既有人工確認→Care Episodes 選 Price Plan、8筆主方案差異保留、禁止錯誤宣稱額度已驗收，均不變。未修改 Notion／Google Docs／正式程式；詳見 [當次稽核](audits/episode-session-plan-consistency-2026-10-24.md) 和 [狀態](acceptance-status.md)。

## 2026-10-24｜115青壯官方規則文字差異：記錄待修，尚非方案或公式修改決策
- 本輪官方來源與原始 Notion Price Plan 備註唯讀比對，核實四項需澄清的文字差異：最短間隔 `>7天` vs 官方不小於7天；官方原則上最長1個月未註明；外籍持健保卡資格未列；連續2次無故未到「必然取消」與官方「機構得拒絕服務」不同。來源與影響詳見[匿名比對稽核](audits/episode-session-plan-consistency-2026-10-24.md)。
- **此為驗收風險登錄，不是新業務核可或確認程式錯誤。** 115年當期規則不可外推跨期；先確認地方契約與原生Formula，再提出最小文字修正及驗收，不能擅改啟用方案或既有8筆異方案Session。原青壯人工確認資格→Care Episodes選Price Plan、不新增資格清單的使用者決策持續有效。數值驗收仍BLOCKED；本輪無Notion/Google Docs/正式服務寫入。

## 2026-10-24｜青壯115地方適用範圍核對（非新業務變更授權）
- 本輪確認汐予心理治療所屬桃園八德且列桃園市115年青壯官方合作機構公開清單。後續本115期別應按衛福部＋桃園衛生局＋本機構適用合作契約；先前臺北衛生局公告是參考對照，尤其兩次無故未到的具體處置，不得未查桃園契約就視為最終規則。
- 已核實中央公告的外籍持健保卡適用資格，桃園115年計畫書附件可定位但未能完整檢閱，已連接Drive亦無可核實的汐予115年已簽契約。7天／1個月及no-show差異記為待查候選；未核准啟用方案備註或共用Formula修改。
- 原使用者決策「青壯人工確認→Care Episodes選Price Plan」、保留8筆差異、各年度方案實例分期隔離、不得將歷史會談筆數當額度值均保持不變。Notion公式數值仍BLOCKED；本輪只增補GitHub文件，詳見[稽核](audits/episode-session-plan-consistency-2026-10-24.md)。

## 2026-10-24｜確認中央115連續缺席規範為得拒絕：地方契約及最小修正仍待核
- 新搜尋取得桃園公部門刊載衛福部115年中央計畫條文片段，連續2次無故未到時**合作機構得拒絕提供服務**，並有中央115 FAQ交叉印證，不再僅依據臺北市公告推論；同時FAQ可核最短7天、最長1個月的原則。
- 這是**官方來源驗證結果，不是新增啟用業務或修改規則的核可**。汐予實際適用的115年合作契約未能回查全文，Notion啟用中的 Price Plan「備註」仍是舊文字；先維持唯讀、等待完整地方補充再做單欄位備註最小修正。共用Formula、Relation、方案計數和8筆既有差異仍不自動變更。原生占用／剩餘額度繼續BLOCKED，詳見[完整稽核](audits/episode-session-plan-consistency-2026-10-24.md)與[驗收](acceptance-status.md)。

## 2026-10-24｜青壯115通訊方式與同意流程：核實風險但不新增Notion前置欄位
- 桃園市衛生局當次可搜尋的115合作機構名冊列有汐予，且「通訊心理諮商核准」欄為否；另有民眾自付掛號費的公告資訊。此為官方清單唯讀證據，不能當成永久/跨計畫的授權狀態，亦未因此修改系統可用服務方式。
- 桃園政府託管中央115方案同意書的可搜尋片段和中央官方FAQ，已能核對跨機構累計3次及無故缺席時「合作機構得拒絕」文字。**不新增另一本青壯資格核對清單或參與記錄**；使用者已確認的「人工確認後於Care Episodes選方案」仍有效。政府要求的同意與查核程序為既有營運義務，不意味其已在系統中完成驗收。
- 沒有本輪新業務變更授權；115方案備註B級最小修正仍待當期汐予適用契約核對及使用者同意，共用Formula/Relation或權限改動均未授權；額度原生值NUMERIC BLOCKED。詳見[新增驗收證據](audits/episode-session-plan-consistency-2026-10-24.md)。

## 2026-10-24｜中央115年每週六次跨地核銷上限：唯讀規則核實，未核准改公式
- 依衛福部115年3月25日函（1151760792號），青壯115週次為週日至週六，心理師跨執業登記／報備支援地點合計每週6人次，中央平台自2026/04/12以每週6筆限制核銷。此是**新取得的當期官方依據，而非使用者核准的系統設計變更**，不得套到其他政府方案／年度。
- 實際Notion TEST週回報6/6週日起始；其中連啟用115 Price Plan及2名在職心理師的4筆雙向關聯完整，**本週2筆他處使用都未知且尚未確認**，只能保持待核對。Staff公式與真正跨地服務數值仍無法讀取；**不能聲稱週額度已正確或可用**。
- 使用者已核准的人工資格確認→Care Episodes選方案流程，以及8筆不同收費方案會談都不改；沒有新增資格清單、沒有資料／Formula／Relation寫入。完整來源、風險、驗收和回復見[專項稽核](audits/youth-weekly-allowance-2026-10-24.md)。

## 2026-10-24｜青壯本週已預約6／4與他處未知：驗收事實非自動修正授權
- 本輪重新分頁核實Notion Sessions295筆、啟用青壯方案Relation41筆；在115/10/18～10/24在職兩位心理師本所**已預約**各6及4筆；對應週回報他處使用仍未確認／數字未知。中央115年限制是跨地服務每週合計6人次，因此**院內已預約6不等於已核銷6，但絕不能拿本所未超六筆推論可增加安排或核銷資格已確認**。
- 青壯41筆中的3筆缺心理師／形式同時是已取消、已改期、no-show的TEST紀錄，不屬本週已預約候選，且有服務歷程及日期；暫無證據需批次補值或刪除。Staff/週回報Formula Code入口不支援讀取，原生計算與fail-closed仍待驗收。
- 此為**唯讀測試結果及風險登錄，不是更改業務規則的使用者核准**；不操作既有TEST與啟用Price Plan、Formula、Relation、Session、Staff或補助週回報，不新增強制青壯資格清單、不改既有8筆不同方案會談。下一個實證關卡為真人確認本週他處已使用及政府核銷，再與Notion原生顯示值比對。[週額度匿名稽核](audits/youth-weekly-allowance-2026-10-24.md)。

## 2026-10-24｜週回報View一致與未確認須待核：僅驗收證據，非新公式核准
- 已用Notion既有Saved View核實補助週回報的原始資料庫與TEST工作台內嵌檢視各6筆、紀錄集合完全一致；「心理師＋方案實例＋週起始日」無重複。已啟用青壯方案及2位在職心理師所屬4筆關聯，與另2筆不同方案／TEST人員可區分，但**TEST名稱不是資料隔離**。
- 本週10/18～10/24兩位他處使用均未知，應保持**待核對／不可直接宣稱可用**。公式計數本身未驗收：普通Notion rows篩選成功、Formula篩選不支援所試語法，工作區SQL/rows配額亦暫時用盡；以View可回查資料，但不能讀Formula數值。此為資料與工具狀態的驗收紀錄，不是使用者對共享公式修改的許可。
- 沒有更動Notion任何資料、Formula、Relation、View、權限、Google Docs或正式系統；保留青壯人工資格核對→Care Episodes選方案與既有8筆不同方案會談。完整證據見[週額度稽核](audits/youth-weekly-allowance-2026-10-24.md)。

## 2026-10-24｜恢復2026-10-23 v2隔離PASS、釐清現行View已無舊週回報門檻
- Google Drive原始23章設計備份第八節已記載**2026/10/23隔離測試中Staff v2公式的超額、已滿、缺失／重複回報待核及週日切週曾PASS**；這是補回遺漏的既有驗收歷史，**非新業務決策、非本輪重新執行、非本週實際人員原生數值驗收**。
- 該備份第九節記載的舊版主視圖「無週回報Relation的合格人員可能被隱藏」門檻，在本輪重新Fetch最新Staff週額度View後已不存在；目前View按在職與臨床心理師篩選（排除指定TEST），而且與Staff主表4筆唯讀交叉比對，2名在職臨床心理師2／2均列、無多列。未來新增心理師及未建立週回報時的公式輸出仍待TEST。
- 不更動已確認人工資格核對→Care Episodes選方案、保留8筆不同方案Session，不修改共享Formula/Relation、Staff、週回報、Notion View、Google Docs或正式程式；原生即時結果及跨機構政府核銷**仍未驗收**。[證據與限制](audits/youth-weekly-allowance-2026-10-24.md)。

## 2026-10-24｜115青壯週日換週缺回報：以未知處理，不預填0
- 這是**依既有規則產生的新時間邊界驗收紀錄，非新增設計或寫入授權**：新週2026/10/25～10/31（週日至週六）在2026/10/24唯讀時，啟用115青壯方案及當前兩位在職臨床心理師**0筆對應週回報**、全部295筆Sessions中的當週青壯會談**0筆**。其他方案TEST的10/25回報不屬兩位工作心理師。
- 新週無確認外部使用紀錄**不等於已確認他處0**，也不得帶入10/11／10/18的歷史回報。預期Staff v2欄位應呈「待回報／待核對」，但目前連接器只能見Formula參照，**未完成10/25原生UI驗收**。不為測試新增本所預約、週回報或黃色警示，不擅改公式。詳情：[週額度唯讀專項稽核](audits/youth-weekly-allowance-2026-10-24.md)。

## 2026-10-24｜115青壯備註文字：官方來源與匯出PDF釐清，未核准變更
- 複核[衛福部115年公告](https://www.mohw.gov.tw/cp-16-85046-1.html)與[政府115方案FAQ](https://www.gov.tw/News_Content_26_826198)，活躍青壯115 Price Plan「備註」現有四處差異：僅列國民、以「>7天」取代至少7天、未提間隔原則上最多1個月、連續2次無故未到誤稱自動取消資格。
- 同名Google Drive PDF經讀取確認是**Notion既有Price Plan匯出**，不能證明備註正確；跨三個連結Drive與Notion、可用郵件搜尋均未取得汐予115年個別合作契約及附款。應以中央官方規則及機構實際適用條款分層驗證，不以其他縣市契約替代。
- **沒有新增使用者核准決策**。本輪只完成單欄「備註」的前後差異與回復方案，維持既有人工核對後於Care Episodes選方案，不增加資格清單、黃色提醒或修改公式、Relation和正式服務。待契約及同意後才准寫入；見[方案稽核](audits/episode-session-plan-consistency-2026-10-24.md)。

## 2026-10-24｜青壯115備註修正候選全文已備妥，非使用者核准
- 本輪僅從最新Notion活躍Price Plan備註全文產生3處最小替換候選（涵蓋四項中央規則差異），並完成反向還原原文的無損測試。全文、官方來源與單欄回復方式收錄於[方案稽核](audits/episode-session-plan-consistency-2026-10-24.md)。
- **未有修改啟用Notion方案的使用者核准**，汐予115年個別合作契約仍未取得。故未更動Notion資料、Schema、Formula、Relation、View與權限，也未建立新的青壯額外審批／參與流程。當次只同步設計候選及驗收分類，不代表新業務規則已實施。

## 2026-10-24｜中央新版FAQ與地方契約No-show差異：暫緩青壯備註定稿
- **非新核可決策，為新增正式證據與未解衝突**：已回查[衛福部115-05-13完整版FAQ](https://www.mohw.gov.tw/dl-100808-d77b3248-bcdb-4d2a-bc81-40b589438ca7.html)，中央No-show Q9為「連續2次無故未到，合作機構得拒絕服務」；[新北市115青壯合約官方公告](https://www.health.ntpc.gov.tw/article/%E3%80%8C15%EF%BC%8D45%E6%AD%B2%E9%9D%92%E5%A3%AF%E4%B8%96%E4%BB%A3%E5%BF%83%E7%90%86%E5%81%A5%E5%BA%B7%E6%94%AF%E6%8C%81%E6%96%B9%E6%A1%88%E3%80%8D%E7%9B%B8%E9%97%9C%E8%B3%87%E8%A8%8A2026032416)之合約PDF公開索引另載90日暫停補助。後者未完成PDF逐頁閱讀，**不適用以其取代桃園／汐予契約**。桃園中央計畫索引載地方不得訂較嚴格限制，尚須法定主管機關或適用文件確認如何協調。不能以先前3處無損替換的測試成功，當成啟用方案已核准可改。
- 衛福部新版FAQ並規範**既有行政規費及提前告知、不可補收諮商費差額、同次服務不可重複中央地方核銷**。汐予實際行政規費種類／事前告知尚未查核，因此不擅改「掛號費、場地費」也不宣稱原收費合規或違規。
- 同份FAQ系統篇Q13說明政府平台的**服務紀錄暫存可供其他機構計算個案使用次數**；這支持現有人工核對→Care Episodes選方案（仍禁止另設青壯資格清單），但資料未上傳／未確認不等於0，且個案跨機構3次不取代心理師跨地本週6次。
- 本回合Notion全資料／Formula／Relation／View／分享權限、Google Docs、正式GAS／Cloud Run／Session／部署皆不變；只在GitHub記錄證據分級與暫緩狀態。[備註稽核](audits/episode-session-plan-consistency-2026-10-24.md)、[週額度稽核](audits/youth-weekly-allowance-2026-10-24.md)。

## 2026-10-24｜官方汐予青壯費用項目比對：備註修正候選更精確、未實施
- 桃園115青壯合作機構[官方名冊的當日搜尋索引](https://mental.tycg.gov.tw/cp.aspx?n=19932)顯示汐予「掛號費400元」、通訊核准否；同URL較舊直接開啟快照未列汐予，**來源時間差需保留為待即時確認**，不可直接聲稱機構即時簽約資格驗證通過。
- 對照現行已啟用Price Plan，其備註泛稱「掛號費、場地費等行政費用」，未寫明官方可見的400元掛號費；Page/Schema無「掛號費」獨立欄位、`應付_自動`原生值不可讀。**不由資料屬性不在等同於公式錯誤**，也不將官網公開價當作Notion真正應付公式驗收。中央FAQ要求原有合法規費及事前告知，不能自動另加場地費。
- 這是**新驗證依據／備註候選收斂**，**不是使用者新核准**。汐予個別合作契約及缺席處置仍需確認；未修改啟用Price Plan備註、Fee Formula、Staff、Sessions、Care Episodes、其他Notion資料／Schema／View／分享權限或正式服務。[稽核與回復](audits/episode-session-plan-consistency-2026-10-24.md)。

## 2026-10-24｜重新找到原有掛號費Price Plan與補助分帳紀錄：避免誤設計新增費用欄
- **新發現是現況，不是新核准需求**：原Price Plans中已存在並啟用**400元「掛號費」自費方案實例**；Sessions的`💲 附加收費方案`可加掛，Billing已分別記載向個案的掛號費（22筆，各400並標已收款）及向衛生局的本期青壯請款（23筆，待請款9／請款中14）。完整Sessions295/Billing203關聯驗證，所有45筆本類Billing都回指相應已完成青壯Session，22筆掛號費又符合Session附加方案。不得因青壯主方案本身沒有掛號費欄位就新增欄位或逕加400到1600補助額。
- **一筆已完成青壯Session沒有附加掛號費／對應掛號費Billing**，另一筆已預約亦無附加，尚無合理減免或漏收證據；**不自行開收據或補帳**。Price Plans、Sessions與Billing的Formula原生數值、按鈕、政府撥款及真人權限未實測，維持BLOCKED。[詳細讀回及恢復界線](audits/episode-session-plan-consistency-2026-10-24.md)。
- 原使用者核可青壯人工確認後於Care Episodes選方案、原8筆跨方案不同會談保留；本回合只在GitHub修正現況記錄，不改Notion Price Plans的備註草案或當前值，不改任何Finance/Schema/Formula/Relation/View或正式系統。

## 2026-10-24｜使用者重申優先任務「建立額度 View」，已在 Notion TEST 執行
- 使用者指出原本要求是建立**補助使用額度 View**，先前多回合追查收款屬於偏離主要任務。本回合依其既有要求直接作B級 View 最小建置，不再進行無關 Billing 分析，亦不需要等待掛號費契約問題才建立只讀檢視。
- [補助方案使用額度 View 02](https://www.notion.so/3f68ca66aa4d8156bccfcc28f75cbb9a?v=4038ca66aa4d81278430000cd581b5e7)顯示原Price Plans的核定、已完成、已預約、待確認、已占用、剩餘、狀態，不覆蓋舊View01；[個案使用額度 View](https://www.notion.so/3f68ca66aa4d81cca3b4ee43b4bd8dcf?v=4038ca66aa4d81a3ab1a000ca3244dce)在本TEST工作台頁尾，現預選青壯115方案，以 Care Episodes單段歷程為資料列；心理師週額度沿用原115專用View。兩個新View查詢分別1／22筆且無後頁，新增1行主區快速入口。原核心資料、公式、關聯、View01、Staff／權限不動。
- 這是**已發生的TEST最小UI/View修改**而非使用者核准「重構共享公式或所有舊模組」。原生額度數值、個案跨歷程累計、跨政府方案期別、權限／效能和真人UX仍未通過，未知不得當作0或可安排。同步原[Google Docs跨年 UX 規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)第十六節及[可回復的實施報告](audits/subsidy-usage-views-2026-10-24.md)。

## 2026-10-24｜使用者確認青壯單一Care Episode與逾核定期結案，覆蓋先前跨歷程設計假設

**[使用者明確核准的青壯業務規則]** 本所同一個案的青壯服務全部在**一次服務歷程 Care Episode**完成；超過衛生局核定時間便依行政程序**結案**，治療所**不會再接同一個案的另一筆青壯服務歷程**。因此取消正常青壯須跨Care Episodes彙總使用次數的設計需求；以單一歷程呈現已完成、預約、剩餘等額度即可。**只適用青壯**，其他政府方案及年度/核定期別仍按自身規則，不硬改共用資料模型。

**[與前一決策差異]** 舊「補助到期但歷程進行中保留顯示且不可自動結案」作為**未經確認不得自動改資料或藏資料**的安全原則仍適用；此次更明確的是青壯**行政上應結案且不再開第二筆青壯歷程**，而不是授權AI或公式自動批次改成結案。逾期未結的紀錄仍要可見供行政處理。後續如需自動化關案，須獨立規格、測試、授權及回復方案，不從本句推導。

**[Notion TEST實際修改]** 原[個案額度View](https://www.notion.so/3f68ca66aa4d81cca3b4ee43b4bd8dcf?v=4038ca66aa4d81a3ab1a000ca3244dce)已更名青壯115單一歷程額度、把可切換其他方案的Quick Filter改為固定青壯115 Price Plan Relation FILTER、新顯示開案與結案日期；查詢22筆且全部屬115期。TEST工作台②相應更新入口及一段青壯結案說明。22筆中1個個案關聯2筆青壯歷程，兩筆都帶**測試標記**；僅為已有資料例外待核，未擅自修復。其餘來源、Formula、Relation、業務列與正式系統未更動。Google Docs跨年UX規格追加第十七節，本回合後讀回確認。[詳細驗收](audits/subsidy-usage-views-2026-10-24.md)。

## 2026-10-24｜青壯額度 Views 續作唯讀回歸（15時）
- **[LIVE VIEW / SOURCE PASS]** 重新 Fetch「補助方案管理｜TEST」頁、Price Plans / Care Episodes / Sessions Data Source Schema（30／50／67欄），及治療所、青壯單歷程、心理師週額度3個原生 View。首頁仍保留「人工核對→Care Episodes 選方案」、單一歷程／期滿行政結案說明、原資料庫入口及無黃色提示。治療所 View 專用「補助＋政府方案」、青壯 View 固定115方案實例 Relation、心理師 View 在職臨床心理師篩選均未變。
- **[VIEW ROWS PASS]** 當次原生 Saved View 查詢：政府方案1筆、青壯115 Care Episodes 22筆、心理師週額度2筆，三者均 has_more=false；22筆皆「進行中」，依個案Relation去重21位，其中1位重複兩個青壯歷程，保留待人工核對；22筆結案日皆空白。當前Price Plan表列開始2026-01-01、結束2026-12-31，不代表每位個案首次服務三個月截止已驗。
- **[OPEN DATE CONSISTENCY PASS]** Saved View 的22筆 Care Episodes 中，20筆 `開案日期` 非空、2筆空白；比對 `😶 個案` Relation 確認兩筆空白者正是同一個案的兩筆標記 [TEST] 重複歷程，與前次稽核「該兩筆開案日期皆空」一致，**不存在先前誤記的『全部22筆開案日空白』衝突**。22筆結案日仍全空白，未改任何歷程狀態、日期或關聯。
- **[NUMERIC BLOCKED]** 同一 Price Plan 的核定總額、已完成、已預約為 `rollupResult://` 參照，已占用／剩餘為 `formulaResult://` 參照；Care Episodes 的完成／預約／剩餘與 Staff 本週有效占用／他處／狀態亦僅返回 Rollup / Formula 結果參照。另用 Price Plans 最小 `rows` 查詢回傳相同參照。無原生可核算數值、公式原碼，不能以22筆歷程或歷史Sessions狀態推定實際額度通過。
- **[SCOPE/NO NOTION WRITE]** 本次僅唯讀驗證，Notion原業務列／Schema／Formula／Relation／View／分享權限、Google Docs、Billing、GAS、Cloud Run／Session／部署完全未改；新增GitHub匿名驗收紀錄。`00.config_notion` 以名稱搜尋仍未精確定位；真人UX、載入效能、角色權限、計數與本地契約逐人截止日尚未實測。GitHub追加文字可由版本紀錄精準撤回，任何 Notion 資料無須回復。

## 2026-10-24｜青壯115使用額度畫面數值：使用者人工驗收 PASS
- **[USER CONFIRMED / VISUAL NUMERIC PASS]** 使用者檢視本輪呈現的三個 Notion TEST 額度 View 後，明確回覆「數值正確」。本所青壯115治療所政府補助使用額度、單一 Care Episode 個案使用額度、心理師本週使用額度的**目前畫面顯示數值**，列為使用者人工確認 PASS；「請使用者查看畫面數字」這一步完成，不因無法透過連接器直接取得原生數值而重做 View／公式。
- **[TECHNICAL LIMIT STILL OPEN]** 使用者的畫面人工確認**不是**本助手獨立取得 Notion Formula／Rollup 原生數字、逐筆公式驗算、不同核定期別／方案回歸、政府核銷、角色權限或效能 PASS。先前連接器僅回傳 formulaResult://／rollupResult:// 參照的客觀限制仍適用；留存既有技術 PENDING，而不是覆蓋成全部通過。
- **[SCOPE / NO NOTION DATA EDIT]** 本回合不修改 Notion Price Plans、Care Episodes、Sessions、Staff 任何資料列／Schema／Formula／Relation／View、權限，也未修改 Billing、正式 GAS／Cloud Run／Session／部署；原 TEST 重複歷程、屆期結案及其他政府方案的未驗項仍保留。
- **[GOOGLE DOCS READBACK]** 已在既有 [青壯跨年額度模型與 UX 規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit) 以 revision guard 追加第十八節使用者人工驗收，寫後回讀第十六、十七節與新第十八節均存在；[追加前原生備份](https://docs.google.com/document/d/1JTAtf8jUvvaE8rrvevDdhokkvAM9a3owdmXUhMS-Olw/edit) 亦已驗證無第十八節。回復只應精準撤銷該次新增段落，並保留並行修改；GitHub 亦可沿 commit 歷史還原新增節。

## 2026-10-24｜青壯啟用TEST：角色權限本階段暫緩、其餘驗收續作
- **[USER DECISION / DEFERRED]** 使用者明確表示「角色權限目前無法設定，不需要處理，其他部分繼續完成」：本階段 Notion TEST 的角色權限設定與真人分角色驗收不再列為阻擋條件，狀態改 **DEFERRED（暫緩／不適用本階段）**，絕不標記 PASS，亦不更動任何分享設定。正式系統後端權限／fail-closed要求不因這項暫緩而解除。
- **[LIVE SCHEMA + VIEW PASS]** 重新 Fetch Price Plans／Care Episodes／Sessions／Staff／心理師補助週額度 Schema 與政府補助工作台；政府總額、青壯單一歷程及心理師週額度 Views仍存在，工作台既有入口與無黃色提示維持。Price Plans非刪除來源完整取回7筆，只有1筆政府方案（青壯115）；因此「多政府方案同時使用、同方案不同年／核定期」**尚無獨立測試案例**，不得冒稱通用公式跨方案驗收 PASS。
- **[UX LINK STRUCTURE PASS / PERFORMANCE PENDING]** 原工作台及個案與歷程入口可Fetch；青壯人工資格核對→Care Episodes選Price Plan→方案、個案、心理師額度Views的連結存在，沒有回復已撤回黃色警示。此為路徑結構驗證，不是使用者實際點擊、任務時間、操作步數或Notion網頁載入速度測量；連接器往返時間不等於前端效能。人工畫面額度數值的 USER CONFIRMED PASS 保留。
- **[SAFE STOP / SCOPE]** 不建立第二個政府補助／年度方案、不改已啟用青壯Price Plan、Sessions、Episodes、Staff、週回報及其 Schema／Formula／Relation／View／權限；不改正式GAS／Cloud Run／Session。精確`00.config_notion`仍未定位，TEST字首不保證與啟用資料隔離；新增核心結構與真正隔離多方案端到端驗收須先提供前後比較並取得明確核可。此回合僅更新版本化驗收／規格，保留可回復性。
- **[GOOGLE DOCS VERIFIED]** [跨年度額度模型與UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit) 已用 revision guard 追加第十九節，修改後原第十八節與第十九節均回讀存在；[修改前備份](https://docs.google.com/document/d/1X0X71wtOR0Nw3RD-DdrGvVOxR9BfbhjiB4W0m1BTiew/edit) 回查未含第十九節。可保留並行修改後精準撤銷新增段落；本輪無Notion業務資料需回復。

## 2026-10-24｜他處無接案心理師免每週回報：已確認需求與待核可設計
- **[USER-APPROVED OPERATIONAL REQUIREMENT]** 使用者明確要求：**確定沒有在其他地方接案的心理師，不需每週確認他處使用次數**。這取代「所有在職心理師無當週回報一律待回報」的過度一體化操作要求；不意味未確認者皆可視為0，亦未核可現在直接重寫公式或批量套用現有員工。
- **[LIVE SCHEMA READ / CAUSE]** 重新讀Staff 55欄、心理師補助週額度19欄、Price Plans 30欄及在職心理師週額度View；Staff現有「執業類型」Select只有「本所執業／支援報備／不適用」，不能推導出該心理師是否在本所以外接案、是否在他處參與青壯。Staff既有`青壯本週他處顯示_自動`及`青壯本週額度狀態_v2_自動`是共享Formula，原碼僅`formulaCode://`參照未可驗證；現有週回報的`他處回報已確認`＋`他處已占用`仍是每週資料來源。
- **[PROPOSED MINIMAL DESIGN / NOT YET APPROVED]** 初期以Staff增加3個小欄位為候選：「他處接案情形」Select＝未確認／已確認無他處接案／有或可能有他處接案；「確認日期」Date；「免週回報有效至」Date（經確認且不可自動跨核定期別承接）。絕不直接借用`執業類型=本所執業`作免週報。已有外部接案者維持原週回報；確認全無外部接案者在聲明有效期間不須新建每週0次資料，使用本所Sessions計數並由週額度公式將「本所外」視為已確認0；其他未知、逾期、相矛盾、有外部案件而未回報時fail-closed。
- **[SCHEME SAFETY]** Staff「在其他地方完全沒有接案」是跨方案皆成立的更嚴格事實聲明，不把特定青壯115數值、週6次或自然年底寫死到共用欄位。若將來要讓「其他場所有自費案件、但本期不提供指定政府方案」的人也免週回報，須另以Staff＋Price Plan實例ID管理本期聲明，不能僅憑Staff單一全域旗標替不同方案推定0；本次不新增資料庫或專年旗標。
- **[COMPARISON / ROLLBACK / SCOPE]** 現況每週所有人員皆可能被當成缺他處回報；建議改成僅已核實無外部接案者免週報，減少重複記錄與人工確認。風險是人員變更未申報或聲明逾期、原Formula依賴不明；須先備份Staff Schema及涉及的Formula/View／原值、驗證再最小修改，失敗時精準恢復3欄所涉設定／公式舊版本，保留並行改動及業務列。此輪**純設計＋唯讀核對，未寫Notion或Google Docs、未改正式系統**；因涉及新增Staff欄位及共用Formula，分級C，**尚待使用者對候選實作明確核准**。

## 2026-10-24｜使用者核准免週回報三欄位：Notion TEST已建立，公式整合硬停止
- **[USER APPROVAL]** 使用者回覆「同意繼續」，明確核准前一回合之三欄位方案：確實沒有在其他地點接案的心理師免每週重複確認；他處接案／可能有接案者按週回報。這是設計與最小實作核准，**不是**授權猜測現行共享公式、替現有心理師批次填零或覆蓋相關業務紀錄。
- **[NOTION STAFF SCHEMA WRITE / READBACK PASS]** 經重新 Fetch，TEST Backend 的既有 Staff Data Source 原有55個欄位、無目標3欄；以一筆明確DDL新增 `他處接案情形` Select（未確認／已確認無他處接案／有或可能有他處接案）、`他處接案確認日` Date、`免週回報有效至` Date。寫後重新 Fetch 為 **58欄**，三欄型別／選項吻合；現有在職心理師週額度 Saved View仍 **2筆、has_more=false**，新欄對該兩筆皆留空，**未設定任何人的免回報資格**。
- **[OLD VIEW/FORMULAS UNCHANGED]** 既有 Staff `青壯本週他處顯示_自動`、`青壯本週額度狀態_v2_自動`之Formula codeUrl與寫前相同，原心理師週額度View名稱、五個顯示欄完全一致。未修改Staff現存任何人員資料、週回報、Price Plans、Care Episodes、Sessions、Billing、其他Data Source Schema、Relation、Role、GAS或部署；暫無新增重算公式的運算負荷。
- **[FORMULA HARD STOP / FEATURE NOT LIVE]** 當前Notion Fetch仍只見Formula `formulaCode://`參照，直接Fetch參照回 `validation_error`，尚無全部現行公式**完整原文**、依賴、可驗證基準與隔離TEST；按專案硬停止規則**沒有更動共享公式**。因此目前「免週回報自動判斷」**尚未實際啟用**；人員填選「已確認無他處接案」也不會自動使本週額度放行，原有缺回報待核對規則仍適用。下一步需找出目前完整公式及對應回復基準，隔離測試再做最小公式整合，不能假稱全部完成。
- **[BACKUP / ROLLBACK]** 寫入前已確認三欄皆不存在、原Staff55欄、原View五顯示欄及兩個既有Formula codeUrl。需回復時先重讀最新Schema、先確認無任何人已使用新欄和無並行修改，再僅移除這次新增的三欄（現均空白）；不得移除其他Staff欄位或覆蓋原Formula／Role／業務列。`00.config_notion`精確原件仍未定位，這次使用當次直接Fetch的實際Data Source而非GitHub舊ID。
- **[GOOGLE DOCS VERIFIED]** [現用跨年額度UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit) 以revision guard追加第二十節，已重新讀回，第十九及二十節均存在，明確保留公式未啟用狀態；[修改前備份](https://docs.google.com/document/d/1XlRg7xVs1dV8Apey5V0EJLhHv2w-ikPP-c-bEZnETek/edit)重讀無第二十節。撤回時精準移除新增節，保留其他並行修改。

## 2026-10-24｜免週回報：公式原文安全追查與依賴定位（唯讀，尚未啟用）
- **[LIVE DEPENDENCIES VERIFIED]** 重新Fetch現行Staff58欄、心理師補助週額度19欄、Sessions67欄、Price Plans30欄及心理師額度View。Staff `青壯本週他處占用_自動`和`青壯本週他處已回報_自動`均從`🎫 補助週額度紀錄`關聯，對週回報Formula做SUM Rollup；Staff `青壯本週有效占用_v2_自動`從`關聯Sessions`的會談計數Formula SUM Rollup；週回報`心理師週上限_帶入`則Rollup Price Plans週上限。最終顯示／狀態為Staff `青壯本週他處顯示_自動`及`青壯本週額度狀態_v2_自動` Formula。上述只為可驗證Schema鏈，**Formula內部完整依賴仍未取得**，不能把空SUM當「已確認0」。
- **[SOURCE SEARCH / HARD STOP]** 已讀main最新基準、過去23章完整設計備份、7個既有青壯v3.x規格／備份、另外4份原Schema／View備份、三份Notion TEST設計與驗收紀錄；僅有舊案例數值/行為PASS、Formula名稱或`formulaCode://`參照，**未見與現在相同的完整原文**。Notion `fetch(formulaCode://...)` 仍不支援（validation_error）；故不重寫共享Formula、不建立新Relation／欄位或業務測試列，也不調整既有2名心理師。
- **[OFFICIAL API vs CONNECTOR]** 由[Notion官方資料來源API](https://developers.notion.com/reference/retrieve-a-data-source)及[Property object說明](https://developers.notion.com/reference/property-object)確認官方認證後的 Data Source Property含`formula.expression`；現有Notion connector的`fetch`卻只顯示`codeUrl`指標，未提供直接請求原始API的已授權動作。不能傳Token到對話、GitHub或Web，也不能以歷史備份／自編公式覆蓋當前業務邏輯。
- **[INTEGRATION GATE]** 必須先取得當前Staff `青壯本週他處顯示_自動`、`青壯本週額度狀態_v2_自動`兩份Formula完整原文（在Notion屬性→編輯公式複製），再核對依賴的週回報公式完整原文、製作**可回復的原始表達式備份**及最小差異，才能在確實隔離的TEST驗證免回報、已確認0、未知、期滿、週中異動、衝突、週日換週、跨方案期別，切勿把本輪視為功能已啟用。
- **[UNCHANGED/TEST]** 本輪Notion全部零寫入，Staff新增3欄保持先前已完成狀態、原共享Formula／View／Relations/Rows及本期Price Plan不變；未啟用自動免週回報，角色權限DEFERRED，未進行真人效能測試。回復僅涉及本回合文件增補；本輪不需Notion資料回復。
- **[DOCS VERIFIED]** [Google Docs現行青壯額度UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit) 已以revision guard追加第二十一節，寫後回讀確認第二十、二十一節存在；[修改前備份](https://docs.google.com/document/d/16pDQkusnEuRsqLMct8-R1eU4HnzRsv0ni5uSm2sr-dQ/edit) 回讀無第二十一節。精準回復僅撤銷新增文字，保留其他編輯。

## 2026-10-24｜使用者要求學習成果實際活用：補助工作台UX v3獨立預覽（待真人確認）
- **[USER UX GATE]** 使用者明確反映Notion版面仍醜且難用，質疑學習成果是否真的被活用，要求先確認實際設計成果再繼續其他功能。這是修正設計優先順序的要求，**不是對UX v3最終版面的審美核准**；青壯免週報Formula工作線維持暫緩，角色權限依原決定DEFERRED。
- **[LIVE TEST PREVIEW]** 原[政府補助工作台](https://app.notion.com/p/3f68ca66aa4d81cca3b4ee43b4bd8dcf)未覆蓋，在TEST行政管理下建立[UX v3獨立預覽](https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f)。首屏3種額度入口（治療所／個案／心理師），接著2張日常任務卡，歷史備查收合，底部3張精簡Linked Views；使用者可真實開啟並比較，不是靜態概念圖。
- **[LEARNING TRANSFER]** 對照Notion官方「閱讀者導向＋Callout／Columns／Toggle」、「減少首頁Inline DB與顯示屬性」、「各View獨立配置」及Business OS／Company OS／營運Dashboard範本之Quick Actions。實施成果：同一用途原頁7個Inline DB→預覽3個；治療所顯示欄11→7、心理師5→5、個案11→8；不新增假KPI、黃色警示或資格工作流，亦不宣稱完成過去要求1,000／10,000篇模板研究。
- **[HUMAN/PERFORMANCE PENDING]** 操作入口可見、配置與資料範圍PASS，**未**證明視覺舒適度、真人1-click體驗、手機排版或實際網頁載入變快。待使用者真實比較完成三任務：首屏找到三額度並點入、開始個案選方案、辨識免週回報公式仍未啟用。未獲認可不覆蓋原工作台、不續作公式。回復僅精準撤銷新預覽與其3個Linked Views，原頁已保留。
- **[EVIDENCE & DOCS]** 實際來源→設計→原生Notion實作及回查詳見[專項稽核](audits/subsidy-ux-v3-learning-applied-2026-10-24.md)；[Google Docs跨年額度UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)新增第二十二節並回讀，已建立[增補前備份](https://docs.google.com/document/d/1J3Z9zhvjtb53Ik06_JxTXobQ1s0oKsR1eyAc5WxYcpQ/edit)。

## 2026-10-24｜使用者驗收採逐題、具體操作、簡碼回覆（已確認）
- **[USER CONFIRMED]** 使用者指出「請評估美觀、直覺、好不好用」太籠統，要求每次請使用者驗證時：**逐題明確列出要點什麼／看什麼／通過條件**，提供容易回覆的固定選項（A=符合、B=不符合、C=未測試），可只回「1A 2B 3C」等簡碼，遇B才選擇補一句原因；**不應要求自由敘述整體感想**。
- **[TEST UX V3 CHECKLIST]** 本輪新預覽 https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f 。本次人工驗證四題：(1)開頁第一眼能否看到並區分「治療所／個案／心理師」三額度入口；(2)點「查看治療所本期額度」，能否看到正確的本期補助額度表；(3)回預覽點「開啟個案與服務歷程」，能否找到既有歷程／收費方案入口（只看不更動）；(4)點「查看心理師週額度」，能否看懂本週用量及狀態；(5)整頁字距／卡片／表格是否容易閱讀、視覺舒適。每題可選A/B/C，最後可選擇補充不順手部位。
- **[ACCEPTANCE LEVEL]** 之前數值與Linked View範圍的結構PASS維持；上列5題尚待使用者真人作答，不能填PASS或猜測。只需在現有Notion UI導覽、不建立或修改實際個案／Staff／會談列；新TEST預覽與舊頁都連接原資料庫，標記TEST不構成隔離。原GAS、Cloud Run、Session、共享Formula、Role全部保持不變。
- **[GENERAL RULE]** 以後所有需使用者驗證的 Notion／專案功能，每題給明確入口／操作／預期結果／選項，將「不用測」、「無法測」、「失敗」分開；只問此輪所需的最少題數，能用連接器自動驗證的不要轉嫁使用者。使用者提供簡碼後逐題記錄成功／不成功／未測，失敗先針對該題最小修改，沒有完成的驗證不假稱通過。

## 2026-10-24｜使用者實測UX v3：1B～5B全部FAIL；同頁直顯v4已建立（待驗收）
- **[USER CONFIRMED / UX v3 ALL FAIL]** 使用者逐題回覆 `1B 2B 3B 4B 5B`，5/5均不符合；第3題找不到先前指稱的「個案與服務歷程」操作。明確需求：**資料直接在目前頁面顯示，不要靠點擊跳別頁查看；大量說明文字應移除，一眼就能看懂**。v3原本資料範圍1／2／22的結構PASS不等於UX PASS，實際操作／視覺仍FAIL；先UX，後免週報Formula。
- **[CAUSE / MINIMAL FIX]** 原TEST v3預覽頁先顯示介紹、3張額度跳頁卡、2張任務跳頁卡及長文字，3張真正資料表卻放在最底下。已將**同一個預覽頁** https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f 更名直接顯示UX v4，完全移除頂部卡片與跳頁說明，改為四段短標題後立即放4張**inline Linked DB Views**：治療所額度、心理師週額度、青壯個案額度、進行中服務歷程之「💲收費方案」可見且可在原生View直接編輯的欄位（驗收時只看不操作業務列）。歷史／他處待確認提醒保留在唯一收合區，不新增黃色警示。
- **[BACKUP/ROLLBACK]** 已在編輯前原生Duplicate v3頁面並Fetch確認保有三張舊Linked DB與原卡片；備份 https://app.notion.com/p/4038ca66aa4d811eafe0c857a6394638 。原官方TEST工作台 https://app.notion.com/p/3f68ca66aa4d81cca3b4ee43b4bd8dcf 未觸碰。僅v3預覽頁與其專用View顯示欄變動、新增一張同源Care Episodes Linked View；要回復先核對並行變更，以備份精準還原預覽頁與v3既有SHOW欄位，移除第四Linked View但不刪除原Care Episodes資料庫。
- **[MANUAL RETEST GATE]** 請真人逐題驗證：①開頁是否立即看到「治療所本期額度」表，不點跳頁；②下捲是否直接看到心理師與個案兩表；③「服務歷程」表是否直接顯示「💲收費方案」並知道可在原頁操作（**勿更動真資料**）；④整頁是否少文字、容易閱讀。各題A符合／B不符合／C未測。使用者尚未回覆，不得將v4寫作UX PASS或直接覆蓋原工作台。
- **[DOCS VERIFIED]** [現行Google Docs規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)新增第二十三節；讀回確認22/23並存，明示五題FAIL與v4。修改前原生Google Docs[備份](https://docs.google.com/document/d/1SKgodaTjbxWatRZB-nrQz0IyxptQ1Dh7__8jecQpmrU/edit)已讀回確認無第23節。

## 2026-10-24｜UX v4使用者4/4 PASS；新增首頁異常與最後一次候選提醒（TEST待驗）
- **[USER CONFIRMED / V4 PASS]** 使用者對既有UX v4四題回覆`1A 2A 3A 4A`（4/4真人操作PASS）；不重測或改寫為其他結果。同一回覆新增三項需求：①質疑在首頁展開38筆「服務歷程｜直接選收費方案」的必要性，②警示異常清單及下一次為最後一次提醒應在首頁直接看到，③需解釋當前資料庫設計。**這是後續新驗收項目，不得把舊4A當新增警示通過**。
- **[UX V4 REFINEMENT / ACTUAL WRITE]** 原獨立TEST預覽https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f 已以原生Notion View與內容最小修改：頁面頂部先呈現`⚠️ 青壯｜待核對資料`、`⏳ 青壯｜最後一次補助候選（剩餘1次）`兩張真正的inline Linked Views，下方保留既有三張治療所／心理師／個案額度Table，最後原38筆廣義Care Episodes「直接選收費方案」改為 `設定收費方案（非每日額度）` Toggle，不再佔首頁每日判讀；另有最末`資料來源與使用範圍`短Toggle。寫後 Fetch確認**六個**inline Linked Database blocks、正確標題順序、底部兩個Toggle，未恢復舊的黃色資格核對警示。
- **[ANOMALY VIEW / VERIFIED SCOPE]** 新建`view://4038ca66-aa4d-81b5-a7fa-000cd34b7bdb`，來源Care Episodes真實現有Data Source；Filter為當前**青壯115 Price Plan實例Relation**、進行中、（開案日期空白 **OR** 他處使用已確認未勾）。Saved View查得**2筆**，兩筆皆開案日空白，其中一筆同時他處未確認，**不是三筆**。此View僅代表列出的兩類可驗證待核對，不代表涵蓋所有數值超額、期別逾期、Sessions方案衝突等異常。
- **[FINAL-USE ALERT / CANDIDATE NOT CONFIRMED]** 新建`view://4038ca66-aa4d-81e3-bfbd-000cfc0ac598`，Care Episodes Filter為當前青壯115 Price Plan實例Relation＋進行中＋既有`個案補助剩餘_自動` Formula在Notion Saved View中精確顯示文字`1`。回查**11筆**，SHOW已完成、已預約、剩餘額度及個案狀態。這表示**剩餘1次的候選**，不能保證下個已預約療程就是補助最後一次；需驗證預約、他處已用／未知、方案特定期別及公式完整expression後才可提高精度。無自行修改公式、標記完成或結案。
- **[BACKUP / IMPACT / ROLLBACK]** 修改前原生Duplicate v4（4張Linked Views）並Fetch核對：https://app.notion.com/p/4038ca66aa4d8159b4e5daf90a4ae662；兩個新Views加上、重排前另Duplicate 6張DB備份：https://app.notion.com/p/4038ca66aa4d819482bbd663a0e4fe4d。曾出現Notion移動Toggle位置不符合預期，已以安全次序重排及局部更新，重Fetch證明位置正確。要回復先讀當前頁與並行變更、精準保留原業務Linked DB並移除兩張新警示；原業務資料表、原營運Views、原共用Schema／Formula／Relations／會談、Price Plans、Staff、週回報列、權限、GAS／Cloud Run全不變。
- **[DOCS VERIFIED]** [Google Docs青壯跨期UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)已新增第24節，回查第23／24節共存與4A＋新需求；[增補前備份](https://docs.google.com/document/d/1kEm7zDMddObchiJfritf9b21TaIJPDsa7i8_uEYlgf4/edit)重讀無第24節。

## 2026-10-24｜UX v4.1驗收1A／2B／3A／4A；僅修第2題至v4.2
- **[USER VERDICT]** 使用者送出UX v4.1結果`1A 2B 3A 4A`，第1異常／第3三額度／第4次要收合均PASS保持不變；第2「最後一次提醒」明確FAIL，僅單點修正第2，不重測其他3項，勿繼續青壯免週報Formula整合（仍NOT LIVE）。
- **[CAUSE CONFIRMED]** 舊第2 Alert View以`個案補助剩餘_自動`顯示文字1篩出11筆；用同一Care Episodes之`💬 關聯會談`追查Sessions狀態，8筆為已完成1＋已預約1（預約只是青壯三次中的第2次），3筆為已完成2＋未預約（最後一次待安排）。因此原來11筆不能稱「下一次已預約就是最後一次」，源頭是未區分「剩餘可用次數」及「已占用預約」；數字與匿名來源經回查，不複製個資。
- **[V4.2 LIVE TEST VIEW CHANGE PASS]** 唯一改動現有專用View `view://4038ca66-aa4d-81e3-bfbd-000cfc0ac598`：名稱改`⏳ 最後一次已預約｜額度占滿待核對`；保留同一青壯115實際Price Plan Relation＋進行中，Formula Filter由原文字`1`改為文字`0`；SHOW加入`下次會談預約_自動`、`他處使用已確認`，仍顯示已完成／已預約／剩餘／狀態。Saved View查得3筆，透過對應Sessions匿名逐筆二次核對**3/3均已完成2＋已預約1，預約日期完整、他處已確認0**。這是本日期／本方案已預約最後一次之核對候選，不能當作Notion公式完整表達式或跨期規則自動正確已驗。
- **[LIVE PAGE + PRESERVATION]** 同一TEST預覽 https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f 更名 UX v4.2；僅第2區短標題改為「⏳ 青壯｜最後一次已預約（待核對）」及收合區對應說明。Fetch確認原第1異常2筆的View與原3額度View及兩Toggle保留，頁面仍六張Linked DB且無新的展開表。Price Plans、Care Episodes、Staff、Sessions、補助週回報等原始資料列與Schema、Relation、Formula／正式營運Views、權限、GAS／Cloud Run均不變；效能未新增展示表，但真人載入未量測。
- **[BOUNDARY/OPEN ISSUE]** 3筆`已完成2＋尚未預約`目前在原「個案額度」表可見，但**未**收進「最後一次已預約」提醒；要自動細分「最後一次待安排」與「已預約最後一次」而不漏人，仍需能被Notion View正確保存的原生條件或安全新增的Formula。隔離TEST探測中對Rollup`本歷程已完成_帶入`設定FILTER時工具未保留該條件，不能將不生效之View當自動排除依據；主View現階段不宣稱跨期／跨方案全部有效。後續依使用者選項決定是否另設待安排提醒。
- **[BACKUP/ROLLBACK]** 修改前已原生Duplicate UX v4.1頁 https://app.notion.com/p/4038ca66aa4d81d89cb1e7c1a6c12273 ，Fetch證實原6張Linked Views與舊提醒標題；備份頁**後續增加一張TEST過濾探測View（共7張）**，不宜全頁盲目覆蓋。原提醒View完整舊條件（PricePlan Relation＋進行中＋剩餘文字`1`）、舊SHOW已記錄，回復需讀目前配置後只改回舊Filter及SHOW並精準恢復第2區標題；原營運頁面與原資料庫不需回復。Google Docs原生修改前備份：https://docs.google.com/document/d/1OUxhsMSIJZBOipqjwJDmOv3n_L48TGZT_oKv1K-axu8/edit 。
- **[DOCS VERIFIED/RETEST]** [Google Docs青壯方案規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)已以revision guard增補第25節，回讀原24與新25皆存在；備份第25節不存在。第2題v4.2真人驗收**PENDING**，第1／3／4保留原A結果不重測。

## 2026-10-24｜UX v4.2 最後一次補助提醒：使用者人工驗收PASS（4/4完成）
- **[USER CONFIRMED / UX PASS]** 使用者明確點選「UX v4.2 第2題：A，現在符合需求。請記錄PASS，保留其他已通過項目。」記錄第2題「最後一次已預約提醒」**使用者人工UX PASS**，原第1異常、第3三額度直顯、第4次要收合均保留既有PASS。四項UX驗收完整為1A、2A(v4.2)、3A、4A；舊v4.1第2題B仍是歷史失敗紀錄，勿改寫過去。
- **[CURRENT TEST CONFIRMED / NO NOTION WRITE]** 唯讀Fetch確認現行[TEST UX v4.2](https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f)仍有第2「最後一次已預約（待核對）」區、異常警示、三種額度資料表、六個原Linked DB與兩個Toggle；第2專用View `view://4038ca66-aa4d-81e3-bfbd-000cfc0ac598`仍以當期Price Plan、進行中、剩餘0篩選，未改業務資料或計算。
- **[ACCEPTANCE LIMITS / FUTURE WORK]** 這是使用者對**版面及提醒呈現**的驗收，不代表Formula原文已取得、跨方案／核定期別通用公式、效能或權限PASS。3筆尚未預約但剩餘最後1次的歷程未在「已預約」提醒中，不另新增待安排警示（使用者此次確認A並未要求擴充）；角色權限DEFERRED。Staff免每週他處0回報的Schema三欄仍存在，但共享公式整合仍NOT LIVE，**本輪不續作**。
- **[DOCS/ROLLBACK]** [Google Docs青壯UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)以revision guard新增第26節並回讀確認原25與新26共存；[增補前原生備份](https://docs.google.com/document/d/1t-HtAnmQjc9LSwXh02vrnwsdgfrF5wVHKoXxrcYHV_k/edit)已讀回第26節不存在。本輪Notion沒有寫入、沒有新效能或權限影響，無Notion回復作業；需撤銷文件時只移除本節，保留並行修改。

## 2026-10-24｜青壯完成核定次數但未結案：預約提醒應改為轉自費或結案
- **[USER CONFIRMED REQUIREMENT]** 使用者要求青壯方案完成3次但Care Episode仍在進行中時，個案與服務歷程管理頁不得繼續顯示一般「預約下次」，而應提醒「轉自費或結案」。僅是對提醒流程的明確需求；不得擅自結案、改會談收費方案或直接按未核實的「青壯轉自費」資料庫按鈕。既有UX v4.2四項人工PASS保留。
- **[LIVE CAUSE]** 重新Fetch實際TEST `02_Cases and Care Episodes` https://app.notion.com/p/a188ca66aa4d82c69764810ab99f8663 及其linked DB `https://app.notion.com/p/68f8ca66aa4d83deb2060154fbc3a052`：原 `view://0128ca66-aa4d-83a6-8711-08f23fa15fce`「未預約下次會談」以Episode狀態進行／待辦群組AND`下次會談預約_自動`=`未安排`判斷，完全**沒有補助已完成達上限排除條件**（當次Saved View 32筆）。Cases還有`下次會談預約_自動(顯示)`、Episodes有`歷程摘要_自動(顯示)`共享公式；需同時核對文字呈現，不可只改View但保留其他地方的錯誤提醒。
- **[ACTUAL TEST COHORT]** 現行115青壯Price Plan的每案上限=3，當期22筆青壯Care Episodes匿名連結41筆Sessions；`有效已完成≥3且仍進行中`為**0筆**，已完成2＋已預約1有3筆。因此找出結構風險不代表「完成3的提醒」已具Notion原生PASS；不得改真實會談狀態做測試。
- **[PROPOSED SCOPE AND PRIORITY]** 最小實作預計僅在Care Episodes按**實際Price Plan實例**取該期每案上限並計對應`已完成`的Sessions（取消、改期、no-show、一般自費與僅預約不計），若Episode未結案且已完成≥核定上限，優先提示`補助次數已完成｜轉自費或結案`，從普通`未預約下次`排除；同時若已預約下次則加獨立超額預約核對提示。不滿額者仍走原流程，已轉自費者依自費規則，已結案者不提示。外部未知不得被當0，但已在本所確認完成滿額時應顯示處置提醒，外部待核對可另列；跨方案／期別各自算。
- **[HARD STOP AND TEST]** Episode與Cases原Formula `formulaCode://`皆無完整原文、`青壯轉自費` Button現有Action也不可從連接器驗證；不能猜測覆蓋共享Formula，更不能改`💲收費方案`關聯導致已完成歷史補助紀錄統計消失。實作前先取得可回復的原Formula／按鈕配置與完整依賴、核對設計前後及獨立TEST隔離，重要結構/公式修改另須精確核准。本輪僅唯讀＋離線**11/11決策案例PASS**，不是Notion本機Formula、UI或週限驗收；無Notion資料、Schema、View、Formula、角色權限、正式GAS改動。
- **[SPEC & BACKUP]** [跨期方案UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)已以revision guard追加第27節，回讀第26/27節；[新增前備份](https://docs.google.com/document/d/1lT4mzcL4lVhvIBIePxdiFNCRUcXCIypSzwTFY6wVw3o/edit)回讀沒有第27節。本輪沒有Notion變更需回復；要撤銷本輪文件變更精確撤去第27節／GitHub本段並保留其他同步修改。角色權限維持DEFERRED，免週回報Formula仍NOT LIVE。

## 2026-10-24｜滿額後轉自費或結案：使用者已核准，但公式與按鈕無法回查而硬停止
- **[APPROVAL]** 使用者同意在 Notion TEST 為補助額度完成且未結案的 Care Episode 顯示「轉自費或結案」，取代普通未預約提醒；並明確要求先取得原共享公式及 `青壯轉自費` 按鈕的安全基準，未取得時停止覆寫。
- **[LIVE SOURCE / BLOCKER]** 重新Fetch實際「個案與服務歷程管理」及原「未預約下次會談」View，原條件僅 `狀態=進行中／待辦` 且 `下次會談預約_自動=未安排`，沒有補助滿額排除。Care Episodes原`下次會談預約_自動`、`歷程摘要_自動(顯示)`、`個案補助剩餘_自動`、`個案補助狀態_自動`、Cases `下次會談預約_自動(顯示)`等公式在Notion connector只提供codeUrl，Fetch `formulaCode://`與`collectionProperty://`均validation_error；按鈕`青壯轉自費`只呈現type=button、無action。Google Docs舊規格與備份亦無可證明為現況的完整原文；`00.config_notion`未找到精確原件。
- **[HARD STOP]** 依使用者明示的停止條件，**本輪對Notion全部唯讀，不改任何Formula、Button、View、Schema、Relation、Episodes或Sessions資料列**，不以Formula「剩餘0」取代真實已完成達上限（已預約最後一次但未完成亦可能剩餘0），不觸碰原先UX v4.2四項使用者已通過的介面。
- **[ACCEPTANCE]** 按當次真實方案資料，青壯115每案上限3，22筆青壯Care Episodes關聯41筆Sessions；目前已完成3且尚未結案的案例為0，不能宣稱新增滿額分支已通過原生Notion回歸。前輪離線決策規則11/11為設計測試，**不是新功能實測**。此項標記`APPROVED / BLOCKED BY MISSING EXACT FORMULA & BUTTON ACTION / NOT IMPLEMENTED`，角色權限DEFERRED，免每週回報的Formula也仍NOT LIVE。
- **[RESUME & ROLLBACK]** 可安全繼續前必須讀取**現行**Care Episodes的`下次會談預約_自動`、`歷程摘要_自動(顯示)`、Cases的`下次會談預約_自動(顯示)`完整公式，以及`青壯轉自費` Button動作，再比對已完成Session與Price Plan上限／原方案Relation、備份原始定義、隔離TEST。不可用歷史猜測或要求Token；本輪無Notion寫入、無Notion回復作業，文件更新可精準撤回，不覆蓋並行修改。
- **[DOCS]** Google Docs[青壯方案額度UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)已追加第28節並實際讀回確認27／28共存；[本節前原生備份](https://docs.google.com/document/d/1ZgskUXhRdIGGjSV315csgl762xoMxyCQo1DC6f1gQ90/edit)已讀回不含28節。

## 2026-10-24｜已取得使用者提供的預約公式；截圖3個疑似舊Formula不可直接刪除（有Cases依賴）
- **[NEW USER SOURCE]** 使用者貼出Care Episodes `下次會談預約_自動`完整Notion公式；精確原文已存入[Google Docs跨期UX規格第29節](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)，並以revision guard寫入、讀回，附[新增前備份](https://docs.google.com/document/d/1QRBOf06I9tbzf3lN5UdaDJyt05u1CC35Si9QZFs56JA/edit)。**這是使用者提供的現行公式原文、未由connector獨立取回expression**；寫回前仍需比對當下編輯器。
- **[ROOT CAUSE]** 原公式只找`💬 關聯會談`中`預約時間>=now()`且不是`已改期/已取消`的下一筆預約，否則`style("未安排","red")`；並無政府Price Plan、每案完成次數、是否結案的先行分支，因此原`未預約下次會談`View會把已完成補助上限但未結案者錯誤列入。不可把`個案補助剩餘=0`直接等同已完成上限，因最後一次已預約也可能令剩餘0。
- **[USER DELETE REQUEST / HARD STOP]** 使用者另要求刪除截圖中的3個Σ青壯115欄位。Fetch現行Care Episodes(50欄)與Cases(49欄)確認三個**仍被跨資料庫Rollup直接引用**：Care Episodes `青壯115他處使用數_自動`(V3dWRw)→Cases `青壯115他處已使用_自動`；`青壯115他處回報有效_自動`(UGhgdQ)→Cases `青壯115他處確認筆數_自動`；`青壯115方案歷程標記_自動`(Wj1cQw)→Cases `青壯115關聯歷程數_自動`。空白或0不表示無依賴；**沒有DROP**，先提出安全隱藏或完整汰換後移除的路徑。
- **[SCOPE / BASELINE]** 目前已取得一段完整Formula作為候選修改基準，但Cases `下次會談預約_自動(顯示)`及Care Episodes `歷程摘要_自動(顯示)`仍僅formulaCode參照，`青壯轉自費` Button設定僅type=button、無動作詳情。依使用者「不知原文即停止覆寫」的核准條件，本回合不改任何Notion Schema、頁面排版、View、Formula、Button、業務資料；不自動結案、不覆寫既有補助Session歸屬。原UX v4.2 4/4 PASS保留，角色權限DEFERRED，免週報Formula未啟用。
- **[VISIBILITY RISKS]** Notion Data Source目前Fetch未暴露custom page-layout；使用page_layout隱藏三個欄位會影響整個Care Episodes來源的所有紀錄頁，不能未經確認用全新layout覆蓋預設版面。單純從個別View HIDE也不保證頁面屬性區不出現。此輪沒有Notion寫入及新增效能負擔，也沒有Notion rollback必要；Google Docs修改可只撤回第29節並保留並行編輯。

## 2026-10-24｜使用者要求永久刪除三組舊青壯115欄位與全部對應依賴（待安全清理）
- **[USER DECISION]** 使用者在確認截圖三個Care Episodes舊Σ欄位有Cases Rollup依賴後，明確要求「刪除所有對應的屬性」。解讀為**永久汰除三組來源與其真正無用的下游**，不是隱藏；不擴大為無差別刪除所有`青壯115`前綴的當期業務功能。此要求已有刪除意向，但尚未通過可靠恢復與無關公式依賴測試。
- **[LIVE DEPENDENCY MAP]** 本回合重新Fetch Notion TEST Care Episodes 50欄、Cases 49欄：Care Episodes `青壯115他處使用數_自動`(V3dWRw)→Cases `青壯115他處已使用_自動`Rollup；`青壯115他處回報有效_自動`(UGhgdQ)→Cases `青壯115他處確認筆數_自動`Rollup；`青壯115方案歷程標記_自動`(Wj1cQw)→Cases `青壯115關聯歷程數_自動`Rollup。均是真實Rollup targetPropertyUrl直接證據，至少六欄。
- **[UNCERTAIN INDIRECT DEPENDENCIES]** Cases現存`青壯115他處顯示_自動`(Formula UT55fA)、`青壯115額度狀態_自動`(Formula R0d3YA)及其他可能引用上述Rollup的公式/Views；Notion連接器僅有formulaCode參照、**無formula.expression**，不能證明刪除後公式完整。EP/Cases皆有原生`<page-layout>`設定含六欄或其顯示位置。此輪未取得完整可回復來源Formula與依賴閉包，故**硬停止，不執行DROP COLUMN**；不能先刪三個Cases Rollup後放任啟用公式錯誤。
- **[STATUS/SCOPE]** 0筆Notion寫入、原50/49 Schema、所有原業務資料／Views／Rollup／Formula／Button／Page Layout與原UX v4.2 4/4使用者PASS保持不變；政府補助滿額轉自費或結案提醒和免每週回報整合仍未啟用，角色權限DEFERRED，正式GAS/Cloud Run/Session不在範圍。本輪沒有執行Native Notion刪除、效能或還原驗收，不得標示清除完成。
- **[NEXT SAFE GATE]** 需從目前Notion取得被刪來源與受影響的全部公式完整expression、檢查其他Formula/View/Button依賴、保存每個Data Source的Schema/Page Layout及可重建之運算邏輯，先在真隔離TEST做依賴遷移與刪除順序演練，再確認跨期補助額度、Cases、Sessions與原有UI不受破壞。Notion屬性刪除再新增可能生成新property ID，**不能保證原生回復**，不得只用名稱與schema類型當安全備份。
- **[DOCS/BACKUP]** [青壯跨期UX規格第30節](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)已記錄原生字段級依賴與硬停止，guarded write/readback PASS；[修改前Google Docs備份](https://docs.google.com/document/d/1rmVZTz0J4e-7odp_Miff_W8pgNLd7-1F7hkpyfxnWro/edit)回讀沒有第30節。此次沒有Notion資料更動、無Notion回復。

## 2026-10-24｜舊青壯115六欄清理續查：預設View與TEST篩選仍有依賴
- **[LATEST READ-ONLY FINDINGS]** 重新Fetch現行Notion TEST，Care Episodes 50／Cases 49／Sessions 67欄未變；3個EP Formula→3個Cases SUM Rollup之property ID引用未變。新增明確的View依賴：EP原生預設View `view://2d38ca66-aa4d-8371-a9f1-88a498b2641b` 顯示三個待刪來源；Cases預設View `view://4138ca66-aa4d-8353-96ae-8846778f41fd` 顯示含三個Rollup及兩個下游公式等7個青壯115欄；Cases `[TEST] 青壯115跨歷程占用驗證` `view://4028ca66-aa4d-8189-8a07-000cb0dac95c` 以 `青壯115額度狀態_自動` 作原生Formula Filter。
- **[BLOCKED—NO DELETION]** 再次直接Fetch Cases `青壯115他處顯示_自動`與`青壯115額度狀態_自動`之formulaCode均得到 `INVALID_ARGUMENT validation_error`，下游完整expression及可回復基準仍缺。原生Care Episodes/Cases page-layout亦列出舊欄位，不能簡單`DROP COLUMN`六欄而遺留失效Formula/View配置。此輪**Notion零寫入、沒有任何DELETE或DROP**，只新增追查文件；原資料、原公式、原UX v4.2四項人工PASS、角色權限DEFERRED與正式後端皆保持不變。
- **[AUDIT AND RESUME GATE]** 新增可回讀[逐欄依賴稽核／刪除門檻](audits/youth-legacy-property-dependency-cleanup-2026-10-24.md)，含六欄SUM Rollup關係、三個View的SHOW/Filter、Page Layout與未完成檢查清單；[Google Docs設計第31節](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)寫入並回查，[前一版備份](https://docs.google.com/document/d/1EoOGkZ0WuX26u0KCKqVbqdhq-jCNrBuxD36pXs6_8M8/edit)不含第31節。若要真正永久刪除，先取得現行Cases兩個下游公式完整原文，追完可能間接依賴並通過隔離TEST與還原計畫；不把「需要使用者提供原文」視作使用者必須重述先前已給的Care Episodes預約公式。

## 2026-10-24｜使用者明確否決即移除，不累積無用實作
- **[已核准的長期原則／跨系統適用]** 使用者明確要求：「未來的實作和設計，只要我說不適合，就要直接刪掉，不要保留，否則會越來越多不必要的東西。」使用者的「不適合／不要／移除」即為對所指項目的**否決與刪除指示**；不得把已否決UI改成收合、隱藏、停用但仍堆在工作台，不得保留過時的重複TEST View、Formula、欄位、頁面、按鈕或流程當永久備案。清理範圍僅限明確遭否決的項目與已證明沒有其他用途的專屬依賴，不擴張到無關資料或並行修改。
- **[安全的實際執行]** 當回合先釐清可精確識別的目標、最新Schema／程式與下游依賴，保存**不出現在日常介面的短期回復備份**，先移除引用／安全替代，再**真正刪除**被否決的項目，寫後回查與回歸測試；完成驗收後按合理保留要求清理過時備份，不把舊版永久掛在使用頁。不能安全拆除的受引用資料、法定或審計必留紀錄、使用中其他模組及必要備份**不得強制破壞**：設為「待安全刪除／BLOCKED」，列出受阻依賴與解除方式，不冒稱已刪除，也不將單純隱藏當完成。GitHub的精簡決策／回復歷史不等於營運系統保留廢棄元件。
- **[本輪作用範圍]** 本次是管理準則確認／文件同步，不是核准不經檢查一次刪掉所有舊模組。此前青壯115三個Care Episodes Formula→Cases三個Rollup的永久刪除意向維持；Cases下游Formula expression仍不可取得，未通過安全門檻前**不執行DROP**。原Notion資料、公式、Views、歷程與UX v4.2驗收保持不變。

## 2026-10-24｜Notion TEST安全續作：清除已通過工作台的過時備份入口，滿額提醒13/13離線測試
- **[ACTUAL UX CLEANUP]** 已重新Fetch使用者UX v4.2四項已驗收PASS的[Notion TEST補助工作台](https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f)，以精確單次`update_content`**真的移除**原收合區的`[UX v4 原生備份]`舊連結；回Fetch確認連結消失，原6個Linked DB、2個Toggle、上方異常／最後一次已預約提醒與3類額度表全部保留。備份頁本體暫作回復參照，尚未刪除此備份頁；不把移除入口冒稱備份頁刪除。
- **[LIVE BASELINE / BLOCKERS]** 重新Fetch Notion原Schema：Care Episodes50、Cases49、Sessions67、Price Plans30、Staff58欄；原`未預約下次會談`Saved View仍只以狀態＋未安排判斷。三組Care Episodes青壯115原Formula→Cases SUM Rollup的舊依賴與兩段Cases下游Formula的`formulaCode://`不完整問題仍在；`青壯轉自費`只有button型別無action。依使用者核准的硬停止，不執行任何`DROP COLUMN`、不覆寫共享Formula或Button、不改原業務資料。
- **[OFF-SYSTEM REGRESSION]** 按實際Price Plan方案實例的每案上限（非寫死115／3次）擬定互斥的`轉自費或結案`、`額外預約核對`、`待確認他處`、`維持預約提醒`與`自費原流程`決策；已執行13組匿名離線JavaScript分支案例，13/13PASS，涵蓋最後一次**僅已預約未完成**不可誤當滿額、完成3有下次預約、他處已確認0與未知、跨方案上限5次等。**不是Notion原生Formula或有效能／跨期驗收**，功能仍NOT LIVE。
- **[IMPACT/ROLLBACK]** 本輪唯一Notion寫入是移除一個過時連結，無新增欄位、公式、資料庫、查詢負擔及權限影響；回復只在重讀現行頁後將舊連結`[UX v4 原生備份](https://app.notion.com/p/4038ca66aa4d8159b4e5daf90a4ae662)`精準加回，保留其他並行修改，沒有任何業務資料回復。必要公式原文／按鈕動作完整基準仍未取得，永久刪除六欄與滿額提醒上線保持BLOCKED，免週報自動邏輯亦尚未啟用。
- **[DOCS READBACK]** [Google Docs青壯方案額度與UX規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)以revision guard新增第33節，回讀原32與新33共存；[修改前原生Google Docs備份](https://docs.google.com/document/d/1aPF1fXhnuuXWXDEayUkjOuknCxElb3G-EUXau6LbHeA/edit)不含第33節。

## 2026-10-24｜使用者要求全部清除舊設計：已清兩個介面殘留，原生子頁刪除受阻
- **[USER DIRECTIVE]** 使用者明確表示「我看到還有很多舊設計被保留，請全部清除」，是對已遭否決的舊UX/備份/重複TEST元件提出真正刪除指示，不能以隱藏、改名或移動冒充清除；但不能未查相依而刪除臨床個案、Sessions、申報記錄、來源DB及其他人並行修改。
- **[LATEST TEST INVENTORY]** 重新Fetch Notion TEST行政首頁（22個Linked DB區塊、11個child page，當時含7個`[BACKUP]`子頁、UX v2、原補助舊工作台及已通過UX v4.2）、原補助頁（7個Linked DB、部分歷史/調整/回報功能）、UX v4.2已核准頁（6個Linked DB、2個Toggle）；全域搜尋至少11個以`[BACKUP]`命名的頁面。不可只靠`[TEST]`字首批量刪除真正的遷移／隔離資料列。
- **[ACTUAL NOTION WRITES + READBACK]** 已在獲使用者4/4 UX驗收的同一TEST補助頁精準刪除`[原工作台]`過時連結，並將頁面由`[TEST 預覽] 補助工作台 UX v4.2`更名為`政府補助｜額度與警示工作台`，其Parent仍是TEST行政首頁；回讀維持6個Linked DB、2個Toggle、異常／最後一次警示和三類額度。已從TEST行政首頁真正刪除冗長「本頁用途／操作順序／常見錯誤」Callout，回讀原22個Linked DB、11個child page及提醒、導航均完整，舊說明不再出現。沒有新增頁／View／Formula或多餘備份。
- **[DELETION BLOCKED HONESTLY]** 嘗試對一個只含歷史Linked Views的失敗UX v3備份child page做精準`update_content`刪除（未開啟allow_deleting_content）得到`INVALID_ARGUMENT validation_error`，並未成功；子頁仍保留。此Notion連接器沒有單獨`delete/archive page`與`delete View`動作；不可用move/hide聲稱已完成永久刪除。若啟用可刪child的高風險內容重建，依工具契約須先列明每個受影響child並經明確確認，不得一口氣刪原補助頁的業務歷史與有效計算。
- **[PENDING SCOPE / SAFETY]** 待刪的7個首頁舊備份、UX v2過時頁、原補助管理舊入口和另至少4個其他備份需先區分只含Linked Views的版面快照 vs 實際業務/歷史資料；刪除後必須驗證目標頁真的消失、啟用的Data Source及6個新工作台Views不受影響。原青壯115三個EP Formula→三個Cases Rollup仍受Cases兩段不可讀下游Formula、View/Page Layout相依阻擋；不DROP。UX v4.2四項PASS保留，權限DEFERRED，免週報與滿額轉自費尚未上線，正式GAS/Cloud Run/Session不在範圍。
- **[DOCS + ROLLBACK]** [Google Docs跨期UX規格第34節](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)已使用revision guard增補並讀回；細節含受阻的舊頁刪除。兩處小額內容移除可用Notion頁面歷史精準還原，不影響來源業務資料；本回合只清理介面字串／頁名，效能沒有新增API、公式或DB負擔。

## 2026-10-24｜使用者精準核准的5個舊設計快照：Notion deleted五頁、資料源回歸PASS
- **[USER EXACT DELETION AUTHORIZATION]** 使用者精確點名並核准移除5個歷史備份Page IDs：`4038ca66aa4d81389417ca0faadf3492`（十模組B1–B3）、`4038ca66aa4d81d89cb1e7c1a6c12273`（UX v4.1失敗版）、`4038ca66aa4d819482bbd663a0e4fe4d`（UX v4重排前）、`4038ca66aa4d8159b4e5daf90a4ae662`（UX v4修改前）、`4038ca66aa4d811eafe0c857a6394638`（UX v3失敗版）。每頁在刪除前重新Fetch：分別1／7／6／4／3個Linked Views，只引用既有Data Source、無獨立業務DB與實際子頁；五頁原parent皆TEST行政首頁。
- **[ACTUAL NOTION DELETE AND READBACK PASS]** 原`TEST 行政管理`頁刪前11 child pages及22 linked database blocks，5個精確子頁標籤各出現一次。依使用者已確認清單，`notion_update_page(update_content, five exact old_str→'', allow_deleting_content=true, allow_async=false)`執行成功；刪後首頁6 child pages、原22 linked DB、原提醒和導航、當前政府補助警示工作台入口均保持。五個原Page IDs逐一Fetch均有`<page ... deleted>`＋`<blank-page>`、0 Linked Views，而且Notion搜尋`[BACKUP]`不再回傳此5 IDs。**這是Notion可恢復的deleted狀態，不代表已從垃圾桶不可逆purge**。
- **[SOURCES/UX PRESERVED]** 刪去21個過時頁面內Linked Views（不是源資料庫）。獨立Fetch確認Care Episodes50欄、Cases49欄、Staff58欄、Price Plans30欄仍存，沒有刪源Data Source；獲使用者4/4 UX真人通過的「政府補助｜額度與警示工作台」仍6 linked DB及兩種警示，原補助管理舊工作台仍7 linked DB；個案、會談、帳務資料、Formula、Relation、View底層、GAS、Cloud Run、權限均未寫入。效能沒有實際計時，不宣稱提速。
- **[NEXT CLEANUP/SAFETY GATE]** Notion搜尋仍有7個標為`[BACKUP]`的活頁，包括兩份原補助管理備份與帳務／活動／排班／行政任務／工作文件；兩份補助備份均內含原生`<page>`的青壯驗收紀錄引用，UX v2也有11項任務路徑驗收子頁及1個TEST Linked DB，不能按標題直接刪。先核對子頁、原始資料與可用功能並依工具要求列出下一批確切受影響頁面取得核准，再移除；不將移動或隱藏當刪除。青壯115三Formula/三Rollup依賴清除和滿額後轉自費提醒，仍因Formula/按鈕原文缺漏BLOCKED。
- **[DOCS/ROLLBACK]** [Google Docs青壯跨期UX規格第35節](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)以revision guard追加，重讀第34、35節及五ID、Notion垃圾桶限制。回復如有必要僅透過Notion垃圾桶恢復指定舊快照及原parent，先確認現行並行變動，禁止用全頁快照還原6個有效子頁。

## 2026-10-25｜第二批四頁刪除PASS（使用者精確核准）
- **[USER CONFIRMED / SCOPE]** 使用者明確回覆「確認刪除第二批4頁」，精確清理範圍為兩個Notion TEST舊補助備份父頁：`4038ca66aa4d816480bad8a54db6aeab`、`4038ca66aa4d81c3a70bd4730fdba9fe`，以及各自的驗收紀錄子頁 `7778ca66aa4d824c914b8155ecd4d25d`、`2fa8ca66aa4d8351959501f7c1c71095`。此指令沒有擴及其他備份、UX v2獨立測試來源或營運資料。
- **[PRE-FLIGHT]** 重新Fetch 4頁、TEST行政首頁、現用驗收主頁及工作台；兩個父頁分別只有5／6個帶`data-source-url`之共用Linked Database、各一個驗收子頁，無自有來源Data Source。子頁全文17,462／21,918字均完整包含於現用且未刪的驗收主頁 `4028ca66aa4d81298984ffd18b590a1d`；六個涉及的Data Source全可讀，首頁兩個待刪標籤各唯一。
- **[NOTION ACTUAL WRITE AND READBACK PASS]** 使用者精確核准後，對TEST行政首頁 `de78ca66aa4d82659e7181a66fa17220` 執行原生`notion_update_page(update_content)`，只移除上述兩個父頁的完整唯一`<page>`區塊（`allow_deleting_content=true`，同步寫入），Notion回成功。寫後重新Fetch四個精確IDs的根`<page>`標記全部為 `deleted`：兩父頁成`blank-page`、無Linked DB；兩驗收子頁帶`deleted`標記且其原本文字仍在垃圾桶內；Notion工作區搜尋不再傳回這些ID。**這是可恢復的Notion垃圾桶刪除，不是永久purge**。
- **[REGRESSION PASS / LIMITS]** TEST行政首頁6→4個子頁、原22個其他資料庫區塊仍在；未刪的四個子頁是Backend、補助方案管理TEST、UX v2、現用政府補助工作台。現用政府補助工作台仍6個Linked DB（上方異常核對、最後一次已預約提醒與三類額度、設定收費方案折疊檢視），現用主驗收頁保持存活。六個涉入Data Source（Price Plans、額度調整、Staff、心理師週額度、Cases、補助參與紀錄）刪後逐一Fetch存在，並未刪除來源。沒有寫入任何Schema／Formula／Relation／View底層、營運資料、角色權限、正式GAS或Cloud Run；沒有實測負載時間、Notion公式輸出或真人互動，不宣稱性能／業務數值新PASS。
- **[ROLLBACK / NEXT GATE]** 若需撤銷，從Notion垃圾桶針對上述四ID復原，核對原始父子階層及當前首頁，採最小操作而非全頁復原；避免覆蓋別人的並行變更。其他五份Backend模組備份及UX v2含獨立測試資料來源仍待逐一依賴稽核，未獲具名授權不批量刪。青壯115專用六欄因下游Formula缺完整原文維持BLOCKED，滿額轉自費／免週報邏輯仍NOT LIVE，角色權限DEFERRED。

## 2026-10-25｜第三批五份Backend舊版備份刪除：51檢視對照及17資料源回歸PASS
- **[USER CONTINUATION / SCOPE]** 使用者承接前兩批清理後明確要求「繼續清理」，依先前「不適合／舊設計全部清除」決策，只對Backend下五個明確[BACKUP]舊版頁面刪除：帳務`4038ca66aa4d8145a3eec4c49740744f`、活動`4038ca66aa4d81a890cacc9a997c6d91`、人員排班`4038ca66aa4d81f58ffccad644e27a78`、行政任務`4038ca66aa4d81249ff4d6b96f2ca812`、工作文件`4038ca66aa4d81778fb9c13cc809fa85`；沒有擴及UX v2獨立TEST來源、正式業務頁、原始Data Source或其他任務。
- **[LIVE PRE-DELETE DEPENDENCY CHECK]** 分別重新Fetch五份備份（14／15／14／3／5=51個資料庫區塊，全部無原生子頁）以及現行同名行政模組（亦14／15／14／3／5），對每個備份Database block URL逐一Fetch，取得唯一`collection://` Data Source；相同位置的現行行政模組51個瀏覽模式也逐一Fetch比對。五組均51/51對應同一資料源ID，所有51個備份檢視已有仍存活的正式模組對應瀏覽檢視；不把資料庫區塊當獨立來源，也不誤刪原始業務資料。仍有部份備份舊畫面含不支援的按鈕區塊，但未動到現行模組中的按鈕。
- **[ACTUAL NOTION WRITE / TARGET READBACK PASS]** 使用者既有舊設計刪除指示下，重新Fetch Backend頁`f628ca66aa4d8295a5a981e21e92762f`並驗證五個目標`<page>`標籤各僅出現一次，且10個其他原始模組子頁存在，才執行單次`notion_update_page(update_content)`移除五個精確完整標籤、`allow_deleting_content=true`及同步寫入。Notion成功回傳Backend page ID。寫後重Fetch五個ID，**五個根頁全部`deleted`、`blank-page`、0 Linked Database**；Backend 15→10原生子頁、其他29個資料庫區塊不變；五個現行模組仍存活且保有14／15／14／3／5個檢視。
- **[ORIGINAL SOURCES READBACK]** 實際刪除後逐一Fetch此前51檢視指向的17種不同Data Source，全部仍有`<data-source-state>`且未標deleted，含Receipt Requests、Sessions、Event Registrations、Billing、Revenue Ledger、Price Plans、Staff、Group Meetings、Group Therapy、Events、Space Bookings、Intake、Payroll Statement、Leave Requests、Revenue Split Rules、Tasks、Documents。沒有修改任何原始資料列、Formula、Relation、Schema、Saved Views、權限、GAS或Cloud Run；無法據此宣稱公式計算值、頁面真人UX或實際載入速度PASS。可能移除51個過時檢視的入口，但沒有計時資料。
- **[ROLLBACK AND REMAINING]** 只實現Notion可恢復垃圾桶`deleted`，**不是不可逆purge**；若需回復，從Notion垃圾桶針對精確五ID單獨恢復，先確認當前Backend子頁及並行修改，不覆寫其他10個業務頁。行政首頁剩下的UX v2`4038ca66aa4d814297a2dbe27e8d054d`包含驗收子頁`4038ca66aa4d81a0834efc417b08fd1b`和獨立活動狀態TEST Data Source`collection://5864ca97-2ceb-4727-a52c-9b7cf749dcd9`，清理前須先查用途與保護。原補助管理TEST頁亦有真實功能，暫不刪；青壯舊六欄因Cases兩下游Formula原文不可讀，仍BLOCKED、不得DROP。使用者先前UX v4.2四項真人PASS維持既有紀錄，不代表本輪新驗收。

## 2026-10-25｜第四批：整體行政UX v2及獨立五筆合成TEST資料原生刪除PASS
- **[USER REQUEST / SCOPE]** 在先前已確認「不適合／過時設計需真正刪除」及前三批清理後，使用者回覆「繼續」。本次只處理首頁中無真人驗收且不再作為現用入口的「[TEST] 治療所行政任務工作台｜整體UX v2」頁`4038ca66aa4d814297a2dbe27e8d054d`、其唯一11項導覽驗收子頁`4038ca66aa4d81a0834efc417b08fd1b`、唯一獨立測試database`39f6c1322dd44106b32760a58246860e`及其五個合成活動狀態測試頁。這不是刪除原行政模組或原Events資料庫。
- **[PRE-WRITE DEPENDENCIES]** 重新Fetch TEST行政首頁（4 child pages、22 DB blocks）、舊UX v2（僅1個驗收子頁和1個獨立inline=false測試database）、驗收頁（11個導覽路徑的connector AUTO PASS、真人0/11），及獨立Data Source`collection://5864ca97-2ceb-4727-a52c-9b7cf749dcd9`。其Schema只有名稱(title)、狀態(status)、預期報名中／預期進行中兩個checkbox，**無Relation**；rows模式獨立Fetch確定恰有5個[TEST]合成狀態（籌備中、開放報名、已額滿、已取消、已結束）、無其他rows/分頁。原Events資料源`collection://2ab8ca66-aa4d-83bd-894f-87531b7fc587`不同且實存；現用活動模組`d578ca66aa4d8303bebf017bdcf7904d`之嵌入database`1278ca66aa4d833c9bd501d9606e1abf`的「可報名｜開放報名」與「進行中｜開放報名與已額滿」二個Saved Views直接引用原Events來源，非該TEST來源。核對首頁目標`<page>`標籤唯一及其他Backend、補助方案TEST、政府補助額度警示工作台存在。
- **[ACTUAL NOTION DELETE + READBACK]** 僅對行政首頁`de78ca66aa4d82659e7181a66fa17220`做`notion_update_page(update_content)`精準移除UX v2唯一`<page>`標籤，`allow_deleting_content=true, allow_async=false`，connector成功返回原頁ID。刪後行政首頁由4→3個child pages，22個原DB區塊不變。舊UX v2根標籤`deleted`、`blank-page`；其驗收子頁根標籤`deleted`（垃圾桶內仍有原本4,798字驗收文字）；獨立database根`<database ... deleted>`；五個合成TEST列頁根`<page ... deleted>`及`blank-page`。Notion搜尋結果不再列出被刪UX v2／TEST database條目。**合計本批8個Notion物件被標示deleted：2個page、1個database、5個合成資料頁；不代表不可逆purge**。已刪database的Data Source仍可用直接ID Fetch讀到Schema metadata，**不得把可讀metadata當成未刪除，也不得誤稱底層已永久抹除**。
- **[PROTECTED + NO CHANGE]** 刪後現行政府補助工作台`4038ca66aa4d814f959ceece0e8cb09f`仍6個Linked DB、原補助方案管理TEST`3f68ca66aa4d81cca3b4ee43b4bd8dcf`仍7個Linked DB及主驗收子頁`4028ca66aa4d81298984ffd18b590a1d`存在；原Events Data Source仍可讀、現有兩個活動Saved View仍保留。沒有修改任何既有業務資料列、原Events/補助Schema、Formula、Relation、Views、角色權限、GAS、Cloud Run或Session。無原生數值、跨期、真人UX或效能計時新驗收，不得標記PASS。
- **[REMAINING/ROLLBACK]** 五個合成TEST狀態的輸入規則與1／2／5筆預期結果在現存GitHub/驗收記錄可重建，但原Notion頁面、database與rows只進可恢復垃圾桶；若需回復先核對最新首頁並針對8個精確物件作Notion垃圾桶還原，不覆蓋並行變更。現用Events瀏覽模式中另有兩個「舊版｜…（停用）」Saved Views `view://3b08ca66-aa4d-8216-8abf-08275d9b29bb`、`view://9768ca66-aa4d-82d2-8284-8840f61fd407`仍待真正刪除；目前connector只提供`notion_update_view`修改View而沒有`delete_view`，不得以隱藏／重新命名假稱刪除，標記**BLOCKED**直到有官方支援的安全刪View途徑。原補助方案管理TEST含驗收及額度調整、參與歷史，未核對替代前不刪。青壯115舊Formula/Rollup受完整依賴與備份硬門檻阻擋，維持BLOCKED。

## 2026-10-25｜第五輪續作：兩個錯誤活動Saved Views只能UI原生刪除；原補助管理仍承載獨有歷史功能
- **[USER CONTINUATION / SCOPE]** 使用者「繼續」，沿用先前已核准的否決舊設計需清除原則；此輪針對現行活動模組殘留2個錯誤Saved Views與原補助方案管理TEST依賴做最新Notion唯讀稽核，沒有擴及其他欄位、業務來源或部署。
- **[NATIVE VIEW READBACK / PRECISE TARGETS]** [現行05 Events & Groups](https://app.notion.com/p/d578ca66aa4d8303bebf017bdcf7904d)的嵌入瀏覽模式Database `1278ca66aa4d833c9bd501d9606e1abf`實際含6個Saved Views、均指向現有`collection://2ab8ca66-aa4d-83bd-894f-87531b7fc587`。待真正刪除且**未執行**者：(1) `view://3b08ca66-aa4d-8216-8abf-08275d9b29bb`「舊版｜反向報名篩選（停用）」，條件`狀態 != 開放報名`、活動時間升冪、顯示＋活動報名／類型／名稱；(2) `view://9768ca66-aa4d-82d2-8284-8840f61fd407`「舊版｜過寬進行中篩選（停用）」，條件`狀態 != Complete群組`、活動時間升冪、顯示狀態／類型／名稱。替代之兩個獨立且正確Saved Views仍存在：(3) `view://4038ca66-aa4d-81fd-bb28-000c6f1f92fa`「可報名｜開放報名」（狀態=開放報名）；(4) `view://4038ca66-aa4d-819d-9082-000c961b50f5`「進行中｜開放報名與已額滿」（狀態=開放報名OR已額滿）。另外同一區塊`ALL`、`已完成活動`亦須保留。
- **[TOOL CAPABILITY HARD STOP]** 本連接器最新列出的Notion工具只有`notion_update_view`（可改名/篩選/顯示）及`notion_create_view`，**沒有真正delete_view**；無法以View Update、HIDE、改名、刪除整個linked database block或重建全部Views替代精準刪除，因會誤傷四個現存有效View IDs/設定。這兩個錯誤View因此維持**未刪／BLOCKED on connector**，不把檢視仍存在說成完成。
- **[OFFICIAL UI SAFE PATH]** Notion官方《Views, filters, sorts & groups》確認，在資料庫檢視上點選檢視名稱可進行`Delete`，每個檢視設定獨立；編輯資料庫視圖需要`Can edit`或相應更高權限，`Can edit content`無法變更view。官方文獻：https://www.notion.com/help/views-filters-and-sorts ; https://www.notion.com/help/intro-to-databases ; 預期使用者在上述現有模組的同一瀏覽模式中**只刪兩個具名舊檢視**，保留4個`ALL`、`已完成活動`、`可報名`及`進行中`。完成後必須重新Fetch瀏覽模式與四個存活View IDs、原Events Data Source、原行政頁15個DB區塊，再才可標PASS。恢復舊view若需，依此備查的條件及顯示欄位用Notion原生新增，不保證原view ID可復原。
- **[ORIGINAL SUBSIDY RETAINED / NO RESTRUCTURE]** TEST行政首頁重讀仍3個子頁、22個DB區塊。舊名[補助方案管理｜TEST](https://app.notion.com/p/3f68ca66aa4d81cca3b4ee43b4bd8dcf)含7個使用中資料來源檢視與現行主驗收子頁`4028ca66aa4d81298984ffd18b590a1d`；其中**補助參與歷史**`collection://8546d9e1-2e10-471a-8b83-3eb235544471`、**心理師週額度與他處回報**`collection://fc0ff3b7-04c7-41ff-8efd-deac8f8202e4`、**額度調整紀錄**`collection://f1f6eabd-2f65-4d33-a230-1d1b56254c91`、**Cases歷史對照**`collection://87f8ca66-aa4d-824d-8854-87355509dca8`均未在目前6 LinkedViews的[政府補助｜額度與警示工作台](https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f)提供等價來源區塊。不能直接刪舊頁或把歷史依據搬到未經核准的新日常架構，維持保留/BLOCKED待最小移轉與驗收。
- **[NO WRITE / TEST LIMITS]** 本回合Notion只Fetch現況，沒有新增/改名/隱藏或刪除任何View、Notion page、業務data、Formula、Relation、permission；沒有測量載入速度、原生公式數值或真人操作；原115青壯舊六欄依賴DROP仍保持原硬停止。此輪僅同步GitHub工作紀錄及必要Google Docs規格。使用者下一步在Notion UI刪兩個後以Connector獨立驗收，不提前宣稱成功。

## 2026-10-25｜使用者新確認：AI設計規則不得寫進Notion日常頁面
- **[USER EXPLICIT DECISION]** 使用者要求「請在github規則中寫入，不要將AI設計規則寫入notion頁面」，以「補助方案管理｜TEST」中長段「青壯：人工確認資格 → 服務歷程選方案 → 查看額度與會談狀態」、①操作程序、②期別設計說明、額外資格／參與資料庫非必要、單一歷程及跨方案限制等文字作為反例。**需求是建立長期內容治理規則，不是要求當輪直接改Notion頁面或變更業務規則。**
- **[APPROVED POLICY]** Notion給行政／心理師日常操作，顯示必要數據、狀態、明確可做的動作、最短必要提示與不可缺的安全警示；不得灌入AI設計準則、驗收規格、模型取捨、架構限制、測試過程、回復方法及僅給維護者看的排除性說明，這些記GitHub並依需要同步設計文件。若確實涉及現場核對、法律與安全必要性則可保留短小且直接可操作的提示，禁止因精簡說明誤刪原始資料、必需警示、合法留存／歷史紀錄。
- **[SCOPE / VALIDATION]** 本回合只寫入GitHub根AGENTS、Notion AGENTS、UX規則與決策／驗收索引；預期完整檔案保留舊內容、以GitHub遠端SHA作並行防護、寫後再次Fetch比對Commit/內容。沒有修改Notion中的該段文字、任何資料庫、Relation、Formula、View、權限或正式GAS。既有Notion頁面文案精簡尚待獨立安全檢查／確認及寫後驗收，不冒稱已清除。

## 2026-10-25｜使用者限定只清除青壯補助額度舊內容；原補助TEST過時AI長文已刪
- **[LATEST USER SCOPE]** 使用者明確收窄要求「你只需要把所有跟青壯額度補助有關的舊資料刪除就好」。因此不再接續上輪活動管理兩個舊Saved Views等不屬青壯額度的工作；只處理青壯額度舊設計／過時內容、可證實獨立且不再被引用的舊元件，不能刪現行核定方案、參與與申報／財務歷史或真正業務來源。既有已刪除歷史不逆轉。
- **[NOTION TEST WRITE PASS]** 重新Fetch[補助方案管理｜TEST](https://app.notion.com/p/3f68ca66aa4d81cca3b4ee43b4bd8dcf)，明確匹配單一段曾被使用者否決的長文（545字，由「青壯：人工確認資格→服務歷程選收費方案」至「此規則僅適用青壯…」），以及117字「原有參與資料及檢視保留供歷史稽核」的內部AI設計理由；兩者均無native`<database>`／`<page>`標籤，確認7個原資料庫瀏覽區塊與1份原生驗收紀錄子頁均在。以Notion`notion_update_page(update_content)`最小精準匹配真正刪除兩段文字，`allow_deleting_content=false`；將一段AI維護標籤改為「補助參與紀錄｜歷史查詢」，並修正刪文字後殘留③④錯誤節號。操作均獲連接器同步成功回覆。
- **[READBACK PASS / UNTOUCHED]** 刪後Fetch原頁，否決長文與原內部理由均不見，簡短歷史入口標籤存在，節號修復成功；原7個Linked Views與驗收子頁`4028ca66aa4d81298984ffd18b590a1d`仍存在。另獨立Fetch現用[政府補助｜額度與警示工作台](https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f)原6個資料檢視及補助參與紀錄、額度調整、心理師週額度三個原Data Sources，均存活。未改動Schema、Relation、Saved Views、原生Formula、真實Rows／金額／病歷、授權、正式GAS或Cloud Run；尚未真人UX或實測載入時間。
- **[BLOCKED ACTUAL OLD COLUMNS]** 同輪重讀原Cases`collection://87f8ca66-aa4d-824d-8854-87355509dca8`及Care Episodes`collection://6b68ca66-aa4d-8274-a691-07c605c5fb54`，3個專屬EP Formula仍是3個Cases Rollup target，後者另有`青壯115他處顯示_自動`與`青壯115額度狀態_自動`下游Formula。連接器仍只有formulaCode refs，未提供完整expression；**高風險的欄位刪除仍BLOCKED，不以隱藏當清理，不強行DROP**。舊補助TEST主頁仍提供補助參與歷史、週回報、額度調整和主驗收紀錄，無等價移轉前不刪整頁。若需回復本輪頁面文字，可依Notion頁面歷史在最新內容上精準恢復被移除片段，避免全頁覆蓋並行修改。

## 2026-10-25｜使用者確認：嚴格限定當次需求、完成即停止、「繼續」不得另起任務
- **[USER NEW HIGHER-PRIORITY WORKING RULE]** 使用者明確要求：以後每次指令只針對本次具體問題處理，不得擅自擴大到其他功能、資料、研究或待辦；必要依賴及驗證僅限服務於當次問題。當問題已解決，必須**主動明說已完成並停止**。若注意到其他可處理項目，應先**列點詢問使用者要不要另外處理**，得到使用者對具體項目的明確同意才開始下一任務，未同意不得先動手。
- **[RESUME SEMANTICS]** 使用者說「繼續」不是自行新增其他工作之授權；只可繼續上一件已授權而尚未完成的具體事項。若上一項已完成／使用者已驗收，必須說明已完成、停止，不得從 backlog／其他模組自行挑題。此規範**覆蓋**過去任何「自動續作／主動清理」類的衝突說法。
- **[SPECIFIC USER VERIFICATION]** 使用者明言「檢查沒問題」，所指為上輪**青壯補助額度舊版 AI 設計文字清理**的結果，記為使用者接受／完成；不把它延伸為原生青壯115公式刪除、舊資料模型、跨方案計算或權限驗收通過。
- **[ACTUAL CHANGE / SCOPE]** 本回合僅更新GitHub根`AGENTS.md`、`docs/notion/AGENTS.md`之工作邊界規則，及本決策／驗收文件。舊Notion AGENTS的「使用者說繼續就自動接續」文字已改寫。沒有對Notion、正式GAS、Cloud Run、任何業務資料／Schema／View／權限做變更；無效能或功能測試需要執行。使用者可以對照規則與此決策紀錄；若要回退，按各GitHub Commit精準反轉此次增加或替換內容，保留並行修改。

## 2026-10-25｜青壯額度設計清理複查：歷史設計紀錄移入垃圾桶、現行工作台移除技術長文
- **[USER AUTHORIZATION / ONLY THIS TASK]** 使用者要求檢查青壯方案額度**設計**有無殘留過時內容，若有直接刪除、不需另問，最後提供Notion檢查網址。本次僅處理Notion TEST青壯額度相關工作台上的舊AI設計文字及明確設計／驗收歷史頁；不清其他模組或原業務資料。
- **[PREDELETE / DEPENDENCY]** 重新Fetch現行[政府補助｜額度與警示工作台](https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f)：原6個有效Linked Views、5組操作標題、設定收費方案Toggle及最末「資料來源與使用範圍」設計說明。重新Fetch[補助方案管理｜TEST](https://app.notion.com/p/3f68ca66aa4d81cca3b4ee43b4bd8dcf)：7個Linked Views、唯一「方案設計及驗收紀錄」Toggle裡的原生子頁。子頁`4028ca66aa4d81298984ffd18b590a1d`為51,550字純設計／驗收歷史，沒有child page或database；其Notion容器頁`df04a6d6725b45a4ae10a84440a16332`只有此一子頁。已核對GitHub本案決策/驗收檔，以及既有[Google Docs現用跨年度規格](https://docs.google.com/document/d/1TT0vtUrg3yJmcxBLyskftRzlHbBnfjnfXdJka0J269Q/edit)保存設計與稽核摘要；垃圾桶可恢復舊頁原文，**不宣稱Docs/GitHub與51,550字逐字相同**。
- **[ACTUAL NOTION WRITE]** 現行工作台最末「資料來源與使用範圍」中236字的內部技術來源／公式說明，以`notion_update_page(update_content)`精準改成「⚠️ 他處使用未確認不得視為0；額度及最後一次預約需人工核對。」；原Toggle標籤改為「額度核對提醒」。整塊Toggle一次替換最初回傳validation_error，未生效；隨後改採兩次小範圍原文精準替換，皆返回成功並重新Fetch確認6 views與5標題不變。歷史設計容器內原`<toggle>方案設計及驗收紀錄 + page`標籤在原補助管理頁只出現一次，`allow_deleting_content=true`下成功以原生`update_content`整塊真正刪除；此前僅對孫容器頁嘗試直刪子頁得到validation_error，不算成功，不宣稱做過該刪除。
- **[READBACK PASS]** 寫後Fetch補助管理頁7 views、**0 child**、無「方案設計及驗收紀錄」Toggle；原歷史設計子頁`4028ca66aa4d81298984ffd18b590a1d`根頁`deleted`，51,550字仍可透過精確ID讀取作垃圾桶回復；容器頁`df04a6d6725b45a4ae10a84440a16332`根頁`deleted`且0 content。現行工作台仍6 views／5個操作標題／「設定收費方案」入口，舊技術解釋不再出現、簡短人工核對提醒存在；TEST行政首頁仍3個子頁／22個DB區塊。逐一Fetch Care Episodes、Price Plans、Staff、補助參與、心理師週回報、補助額度調整6個原Data Sources，均有data-source-state且存活。
- **[BLOCKED / DO NOT OVERSTATE]** 原Cases與Care Episodes仍有3組「青壯115」來源Formula→Cases Rollup，以及額外下游Formula、舊頁歷史對照與參與／額度／申報等有效資料。因連接器沒完整Formula expression，無可驗證依賴閉包／等價備份，不能強行刪除原業務欄位或資料列。原補助管理頁7個關聯歷史／核定管理入口仍實用，故不刪整頁。**已完成本次可安全處理的過時頁面設計清理；不宣稱所有舊欄位或真實資料被刪**。Notion原生刪除只移到可恢復垃圾桶，非永久purge。
- **[SCOPE / ROLLBACK / TEST LIMIT]** 未更動任何實體業務資料列、Formula、Rollup、Relation、schema、Saved View設定、授權、正式GAS、Cloud Run、Session；無真人當下操作、原生Formula真值或載入效能實測。使用者檢查：https://app.notion.com/p/4038ca66aa4d814f959ceece0e8cb09f 及 https://app.notion.com/p/3f68ca66aa4d81cca3b4ee43b4bd8dcf 。若回復被刪設計頁，需從Notion垃圾桶按精確ID恢復並核對當前樹狀階層；現行工作台的文字可透過Notion頁面歷史精準恢復，不應以舊快照覆蓋6個有效Linked Views或並行修改。

## 2026-10-25｜Notion視覺與操作版面研究：十面向交叉複核，未達萬篇×十次
- **[NEW USER TASK]** 使用者希望深入研究至少10,000個Notion設計、每篇重複深學十次，再提出版面建議並更新GitHub；本次只允許研究與提案，沒有指示立即改Notion。
- **[STUDY PROVENANCE]** Notion Marketplace稱70,000+模板僅為可搜索數，並不是已讀。已在官方Help／Marketplace／NN/g的至少20個成功擷取頁面核對相關內容，完成針對既有6個Saved Views的10個UX面向交叉複核；**不得宣稱每篇完整深讀十次／十千篇達成**。研究及逐URL來源記錄在[研究證據及完整十面向紀錄](research/notion-ux-research-and-10-lens-review-2026-10-25.md)。
- **[RECOMMENDATION]** 免費版優先維持同頁直接可見的警示兩表與額度三表、並以更清楚的兩大資訊組及色彩／字級／留白階層分開；縮短候選7欄為必要欄，保留低頻設定及必要人工提醒，不額外建立資料表、Graph或按鈕。現行「最後一次已預約」View只有青壯115＋進行中＋剩餘0篩選，未直接有已預約條件，故名稱有語意風險；治療所所有方案與心理師／個案青壯115範圍亦須醒目區分。任何篩選/公式變動均另案實核，不能以美觀提案偷改業務邏輯。
- **[NO WRITE/STOP]** 本回合不修改Notion TEST工作台或業務Data Source／View／Formula／Relation／權限，沒有正式GAS、Cloud Run寫入；無真人／手機／載入效能新PASS。本研究提交及回查後停止，不擅自做方案A或B；由使用者明確選擇再進行獨立後續任務。

## 2026-10-25｜Notion深度學習第三批：11個新增來源、1篇舊來源重讀，十次門檻未通過
- **[延續已核准研究／沒有新增設計核可]** 使用者「繼續」承接上一個未完成的10,000份Notion設計材料、每篇至少十次深度學習要求。已提供研究證據第三批[第三批來源與深入評析](research/notion-deep-study-evidence-batch-03-2026-10-25.md)，檢閱12個獨立URL，經2026-10-24 N09清冊去重後為11個新增來源及1篇舊文重讀；本批有2篇首輪深入跨章節反例評析；其餘依全文、摘要、模板宣傳及目錄分級，舊URL重查不增加唯一件數。沒有10/10達標篇數，不以再次搜索、行銷模版數或十種面向冒充學習完成。
- **[限縮工作與後續門檻]** 此回合只研究並更新GitHub清冊、決策/驗收索引，不修改Notion設計或資料、原有業務View/Schema/Formula、權限與正式環境；下次只有使用者明確繼續這項未結案的學習時才續做，不能自行另起任務。等嚴格目標有可稽核完成證據及使用者確認，才進入Notion設計。

## 2026-10-25｜Notion深度學習第四批：5新來源＋2舊文分析複查（未達標）
- **[CURRENT TASK CONTINUATION]** 使用者再次指示「繼續」，只授權繼續Notion設計來源逐篇深讀、複習與GitHub研究紀錄；沒有同意在尚未達到10,000×10深度學習條件前做Notion UX改版、測試頁或任何業務資料/權限變更。
- **[NEW EVIDENCE / DEDUP]** [第四批來源與第二輪分析複查](research/notion-deep-study-evidence-batch-04-2026-10-25.md) 登錄5個新URL（4篇BODY_SECTIONS與1篇SUMMARY_ONLY），另外既有Database Templates和Synced Blocks各做新增假設與反例的第二輪分析複查，對舊Views資料只做定向重查；本輪新增材料與先前三批證據去重。**十次完整深讀合格篇數仍0/10,000，不冒稱已學完。**
- **[GATE]** GitHub更新僅本次研究來源、接受狀態與決策留痕並回查Commit/SHA；Notion TEST、來源資料表、頁面、Saved Views、Formula、Relation、權限、資料與正式系統全部保持不變，沒有新增效能開銷，沒有真人或功能測試。後續設計階段仍被使用者指定的學習完成門檻阻擋。若要回復僅精準回復本批相關GitHub commits，勿覆蓋無關/並行變更。

## 2026-10-25｜使用者新增雙軌規則：每小時排程與手動「繼續」同步並行
- **[USER CONFIRMED]** 使用者明確要求：「當我主動要求你繼續，你要繼續完成，與自動排程不衝突，同時並行。」本指令專指仍在進行中的 Notion 深度學習（至少10,000篇，每篇10次可稽核閱讀），不得將此授權擴張到未獲核准的新版Notion設計／正式系統。
- **[SCHEDULE UPDATE]** 已針對既有每小時執行的「Notion 深度學習續作」排程更新提示：排程持續啟用，每次獨立研究；使用者在聊天端要求「繼續」，即時實際執行可驗證的另一個研究單元，不等待、不取消、不停用或延後排程。沒有新增第二個重複自動任務；既有每小時節奏保持不變。
- **[CONCURRENCY GUARANTEE SCOPE]** GitHub各自從最新main取讀、不同批次標記，優先分配不同canonical URL與尚未完成的閱讀輪次。共享來源索引嚴格去重；每個修改前重讀遠端blob SHA、條件寫入並寫後Fetch/Commit回查；碰到並行衝突須重新讀取並只合併不重複的新證據，無法安全合併則停止該筆寫入、不得覆蓋另一流程。這是資料一致性的工作規則，不冒稱平台保障同時排程精準實際啟動時間或完全不會碰撞。
- **[SCOPE/ROLLBACK]** 此輪只更新現有排程設定、根AGENTS、Notion AGENTS及必要GitHub決策/驗收文字；沒有修改Notion的Page、Database、Saved View、Formula、Relation、業務紀錄、權限、正式GAS/Cloud Run/Session。可針對上述GitHub Commit精確回復，不碰其他並行紀錄。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-01（3篇官方新來源，尚未達標）
- **[研究持續，不是改版決定]** 每小時排程獨立完成[AUTO-01原始閱讀證據](research/notion-deep-study-automation-run-01-2026-10-25.md)，本批新增3篇官方資料的文字主節閱讀與一輪反例分析，已按既有研究清冊URL去重；與手動「繼續」並行時使用獨立檔名及最新SHA更新共用索引。Form資料回傳目的地、Board操作可能更動資料、Page Verification與業務真值的差異均只作學習，不新增工作台功能。
- **[門檻／範圍]** 10,000篇×10次完整深讀**未達標（0/10,000合格）**；Notion正式/TEST資料庫、頁面、Schema、View、Formula、權限及GAS等一律不動，未授權設計。GitHub有寫入則回查Commit/內容，衝突不可覆蓋並行增量。

## 2026-10-25｜手動續作MANUAL-01：3篇官方新來源（IDs／自動化／協作鎖）
- **[USER SCOPE CONTINUES]** 使用者說「繼續」依已確認雙軌規則，聊天端立即進行研究，無需停止/延後已存在的每小時學習排程；上次研究成果與GitHub來源清冊以最新main作為去重基準。**尚未授權從學習轉入Notion設計**。
- **[CONCRETE EVIDENCE]** [MANUAL-01 深度學習證據與反例](research/notion-deep-study-manual-01-2026-10-25.md)新增3個Notion官方canonical URL，主要文字章節實讀＋一次新反例分析。結論：Notion Unique ID不能保證個案×方案Instance composite唯一；Database automations有Free權益及兩處Slack敘述相互歧異、連鎖自動觸發限制及篩選條件影響；資料庫Lock不是後端授權/transaction。嚴格10/10完成篇數依舊0／10,000，不假稱已完成深度學習。
- **[UNCHANGED/ROLLBACK]** 本次僅GitHub研究文件、來源及決策/驗收摘要；現用Notion TEST與正式資料庫/Views/Formula/Relation/權限/臨床資料、正式GAS與Cloud Run均不動。未進行真人、行動裝置、載入/權限測試。GitHub可按本次commit精準revert，不覆蓋AUTO/其他並行紀錄。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-02（3篇官方新來源）
- **[研究，不是Notion設計決定]** 本次自動排程另以AUTO-02獨立檔案完成3個官方新來源的去重閱讀與反例，見[AUTO-02閱讀證據](research/notion-deep-study-automation-run-02-2026-10-25.md)。匯入/CSV merge並非upsert；Notion匯出備份並不等於完整一鍵還原；公開頁複製可能保留無權限區塊，且表單目的地另須核實。備份官方文件內Workspace PDF退場文字與功能描述有時效落差，標示未實測。
- **[雙軌與限制]** 手動MANUAL-01、排程AUTO-01均保留，這次只增加AUTO-02及研究索引/驗收摘要；以main最新SHA更新並回讀。**嚴格10/10達標仍0/10,000**，未取得開始Notion重新設計授權。Notion頁面/Schema/View/Formula/Relation/業務列/權限、GAS/Cloud Run/Session均0變更。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-03（權限、Sub-items、Feed，3篇官方新來源）
- **[僅研究，非設計決定]** [AUTO-03閱讀證據](research/notion-deep-study-automation-run-03-2026-10-25.md)：本次排程在手動MANUAL-01及先前AUTO-01/02之外另取3個官方新canonical URL，逐篇主文字閱讀及第一輪反例：內容編輯權仍可刪列，Sub-items/Dependencies不提供補助期別計算保證，Feed不等於跨列額度比較優化。沒有更動Notion；不把來源研究當成採納功能。
- **[PARALLEL / GATE]** 自動與手動流程共享最新main研究索引；寫入用最新blob SHA作條件，衝突不得覆蓋其他增量，寫後回讀驗證。10,000篇各10次嚴格完整深讀仍**0/10,000**，未授權開始Notion新版設計。GAS/Cloud Run/Session及Notion頁面/DB/View/Formula/Relation/權限/業務紀錄皆保持不變。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-04（提醒／Inbox／通知設定）
- **[只記錄研究，非產品決策]** [AUTO-04 閱讀與反例證據](research/notion-deep-study-automation-run-04-2026-10-25.md)：3篇官方新來源各完成主要文字章節閱讀及1次反例分析。提醒不等於定期工作流程；Inbox篩選不等於停發通知/權限隔離；跨設備送達取決於使用狀態，不能把手機推播當作額度或申報核對的唯一保障。Notion官方不同文章對Person通知「個人不能取消」與「編輯者可改屬性通知」描述不同權限主體，不當作已證實的功能衝突。
- **[安全與門檻]** 自動排程和手動研究各有獨立研究檔，使用最新main SHA條件寫入及讀回；嚴格10/10合格篇數仍0/10,000，未獲授權開始新版Notion設計。Notion頁面、DB、View、Formula、Relation、權限、GAS、Cloud Run、Session與個案資料皆0更動。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-05（Buttons／刪除復原／Enterprise留存）
- **[研究增量，非設計決策]** [AUTO-05逐篇閱讀與反例紀錄](research/notion-deep-study-automation-run-05-2026-10-25.md)新增3篇去重官方來源，各完成可讀文字主章節與一輪反例：按鈕動作依目標資料庫權限且部分付費；DB版本恢復不等於子頁內容/Linked Views全量恢復；封存非刪除/權限隔離；Enterprise留存與法律合規不同。第2～10次嚴格深讀未執行，10/10合格**0/10,000**。
- **[並行安全／範圍]** 與手動續作共享main來源清冊，AUTO-05獨立檔名；GitHub索引更新前重讀最新blob SHA、衝突不可覆蓋、寫後回讀。Notion正式/TEST頁面、Data Sources、Views、Formula、Relation、權限及業務紀錄，GAS/Cloud Run/Session皆0修改；不開始Notion重新設計。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-06（Calendar／Timeline／Gallery）
- **[研究不是改版決定]** [AUTO-06官方來源逐節閱讀及反例](research/notion-deep-study-automation-run-06-2026-10-25.md)：新增3個去重Notion官方來源Calendar、Timeline、Gallery；閱讀可取得的主要文字與FAQ，記錄日期欄選擇/範圍、Timeline Load limit、Gallery隱藏Name與Page content預覽的反例。檢視缺席不能推出業務紀錄不存在或額度為零；拖曳的資料寫入副作用仍待實測。
- **[嚴格進度與邊界]** 本次3篇各一次反例分析，10/10嚴格全文深讀達標仍**0/10,000**。不開始新版Notion設計；Notion頁面、DB、View、Formula、Relation、權限、業務資料、GAS/Cloud Run/Session皆0更動。GitHub雙軌寫前最新SHA、衝突合併不覆蓋、寫後Fetch驗證。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-07（Simple tables／Sidebar／Wikis）
- **[研究，非設計決定]** [AUTO-07逐節閱讀與反例研究](research/notion-deep-study-automation-run-07-2026-10-25.md)：AUTO-07與手動續作各自獨立，新增3篇官方來源（simple tables vs databases、sidebar、wikis & verified pages），舊N04/N11另作有新增反例的再研讀、不重複計數。關鍵反例為靜態表格過期、側邊欄移動頁面可能影響權限/子頁、一般頁Verified方案限制、Linked Source修改回寫原來源、Table批次編輯及Count unique的誤判。
- **[未確認與安全]** 官方Data Source文件對`Can edit`與`Full access`可否移動來源的段落需依操作類型/實帳核對，不冒稱已實測。10次完整深讀合格篇數仍0/10,000；研究不授權改Notion/TEST/正式頁面、DB、View、Schema、Formula、Relation、權限、業務資料或GAS/Cloud Run/Session。GitHub寫前最新SHA、寫後回查，衝突不覆蓋。

## 2026-10-25｜Notion深度學習：排程獨立批次AUTO-08（Sidebar Presets／Sidebar自訂＋舊文複讀）
- **[研究不是設計決定]** [AUTO-08原始閱讀與反例研究](research/notion-deep-study-automation-run-08-2026-10-25.md)新增2篇官方Help文章（管理員Sidebar presets、個人Sidebar自訂），另針對舊DS-018 Layouts與N06 Dashboard作不同問題的再研讀；官方舊Home URL現已導向既有Sidebar文章，沒有灌入新來源。重要區分：Preset起點≠權限/不可移除導航；Hide Tab≠刪除原頁；Layout套用同一資料庫所有頁；Dashboard Global Filter不一定作用所有Widget，且目前僅Business/Enterprise。
- **[門檻與不變]** 本輪沒有完整10次深讀的合格篇數，仍0/10,000；所有真人UX/效能/權限/資料真值未測。只更新GitHub研究及索引，Notion Page/DB/View/Formula/Relation/權限/業務紀錄、正式GAS/Cloud Run/Session均不動。不得開始新版設計。共享檔寫入使用最新SHA並回讀，衝突不可覆蓋另一條流程。

## 2026-10-26｜Notion深度學習：排程獨立批次AUTO-09（Comments／Suggested edits／Backlinks）
- **[研究而非產品決策]** [AUTO-09原始研究與逐篇反例](research/notion-deep-study-automation-run-09-2026-10-26.md)，本批官方3篇（Comments/mentions/reactions、Suggested edits、Links/backlinks）逐篇核對現有清冊後首次閱讀主要文字章節並記錄反例：評論解決不保證額度正確；文件建議修改不支援資料庫屬性/inline DB，不能當資料庫核准機制；Backlinks顯示受存取權限限制，不能當無引用刪除依據。三篇均不是十次完整深讀Pass，累積嚴格達標**0/10,000**。
- **[不變與並行]** 手動「繼續」與既有每小時排程仍獨立推進，URL/slug與閱讀輪次去重，寫前最新main+SHA、寫後回查；未更動Notion正式/TEST頁、DB、View、Formula、Relation、權限、個案/財務資料、GAS/Cloud Run/Session，未做真人/效能/權限測試；不開始Notion新版設計。需要回復時精確revert本批GitHub Commit，不覆蓋其他流程。

## 2026-10-26｜Notion深度學習：排程獨立批次AUTO-10（Page analytics／Roles／Guest邀請）
- **[RESEARCH ONLY]** [AUTO-10原始閱讀、反例與限制](research/notion-deep-study-automation-run-10-2026-10-26.md)新增3個已與研究清冊去重的官方來源，分別為Page analytics、Workspace角色、Member/Guest邀請管理；完成官方可讀文字主節及首次反例分析，未逐圖/影片/實帳測試。瀏覽量不證明操作理解；Guest/Member/Restricted member的權限、費用、子頁繼承及邀請連結不能混為一談。無權益/真人驗收證據，不據此變更現有方案。
- **[BOUNDARY]** 使用者10,000篇×10次嚴格完整深讀仍**0/10,000**；本輪只更新GitHub研究與索引，Notion TEST/正式頁、Data Source、View、Formula、Relation、權限、業務資料、GAS/Cloud Run/Session均0寫入。手動與排程並行時以最新main SHA合併非重複增量，不能覆蓋。

## 2026-10-26｜Notion深度學習：排程獨立批次AUTO-11（Teamspaces管理／加入／權限）
- **[RESEARCH ONLY; GLOBAL GOAL NOT_DONE]** [AUTO-11逐篇官方原文閱讀與反例](research/notion-deep-study-automation-run-11-2026-10-26.md)：3篇新官方文章，已核對已知main清冊並各讀取文字主章節，完成一輪不同反例；未逐張驗圖/嵌入影片/實帳角色與方案，**嚴格10/10完整深讀達標仍0/10,000**。
- **[反例/限制]** Default Teamspace不是純Sidebar美化而會調整成員集合；Closed/Private可見性與角色權限不同；Enterprise-only安全開關不可假設Free可用；Archive≠Delete，官方無Owner處理文案有疑點。此為研究紀錄而非採用設計或核准更改。
- **[NO SYSTEM CHANGE]** 只寫GitHub研究及索引，Notion TEST/正式Page、DB、View、Formula、Relation、分享權限及業務資料零更動；GAS/Cloud Run/Session零更動，不進入Notion重新設計。


## 2026-10-26｜AUTO-12 研究備忘（不是實作決策）
- [AUTO-12 官方來源、閱讀與反例](research/notion-deep-study-automation-run-12-2026-10-26.md)新增3篇去重來源（Export your content、Use pages offline、Workspace settings），均為主要文字/FAQ首次閱讀與反例分析，未達完整10/10。
- **不作新設計決策**：匯出不保證所有View/關聯/權限可還原；離線DB預載首View前50列且非文字欄位存在競爭覆寫風險；Workspace設定與防匯出受角色及方案限制。若未來討論備份、離線行政作業或角色管理，先依此做風險/驗收設計，仍須使用者明確同意。
- **維持界線**：僅研究與GitHub記錄，Notion/TEST/正式業務資料/權限/公式與GAS/Cloud Run/Session零更動；累積嚴格10/10仍0/10,000，不啟動重新設計。

## 2026-10-26｜AUTO-13：公式語義與欄位指南反例研究（僅研究）
- **[研究結論，非改版決策]** [AUTO-13逐篇證據](research/notion-deep-study-automation-run-13-2026-10-26.md)：Notion官方`empty(0)=true`，不得把空值檢查直接當作「未知／已確認0」的業務分類；`unique()`僅對列表值去重，不構成個案×核定期別複合唯一約束；單筆公式預覽、Notion AI公式生成、Checkbox及View隱藏皆不能替代跨期補助核定、審批證據與權限驗證。
- **[來源時效與限制]** 官方欄位指南自述部分操作畫面可能因2022年資料庫改版而過時；尚未驗圖片/互動模板、實際原生Formula、各角色權限或效能。本次新來源3篇均只有文字主節與首次反例，**0篇達嚴格10/10**。
- **[未授權變更]** 本輪未新增/修改任何Notion頁、資料庫、View、Formula、Relation、權限、資料列；未變更正式GAS/Cloud Run/Session；10,000篇各10次未達標，不開始Notion重新設計。

## 2026-10-26｜AUTO-14：Relation基數、子項連帶變更、欄權限邊界（研究備忘）
- **[研究，不是實作核可]** [AUTO-14研究原文與反例](research/notion-deep-study-automation-run-14-2026-10-26.md)新增3篇官方正文，分別核對Relation/Rollup、Sub-items/Dependencies、Database Property Access；每篇僅文字主節閱讀及第一次獨立反例，非FULL_DEEP_PASS。
- **[風險辨識]** 單欄Relation限1頁不能保證跨筆個案×核定期唯一；Rollup去重不等於補助核銷判斷，CSV不保證Relation可復原。父子項的複製/刪除可連帶變更，任務依賴的日期位移不可當作政府期限真值。欄權限限Business/Enterprise、20欄且Full access不受限制，Free View隱藏不構成存取管制；受限欄可能影響View/公式/按鈕。
- **[不變]** 不新增/刪除/改寫任何Notion欄位、頁面、Relation、Rollup、View、權限或正式業務紀錄；GAS/Cloud Run/Session不變。未完成10,000×10且未獲完成後核可，不開始Notion重新設計。

## 2026-10-26｜AUTO-15研究風險與去重口徑（僅研究，非設計核准）
- [AUTO-15研究紀錄](research/notion-deep-study-automation-run-15-2026-10-26.md)，trace `AUTO-15-20261026-0643`：三篇新canonical官方文章文字主節與反例；不授權任何Notion介面/Schema/Share變更。
- 研究反證：文件最近編輯時間不等於核定條款仍有效，Archive不能替代使用者要求的真正刪除；Toggle與桌機/手機操作差異使「收起來就簡潔」可能降低行政效率；公開Notion Site時父子頁、資料庫檢視、貢獻者metadata與一般分享權限需分開驗證。**沒有證據顯示本所目前存在公開洩漏**。
- 去重規則修正：AUTO-14的`relations-and-rollups`及`database-property-access`早在首批N04/N07；AUTO-13的`formulas`早在第三批NEW05。既有閱讀保留，但不得計入新URL；目前未做全清冊唯一數精確重算，不虛報總篇數。
- **決策狀態**：僅研究/風險提示，未核准Notion重新設計、公開分享或任何系統修改；嚴格10/10仍0/10,000。

## 2026-10-26｜AUTO-16：頁面按鈕／Feed／封存之反例（研究備忘，非設計核可）
- [AUTO-16逐篇研究](research/notion-deep-study-automation-run-16-2026-10-26.md)，trace `AUTO-16-20261026-0744`。官方 Buttons、Feed view、Archive pages 各完成可讀正文R1與獨立反例，**非完整深讀**。
- **[僅研究結論]** 按鈕存在不代表使用者有目標庫編輯權、跨步驟原子性或補助核定唯一性；Feed雖利於更新交流，線性卡片不保證本所同頁額度比較效率；Archive仍可存取且僅Business/Enterprise beta，不能替代明確要求的真正刪除。這些是需驗證的反例，不表示本所目前已有此錯誤。
- **[未授權實作]** 不新增按鈕/Feed/Archive，也不調整任何Notion頁面、資料庫、View、Formula、Relation、Share/權限或業務資料；正式GAS/Cloud Run/Session零變更。累積嚴格10/10仍0/10,000，未開始重新設計。

## 2026-10-26｜AUTO-17 研究決策記錄：雙軌去重修正（非Notion設計決策）
- [AUTO-17研究檔](research/notion-deep-study-automation-run-17-2026-10-26.md)（`AUTO-17-20261026-0838`）確認新來源 `/help/webhook-actions` 與 `/help/intro-to-workspaces` 各完成一次主要文字閱讀與新反例分析；**未取得十次完整深讀**。
- **更正歷史計數**：AUTO-16 的 Buttons 與 AUTO-05 為同篇；AUTO-16 的 Feed 與 AUTO-03 為同篇。AUTO-16 原稱3新來源改列1個暫定新 canonical，保留其分析但不加新篇數；不將複讀推定為完整十次。
- 研究提醒：Webhook action 不能等同具認證／去重／保證送達的業務核定交易；Sidebar 移至 Private 有權限變更後果，跨 Workspace 整理有搬移與計費風險。**這些是研究假設與待驗證風險，不授權新設計或任何 Notion 實作**。
- 僅更新 GitHub 研究證據與清冊；Notion／GAS／Cloud Run／Session 未修改；嚴格達標仍0/10,000篇。

## 2026-10-26｜AUTO-18：Custom Agent權限與嵌入介面之反例（研究備忘，非設計決定）
- [AUTO-18原始研究](research/notion-deep-study-automation-run-18-2026-10-26.md)（`AUTO-18-20261026-0938`）閱讀兩篇Notion官方正文與FAQ，新增2個目前清冊未登錄canonical候選；各一次獨立反例，**未達10次完整深讀**。
- **[反例]** Agent嵌入頁面≠取得該頁讀取權；使用者不能直接存取來源資料≠共享Agent不能轉述該資料，因Custom Agent依自身Tools and Access運作。若未來另獲授權評估付費功能，應先檢驗人員×Agent×來源資料列×輸出權限，不能拿「私人頁」或UI隱藏當作間接存取隔離。此研究不證明現有系統使用了Agent或已發生外洩。
- **[界線]** 僅研究與GitHub文件，沒有授權建置Agent、改版、變更Notion Page/DB/View/Formula/Relation/Share/權限或GAS/Cloud Run/Session；嚴格10/10累積仍0/10,000篇，目標未完成。

## 2026-10-26｜AUTO-19 Notion 設計研究：僅保留反例，不作設計決定
- [AUTO-19研究證據](research/notion-deep-study-automation-run-19-2026-10-26.md)（`AUTO-19-20261026-1042`）：3篇官方來源首次文字主節閱讀＋反例；舊Synced blocks獨立針對性R3重讀；未逐圖、影片或實帳操作，**非完整10/10深讀**。
- 研究限制（非已採用方案）：Map只顯示最多100筆、地址由第三方處理，圖釘缺席不代表來源零筆；Sprint更改起始日影響當期日期、停用會永久刪除Sprint資料庫/看板/關聯，不能當作政府核定週期；Page Style部分變更作用於整個資料庫、手機與桌面顯示差異，視覺裝飾不能取代開頁即見的業務資訊；Unsync舊副本可能產生內容漂移。
- **決策狀態 HOLD / RESEARCH ONLY**：不新增Map、Sprint、Callout或Synced blocks，不改任何現行Notion Page、Database、View、Formula、Relation、權限；不修改GAS/Cloud Run/Session。待10,000篇各10次真正完成且使用者確認前，不開始重新設計。全域去重總數仍待完整機器稽核；嚴格達標仍0/10,000。


## 2026-10-26｜AUTO-20：官方檢視選型／圖表／模板研究（無實作決策）
- [研究證據](research/notion-deep-study-automation-run-20-2026-10-26.md)（trace `AUTO-20-20261026-1137`）：3篇獨立官方指南首次可讀文字章節及反例、既有N02針對性複讀1次；嚴格10/10完成篇數仍0/10,000，所有圖片/影片/實帳操作未完成，不稱FULL_DEEP_PASS。
- **僅研究的風險結論，不是設計核准**：資料庫模板可預填內容，但不能保證個案×核定期複合唯一或避免繼承錯誤Relation；Calendar/Timeline拖曳可修改日期，不能用美觀取代業務資料保護；圖表自動更新不代表公式/核定真值正確。圖表指南列4種布局，現行官方Charts Help另有Number chart，標記文件版本差異待驗。
- **權限及使用者需求不變**：Free優先、同頁開啟即見資料、未知/0/不適用分離、跨期隔離、View篩選非權限。此次沒有批准或執行Notion頁/DB/View/Formula/Relation/權限修改，亦未更動GAS/Cloud Run/Session；10,000×10完成及使用者確認前不開始重新設計。

## 2026-10-26｜AUTO-21：行動端、連線權限與提示時機研究（非實作決策）
- [研究證據](research/notion-deep-study-automation-run-21-2026-10-26.md)；trace `AUTO-21-20261026-1237`；3篇不同文章各1次可讀正文與反例分析，非FULL_DEEP_PASS，嚴格10/10累積仍0/10,000。
- **行動端反證**：手機巢狀頁/View需Toggle展開、編輯工具列與桌面不同，手機Share to web/Everyone等操作也須防誤觸；桌面版精簡不等於手機操作與分享安全。
- **連線反證**：人員Share權限、API connection授權頁面、OAuth第三方授權分層；Enterprise連線管理權限不可假定Free可用；本輪無實際整合/授權測試。
- **UX反證**：NN/g指出未輸完就判錯與常態訊息濫用紅黃警告會增加負擔；「未確認」不等於錯誤，但真正資格矛盾、超額或資料外洩風險仍須有效提示。尊重使用者撤回黃色Callout及不把AI規則貼到Notion頁的決定。
- **決策狀態：HOLD／RESEARCH ONLY**。未批准新增手機入口、連線、警示或修改既有介面；Notion Page/DB/View/Formula/Relation/Share、GAS/Cloud Run/Session皆不動。待10,000篇各10次獨立完整深讀且使用者確認後才可開始重新設計。

## 2026-10-26｜AUTO-22 Notion 深度學習：導覽實體／成員展示／Agent能力界線（研究紀錄，非實作決策）
- [獨立研究原始證據](research/notion-deep-study-automation-run-22-2026-10-26.md)，trace `AUTO-22-20261026-1335`；本輪在當期 main 清冊去重後暫列3篇官方新文章：Manage your Library、People profiles、Notion Agent。每篇僅一輪可讀正文（Agent含FAQ）與獨立反例，未完成圖片、影片、實帳或10次完整深讀。
- **研究所得，尚未採用新設計**：Library側欄隱藏≠內容刪除，Library批次刪除不可取代精確授權；member profile展示≠臨床資料權限且手機/guest功能有別；個人Notion Agent沿用提問者權限，不能與共享Custom Agent的權限主體混同，也不能當成補助核准或複合唯一性保證。官方Notion Agent同篇公式建立能力措辭有歧義，標 `SOURCE_INTERNAL_AMBIGUITY`，待獨立驗證。
- **嚴格進度**：新增候選3、文字閱讀/反例各3、嚴格完整10/10新增0、累積0/10,000。這是研究知識而非使用者對介面修改的核准；Notion、權限、公式、View、GAS/Cloud Run/Session均未變更，不開始重新設計。雙軌續作共享GitHub main，先Fetch與SHA條件寫入。

## 2026-10-26｜AUTO-23 Notion深度學習：內容驗證與跨裝置UX（研究紀錄，非實作核准）
- [研究原始紀錄](research/notion-deep-study-automation-run-23-2026-10-26.md)，trace `AUTO-23-20261026-1436`。兩篇新候選來源各一次可讀主要正文及反例；AUTO-07 Wiki文章僅一次針對性文字複讀，不重複計數。
- **研究結論（HOLD）**：已驗證頁面的藍勾/無期限狀態不保證新年度補助規則與公式值正確，文件Owner/可編輯者亦不等於正式政府核准者；手機應優先讓短任務可完成，但不得將未知/未確認0/超額壓縮成單一誤導徽章。Wiki驗證與一般DB驗證的方案限制不同。
- **決策狀態：RESEARCH ONLY**。無使用者授權修改現有Notion頁、資料庫、View、Formula、Relation、權限或業務流程；亦無GAS/Cloud Run/Session變更。累積可稽核10/10仍0/10,000；未完成不得開始重新設計。


## 2026-10-26｜AUTO-24：研究性判斷（尚未核准實作）
- trace `AUTO-24-20261026-1544-RESEARCH`；[原始來源、閱讀與反例](research/notion-deep-study-automation-run-24-2026-10-26.md)。研究兩篇官方來源（My Tasks 任務彙整、Enterprise Search），每篇僅1次主文字R1及首次反例；不等於十次完整深讀。
- **D1（研究假說，不是設計決議）**：My Tasks 僅適合作為符合Task資料型別與授權的任務彙整候選；不能把政府方案額度/個案資格/收款紀錄強行改成Task DB，也不能以filtered view代替外部夥伴頁面權限。My Tasks最多10個任務來源。
- **D2（研究假說，不是設計決議）**：Enterprise Search限Business/Enterprise；跨來源AI搜尋引用不能保證政府補助核定真值、即時性或資料授權；模型選擇可能改變搜尋資料範圍。不得用它替代同頁可見的業務資料或原始查核。
- **執行界線**：未核准任何新Notion設計或變更。保持原有Notion頁面、資料庫、View、Formula、Relation、權限、正式GAS/Cloud Run/Session不變；待10,000篇各10次可稽核完整深讀及使用者確認後才能討論重新設計。FULL_DEEP_PASS累積0/10,000。


## 2026-10-26｜AUTO-25 研究假設（非設計決議）
- trace `AUTO-25-20261026-1736-RESEARCH`；[原始閱讀與反例](research/notion-deep-study-automation-run-25-2026-10-26.md)。新增兩篇不同canonical的NN/g文章（頁內目錄、表單認知負荷），各完成一次主要文字閱讀及首次反例分析，未達完整深讀標準。
- **反證保留**：目錄跳轉可能增加首屏佔用與操作步數，不能替代使用者要求的同頁資料直見；漸進揭露可減少罕見欄位，卻可能增加常用行政操作步數。表單單欄建議不可直接外推資料庫比較表。未知／待核對／已確認0不得混淆。
- **決策狀態：RESEARCH_ONLY／NO_IMPLEMENTATION**。不因文獻結論自行新增目錄、表單、提示、頁面或欄位；待全研究目標與使用者確認才進入重新設計。真人UX、權限、速度、公式真值未驗。

## 2026-10-26｜AUTO-26 研究假設：Layout 與篩選的任務情境（非設計決議）
- trace `AUTO-26-20261026-1742-RESEARCH`；[完整研究證據](research/notion-deep-study-automation-run-26-2026-10-26.md)。新增候選 canonical 來源2篇（Notion官方 customizable layouts、NN/g applying filters），各完成一次可取得主要文字閱讀與獨立反例；另對已登錄 Data Tables、Information Scent 做2次針對性文字閱讀，不重複計來源。
- **新反證**：Details panel 可降低頁面雜訊，但將常用補助額度／待核對藏起來違反「同頁開啟即見」；多條件批次篩選不必然優於探索式即時篩選，畫面跳動及零結果可能誤導工作者。篩選/隱藏是顯示層，不等於權限、核定或資料不存在。NN/g表格文獻提醒單列編輯不能遮斷跨列參照；資訊氣味取決於角色任務而非標籤長度。
- **決策狀態 RESEARCH_ONLY／NO_IMPLEMENTATION**：不據此新增側欄、Layout、View、篩選、欄位或操作流程。原有同頁直見、多方案多期別與未知/待核/確認0區分均保留。圖片、互動、真人、權限、效能與公式未驗。嚴格10/10累積0/10,000，未經使用者確認不得進入Notion重新設計。

## 2026-10-26｜AUTO-27 研究假說：Table彙總與空狀態語義（非實作決議）
- trace `AUTO-27-20261026-1841-RESEARCH`；[逐篇原文與反例](research/notion-deep-study-automation-run-27-2026-10-26.md)。新候選 canonical 來源2篇，各1次可取得主要文字閱讀及獨立反例；完整10次深讀新增0、累積0/10,000。
- **未採用的研究假說**：Notion Table 支援 inline 直見及欄底計算，但篩選後的視圖彙總不能直接當作政府方案跨期核定餘額；Bulk edit 有跨期批次誤改風險。NN/g 空狀態原則提醒載入中、篩選0筆、權限不足與真正無資料須分辨，但不可推定 Notion 原生支援自訂空狀態。
- **RESEARCH_ONLY／NO_IMPLEMENTATION**：保留已確認同頁直接看資料、多方案期別、未知／待核對／確認0分別處理原則；不新增或更動 Notion 頁、View、欄位、公式、權限、正式 GAS/Cloud Run/Session；不開始重新設計。圖片/影片/真人/速度/權限/原生數值未驗。


## 2026-10-26｜AUTO-28 研究判斷（未核准設計／未變更系統）
- trace `AUTO-28-20261026-1943-RESEARCH`；[逐篇研究證據](research/notion-deep-study-automation-run-28-2026-10-26.md)。三篇新的canonical URL取得主要文字並各完成一次獨立反例：NN/g表單錯誤提示、Notion資料庫按鈕、Notion資料庫自動化。
- 新反證：輸入中／未知／待核對不可直接判定錯誤；按鈕確認不等於政府資格核定；自動化多trigger為OR，不可冒稱多期別AND驗證；跨DB批次動作可能產生錯期誤改。此為研究風險假說，**不授權**增設按鈕、公式、欄位或更改Notion。
- 本輪R1主要文字3篇、首次反例3次、10/10完整深讀0篇，累積可核實**0／10,000篇**；全域唯一URL仍待完整跨檔去重，圖片、真人/角色/方案/效能/公式均未實測。僅GitHub研究與索引，不改Notion、GAS、Cloud Run、Session，不開始重新設計。


## 2026-10-26｜AUTO-29 研究判斷（非Notion設計決議）
- trace `AUTO-29-20261026-2044-RESEARCH`；[逐篇原文與反例](research/notion-deep-study-automation-run-29-2026-10-26.md)。暫列2篇不同canonical新來源，分別完成一次可讀主要文字與首次獨立反例；未完成全部媒體或10次完整深讀。
- **研究反證**：Notion connected properties受方案層級限制，外部連結不等於資料權限或核定；GitHub PR屬性可能連帶新增Unique ID，不能在未授權下改Schema。NN/g指出認知型錯誤需要預覽、操作脈絡與適度確認，但過度確認會導致忽略；不得把Undo、交易式預覽或批次回復視為Notion已具備的保證。
- **RESEARCH_ONLY／NO_IMPLEMENTATION**：原有同頁直見、多方案／期別及未知／待核／確認0語義不變。不新增任何Notion連線、欄位、按鈕、提示、權限或業務流程；正式GAS/Cloud Run/Session亦不修改。累積嚴格完成10/10仍0/10,000；未經使用者確認不進入重新設計。


## 2026-10-26｜收費期別拆分影響盤點（尚未遷移）
- 使用者已授權盤點及修改受影響屬性；本輪先完成TEST Backend 31來源／736屬性Schema盤點，非正式系統全面驗收。
- IAB確認Sessions應收金額_帶入直接依主／附加方案的補助與金額重算；最終應收金額_自動優先取手動調整再取帶入。其餘候選與直接Rollup分列[依賴報告](audits/price-plan-period-dependency-audit-2026-10-26.md)。
- 使用者指定只用內部瀏覽器，不控制其電腦；後續依此執行。IAB已可讀上述公式，不能再稱所有公式讀取皆受阻。
- 尚缺最新00.config_notion、必要公式／按鈕完整依賴、歷史映射及隔離測試。Notion零寫入，遷移BLOCKED／NOT_TESTED，不聲稱修改完成。不更動GAS、Cloud Run或Session登入系統。

## 2026-10-26｜AUTO-30 深度學習研究判斷（非實作決策）
- trace `AUTO-30-20261026-2235-RESEARCH`；[原始閱讀及反例](research/notion-deep-study-automation-run-30-2026-10-26.md)。本輪兩篇NN/g新canonical來源（拖曳、長等待/中斷）完成主要文字R1及各一次獨立反例；Property access是既有來源的針對性重讀，不新增URL或完整R2。
- **研究假說（非已核准改版）**：高風險補助日期/期別與批次操作不應只依賴拖曳；長等待回饋需區分「頁面載入」「同步」「人工核對」「核定」，且不宜在日常首頁堆積大量說明。Notion原生是否支援精確替代操作、背景進度或回復仍待實測。
- **新反證**：Notion官方 Property access 明言還原舊資料庫版本不會還原先前欄位權限，權限回復不可只依賴版本歷史。
- **範圍與進度**：只研究並更新GitHub，未修改Notion、資料、權限或正式GAS/Cloud Run/Session；不開始重新設計。完整10次獨立深讀達標本輪0，累積可稽核仍**0／10,000篇**；全域URL去重及真人/效能/權限/圖片/影片未完成。


## 2026-10-26｜AUTO-31 視覺層級與相似性：研究假說（非設計決議）
- trace `AUTO-31-20261026-2249-RESEARCH`；[逐篇閱讀、去重與反例](research/notion-deep-study-automation-run-31-2026-10-26.md)。兩篇NN/g獨立canonical來源，各一次主要文字R1及首次反例；未完成圖片/互動或十次深讀。
- **假說而非核准設計**：重要業務狀態不應被巨大金額字體掩蓋；同語義標籤應一致，不同風險的「查看」與「核定」不能因相似性被誤認。未知／待核對／已確認0／不適用需可辨，不能只靠顏色或大量警示；使用者已確認同頁直接看資料原則不變。
- **RESEARCH_ONLY／NO_IMPLEMENTATION**：不據此調整Notion樣式、View、欄位、權限、提示或資料，也不修改正式GAS/Cloud Run/Session；真人UX、行動版、可及性、公式真值未驗。嚴格10/10累積**0／10,000篇**；未經使用者完成確認不進入重新設計。

## 2026-10-26｜AUTO-32：分頁與狀態回饋研究假說（非實作決議）
- trace `AUTO-32-20261026-2340-RESEARCH`；[逐篇證據](research/notion-deep-study-automation-run-32-2026-10-26.md)。NN/g Tabs 與 Indicators/Validations/Notifications 各一篇獨立canonical來源，均只完成主要文字R1與一次反例，未達FULL_DEEP。
- **待驗證假說**：需要同時對照心理師本週用量與個案剩餘額度時，不能為版面精簡將兩者藏在互斥分頁；但不因此主張全部歷史資料永遠展開。待核對≠輸入錯誤；已確認0≠系統異常；重要期別事件也不宜只以會消失的toast呈現。
- **RESEARCH_ONLY／NO_IMPLEMENTATION**：保留使用者已確認的同頁直見與最小提示原則，未授權新增分頁、警告或通知。沒有修改Notion/業務資料/權限/正式GAS/Cloud Run/Session；完整10/10累積仍0/10,000，未開始重新設計。

## 2026-10-27｜AUTO-33 研究觀察：分類命名與資訊密度（不構成改版核准）
- trace `AUTO-33-20261027-0038-RESEARCH`；[原始研究](research/notion-deep-study-automation-run-33-2026-10-27.md)。兩篇新canonical候選完成一次主要文字與獨立反例；另對既有 Progressive Disclosure、Recognition and Recall 針對性重讀，沒有重算新增URL或完整R2。
- **觀察，非設計決策**：導覽分類的命名應可預測內容且彼此區分；資訊密度須按同時比較需求、誤判風險及真實操作任務取捨。NN/g 研究原型的內容元素/空白比例不能變成治療所 Notion 硬規則；跨期額度與資格狀態不可為追求緊湊而混同。
- **邊界**：未進行真人命名測試、密度對照測試、Notion操作或權限/效能驗證；無Notion頁/DB/View/Formula/權限、GAS/Cloud Run/Session寫入；仍須10,000篇各10次完整深讀及使用者確認後方能進入重新設計。


## 2026-10-27｜AUTO-34 複雜應用 UX 文獻研究（非改版決議）
- trace `AUTO-34-20261027-0138-RESEARCH`；[原始研究與反例](research/notion-deep-study-automation-run-34-2026-10-27.md)。NN/g 8項複雜應用設計指引及10項啟發法在已查研究目錄45份初步去重後列新候選2；正文R1 2篇，反例2次，非逐篇10遍。
- **僅研究假說**：保留同頁重要數據、核定期別及「未知／待核／已確認0」語意；不能將試錯式學習、快捷鍵、回復示例或同步完成當成 Notion 已具備或補助資格已核准。所有介面與Schema方案待完成目標並經使用者確認，**沒有核准任何改版**。
- `FULL_DEEP_PASS_10_OF_10` 本輪0、累積0/10000；圖片／互動／真人角色／權限／速度／公式未測。僅 GitHub 研究紀錄；Notion/正式系統無本輪寫入。

## 2026-10-27｜AUTO-35 日期輸入與元件指南：研究假說（非設計核准）
- trace `AUTO-35-20261027-0241-RESEARCH`；[逐篇原始證據](research/notion-deep-study-automation-run-35-2026-10-27.md)。NN/g Date-Input 與 Front-End Style-Guides 各完成1次主要正文閱讀、1次獨立反例；40份已索引研究清冊未見兩個canonical URL，僅暫列2篇新來源，尚未全庫去重。
- **研究假說，不是已決定實作**：跨年度／民國與西元日期應清楚標示，避免日期輸入便利被誤當補助期別核准；若未來整理元件命名與狀態視覺規則，需保留未知／待核／已確認0／不適用差異，並以Notion真實可用能力為上限。
- **反證與界線**：一般前端可自訂元件不等於Notion原生可自訂；日期控件正確不等於歷史收費金額快照安全；文章25元件不等於25份模板或25次深讀。使用者已決定同頁直接見資料、最小日常文案、未授權不改版，均不變。
- **嚴格門檻**：本輪FULL_DEEP_PASS_10_OF_10=0；累積仍0/10,000。僅GitHub研究記錄，Notion與正式系統零變更；尚未開始重新設計。


## 2026-10-27｜AUTO-36 來源重用與選項控制：研究假說（非改版決議）
- trace `AUTO-36-20261027-0344-RESEARCH`；[逐篇閱讀、反例、去重](research/notion-deep-study-automation-run-36-2026-10-27.md)。Notion官方 Databases reimagined 與NN/g Dropdown List 兩篇新canonical候選完成主要文字R1及首次反例；既有 Three key databases（batch03）與 Few Guesses（AUTO25）各針對性重讀一次，未計完整R2。
- **研究假說，尚未核准**：同一來源可用多個檢視，但不應將需要同時比對的個案餘額／心理師本週額度藏在互斥tab；個人quick filter與共用View需區分。方案期別下拉選單的合法值不等於正確核定期別，且不得讓當期預設值覆寫歷史Session應收金額。一般前端可搜尋combobox建議不得推定Notion原生能實現。
- **新反證**：Notion一般團隊三類核心DB範例不能代替治療所個案×方案期別等權威資料歸屬；表單漸進揭露不能否定使用者已確認的同頁直見。保留未知／待核／已確認0／不適用不同語義。
- **研究範圍**：本輪嚴格10/10新增0、累積仍0/10,000；未做原圖/互動/真人Notion/權限/速度/公式測試。只更新GitHub研究文檔，不修改Notion頁、DB、View、Formula、Relation、權限、業務資料或正式GAS/Cloud Run/Session；未開始重新設計。

## 2026-10-27｜AUTO-37 研究推論：快捷操作與期別排序（非設計核准）
- trace `AUTO-37-20261027-0438-RESEARCH`；證據：[本輪逐篇研讀](research/notion-deep-study-automation-run-37-2026-10-27.md)、[來源索引](sources.md)。
- **候選原則，尚未核准實作**：高頻查閱可考慮不妨礙新手的替代操作路徑；但快速批次修改、核定期別選擇不得繞過安全核對，且不能假定 Notion 原生具備任意自訂快捷鍵或交易復原。
- **反證約束**：方案/價格期別按時間或業務順序呈現可能較易理解；但「排序第一筆」不是生效期判定，回填歷史 Session 必須區分顯示排序與按服務日期決定適用金額。本文未驗證原生公式或任何真實帳務。
- **範圍**：只追加 GitHub 研究與決策候選，沒有修改 Notion／正式 GAS／Cloud Run／Session。10,000篇×10次嚴格深讀仍0達標，使用者確認前不得重新設計。


## 2026-10-27｜AUTO-38 Notion 深度學習研究增量（非實作決策）
- trace `AUTO-38-20261027-0543-RESEARCH`；[逐篇原文與反例](research/notion-deep-study-automation-run-38-2026-10-27.md)。已查main規範與研究目錄49份，暫列新來源1（Notion資料庫範本），既有Intro to databases（batch02 DS-025／十面向N15）從原摘要成功升級為正文R1；各1次獨立反例，不重計新URL或完整R2。
- 研究反證：範本預設屬性不保證歷史服務日的收費期別/資格正確；Can edit content與linked view編輯能力、Lock view的可切換性，不能當成跨角色權限隔離保證。均為文獻推論，**不是現行Notion缺陷或實作核可**。
- **R1主要正文2篇／FULL_DEEP_PASS_10_OF_10本輪0／累積嚴格0/10,000篇**；圖片/影片/互動/真實權限/手機/速度/公式/政府核定數值未驗。全庫跨檔與同文不同URL去重未完成。
- **NO SYSTEM WRITE**：僅GitHub研究與索引/決策/驗收進度，不修改Notion正式/TEST頁面、DB、Data Source、View、Formula、Relation、權限、業務資料或GAS/Cloud Run/Session/部署；不開始重新設計。雙軌續作保持並行。

## 2026-10-27｜AUTO-39 篩選與導航研究紀錄（非設計核准）
- trace `AUTO-39-20261027-0644-RESEARCH`；[兩篇逐節正文與獨立反例](research/notion-deep-study-automation-run-39-2026-10-27.md)。來源索引及其45份已連結研究檔逐一查兩個slug，暫列新canonical候選2；主要正文R1各1次、首次反例各1次，**不是完整深讀**。
- 研究判斷（**僅候選假說，不構成Notion設計或修改決定**）：多面向篩選需付出metadata維護成本，零筆結果不能當作資料不存在或資格/權限結論；導覽隱藏可能降低可發現性，但所有入口全部攤開亦增加首屏負擔。維持使用者已確認的「同類資料同頁、開啟即見」限制，待10,000篇×10次研究及使用者確認後才可能討論重新設計。
- **FULL_DEEP_PASS_10_OF_10 本輪0，累積可核實0/10,000**；未驗原圖、互動、Notion原生能力、真人/手機/權限/速度/公式，不能將NN/g一般網站結果外推為本所已驗收。只記GitHub研究，不更動Notion或正式GAS/Cloud Run/Session/部署。


## 2026-10-27｜AUTO-40 錯誤訊息與確認對話框研究（非實作決策）
- trace `AUTO-40-20261027-0739-RESEARCH`；[兩篇來源正文、首次反例與限制](research/notion-deep-study-automation-run-40-2026-10-27.md)。main規範及研究目錄51/51份已查，兩篇 NN/g canonical slug 未見已登錄，暫列新來源候選2；主要正文R1各1次、首次獨立反例各1次；完整十次深讀0。
- **研究假說，不構成 Notion 設計核准**：區分待人工核對、已確認為0、不適用與真正輸入錯誤；高風險跨期批次變更需要具體影響與安全核對，但例行操作不宜過度確認。需兼顧角色權限，且不假設Notion有可客製modal/Undo。維持使用者已核可的同頁直見與業務/AI規則分離原則。
- **FULL_DEEP_PASS_10_OF_10 本輪0，累積可核實0/10,000篇**；原圖/影片/互動/真人Notion/手機/權限/效能/公式及政府核定真值均未驗，全庫精確去重未完成。僅GitHub研究與進度紀錄，未修改Notion或GAS/Cloud Run/Session/部署，未進入重新設計。


## 2026-10-27｜AUTO-41 手機表格與合成原型資料：研究假說，非設計決議
- trace `AUTO-41-20261027-0840-RESEARCH`；[逐篇原文與反例](research/notion-deep-study-automation-run-41-2026-10-27.md)。已查索引新候選2、主要正文R1 2、首次反例2；研究目錄52份清單已取得但未全部逐檔讀取，精確全庫去重仍待完成。
- **HOLD**：手機上需要同時比較Session日期/期別/金額/資格時，不可僅為縮欄而拆成需記憶切換的分頁；但也不能把所有歷史欄位全攤開。NN/g固定表頭/首欄等通用模式**不保證Notion原生可實作**，必須先驗證產品與真人任務。
- **HOLD**：AI生成的合成原型資料只能在隔離、無個資環境考慮使用，跨欄計算須以程式核驗；不可將虛構核定額度或「驗證成功」當成正式資格/歷史金額真值。
- **FULL_DEEP_PASS_10_OF_10本輪0、累積嚴格0/10,000篇**。沒有核准或修改任何Notion正式/TEST頁面、資料庫、View、Formula、Relation、權限、業務資料，亦未更動GAS/Cloud Run/Session/部署；不進入重新設計。

## 2026-10-27｜AUTO-42：選擇控制與提示訊息的研究界線（HOLD；非設計核准）
- trace `AUTO-42-20261027-0944-RESEARCH`；[研究證據](research/notion-deep-study-automation-run-42-2026-10-27.md)。新讀NN/g `listbox-dropdown`（2020）與 `info-tips-bad`（2026）各一次主要文字及獨立反例，已查索引/研究目錄53/53份無相同slug；全庫同文異址尚未核驗。
- **HOLD / 反例**：長期固定的收費方案名稱下，不同核定期別及歷史 Session 不能靠「預設最新期別」來判定適用金額；但把所有歷史期別全展開也可能造成選擇負擔。任何選單形式都不能取代服務日→有效期→歷史金額的獨立資料正確性核對。
- **HOLD / 反例**：必要的「待人工核對」「跨期衝突」業務狀態不可僅藏在可選 info tip；同時不能把AI架構/驗收規則/長篇維護文字放進日常頁。一般網站 info tip/listbox 不保證 Notion 原生能自訂，實作須另取得完成研究與使用者核准。
- **嚴格進度**：本輪完整10/10新增0、累積仍0／10,000；原圖/互動/真人操作/權限/速度/公式未驗。此為研究假說，不代表方案期別拆分已遷移或 Notion UI 已修改；Notion與正式系統零寫入。


## 2026-10-27｜AUTO-43：固定導覽與垂直導航之研究假說（HOLD；非設計核准）
- trace `AUTO-43-20261027-1041-RESEARCH`；[兩篇逐節研究、反例及限制](research/notion-deep-study-automation-run-43-2026-10-27.md)。main規範/來源索引已讀，research 54/54份Markdown已查兩個canonical slug；已查清冊新來源候選2，正文R1文字閱讀各一次，首次獨立反例各一次。跨路徑/同文異址全域去重仍待完成。
- **HOLD-1**：固定標頭與快速定位的利益須和手機/桌面內容可視面積權衡；不可讓補助額度、歷史Session日期及適用期別因導航佔位而失去同頁可比性；也不能因占位便一律移除定位入口。
- **HOLD-2**：左側可見、具體命名的導航可能較易掃視，但長選單與側欄占寬、重複入口及圖示無文字都可能造成新負擔。需先測真實任務、角色與視窗尺寸，且不得把NN/g一般網站建議冒稱Notion原生功能。
- **RESEARCH ONLY**：原圖/互動/Notion真人UX/權限/效能/公式未測；嚴格FULL_DEEP_PASS_10_OF_10本輪0、累積仍0／10,000。未修改Notion頁/DB/View/Formula/Relation/權限/業務資料，未改正式GAS/Cloud Run/Session/部署；未進入重新設計。雙軌研究維持、GitHub共用文件用最新blob SHA條件寫入。


## 2026-10-27｜AUTO-44：資料庫層設定／View層色彩及權限之研究假說（HOLD，非設計核准）
- trace `AUTO-44-20261027-1140-RESEARCH`；[兩篇既有官方文件的本輪獨立複讀與反例](research/notion-deep-study-automation-run-44-2026-10-27.md)。來源為既有DS-023「Database settings」及DS-022/N11「Database properties」；55/55份研究Markdown已逐檔核對；新增URL **0**、針對性複讀 **2**，不算完整第二遍。
- **HOLD-1**：Database settings的Lock/頁面Layout是資料庫層級，Lock不能阻止資料內容變動；View的Conditional color/可見性不能代替全庫權限、歷史Session金額保存或補助核准。
- **HOLD-2**：色彩是每View設定，複製View會繼承；不同View顏色不一致時，「沒有警示色」不能當作「已核准」。重要未知/待核/確認0/不適用須以業務語意明示。
- **HOLD-3**：官方資料顯示Formula/Rollup/unique ID不支援Property comments；不能要求在計算欄位留言當作正式人工審核。500欄上限是每單一資料庫，不能將歷史稽核23個來源合計636欄視為超限。
- **PENDING驗證**：Database settings需Can edit而View色彩文件允許Can edit content的具體權限邊界、Lock互動、各角色/方案/手機行為，皆未實帳測試。研究不授權新增欄位、改View或調整權限。
- `FULL_DEEP_PASS_10_OF_10`本輪0、累積仍**0/10,000篇**。只更新GitHub研究證據，未修改Notion任何頁/DB/View/Formula/Relation/權限/業務資料，未修改GAS/Cloud Run/Session/部署；不進入重新設計。

## 2026-10-27｜AUTO-45：表單與辨識研究假說（HOLD，非實作決議）
- trace `AUTO-45-20261027-1245-RESEARCH`；[研究原文與反例](research/notion-deep-study-automation-run-45-2026-10-27.md)。新候選NN/g `web-form-design` 一次主要正文閱讀，既有 `recognition-and-recall`（batch-02 UX-018）一次獨立針對性複讀；不可將十條設計規則當十篇/十遍。
- **HOLD / 新反例**：減少不必要人工欄位與保留必要業務證據並不衝突；補助首次服務日、期別、歷史收費快照/資格狀態不能因縮欄而失真。「最近使用的方案」可提高辨識速度，卻可能讓補登歷史Session誤用當期價格。必須區分UX可見性與日期/金額業務正確性。
- **非授權**：NN/g一般網站/表單研究不保證Notion原生可客製輸入/Reset/Undo，未有本所真人、權限、手機、效能及公式實測；不新增欄位、按鈕、View或重設頁面。完整10/10本輪0、累積可稽核0/10,000；只寫GitHub研究與進度，不動Notion/GAS/Cloud Run/Session/部署。


## 2026-10-27｜AUTO-46：原生確認動作與自動化觸發鏈研究校正（HOLD，非設計核准）
- trace `AUTO-46-20261027-1339-RESEARCH`；[逐篇官方原文複讀與反例](research/notion-deep-study-automation-run-46-2026-10-27.md)。兩篇皆為既有來源（Database buttons：十面向N12／batch-03；Database automations：MANUAL-01-02），本輪**新URL 0**、獨立針對性文字複讀2、新交叉反例2組；不是完整第二遍。
- **研究校正／HOLD-1**：Notion官方確有 Database button `Show confirmation` 動作；AUTO-40對「不能假設原生自訂確認」的保守敘述須區分**特定按鈕功能存在**與**本所實際可用、任意操作均可確認**兩件事。確認對話框不驗證資格、服務日、方案期別、歷史收費或交易回復。
- **研究校正／HOLD-2**：人員點擊Button可觸發Database automation，但後者不能串觸發另一automation；View篩選改變作用對象，部分公式/Webhook錯誤未必通知。不得將一鍵流程想像成完整、原子、可回滾的補助計數／核准鏈；沒有錯誤通知也不是成功證據。
- **限制**：Free Slack方案描述仍有官方文件內部張力，實帳/角色/付費方案/原圖影音/互動/手機/速度/公式真值均未驗；全研究目錄逐檔讀取遇工具上限，不能稱全庫去重完成。僅研究假說，不授權新增Button/Automation、改View/欄位/權限或調整歷史Session。
- `FULL_DEEP_PASS_10_OF_10`新增0、累積仍**0／10,000篇**；Notion與正式GAS／Cloud Run／Session零寫入，不進入重新設計。自動與手動研究可並行。


## 2026-10-27｜AUTO-47：Wizard／Reset／Cancel UX 研究假說（非設計決定）
- trace `AUTO-47-20261027-1436-RESEARCH`；[逐篇研究證據](research/notion-deep-study-automation-run-47-2026-10-27.md)。已查索引新候選2：NN/g `wizards`（2017）與 `reset-and-cancel-buttons`（2000）；兩篇各完成一次主要正文文字閱讀與獨立反例，**不是完整深讀**。
- **假說（未核可、未實作）**：低頻核定期別設定可能適合分步協助；高頻 Session 建立／補登歷史金額需保留同頁核對，避免多步切換遮蔽日期與期別；重用上次選項可能誤帶當期價格。Reset／Cancel／Back 的介面語意不等於資料庫交易回滾，不能作為歷史帳務更正或補助資格證據。
- **反證與限制**：需真人角色、工作頻率、錯誤率、操作時間、中斷恢復、原生 Notion 能力及期別／公式真值驗證；2000 年舊網頁行為不可直接套用 2026 Notion。沒有決定新增 Wizard／按鈕／欄位／View。
- **嚴格進度**：`FULL_DEEP_PASS_10_OF_10`本輪0、累積仍0／10,000篇。**NO NOTION/SYSTEM WRITE**：只GitHub研究紀錄；不改Notion正式／TEST頁、DB、View、Formula、Relation、權限、業務資料或GAS／Cloud Run／Session／部署；不開始重新設計。


## 2026-10-27｜AUTO-48 漸進揭露與防止 slip 的研究假說（非設計決定）
- trace `AUTO-48-20261027-1537-RESEARCH`；[逐篇原文、反例與限制](research/notion-deep-study-automation-run-48-2026-10-27.md)。主要正文可讀：NN/g Progressive Disclosure（2006）及 Preventing User Errors: Avoiding Unconscious Slips（2015）各1次文字閱讀與新反例；已查sources索引和code search未見兩篇slug，其他歷史路徑/同文異址仍未精確去重。
- **研究假說，不授權改版**：頻繁需同時核對的 Session 日期、歷史方案期別與金額不可因「進階設定隱藏」而切斷視線；合理預設在補登歷史資料時可能導致誤用現行期別；限制輸入也須考慮有證據的例外。適用性須由真實任務頻率、角色、跨期樣本及操作測試判定，不將一般UX文章當作Notion功能或本所驗收PASS。
- **嚴格計量**：新候選2、正文文字R1 2、反例2、完整10/10新增0，累積0／10,000篇。原始圖、延伸研究、實際Notion手機/權限/公式/效能未測。
- **NO NOTION/SYSTEM WRITE**：只更新GitHub研究與進度文件；Notion頁面、DB、Data Source、View、Formula、Relation、權限、業務資料及正式GAS/Cloud Run/Session/部署均未修改；未進入重新設計。自動/手動雙軌繼續以main最新SHA去重與條件寫入。


## 2026-10-27｜AUTO-49：摺疊與狀態回饋研究假說（HOLD，非設計核准）
- trace `AUTO-49-20261027-1637-RESEARCH`；[研究證據](research/notion-deep-study-automation-run-49-2026-10-27.md)。兩篇NN/g原文各一次主要正文文字閱讀，已查索引新候選2，首次反例2；全庫同文異址去重、原圖及真人Notion實測未完成。
- **HOLD-1**：重要的補助用量、Session日期、期別與歷史金額若需同頁核對，不宜僅為縮短頁面而全部摺疊；但低頻內部說明長文不宜占據日常首屏。先驗證任務與裝置差異，不直接決定改版。
- **HOLD-2**：「按鈕收到操作」「資料儲存」「自動化完成」「人工核准資格」必須語義分離，不能用相同成功訊息推論歷史帳務正確或資格通過；但技術細節過度曝光也可能造成狀態噪音。
- **研究限定**：完整R1–R10均未通過，本輪達成10/10新增0、累積0／10,000篇；Notion/正式GAS/Cloud Run/Session/部署零寫入，未獲准開始重新設計。


## 2026-10-27｜AUTO-50｜GOV.UK Summary list / Tag 的研究反例（非設計決策）
- trace `AUTO-50-20261027-1738-RESEARCH`；[研究證據](research/notion-deep-study-automation-run-50-2026-10-27.md)。官方 Summary list 適用 key/value 摘要，不應取代跨 Session 表格；Tag 應為非互動狀態，文字語意不能只靠顏色。反例：卡片化可能使服務日/方案期別/歷史金額無法同時比較；把「待核」「不合格」「同步未驗」混成一種色標或把標籤當核准按鈕可能誤導。
- **僅研究假說，不授權任何 Notion 改版**。本輪主要正文各讀1次、反例各1組；未完成原圖/互動/實帳/權限/公式驗證。全庫精確去重未完成，兩篇僅為已查索引新候選。嚴格10/10累積0／10,000；Notion/GAS/Cloud Run/Session/部署零寫入。


## 2026-10-27｜AUTO-51 公開 UX 研究紀錄（非實作決策）
- trace `AUTO-51-20261027-1841-RESEARCH`；[研究原文與反例](research/notion-deep-study-automation-run-51-2026-10-27.md)。已重讀main七項規範及研究清冊；sources.md抽得57個研究Markdown引用，批次逐檔查重受工具上限阻擋，**不宣稱全庫精確去重**。
- 已查索引新候選2：GOV.UK Error summary、Notification banner；各一次主要正文文字閱讀、首次反例各1，非完整R1或R2–R10。前者區分欄位驗證錯誤與人工資格待核，後者區分跨頁通知與本頁關鍵狀態；Session儲存成功不可冒稱補助核准成功。
- **研究推論，不是新設計核可**：Notion原生是否可實現焦點、錨點、驗證阻擋與橫幅仍未實測；不得據此修改Notion任何頁面/DB/View/Formula/Relation/權限。完整10/10新增0、累積`FULL_DEEP_PASS_10_OF_10`仍0／10,000篇。
- NO NOTION/SYSTEM WRITE：只GitHub研究及進度記錄，GAS、Cloud Run、Session、部署均未改；研究未達標，不開始重新設計。

## 2026-10-27｜AUTO-52 公開UX研究紀錄（非實作決策）
- trace `AUTO-52-20261027-1937-RESEARCH`；[研究原文及反例](research/notion-deep-study-automation-run-52-2026-10-27.md)。已讀main規範與研究清冊，63份研究Markdown tree已取得，但未全量逐檔去重；GOV.UK Details、Warning text僅列已查索引新候選各1，主要正文閱讀與反例各1，未達完整深讀。
- **研究推論，不是設計核可**：大多數工作者需見的跨期金額異常與資格待核狀態不應被收合；重要警示必須有已證實的高後果事實，不能把未知誤呈為不合格；Notion 原生 Toggle、文字警示、ARIA／輔助技術與官方範例不保證等效。
- 嚴格完整10/10新增0、累積 `FULL_DEEP_PASS_10_OF_10` 仍0／10,000；**只GitHub研究記錄**，不改Notion Page/DB/View/Formula/Relation/權限，也不改GAS/Cloud Run/Session/部署，未開始重新設計。


## 2026-10-27｜AUTO-53：核對頁與任務清單的適用界線（研究假設，不是設計核准）
- Trace `AUTO-53-20261027-2041-RESEARCH`；[原始研究紀錄](research/notion-deep-study-automation-run-53-2026-10-27.md)。GOV.UK Check answers與Task list各一次可讀主要正文/示例閱讀與獨立反例；已查索引新候選2，完整十次深讀新增0。
- **研究推論**：提交前核對與跨日任務追蹤分屬不同需求。Notion即時儲存可能使「送出前確認」無法提供真正原子交易/回滾；Task list 的Completed不可等同補助核准、歷史Session金額驗證或款項收訖。對高頻工作避免額外無必要步驟，對跨人員低頻工作先驗證是否需自由排序。
- **不作決策／不實作**：尚無真實Notion原生能力、真人UX、公式真值、角色權限或完整10,000×10學習驗收；不得據此新增欄位、View、任務頁、確認按鈕或變更資料模型。僅GitHub研究記錄，正式/TEST Notion及GAS/Cloud Run/Session/部署均未修改。


## 2026-10-27｜AUTO-54 研究筆記：同頁比較與分頁效能的衝突（非設計核准）
- Trace `AUTO-54-20261027-2141-RESEARCH`；[研究完整證據](research/notion-deep-study-automation-run-54-2026-10-27.md)。官方 GOV.UK Table 與 Pagination 各完成一次主要正文文字閱讀及獨立反例分析；已查索引新候選2，完整10/10新增0、累積嚴格仍0／10,000篇。
- **暫時研究假說，非實作決定**：同頁表格利於跨筆 Session 日期、方案期別、歷史金額比較；大量資料分頁可改善載入，但分頁可能隱藏歷史記錄、導致只看當頁的錯誤推論。全量篩選/排序與顯示範圍的語義需清楚，且不能因研究建議違背使用者已確認的同頁直接查看需求。
- **反證限制**：表格對齊不保證歷史金額正確；分頁不是資料完整性驗證；GOV.UK HTML/CSS元件不等於 Notion 原生功能。原始圖、互動、真人 UX、效能、角色權限、公式/業務金額均未驗；沒有新設計核可、沒有Notion或正式系統寫入。


## 2026-10-27｜AUTO-55 研究決策（僅證據，不批准改版）
- Trace `AUTO-55-20261027-2238-RESEARCH`；[研究全文](https://github.com/lily4318/clinic-notion-design/blob/main/docs/notion/research/notion-deep-study-automation-run-55-2026-10-27.md)。GOV.UK Navigate a service 用於反覆、多任務且無固定順序的導覽；Step by step navigation 用於起終點明確且順序有助完成的跨服務旅程。兩者不同，不能以任一原則推翻使用者已確認的「同類資料同頁直接看」或把高頻 Session 作業拆成不必要步驟。
- 補助文件核對與政府核准/Session歷史金額/收款為不同狀態；步驟完成不等於業務通過。此處是未實作研究推論，未核准 Notion View、Formula、Relation、頁面或正式系統變更。全庫精確去重、真人UX/權限/效能均待驗。
- 新來源候選2、主要正文文字閱讀2、嚴格完整十次深讀0；累積 `FULL_DEEP_PASS_10_OF_10` 仍0／10,000篇；**只允許GitHub研究記錄，禁止提前重新設計**。

## 2026-10-27｜AUTO-56：多選與單選的語義風險（研究結論，非設計核准）
- trace `AUTO-56-20261027-2337-RESEARCH`；[閱讀紀錄](research/notion-deep-study-automation-run-56-2026-10-27.md)。GOV.UK Checkboxes/Radios 主要正文文字各讀一次，未完成圖片與互動、不是完整深讀。
- 研究反證：未勾選不能當已確認零；多選可能允許互斥資格狀態同時成立；單選雖可避免互斥，預選最新方案期別仍會誤導歷史Session；正式資格判定與資料蒐集階段對「未知」的容許不同。**不因本研究新增欄位、改狀態、預設值或流程**；需要實際 Notion/業務證據及使用者另行授權。
- 僅GitHub研究紀錄；Notion/正式GAS/Cloud Run/Session/部署零寫入。十萬次嚴格閱讀門檻未達，未進入重新設計。

## 2026-10-28｜AUTO-57：日期與方案選擇的業務驗證邊界（僅研究，非設計決策）
- Trace `AUTO-57-20261028-0045-RESEARCH`；[閱讀及反例](research/notion-deep-study-automation-run-57-2026-10-28.md)。GOV.UK Date input 與 Select 各一次主要正文文字閱讀、獨立反例各1；未完成圖片/互動/Notion實帳或十次深讀。
- **研究推論**：日期輸入的格式有效、真實服務日期、補助核定期符合性是三種不同驗證；縮短方案清單與保留歷史期別存在衝突，Select預設值不能保證歷史Session的收費方案與金額正確。英國元件不代表Notion原生Date/Relation能提供同等行為。
- 本輪候選2、完整10/10新增0，累積嚴格0／10,000；全庫同文異址去重、真人UX/角色/權限/公式/效能未驗。**不核准任何Notion設計或資料更動**；Notion及正式GAS/Cloud Run/Session/部署零寫入。


## 2026-10-28｜AUTO-58：錯誤訊息與文字輸入的業務語義（研究結論，非設計核准）
- Trace `AUTO-58-20261028-0141-RESEARCH`；[完整研究及反例](research/notion-deep-study-automation-run-58-2026-10-28.md)。GOV.UK Error message 與 Text input 各完成一次主要正文文字閱讀及獨立反例；原圖/互動/輔助技術/真實Notion均未驗，非完整 R1，無 R2–R10。
- **研究推論**：可由操作者修正的欄位格式/必填錯誤、待人工核實的補助資格與期別矛盾、服務端故障不能用同一種紅色欄位錯誤表示；歷史Session錯期不得以「改成最新方案」強制修正。文字搜尋/輸入不等於Price Plan關聯或唯一鍵；數字、金額、識別碼前置零、剪貼截斷與共用設備自動填入存在不同風險。HTML設計指南不能證實Notion原生元件提供相同驗證或ARIA行為。
- 新來源候選2、主要正文閱讀2、首次反例2；全庫同文異址去重未完成；完整10/10新增0，累積可核實 `FULL_DEEP_PASS_10_OF_10` **0／10,000篇**。**不核准任何Notion頁面、資料庫、View、Formula、Relation、權限、業務資料或正式GAS/Cloud Run/Session/部署變更；僅GitHub研究紀錄。**


## 2026-10-28｜AUTO-59｜Dashboard view 的篩選與權限邊界：研究結論，非設計核可
- Trace `AUTO-59-20261028-0240-RESEARCH`；[原文與反例研究](research/notion-deep-study-automation-run-59-2026-10-28.md)；官方來源：https://www.notion.com/help/dashboards 。本輪查 sources + 70份 research Markdown，該 canonical 未見重複；同文異址全庫語義去重未完。
- **研究推論，不是已核准方案**：Notion Dashboard view 的跨來源 global filter 只作用於含相應屬性的 widget，可能導致 Sessions、Billing、補助用量顯示不同母體卻被誤認同一條件；View 模式的個人篩選與共用保存不同，改底層 View 可能傳播；Dashboard 不替代資料權限，且官方僅 Business/Enterprise 可用，最多12 widgets/每列4個，過多資料可能拖慢。
- **既有使用者要求保持**：同類業務資料應同頁直接可見，不能為追求 Dashboard 外觀把日常核對資料只改為連結。研究不授權改動任何 Notion 介面或資料；正式設計需等10,000篇各10次嚴格深讀完成及使用者確認。
- 本輪候選1、主要正文文字R1 1、首次反例1篇/4情境、完整10/10新增0、累積嚴格0／10,000。圖片、互動、真人UX、角色/權限、效能、公式均未驗；**GitHub 研究紀錄以外零寫入**。


## 2026-10-28｜AUTO-60｜Accordion/Tabs 的遮蔽風險與同頁直接可見（研究結論，非設計核可）
- Trace `AUTO-60-20261028-0345-RESEARCH`；[研究原文與反例](research/notion-deep-study-automation-run-60-2026-10-28.md)。GOV.UK [Accordion](https://design-system.service.gov.uk/components/accordion/) 與 [Tabs](https://design-system.service.gov.uk/components/tabs/) 各完成一次官方主要正文文字閱讀及獨立反例；未逐張驗原圖、實際互動、鍵盤/讀屏/手機與 Notion 真實操作，非完整 R1，R2–R10 均0。
- **研究推論，非核准改版**：Accordion 能同時展開多段，但收合可能藏住資格待核與期別矛盾；Tabs 只顯示一段，跨 Session/Billing/補助用量核對可能需記憶切換，並可能混淆不同篩選母體。兩者都不能用「同頁」名義取代使用者要求的「開啟即見日常資料」；也不能直接把 GOV.UK 的 JS/無障礙行為套用到 Notion Toggle/View tabs。
- 已查來源索引與 code search 未見兩個 canonical；全研究目錄逐檔與同文異址全庫去重未完成。新候選2、主要正文文字閱讀2、首次反例2篇、完整10/10新增0，累積 `FULL_DEEP_PASS_10_OF_10` **0／10,000篇**。
- 僅 GitHub 研究紀錄；**不核准修改** Notion 頁面、資料庫、View、Formula、Relation、權限、業務資料或正式 GAS/Cloud Run/Session/部署。研究門檻未達且使用者未確認，不開始重新設計。


## 2026-10-28｜AUTO-61｜Inset text/Panel 資訊顯著性與業務狀態研究（非設計核准）
- Trace `AUTO-61-20261028-0437-RESEARCH`；[研究證據](research/notion-deep-study-automation-run-61-2026-10-28.md)。官方 [Inset text](https://design-system.service.gov.uk/components/inset-text/) 低顯著度補充資訊與 [Panel](https://design-system.service.gov.uk/components/panel/) 確認/中斷交易節點之用途不同。**研究推論**：資格待核與期別矛盾不能藏在容易忽略的補充說明；Session資料已儲存、交易完成、資格核准、Billing入帳不能視為同一狀態；不可為高頻行政操作任意增加中斷步驟。
- 兩篇各一次官方主要正文文字閱讀及首次反例，**非完整R1/R2–R10**；已查索引新候選2，嚴格10/10新增0、累積0／10,000篇。全庫同文異址去重、原圖互動、真人UX、角色權限、公式及效能未驗。僅 GitHub 研究記錄，**不授權也未修改** Notion/正式系統，不開始重新設計。


## 2026-10-28｜AUTO-62：文件重用與文字長度的權限／資料完整性界線（僅研究）
- Trace `AUTO-62-20261028-0537-RESEARCH`；[逐篇閱讀與反例](research/notion-deep-study-automation-run-62-2026-10-28.md)；官方 [File upload](https://design-system.service.gov.uk/components/file-upload/) 與 [Character count](https://design-system.service.gov.uk/components/character-count/) 各一次主要正文文字閱讀及首次反例，**非完整R1，也沒有R2–R10**。
- **研究推論，非核准設計**：文件重用可降低重複輸入，但共用設備、跨個案、角色可見性可能引入誤附或洩露；檔案上傳完成≠內容有效、補助核准。文字上限若無證據，可能截斷必要的 Session/行政紀錄；Unicode/emoji 計數與實際儲存限制需在 Notion/GAS 原生驗證。GOV.UK 元件的 HTML/JS/可及性不能推定為 Notion 原生能力。
- 來源候選2（全庫同文異址去重未完）、正文文字閱讀2、首次反例2組；`FULL_DEEP_PASS_10_OF_10`新增0、累積嚴格**0／10,000篇**。原圖、實際互動、權限、真人UX、效能及業務真值未驗。**不核准也未進行任何 Notion 頁面、資料庫、View、Formula、Relation、權限、業務資料或正式GAS/Cloud Run/Session/部署修改；不開始重新設計。**


## 2026-10-28｜AUTO-63｜輸入群組與自由文字的責任分界（研究推論，非設計核可）
- Trace `AUTO-63-20261028-0641-RESEARCH`；[逐篇研究紀錄](research/notion-deep-study-automation-run-63-2026-10-28.md)。官方 [Fieldset](https://design-system.service.gov.uk/components/fieldset/) 以 legend 說明相關輸入，官方 [Textarea](https://design-system.service.gov.uk/components/textarea/) 用於需要多行敘述的問題；兩篇各一次主要正文文字閱讀及首次反例，**非完整 R1，更非 R2–R10**。
- **研究推論**：同區視覺群組≠跨 Session/Billing/方案期別 Relation 或歷史金額正確；自由文字備註≠可核對的補助資格、已確認0、實際收款狀態。反過來，過度群組與過度選項化也可能增加操作負擔或遺失必要行政例外脈絡。是否適用需真實 Notion/真人 UX/權限/公式/效能驗證；不授權新增或修改欄位、版面。
- 已從既有清冊排除 Warning text/Notification banner 兩個重複候選；本輪新候選2（全庫同文異址去重未完）、主要正文閱讀2、首次反例2組，`FULL_DEEP_PASS_10_OF_10`本輪0、累積 **0／10,000篇**。**僅 GitHub 研究紀錄，Notion/正式系統零寫入，不開始重新設計。**

## 2026-10-28｜AUTO-64：服務導航與鍵盤捷徑的衝突反證（研究推論，非設計核准）
- Trace `AUTO-64-20261028-0735-RESEARCH`；[完整研究及反例](research/notion-deep-study-automation-run-64-2026-10-28.md)；官方 [Service navigation](https://design-system.service.gov.uk/components/service-navigation/) 與 [Skip link](https://design-system.service.gov.uk/components/skip-link/) 主要正文各一次閱讀及獨立反例。已查索引未見兩篇canonical；全庫語義去重未完，僅候選。
- **研究推論**：清楚的頂層導覽不能代替使用者已確認的「同類資料同頁、開啟即見」；頁面同時顯示多張Linked Views不保證鍵盤/讀屏可快速抵達主內容。Skip link為GOV.UK HTML元件，不可假設Notion原生可插入；導覽active狀態不代表有權存取資料，跳過導航也不應遮蔽補助待核/期別矛盾。
- **非核准**：不據此新增導覽、跳轉、重排Notion頁面、修改View/Formula/Relation/權限或任何業務資料；需真人鍵盤/讀屏/權限/效能驗證及使用者另行確認。候選2、正文閱讀2、嚴格10/10新增0，累積`FULL_DEEP_PASS_10_OF_10`仍0／10,000；僅GitHub研究紀錄，Notion/正式系統零寫入。


## 2026-10-28｜AUTO-65：提交防重與返回狀態保留（研究推論，非設計核可）
- Trace `AUTO-65-20261028-0844-RESEARCH`；[逐篇閱讀/反例](research/notion-deep-study-automation-run-65-2026-10-28.md)。GOV.UK [Button](https://design-system.service.gov.uk/components/button/) 與 [Back link](https://design-system.service.gov.uk/components/back-link/) 各一次主要正文、示例文字與變更史閱讀，非完整R1，R2–R10均0；新來源候選2（全庫語義去重未完）。
- **研究推論**：UI按鈕防雙擊不等於Notion/GAS後端冪等或Billing不重複；灰化按鈕不能代替未知資格的理由與下一步；返回上一頁不保證恢復個案/方案期別篩選、排序或草稿。過度多頁化亦可能違反使用者已確認「同類資料同頁、開啟即見」。
- **非核准**：不得因此新增按鈕/跳轉/欄位、調整Notion View/Formula/Relation/權限或正式系統；需另有真人UX、隔離重試/雙擊、歷史金額與權限驗證。嚴格10/10本輪0、累積0／10,000；僅GitHub研究。


## 2026-10-28｜AUTO-66：快捷鍵與麵包屑的業務情境反證（研究推論，非設計核准）
- Trace `AUTO-66-20261028-0938-RESEARCH`；[研究全文](research/notion-deep-study-automation-run-66-2026-10-28.md)；Notion [Keyboard shortcuts](https://www.notion.com/help/keyboard-shortcuts)、GOV.UK [Breadcrumbs](https://design-system.service.gov.uk/components/breadcrumbs/) 各完成官方主要文字一次閱讀及獨立反例分析，未完成完整深讀R1。
- **研究推論**：快捷鍵搜尋/返回/peek可能因中文輸入法、情境切換、相似資料造成誤選；Notion /bread 與GOV.UK Breadcrumbs表示頁面階層，不能表示Session/Billing/方案期別多對多業務來源，也不能取代業務流程進度、歷史金額核對或使用者已確認「同類資料同頁、開啟即見」。
- **非核准**：不得因此新增導覽/快捷鍵/欄位、改Notion頁面/DB/View/公式/Relation/權限或正式系統；需隔離鍵盤/讀屏/手機/真人UX與權限/公式/效能測試。全庫精確去重未完，候選2、嚴格10/10新增0、累積0/10,000；僅GitHub研究紀錄。


## 2026-10-28｜AUTO-67：驗證錯誤與多任務模式研究（無設計決策）
- Trace `AUTO-67-20261028-1042-RESEARCH`；[完整研究](research/notion-deep-study-automation-run-67-2026-10-28.md)。GOV.UK Validation與Complete multiple tasks官方主要正文/範例文字各一次閱讀、獨立反例2組6情境；索引查無相同URL，但全庫同文異址精確去重未完成，僅新候選2。
- **研究推論／非核准設計**：輸入格式、補助資格、角色授權、系統錯誤不能混用單一驗證訊息；長交易Task list不能直接替代使用者已核定「同類資料同頁、開啟即見」，人工任務完成不等於補助核准或Billing收款。沒有決議新增欄位、拆頁、調整流程或變更權限。
- **嚴格門檻未達**：完整深讀R1–R10均0、`FULL_DEEP_PASS_10_OF_10`本輪0、累積可核實0/10,000篇；沒有真人/Notion/權限/公式/效能實測。僅GitHub研究進度，不改Notion/正式GAS/Cloud Run/Session/部署；使用者確認前不開始重新設計。


## 2026-10-28｜AUTO-68：適用性初篩與建立帳號 UX 研究（尚非設計決策）
- Trace `AUTO-68-20261028-1137-RESEARCH`；[原始研究紀錄](research/notion-deep-study-automation-run-68-2026-10-28.md)。GOV.UK [Check a service is suitable](https://design-system.service.gov.uk/patterns/check-a-service-is-suitable/) 與 [Create accounts](https://design-system.service.gov.uk/patterns/create-accounts/) 官方主要正文各一次閱讀，首次反例各3情境。
- **研究假說而非核准**：適用性問答只可作初篩，不能推定政府補助人工核准或替代 Price Plan 期別核對；不應擅自為現行青壯流程加必填資格清單。公眾一次性查詢的簡化帳號設計不應直接套用需追責的心理師/行政內部帳號；Notion View 不等於資料授權。
- 本輪完整深讀10/10新增0、累積0/10,000；原圖、互動、權限、真人UX、公式與效能均未測。**未批准任何 Notion 重新設計／Schema／權限／正式系統變更；只同步研究紀錄。**

## 2026-10-28｜AUTO-69：日期/姓名欄位設計原則的反例研究（僅研究，非決策核可）
- Trace `AUTO-69-20261028-1243-RESEARCH`；[完整證據](research/notion-deep-study-automation-run-69-2026-10-28.md)。GOV.UK Dates/Names 各一次主要正文文字閱讀；反例指出：日期輸入格式正確≠補助期別或資格核定正確，姓名顯示文字≠個案/心理師穩定唯一 ID；改名/紀年轉換需保留必要歷史可稽核性。
- **未核可**任何新的 Notion 欄位、日期轉換、姓名欄位、Relation、View、公式或業務流程；這是研究假說而非已通過 UX/安全/合規驗收。完整 R1–R10=0，累積可核實 0／10,000 篇；僅 GitHub 研究進度寫入。

## 2026-10-28｜AUTO-70：聯絡欄位資料最小化與輸入容錯研究（**非設計決策**）
- Trace `AUTO-70-20261028-1341-RESEARCH`；[研究證據](research/notion-deep-study-automation-run-70-2026-10-28.md)；官方 [Addresses](https://design-system.service.gov.uk/patterns/addresses/)／[Phone numbers](https://design-system.service.gov.uk/patterns/phone-numbers/) 各一次主要正文與HTML/Nunjucks範例文字閱讀，提出6個治療所反例。
- **僅研究假說**：地址與電話屬可變、可能敏感且非唯一的聯絡資訊；欄位是否必填應由業務用途決定，臺灣/國際格式不得照搬英國規則，電話或地址不能取代穩定個案識別碼。日常同頁可見與跨角色個資最小揭露須並行考量，不能以View收合冒充權限。
- **未核准、未實作、未驗收**：未決定新增/刪除/調整任何Notion欄位、View、Formula、Relation、頁面或權限；未核實臺灣郵寄/法規、原生Notion權限、真人UX/效能/歷史收據。完整深讀R1–R10=0，累積10/10=0/10,000。雙軌研究維持獨立，不開始重新設計。


## 2026-10-28｜AUTO-71：Email／銀行資料欄位模式研究（未核准設計）
- Trace `AUTO-71-20261028-1438-RESEARCH`；[官方正文閱讀與反例](research/notion-deep-study-automation-run-71-2026-10-28.md)。GOV.UK Email addresses與Bank details各一次主要正文／HTML／Nunjucks文字閱讀；兩組共6個反例，**僅新來源候選2，歷史全庫及同文異址去重未完成**。
- **研究假說，不是設計決定**：格式有效不等於聯絡／付款身分核實、資料存取授權或款項完成；不同用途Email與銀行資料需分別評估，英國銀行欄位規則不能直接套臺灣。不得據此新增必填、複製UK驗證或改Billing/Staff/個案資料。
- **PARTIAL**：完整R1–R10均0，`FULL_DEEP_PASS_10_OF_10=0`，累積可核實0／10,000篇；原圖/互動/讀屏/手機、真人Notion、權限/臺灣金融規則/公式/效能未測。**NO NOTION/SYSTEM WRITE**；研究門檻未達，未開始重新設計。


## 2026-10-28｜AUTO-72：階段提示與快速離開的界線（研究假說，非設計核准）
- Trace `AUTO-72-20261028-1544-RESEARCH`；[研究原文、補充頁與反例](research/notion-deep-study-automation-run-72-2026-10-28.md)。GOV.UK [Phase banner](https://design-system.service.gov.uk/components/phase-banner/) 及 [Exit a page quickly](https://design-system.service.gov.uk/patterns/exit-a-page-quickly/) 各一次主要正文文字閱讀；2組6個獨立反例，並核對官方變更史/宏選項/相關元件，不將補充頁另計篇或閱讀次數。
- **反證一**：全域alpha/beta或[TEST]標示不能證明Notion TEST已與啟用方案/真實Session隔離，也不能替代個案補助資格/期別狀態；不因此重加使用者撤回的黃色提示或長篇AI內部說明。
- **反證二**：快速離開視覺遮罩/跳轉不等於清除瀏覽歷史、真正登出或保存/回復未完成Billing交易；家暴風險情境元件不能不經真人研究直接套用治療所內部行政工作台。
- **狀態 PARTIAL**：原圖、互動、鍵盤/讀屏/手機、Notion原生能力/角色/權限、實際Session/Formula/效能未測；全庫同文異址去重未完，僅新候選2、正文文字閱讀2，完整R1–R10皆0、`FULL_DEEP_PASS_10_OF_10`新增0、累積可核實**0／10,000篇**。**無任何Notion或正式系統改版授權／寫入**；研究門檻未達，禁止提前重新設計。

## 2026-10-28｜AUTO-73｜信箱與手機確認研究，未核准新功能
- Trace `AUTO-73-20261028-1637-RESEARCH`；研究原文與反例見 [AUTO-73](research/notion-deep-study-automation-run-73-2026-10-28.md)，來源與去重限制見 [sources](sources.md)。
- **僅研究推論**：確認 email/手機可存取，不能推論個案身分、收件授權、Notion角色權限、補助資格或財務紀錄正確；驗證流程阻斷高頻作業與錯誤寄送敏感資料須分別評估。GOV.UK的簡訊範例參數不是本治療所安全規格。
- 本輪未核准/未執行 email loop、OTP、MFA、登入或Notion改版；嚴格完整十遍閱讀仍0/10,000篇。保留「同類資料同頁、開啟即見」、日常頁不堆AI規則、無使用者核准不得重新設計的既有決策。


## 2026-10-28｜AUTO-74：Forms與Layouts文件交叉研究（不構成設計核准）
- Trace `AUTO-74-20261028-1741-RESEARCH`；[完整研究紀錄](research/notion-deep-study-automation-run-74-2026-10-28.md)。Notion官方Forms工作流程指南為精確URL去重後**新候選1篇**；既有Layouts指南為針對性重讀，不能重算新來源或十遍深讀。
- **研究中的新反證**：多表單導入同一DB可能混合個案、補助及收款的不同責任與權限；表單自動指派/Slack或Email通知不等於可以傳送敏感資料；匿名回覆、正式核准、Billing入帳必須分離。既有Layouts指南稱最多4個Pinned，但現行Layouts參考手冊稱最多15，屬官方文件間版本/規格衝突，尚未獲授權在Notion TEST實機核對。
- **不採用／未核准**：不得因此新增Form、合併資料庫、修改Property、調整Layout或通知流程；既有「同類資料同頁、開啟即見」、正式業務資料不擅動與內部規則不貼日常頁等決策不變。完整R1–R10仍未達，累積可核實0/10000篇，未進入重新設計。

## 2026-10-28｜AUTO-75：Board/List 視覺化不取代業務真值（研究推論，非核准）
- Trace `AUTO-75-20261028-1842-RESEARCH`；[研究與反例](research/notion-deep-study-automation-run-75-2026-10-28.md)；[來源](sources.md)。
- **來源反證**：Notion官方Board頁主文稱無Status時可用Relation等分組，同頁FAQ又稱Relation/Formula不可分組；不可據此宣稱治療所目前UI支援Relation grouping，須在未來獲授權隔離環境核對。Board的拖曳/分欄/Sum不等於Session完成、Billing入帳或政府補助核准；List隱藏屬性不等於權限隔離，也可能降低跨期資料的同頁可比較性。
- 保留使用者已確認「同類資料同頁、開啟即見」、內部規則不貼日常頁、跨方案期別獨立核對等既有決策。**本輪不新增/修改任何Board、List、View、Formula、Relation、業務資料或權限**，不修改正式系統；研究門檻嚴格10/10仍0/10000，未進入重新設計。


## 2026-10-28｜AUTO-76：一般商業客戶追蹤／知識庫指南不能直接外推治療所（研究推論，非設計核可）
- Trace `AUTO-76-20261028-1941-RESEARCH`；[完整研究與反例](research/notion-deep-study-automation-run-76-2026-10-28.md)；[來源](sources.md)。官方兩篇正文各一次文字閱讀，2組共6情境，來源索引與code search未見精確slug，但全87份研究檔逐檔去重因工具上限中止，僅新候選2。
- **研究推論**：一般客戶Portal、Board拖曳、預填模板、公司知識首頁與Synced blocks不能取代治療所的角色權限、歷史交易快照、人工補助核准與「同類資料同頁、開啟即見」。本輪沒有批准任何新功能/Schema/UX改動。
- 完整R1–R10皆0；`FULL_DEEP_PASS_10_OF_10`新增0、累積可核實**0／10,000篇**。僅GitHub研究，不更動Notion正式/TEST或GAS/Cloud Run/Session/部署；不開始重新設計。


## 2026-10-28｜AUTO-77：Chart/Search 不取代歷史財務核對或權限（研究推論，非核准）
- Trace `AUTO-77-20261028-2038-RESEARCH`；[研究與反例](research/notion-deep-study-automation-run-77-2026-10-28.md)；[來源索引](sources.md)。兩篇Notion官方正文文字各一次閱讀，新增候選2、反例2組6情境；跨歷史研究檔及同文異址去重未完成，不能宣稱正式全庫唯一或十遍深讀。
- **Chart**：Count/Sum、隱藏群組、累計與零值選項不能當成正式Billing入帳、補助核准或歷史期別快照；圖表不可直接改資料，部分Formula軸型別不支援；官方同頁 `Omit zero values` 解說前後矛盾，待未來授權後的隔離實測。
- **Search**：DB Search與Workspace Search索引範圍不同，搜尋不到不等於資料不存在；最近修改排序不等於方案有效期；不能為提高可搜尋性複製病歷/收款/聯絡資訊到不適當的共用頁面。
- **決策狀態**：純研究，無新增Chart、Search工作流或資料複製授權；保留「同類資料同頁、開啟即見」、跨期交易真值與最小必要權限。完整R1–R10仍0、累積10/10可核實0/10000篇。無Notion正式/TEST及GAS/Cloud Run/Session/部署寫入；未開始重新設計。


## 2026-10-28｜AUTO-78：入口與完成頁的語意不得替代業務真值（研究推論，非核准）
- Trace `AUTO-78-20261028-2136-RESEARCH`；[原文與6個反例](research/notion-deep-study-automation-run-78-2026-10-28.md)。GOV.UK「Start using a service」及「Confirmation pages」主要正文各讀一次，精確URL暫未重複；全庫語義去重未完成，僅新來源候選2。
- **反證**：公眾首次入口的Start/Resume不能直接加到已核可的「同類資料同頁、開啟即見」內部工作台；入口簡述≠補助資格；Notion已存檔/成功訊息≠Billing入帳、Session完成或政府補助核准；可回訪的完成頁≠歷史快照/現況異動稽核；識別碼與收據涉及最小必要個資與正式規範。
- **未核准、未實作**：不新增入口頁、完成頁、按鈕、狀態、DB、View、Formula、權限或流程；完整R1–R10仍0、累積可核實10/10為0／10,000篇。僅GitHub研究，不改Notion/GAS/Cloud Run/Session，研究門檻未達不開始重新設計。

## 2026-10-28｜AUTO-79：服務故障與計畫停用不得混同（研究假說，非設計核准）
- Trace `AUTO-79-20261028-2244-RESEARCH`；[原文、反例與限制](research/notion-deep-study-automation-run-79-2026-10-28.md)。GOV.UK兩篇官方指南主要文字各一次；新候選2、反例2組6情境；同文異址/全歷史去重尚未完成。
- **反證**：意外服務故障、計畫性停用、個別補助方案核定期別結束、使用者資格/權限問題與Billing交易結果未知，不能使用同一「已停用/已保存/請重試」訊息。尤其在回應逾時而寫入已成功的情境，直接重試可能重複收款或占額；公開UI指引不是Notion冪等、交易保留或恢復能力的證據。
- **保留既有決策／未核准**：同類資料同頁開啟即見、內部規則不塞入日常頁、歷史金額及多方案期別需獨立核對；不得因此新增故障頁、警示、工作流、Schema/Formula/權限或重試邏輯。真人UX、同步、失敗回復與權限尚未實測，`FULL_DEEP_PASS_10_OF_10=0/10000`；本輪僅GitHub研究，不改Notion或正式系統。


## 2026-10-28｜AUTO-80：Task list與Summary list研究判讀（非設計核准）
- Trace `AUTO-80-20261028-2342-RESEARCH`；[證據與反例](research/notion-deep-study-automation-run-80-2026-10-28.md)。GOV.UK Task list適合可自由排序的長任務，Summary list適合key/value事實；前者不是答案摘要，後者不是任務/大量表格。**不把兩種視覺元件直接移植成Notion功能或新需求**。
- 反證：資格/期別核定有必要前置；使用者已否決把同頁可見資料改成多層任務連結；任務「完成」不等於Billing入帳；摘要必須保留交易時點金額並區分未知/已確認0；卡片操作不可取代權限與個案辨識。均為研究推論，非Notion原生測試。
- 本輪僅2篇主要文字部分閱讀與6反例，新來源候選待全庫去重；完整R1–R10皆0、累積10/10仍0/10000；**不更動Notion正式/TEST或GAS/Cloud Run/Session，未核准重新設計**。


## 2026-10-29｜AUTO-81：Question pages／Contact team UX反證（研究假說，非設計核准）
- Trace `AUTO-81-20261029-0038-RESEARCH`；[研究來源、正文閱讀、6反例與限制](research/notion-deep-study-automation-run-81-2026-10-29.md)。兩篇GOV.UK官方指南各1次主要文字及選定範例閱讀，未達完整R1；新來源候選2、6反例，尚待全歷史及同文異址去重。
- **反證**：問答頁「一頁一題」有內部高頻多題同頁例外，不得犧牲治療所「同類資料同頁、開啟即見」；未知/不適用/已確認0不混用，返回或重試不能直接造成重複Billing寫入；求助資訊不能承諾不存在的客服時段，公開社群不處理敏感個案資料，急迫求助不應藏在冗長收合內容。
- **既有決策保留／未核准**：不把外部HTML元件當Notion原生功能，不將研究推論當已實測；未核准新增問答頁、聯絡區塊、Schema/Formula/View/權限或改正式系統。真人UX/角色權限/交易冪等/效能未驗，`FULL_DEEP_PASS_10_OF_10=0/10000`。本輪僅GitHub研究記錄，未修改Notion或正式GAS/Cloud Run/Session。


## 2026-10-29｜AUTO-82｜Linked databases與Data sources權限語義研究 PARTIAL
- Trace `AUTO-82-20261029-0143-RESEARCH`；[研究與反例](research/notion-deep-study-automation-run-82-2026-10-29.md)。新候選1篇（短文字指南、影片未看）、既有N04針對性複讀1次；不是完整R1或R2，來源去重仍待跨歷史/語義核驗。
- **PARTIAL**：Linked View/Source共用底層資料，Filter/Sort/Group配置與來源資料修改的傳播範圍不同；共享容器或隱藏View不等於權限隔離/歷史金額快照。官方Data sources同頁`Can edit`與`Full access`對移動來源的文字不一致，待授權實機核實，不直接採用。
- **嚴格計量**：反例6情境；`FULL_R1=0`、`FULL_R2_TO_R10=0`、`FULL_DEEP_PASS_10_OF_10_THIS_RUN=0`；累積可核實**0／10,000篇**。**NO NOTION/SYSTEM WRITE**：未修改Notion頁、DB/View/Formula/Relation/權限/業務資料或正式GAS/Cloud Run/Session/部署；研究未達門檻，不開始重新設計。

## 2026-10-29｜AUTO-83｜外部錯誤與中斷頁模式研究（非設計核准）
- Trace `AUTO-83-20261029-0240-RESEARCH`；[完整閱讀與反例](research/notion-deep-study-automation-run-83-2026-10-29.md)。GOV.UK Interruption pages 與 Page not found pages 各一次主要文字／選定HTML-Nunjucks閱讀，2篇僅列新候選；全部歷史與跨語系去重尚未完成。
- **研究推論，不是決策變更**：高風險中斷須有證據且少用；404不應代替權限、資料刪除或交易失敗判斷；不能讓錯誤頁暴露敏感個案資訊或引導重複建Billing/Session。GOV.UK元件不是Notion原生功能，既有「同頁直顯」與跨期歷史資料規則不變。
- **狀態**：RESEARCH_ONLY／NOT_APPROVED／NOT_TESTED；完整R1–R10均0、累積可核實0/10000。只寫GitHub研究紀錄，未動Notion或正式系統，研究門檻未達不開始重新設計。


## 2026-10-29｜AUTO-84｜USWDS 表格與同頁導覽：研究推論，非設計核准
- Trace `AUTO-84-20261029-0343-USWDS-RESEARCH`；[來源、閱讀範圍、6個反例](research/notion-deep-study-automation-run-84-2026-10-29.md)。新增美國政府 USWDS `Table` 與 `In-page navigation` 兩篇**新候選**，各僅主要指南與選定範例部分閱讀，未達完整 R1 或十遍。
- **不變的使用者需求**：「同類資料同頁、開啟即見」、少冗文、維持歷史收費/補助期別與個資安全。研究指出表格可改善欄列掃讀、同頁定位可幫助長頁，但超寬表、只有錨點的首屏、動態費率與格式化排序、重度 inline DB 載入與鍵盤焦點都有反例。USWDS HTML/JS 元件不等於 Notion 原生支援。
- **決策狀態**：`RESEARCH_ONLY / NO NEW DESIGN APPROVAL`。沒有提出/執行 Notion 改版或正式程式修改；原生公式、角色權限、手機、讀屏、真人 UX、效能仍待未來經核准的驗證。完整十遍達標仍 0/10,000，不進入重新設計。

## 2026-10-29｜AUTO-85 日期／時間輸入設計研究（僅文獻，未核准改版）
- Trace `AUTO-85-20261029-0435-DATETIME-RESEARCH`；[原始研究](research/notion-deep-study-automation-run-85-2026-10-29.md)。閱讀 USWDS Date picker / Time picker 官方主文、選定 HTML 與兩份無障礙測試文字，新增2篇候選、6個反例；未完成全歷史去重與逐篇十次深讀。
- 研究判斷：預約日與補助首談日／期別日期不可混用；固定時段與實際 Session 執行時間不可混用；日期/時間 UI 選取不代表交易已保存或資格核准。美式日期格式、HTML 的 min/max/step/disabled 不得當作 Notion 原生已驗證能力。
- 狀態：`RESEARCH_ONLY / NOT_APPROVED / NOT_TESTED`；不改既有 Notion／GAS／Cloud Run／Session；嚴格完整10/10累積0/10,000。

## 2026-10-29｜AUTO-86｜上傳/驗證 UX 研究：不採用過時元件，不構成實作核准
- Trace `AUTO-86-20261029-0536-FILE-VALIDATION-RESEARCH`；[逐節研究紀錄](research/notion-deep-study-automation-run-86-2026-10-29.md)。官方USWDS File input 與 Validation 主文/選定範例部分閱讀各一次；新來源候選2、六個反例。USWDS Validation 官方明言因無障礙/使用性問題，v3.12.0後停止支援並規劃移除；不能因文件仍有範例就推論適合新設計。File input的選取預覽不等於遠端持久化，前端驗證不等於補助資格/正式入帳。
- **研究推論，非核准**：未來若評估附件與錯誤提示，須分清必要文件、選取/保存/人工核對/業務核准，並查核手機、鍵盤、讀屏、資料權限與歷史資料；目前`RESEARCH_ONLY / NOT_APPROVED`，未修改任何Notion或正式系統。
- 嚴格完整R1–R10均0，累積可核實0/10,000；全歷史/同文異址去重仍待完成，不進入重新設計。

## 2026-10-29｜AUTO-87｜大量選項／字數限制：僅研究反證，未核准設計
- Trace `AUTO-87-20261029-0643-COMBO-CHAR-RESEARCH`；[研究紀錄](research/notion-deep-study-automation-run-87-2026-10-29.md)。USWDS Combo box/Character count 各一次主要正文及選定HTML/無障礙部分閱讀，新候選2，反例6，完整十遍達標0。
- **研究推論（非已核准設計）**：選項搜尋不等於正確 Price Plan 期別；選取不等於已提交或持久化；字數限制不等於臨床紀錄適當或財務備註正確。兩元件官方有輔助科技已知問題，不能視為Notion原生通過。
- **決策狀態**：RESEARCH ONLY / NOT_APPROVED / NOT_TESTED。不得修改 Notion/TEST、資料庫、View、公式、權限、業務資料或正式 GAS/Cloud Run/Session；未達 10,000×10，暫不重新設計。手動與自動續作並行。


## 2026-10-29｜AUTO-88｜流程說明 vs 線性進度（研究推論，非新核准決策）
- Trace `AUTO-88-20261029-0744-PROCESS-STEP-RESEARCH`；[完整來源與反例](research/notion-deep-study-automation-run-88-2026-10-29.md)；研究來源為USWDS [Process list](https://designsystem.digital.gov/components/process-list/)及[Step indicator](https://designsystem.digital.gov/components/step-indicator/)。
- **研究區分**：Process list只說明有先後順序的步驟；Step indicator表達跨頁線性表單的當前章節，並非導航本身；已登記GOV.UK Task list適用可分次/非線性任務。三者均不代表 Notion 業務狀態已保存、核定期別已確認或 Billing/Session 已入帳。
- **反證與保留條件**：將同頁機構/個案/心理師區改成步驟條，可能違反使用者「同類資料同頁、開啟即見」；用步驟完成推論補助核准會混淆介面狀態與資料真值。USWDS Process list文件另疑有Step indicator段落混入，待核。這些只是可供未來比較的UX假設，**不構成採用、設計變更或使用者同意**。
- 本輪候選2篇、部分閱讀2篇、反例6；完整十遍深讀達標篇數仍 **0/10,000**；完整歷史/語義去重、Notion真人操作/手機/鍵盤/讀屏/權限/效能未驗證。**只寫GitHub研究紀錄，不改Notion正式/TEST或GAS/Cloud Run/Session/部署**。


## 2026-10-29｜AUTO-89｜Alert 與 Modal 的功能界線（研究推論，未核准）
- Trace `AUTO-89-20261029-0838-ALERT-MODAL-RESEARCH`；[完整證據](research/notion-deep-study-automation-run-89-2026-10-29.md)。USWDS Alert／Modal 官方主文與選定HTML、無障礙摘要各一次部分閱讀；新候選2、六反例，未完成十次完整深讀。
- **反證結論**：Alert 是傳遞狀態與復原步驟，Modal 是聚焦特定決定；二者均不等於 Price Plan/Session/Billing 的正確保存、補助核准、權限隔離或正式同意。警示過量造成疲乏；高頻操作強制確認增加中斷；成功提示須有業務真值證據，且避免共用頁面暴露敏感資料。官方HTML無障礙修復不等於Notion原生已驗收。
- `RESEARCH_ONLY / NOT_APPROVED / NOT_TESTED`；完整10/10累積 **0/10,000**，全歷史語義去重/實機/真人UX/角色/效能仍待驗；**不修改Notion或正式系統，不開始重新設計**。


## 2026-10-29｜AUTO-90：Notion Agent／Forms 研究推論，非改版決策
- Trace `AUTO-90-20261029-0939-NOTION-AGENT-FORMS-RESEARCH`；[研究紀錄](research/notion-deep-study-automation-run-90-2026-10-29.md)。**本輪只新增研究證據，沒有核准設計、Notion變更或正式系統修改**。
- 新候選 Notion Agent 官方說明：可讀/編輯部分頁面、資料庫、View、Relation，卻限制新建 Automation、Layout、Formula／Rollup／Button 等進階屬性及改分享權限；同頁另有「create/edit/evaluate formulas」文字，應區分運算式與屬性建立，**尚未實機確認**。權限繼承、多人可編輯指令不等於臨床資料最小權限、交易核准或正式稽核。
- 已有 Forms 來源的本次獨立針對性複讀：表單題目預設與來源欄位名稱同步，公開匿名提交與提交後權限須分別核對，複製模板可能保留原作者回應目的地。不得因表單或 Agent 方便，就擅自改 Billing／Session／Price Plan 欄位或收集敏感資料。
- `NEW_SOURCE_CANDIDATE=1`、`TARGETED_REREAD=1`、六個反例，嚴格10/10達標仍 **0／10,000篇**。研究不等於設計核准；保持同類資料同頁直顯、保留原始資料及正式權限；待10,000篇各10次完成後仍須使用者確認才可進入重新設計。


## 2026-10-29｜AUTO-91｜全域資料庫設定與欄位權限的界線（研究推論，非核准改版）
- Trace `AUTO-91-20261029-1042-DB-SETTINGS-PROPERTY-ACCESS`；[研究來源、正文位置與六個反例](research/notion-deep-study-automation-run-91-2026-10-29.md)。新候選 [Database settings](https://www.notion.com/help/customize-your-database) 官方主要正文部分閱讀一次；既有 N07 [Manage database property access](https://www.notion.com/help/database-property-access) 由原僅搜尋摘錄升級為正文逐節查核，不重算新篇或完整R2。
- **研究反證**：`Lock database` 仍可輸入資料，並非 Session/Billing 列的寫入封鎖；Database settings 作用全庫而非單一 View。欄位權限僅 Business/Enterprise，Full access 不受限、多例外採最寬鬆，受限欄位可能影響 View、Formula、Rollup、Button、Automation 及效能。Linked View 隱藏欄位不等於存取隔離。
- **決策狀態 `RESEARCH_ONLY / NOT_APPROVED / NOT_TESTED`**：沒有核准或執行任何 Notion 正式/TEST 頁面、DB、View、Formula、Relation、權限、業務列或 GAS/Cloud Run/Session/部署變更。仍需實際方案、角色、權限、原生行為與效能核驗；嚴格10/10達標累積0/10,000，不進入重新設計。


## 2026-10-29｜AUTO-92：折疊資訊與階層導覽研究（非設計核准）
- Trace `AUTO-92-20261029-1142-ACCORDION-BREADCRUMB`；[研究原文與六個反例](research/notion-deep-study-automation-run-92-2026-10-29.md)。USWDS Accordion 指引指出當大部分內容都必讀時，收合增加操作成本；Breadcrumb 是階層定位而非線性業務流程，淺層首頁/側欄可能不需要。
- 本所既有「同頁開啟即見」的高頻個案/額度/心理師資料要求不因外部模板被推翻；收合不等於權限隔離，Breadcrumb不等於補助核准/交易保存。**僅研究推論，不採納新設計，不修改任何 Notion/GAS/Cloud Run/Session**。
- 兩篇新候選各部分閱讀一次，六反例；跨歷史語義去重、真人UX/鍵盤/讀屏/手機/權限/效能未驗；完整10/10累積仍0/10000。

## 2026-10-29｜AUTO-93：備份與刪除回復研究（僅證據，不批准設計）
- Trace `AUTO-93-20261029-1245-BACKUP-DELETE-RESTORE`；[原始官方證據與反例](research/notion-deep-study-automation-run-93-2026-10-29.md)。官方文件區分工作區匯出、雲端備份、Trash、版本歷史、Archive、Deleted Properties；**匯出不能直接重建原Workspace**，資料庫版本恢復不會自動恢復每筆資料庫頁正文，Archive非刪除，欄位永久刪除不能直接回復。
- 本所涉及 Billing/Session/Price Plan/個案歷程的歷史正確性與權限不可僅憑備份宣傳或回復按鈕假定PASS；此處只記錄**研究反證**，未決定任何新設計、未核准清理或匯出。
- 兩篇官方新來源候選部分文字閱讀、六反例；跨歷史語義去重、真實匯出/回復、角色/權限/效能均待驗。完整十次嚴格深讀累積 **0/10,000**。**未修改任何Notion或GAS/Cloud Run/Session/部署**。


## 2026-10-29｜AUTO-94｜WCAG 2.2 跨期輸入與同頁鍵盤焦點（研究推論，非設計決議）
- Trace `AUTO-94-20261029-1336-WCAG-REDUNDANT-FOCUS`；[研究與六個反例](research/notion-deep-study-automation-run-94-2026-10-29.md)。新來源候選 W3C 3.3.7（同一流程避免不必要重複輸入，例外含資安/失效）及 2.4.11（鍵盤焦點不可被作者內容完全遮住），各為官方文字部分閱讀一次，未達嚴格完整 R1。
- **設計假設（未核准）**：未來如需改善 Billing／Session／補助管理同頁工作流程，評估同一活動中重複選案/方案的錯誤率、跨期價格不可預填錯套，以及固定欄／浮動警示是否遮擋鍵盤焦點；不得將 WCAG 的最低要求或外部網站示例視為本所 Notion 原生 PASS。
- **本輪決策**：僅將研究證據與反例存 GitHub；沒有授權更動任何正式或 TEST Notion 頁、DB、View、Formula、Relation、權限、業務資料或正式 GAS／Cloud Run／Session／部署。全歷史語義去重、真人/手機/鍵盤/讀屏及角色/歷史金額測試 PENDING；10,000×10 門檻未達，不進入重新設計；手動／排程仍可並行。


## 2026-10-29｜AUTO-95：狀態可感知與高風險提交防錯（研究推論；未核准設計）
- Trace `AUTO-95-20261029-1438-WCAG-STATUS-ERROR-PREVENTION`；[逐節官方證據及六個反例](research/notion-deep-study-automation-run-95-2026-10-29.md)。W3C WCAG 2.2 Understanding 4.1.3 與 3.3.4 兩篇**部分文字閱讀**，W3C Recommendation 作規範交叉核對。狀態訊息應有可被輔助科技理解的完整語境；高風險財務/資料修改需具備可撤回、錯誤檢查後修正、或提交前確認修正的至少一種防錯機制，**不要求每次一般Session編輯都跳確認**。
- **反證／邊界**：綠色成功提示≠入帳/核准；ARIA狀態可讀≠歷史Billing正確；確認對話框≠可回復已刪資料或符合保留年限；過度提示可能損害高頻操作。研究原則不代表 Notion 原生提供可配置ARIA或本所角色/交易已測通過。
- **決策狀態：RESEARCH ONLY / NOT APPROVED / NO NOTION DESIGN**。不變更原「同頁開啟即見」、補助跨方案期別、歷史收費、業務資料與任何 Notion/正式系統。完整10/10深讀仍0/10,000，僅可供日後使用者核准後之設計比較與TEST驗收。


## 2026-10-29｜AUTO-96：同步新鮮度、歷史保留與資料權限分界（研究推論；未核准設計）
- Trace `AUTO-96-20261029-1539-MANAGED-SYNC-GOVERNANCE`；[官方原文範圍、六反例、閱讀限制](research/notion-deep-study-automation-run-96-2026-10-29.md)。Notion Help新候選2篇、各主要文字章節部分閱讀1次，未完成完整R1或十次複讀。當期精確URL未見，歷史語義去重PENDING。
- **研究事實**：Managed sync是外部→Notion單向同步；短歷史窗可使同步頁及Notion自建欄位一起移除；來源權限不逐位繼承到Notion讀者；Healthy或近期同步時間不代表全部紀錄已同步。僅owner限制誰能建立同步，並**不會停用既有同步**；連線列表與逐筆sync列表不同。2026-10-30 legacy GitHub/Jira/Asana/GitLab sync停止更新，**但本所是否使用legacy sync未核，不能推定受影響**。
- **反證／未核准設計假設**：不得將同步資料庫當作 Billing／Session／Price Plan 跨期歷史的唯一權威來源或備份；不得把連線健康狀態當對帳通過；不得以來源權限或「僅owner可建立」代替Notion分享/角色隔離。若未來評估任何同步，應獨立查來源帳號、Notion分享、保留窗、同步健康及已存在同步；**本次不授權查改本所實際設定或建立新同步**。
- **決策狀態：RESEARCH ONLY / NOT APPROVED / NO NOTION DESIGN**。`FULL_R1=0`、`FULL_R2_TO_R10=0`、`FULL_DEEP_PASS_10_OF_10_THIS_RUN=0`，累積可核實0/10,000篇。保留現有同頁直顯、跨期模型與歷史紀錄；本輪只寫GitHub研究，未動任何正式/TEST Notion或GAS/Cloud Run/Session/部署；雙軌研究獨立並行。


## 2026-10-29｜AUTO-97：效能、同頁直顯與最小權限的交叉反證（RESEARCH ONLY）
- Trace `AUTO-97-20261029-1636-PERF-SHARING`；[來源及反例](research/notion-deep-study-automation-run-97-2026-10-29.md)。新候選 Notion 分享權限正文部分閱讀1篇，既有 Notion 資料庫效能英文官方正文獨立針對性複讀1次；**不將繁中/英文同篇重算新來源，也不將複讀冒稱完整R2**。
- **反證**：資料庫 View filter/隱藏欄位與分享權限不同；Notion多路授權採最寬鬆，父頁移Private不自動撤銷子頁既有授權；Business/Enterprise的Can create不等於可看既有Session。官方效能建議減少同頁inline或切單一linked view，不得直接推翻使用者已確認的「同頁開啟即見」；任何刪除舊期Price Plan/Billing/Session以換速度都可能損害歷史正確性與回復。
- **狀態**：研究推論、非設計核准，無真人UX、載入秒數、角色/權限、原生公式或跨期交易新PASS。嚴格10/10累積可核實 **0/10,000篇**；只記錄GitHub，不修改正式/TEST Notion或GAS/Cloud Run/Session/部署，雙軌續作維持獨立。

## 2026-11-30｜Session 已改期提醒依服務歷程狀態
使用者要求：Session 已改期且未安排下次時，若關聯 Care Episode 已暫停、結案／已結案或失聯終止，不得再提示建立新預約。僅在原提醒條件增加非空服務歷程及其狀態皆非空、非上述終止狀態的判斷（直接讀 Relation；不新增欄位）。關聯缺漏或狀態未知不提示新預約；保留原必填警告與其他檢查。使用者提供完整公式，交付單段最小修正及完整 TXT，未寫入 Notion。原生 Schema、公式編譯與顯示待使用者核對；其他狀態沿用原邏輯。


## 2026-12-11｜Session 預約下次支援同頁連續排程
使用者同意非團體 Session「預約下次」可從同一歷史 Session 反覆建立未來預約，不因已有後續預約而限制；以同一服務歷程中最後一筆有有效時間、非已取消／已改期的 Session 為排程基準，加7天並保持時段長度。名稱仍依新預約開始前、同一實際主 Price Plan 的有效會談筆數＋1；此為命名次序而非補助核銷。團體沿用既有 isGroup/currentTime/availableMeetings/createdMeetings/targetMeeting，改期預約與其他按鈕不變。新增的按鈕區域變數供名稱與預約時間共用，無新資料庫欄位；既有收費方案來源不擅改，不會自動切換方案或放行補助超額。僅交付變數設定，後續欄位接線及原生驗收待完成。
