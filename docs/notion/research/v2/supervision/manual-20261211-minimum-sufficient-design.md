# 2026-12-11｜人工驗收回饋：最小充分設計

使用者確認：每個原始資料庫各自 Full-page Database，集中 Backend；View 僅連結原始來源，呈現日常必要欄位與資料；反對過度設計。此為能力訓練實證，不是新增日常管理關卡或正式深讀認列。

已實作且回查的獨立合成原型：4個原始來源集中後台，4個 Linked Views，未複製來源，保留26筆合成資料；會談17→14欄，日常可見欄位30→16。尚未驗證 Notion 原生 Formula/Rollup 數值與真人 UX。既有正式/TEST未動。此次讀取4個既有原始資料庫的 saved view（4/6/5/11筆、無下一頁），匿名化原型內部ID，未讀真實個資。

## 減法建模實驗
舊會談有三個人工關聯：個案期別、心理師期別、直接核定期別。候選將兩個期別化額度關聯作為唯一輸入，以個案期別導出核定期別、心理師期別比對，按派生期別聚合機構用量。不是先合併所有資料庫：機構期別、個案額度、心理師額度、會談是不同業務實體；4庫保留是目前候選，並非固定規定。直接期別在現有 Notion 原型仍保留，不在未核實原生聚合時刪除；不另加候選公式或資料庫。

既有資料遷移須先核對原直接期別與派生期別，矛盾資料不可自動改歸屬。兩個關聯都選錯但彼此一致仍需操作者確認；不得從日期推斷重疊方案。額度記錄身分及期別不能任意重指造成歷史改寫。未知他處次數不能當零；餘額不是資格或預約核准。重複記錄偵測僅以當前樣本驗證，未實作唯一性約束。若原生 Notion 無法安全聚合，選擇保留直接期別或原生可驗證的單次輸入方式，而非為追求欄位數破壞正確性。原生 Rollup/Formula 結果仍為參照，不可認列 PASS。

## 實際執行的離線對照測試
13/13 通過。現有11會談、15個額度記錄的計次一致，反例 S09/S11 仍排除；遷移僅9筆可通過基礎歸屬核對，2筆保留待修；三個人工關聯降至兩個的候選可降低一項重複選擇。這是模型測試，不是原生 Notion 實作或正式閱讀。

```json
{
  "tests": [
    {
      "name": "現有11筆計次歸屬一致",
      "pass": true
    },
    {
      "name": "15個機構/個案/心理師額度記錄的完成及預約數一致",
      "pass": true
    },
    {
      "name": "S09錯配排除",
      "pass": true
    },
    {
      "name": "S11超期排除",
      "pass": true
    },
    {
      "name": "S03取消後三層各釋放1",
      "pass": true
    },
    {
      "name": "預約轉完成不再占雙重額度",
      "pass": true
    },
    {
      "name": "同一期別跨年度仍有效",
      "pass": true
    },
    {
      "name": "同日有重疊期別不能靠日期推定",
      "pass": true
    },
    {
      "name": "空關聯及多重關聯不計次",
      "pass": true
    },
    {
      "name": "舊資料直接期別與雙關聯矛盾須阻擋遷移",
      "pass": true
    },
    {
      "name": "外部未知/未填不可視為零",
      "pass": true
    },
    {
      "name": "確認零與負餘額明確區分",
      "pass": true
    },
    {
      "name": "單一個案+期別識別唯一性",
      "pass": true
    }
  ],
  "pass": 13,
  "total": 13,
  "migrated": [
    {
      "name": "S01",
      "ok": true,
      "error": null
    },
    {
      "name": "S02",
      "ok": true,
      "error": null
    },
    {
      "name": "S03",
      "ok": true,
      "error": null
    },
    {
      "name": "S04",
      "ok": true,
      "error": null
    },
    {
      "name": "S05",
      "ok": true,
      "error": null
    },
    {
      "name": "S06",
      "ok": true,
      "error": null
    },
    {
      "name": "S07",
      "ok": true,
      "error": null
    },
    {
      "name": "S08",
      "ok": true,
      "error": null
    },
    {
      "name": "S09",
      "ok": false,
      "error": "cross_period"
    },
    {
      "name": "S10",
      "ok": true,
      "error": null
    },
    {
      "name": "S11",
      "ok": false,
      "error": "outside_period"
    }
  ],
  "org": [
    {
      "period": "A｜2026 第1期",
      "done": 1,
      "book": 0,
      "remain": 11
    },
    {
      "period": "A｜2026 第2期",
      "done": 1,
      "book": 1,
      "remain": 8
    },
    {
      "period": "A｜2027 第1期",
      "done": 0,
      "book": 1,
      "remain": 14
    },
    {
      "period": "B｜2026 冬季期",
      "done": 1,
      "book": 1,
      "remain": 6
    }
  ],
  "sample": {
    "client": 1,
    "staff": 2
  }
}
```

