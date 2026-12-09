// Research only. Inject io={head,tree,read,create}; no new runtime, credentials, deployment or certification.
// Fixed executor: copy the complete function into the authorized tool-side JS and invoke indexBatch(io,trace,5).
async function indexBatch(io,trace,limit=5){
 const root="docs/notion/research/v2/";
 if(!/^(manual|auto|supervisor)-[a-z0-9-]+$/.test(trace)||!Number.isInteger(limit)||limit<1||limit>5)throw Error("INVALID_INPUT");
 const path=root+"index-shards/"+trace+".json";
 const extract=s=>[...new Set((s.match(/https?:\/\/[^\s<>"`\\|)\]，。；：、！？「」『』【】（）]+/g)||[]).flatMap(t=>t.split(/(?=https?:\/\/)/g)).filter(x=>/^https?:\/\/[^/]+/.test(x)).map(u=>u.replace(/[.,;:]+$/,"").replace(/#.*$/,"").replace(/\/$/,"").replace(/^https:\/\/developers\.notion\.com\/reference\/errors$/,"https://developers.notion.com/reference/status-codes")))];
 const load=async()=>{const ref=await io.head(),t=await io.tree(ref);if(t.truncated||!Array.isArray(t.tree))throw Error("INCOMPLETE_TREE");return {ref,t}};
 const checked=async(x,ref)=>{if(!x)throw Error("MISSING_FILE");const f=await io.read(x.path,ref);if(f.sha!==x.sha)throw Error("SHA_MISMATCH "+x.path);return f.content};
 const {ref,t}=await load();
 if(t.tree.some(x=>x.path===path)){const x=t.tree.find(x=>x.path===path);const data=JSON.parse(await checked(x,ref));if(data.trace!==trace||!Array.isArray(data.records)||data.kind!=="historical_index_only"||!data.records.length)throw Error("TRACE_CONFLICT");if(!data.records.every(r=>t.tree.some(y=>y.path===r.path&&y.sha===r.sha)))throw Error("STALE_EXISTING_SHARD");return {state:"ALREADY_SAVED",path,ref,blob:x.sha,newRecords:0};}
 const boot=JSON.parse(await checked(t.tree.find(x=>x.path===root+"bootstrap-2026-12-07.json"),ref));
 const shards=await Promise.all(t.tree.filter(x=>x.type==="blob"&&x.path.startsWith(root+"index-shards/")).map(async x=>JSON.parse(await checked(x,ref))));
 const manifest=new Map(boot.legacy_manifest.map(x=>[x.path,x.sha])),core=new Set(boot.core.map(x=>x.path)),seen=new Map();
 const add=(p,s)=>{if(typeof p!=="string"||typeof s!=="string")throw Error("INVALID_RECORD");if(!seen.has(p))seen.set(p,new Set());seen.get(p).add(s)};
 for(const p of boot.scanned_paths){if(manifest.has(p))add(p,manifest.get(p));else if(!core.has(p))throw Error("UNKNOWN_PATH "+p);}
 for(const s of shards){if(!Array.isArray(s.records))throw Error("INVALID_SHARD");for(const r of s.records)add(r.path,r.sha);}
 const legacy=t.tree.filter(x=>x.type==="blob"&&x.path.startsWith("docs/notion/research/")&&!x.path.includes("/v2/")).sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0),pending=legacy.filter(x=>!seen.get(x.path)?.has(x.sha));
 const changedCore=boot.core.filter(x=>t.tree.find(y=>y.path===x.path)?.sha!==x.sha);
 for(const x of changedCore)await checked(t.tree.find(y=>y.path===x.path),ref);
 await checked(t.tree.find(x=>x.path===root+"protocol.md"),ref);
 if(!pending.length)return {state:"INDEX_COMPLETE",coverage:legacy.length,total:legacy.length,certifiedRounds:0};
 const records=await Promise.all(pending.slice(0,limit).map(async x=>{const s=await checked(x,ref);const urls=extract(s);return {path:x.path,sha:x.sha,urls,normalized_urls:urls,title:s.split("\n").find(l=>l.startsWith("# "))??null,reading_metadata:s.split("\n").filter(l=>/canonical|去重|閱讀|反例|10\/10|R[1-9]|R10/i.test(l)).slice(0,20),strict_rounds_status:"NOT_RECONSTRUCTED"};}));
 const before=await load();if(before.ref!==ref)throw Error("HEAD_MOVED_REPLAN");
 const data={trace,baseline_main:ref,kind:"historical_index_only",records,coverage_before:legacy.length-pending.length,coverage_after_expected:legacy.length-pending.length+records.length,total:legacy.length,certified_rounds_added:0,notes:"Candidate only. No semantic dedup or R1–R10 credit."},content=JSON.stringify(data,null,2)+"\n";
 let commit=null,writeError=null;try{commit=await io.create(path,content,"research: bounded verified index "+trace)}catch(e){writeError=String(e)}
 const after=await load(),x=after.t.tree.find(y=>y.path===path);
 if(!x)throw Error("WRITE_UNVERIFIED "+(writeError??"missing path"));
 if(await checked(x,after.ref)!==content||!records.every(r=>after.t.tree.some(y=>y.path===r.path&&y.sha===r.sha)))throw Error("VERIFY_FAILED");
 return {state:"VERIFIED",path,commit,head:after.ref,blob:x.sha,newRecords:records.length,coverageBefore:data.coverage_before,coverageAfterExpected:data.coverage_after_expected,total:data.total,certifiedRounds:0,writeError};
}