## 可重現的合成快照與測試程式
```javascript
const fixture = {
  "periods": [
    {
      "id": "T1",
      "name": "A｜2026 第1期",
      "start": "2026-01-01",
      "end": "2026-06-30",
      "org": 12,
      "client": 3,
      "staff": 6
    },
    {
      "id": "T2",
      "name": "A｜2026 第2期",
      "start": "2026-07-01",
      "end": "2026-12-31",
      "org": 10,
      "client": 4,
      "staff": 5
    },
    {
      "id": "T3",
      "name": "A｜2027 第1期",
      "start": "2027-01-01",
      "end": "2027-06-30",
      "org": 15,
      "client": 5,
      "staff": 8
    },
    {
      "id": "T4",
      "name": "B｜2026 冬季期",
      "start": "2026-11-01",
      "end": "2027-02-28",
      "org": 8,
      "client": 2,
      "staff": 4
    }
  ],
  "clients": [
    {
      "id": "C1",
      "subject": "C01",
      "period": [
        "T1"
      ],
      "eligible": true,
      "confirmed": true,
      "external": 0
    },
    {
      "id": "C2",
      "subject": "C01",
      "period": [
        "T2"
      ],
      "eligible": true,
      "confirmed": true,
      "external": 1
    },
    {
      "id": "C3",
      "subject": "C01",
      "period": [
        "T3"
      ],
      "eligible": true,
      "confirmed": true,
      "external": 0
    },
    {
      "id": "C4",
      "subject": "C01",
      "period": [
        "T4"
      ],
      "eligible": true,
      "confirmed": true,
      "external": 0
    },
    {
      "id": "C5",
      "subject": "C02",
      "period": [
        "T2"
      ],
      "eligible": false,
      "confirmed": false,
      "external": null
    },
    {
      "id": "C6",
      "subject": "C03",
      "period": [
        "T2"
      ],
      "eligible": true,
      "confirmed": true,
      "external": 0
    }
  ],
  "staff": [
    {
      "id": "P1",
      "subject": "P01",
      "period": [
        "T1"
      ],
      "confirmed": true,
      "external": 0
    },
    {
      "id": "P2",
      "subject": "P01",
      "period": [
        "T2"
      ],
      "confirmed": true,
      "external": 1
    },
    {
      "id": "P3",
      "subject": "P01",
      "period": [
        "T3"
      ],
      "confirmed": true,
      "external": 0
    },
    {
      "id": "P4",
      "subject": "P01",
      "period": [
        "T4"
      ],
      "confirmed": true,
      "external": 0
    },
    {
      "id": "P5",
      "subject": "P02",
      "period": [
        "T2"
      ],
      "confirmed": false,
      "external": null
    }
  ],
  "sessions": [
    {
      "name": "S01",
      "period": [
        "T1"
      ],
      "client": [
        "C1"
      ],
      "staff": [
        "P1"
      ],
      "date": "2026-05-12",
      "state": "已完成"
    },
    {
      "name": "S02",
      "period": [
        "T2"
      ],
      "client": [
        "C2"
      ],
      "staff": [
        "P2"
      ],
      "date": "2026-12-02",
      "state": "已完成"
    },
    {
      "name": "S03",
      "period": [
        "T2"
      ],
      "client": [
        "C2"
      ],
      "staff": [
        "P2"
      ],
      "date": "2026-12-18",
      "state": "已預約"
    },
    {
      "name": "S04",
      "period": [
        "T2"
      ],
      "client": [
        "C2"
      ],
      "staff": [
        "P2"
      ],
      "date": "2026-12-07",
      "state": "已取消"
    },
    {
      "name": "S05",
      "period": [
        "T2"
      ],
      "client": [
        "C2"
      ],
      "staff": [
        "P2"
      ],
      "date": "2026-12-09",
      "state": "已改期"
    },
    {
      "name": "S06",
      "period": [
        "T4"
      ],
      "client": [
        "C4"
      ],
      "staff": [
        "P4"
      ],
      "date": "2026-12-04",
      "state": "已完成"
    },
    {
      "name": "S07",
      "period": [
        "T4"
      ],
      "client": [
        "C4"
      ],
      "staff": [
        "P4"
      ],
      "date": "2027-01-08",
      "state": "已預約"
    },
    {
      "name": "S08",
      "period": [
        "T2"
      ],
      "client": [
        "C5"
      ],
      "staff": [
        "P5"
      ],
      "date": "2026-12-22",
      "state": "待確認"
    },
    {
      "name": "S09",
      "period": [
        "T2"
      ],
      "client": [
        "C6"
      ],
      "staff": [
        "P4"
      ],
      "date": "2026-12-21",
      "state": "已預約"
    },
    {
      "name": "S10",
      "period": [
        "T3"
      ],
      "client": [
        "C3"
      ],
      "staff": [
        "P3"
      ],
      "date": "2027-01-15",
      "state": "已預約"
    },
    {
      "name": "S11",
      "period": [
        "T2"
      ],
      "client": [
        "C2"
      ],
      "staff": [
        "P2"
      ],
      "date": "2027-01-04",
      "state": "已預約"
    }
  ]
};
function runTests(f){
 const {periods,clients,staff,sessions}=f;
 const by=(xs,id)=>xs.find(x=>x.id===id);
 const one=a=>Array.isArray(a)&&a.length===1&&a[0]!=null;
 function derive(x){
  if(!one(x.client)||!one(x.staff))return {error:"missing_or_multiple_relation"};
  const c=by(clients,x.client[0]),s=by(staff,x.staff[0]);
  if(!c||!s||!one(c.period)||!one(s.period))return {error:"unknown_or_multiple_period"};
  if(c.period[0]!==s.period[0])return {error:"cross_period"};
  const t=by(periods,c.period[0]);if(!t||!x.date||x.date<t.start||x.date>t.end)return {error:"outside_period"};
  return {period:t.id,client:c.id,staff:s.id};
 }
 function old(x){const d=derive(x);if(d.error)return d;if(!one(x.period)||x.period[0]!==d.period)return {error:"legacy_period_conflict"};return d}
 function aggregate(rows,fn){
  const out=Object.fromEntries([...periods,...clients,...staff].map(x=>[x.id,{done:0,book:0}]));
  for(const x of rows){const d=fn(x);if(d.error)continue;const field=x.state==="已完成"?"done":x.state==="已預約"?"book":null;if(field)for(const id of [d.period,d.client,d.staff])out[id][field]++}
  return out;
 }
 function remaining(q,usage,limit){if(!q.confirmed||q.eligible===false||q.external===null||!Number.isInteger(q.external)||q.external<0)return "待核對";return limit-usage.done-usage.book-q.external}
 const oldTotals=aggregate(sessions,old),newTotals=aggregate(sessions,derive);
 const migrated=sessions.map(x=>({name:x.name,ok:!old(x).error,error:old(x).error??null}));
 const test=[];const check=(name,ok)=>test.push({name,pass:!!ok});
 check("現有11筆計次歸屬一致",sessions.every(x=>JSON.stringify(old(x))===JSON.stringify(derive(x))));
 check("15個機構/個案/心理師額度記錄的完成及預約數一致",JSON.stringify(oldTotals)===JSON.stringify(newTotals)&&Object.keys(newTotals).length===15);
 check("S09錯配排除",derive(sessions.find(x=>x.name==="S09")).error==="cross_period");
 check("S11超期排除",derive(sessions.find(x=>x.name==="S11")).error==="outside_period");
 const sample=sessions.find(x=>x.name==="S03"),d=derive(sample),period=by(periods,d.period),c=by(clients,d.client),s=by(staff,d.staff);
 check("S03取消後三層各釋放1",(()=>{const a=aggregate(sessions.map(x=>x.name==="S03"?{...x,state:"已取消"}:x),derive);return [d.period,d.client,d.staff].every(k=>a[k].book===newTotals[k].book-1)&&Object.keys(a).filter(k=>![d.period,d.client,d.staff].includes(k)).every(k=>JSON.stringify(a[k])===JSON.stringify(newTotals[k]))})());
 check("預約轉完成不再占雙重額度",(()=>{const a=aggregate(sessions.map(x=>x.name==="S03"?{...x,state:"已完成"}:x),derive);return [d.period,d.client,d.staff].every(k=>a[k].book===newTotals[k].book-1&&a[k].done===newTotals[k].done+1)})());
 check("同一期別跨年度仍有效",!derive(sessions.find(x=>x.name==="S07")).error);
 check("同日有重疊期別不能靠日期推定",periods.filter(t=>"2026-12-18">=t.start&&"2026-12-18"<=t.end).length===2);
 check("空關聯及多重關聯不計次",!!derive({...sample,client:[]}).error&&!!derive({...sample,staff:[...sample.staff,staff.find(x=>x.id!==sample.staff[0]).id]}).error);
 check("舊資料直接期別與雙關聯矛盾須阻擋遷移",old({...sample,period:[periods.find(x=>x.id!==d.period).id]}).error==="legacy_period_conflict");
 check("外部未知/未填不可視為零",remaining({...c,confirmed:false},newTotals[c.id],period.client)==="待核對"&&remaining({...c,external:null},newTotals[c.id],period.client)==="待核對");
 check("確認零與負餘額明確區分",remaining({...c,external:0},newTotals[c.id],period.client)===period.client-newTotals[c.id].done-newTotals[c.id].book&&remaining({...c,external:99},newTotals[c.id],period.client)<0);
 check("單一個案+期別識別唯一性",new Set(clients.map(x=>x.subject+"|"+x.period.join(","))).size===clients.length&&new Set(staff.map(x=>x.subject+"|"+x.period.join(","))).size===staff.length);
 return {tests:test,pass:test.filter(x=>x.pass).length,total:test.length,migrated,org:periods.map(x=>({period:x.name,...newTotals[x.id],remain:x.org-newTotals[x.id].done-newTotals[x.id].book})),sample:{client:remaining(c,newTotals[c.id],period.client),staff:remaining(s,newTotals[s.id],period.staff)}}
}
const result = runTests(fixture);
console.log(JSON.stringify(result,null,2));
if(result.pass!==result.total) throw Error("test failed");
```

下一步：只在隔離原型、取得原生值或可驗證單次輸入機制後實作候選；比較人工欄位數、操作步驟、計算依賴及正反測。未通過不得刪除直接關聯。避免新增不必要的管理程序。正式認列0。基準 main 4594e315071808acdc757d280063753010c0723a。
