/* Kiểm thử v41.5: Công việc khác — Key task mới của tháng (mã tạm "toq…") + đầu việc con, lệnh lỗi không chặn lệnh sau.
   Máy chủ giả = chính backend MMH_SalesTasks.gs (kho mmh-backend) chạy trên Sheet giả lập.
   Chạy: NODE_PATH=$(npm root -g) node tools/t415.js [--mobile] [--gs <đường dẫn MMH_SalesTasks.gs>] [--only 1|2|3] (chạy song song từng nhóm cho nhanh) */
const { chromium } = require("playwright"); const path=require("path"), fs=require("fs"), vm=require("vm");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const GS=arg("--gs", path.resolve(__dirname,"../../mmh-backend/backends/crm-surgical/MMH_SalesTasks.gs")), PIC="Thang";
/* ── Sheet giả ── */
function server(){
  let g=[]; const cell=(r,c)=>((g[r-1]||[])[c-1]??""), put=(r,c,v)=>{ while(g.length<r) g.push([]); g[r-1][c-1]=v; };
  const sh={ getLastRow(){ let n=0; g.forEach((r,i)=>{ if((r||[]).some(x=>x!==""&&x!=null)) n=i+1; }); return n; }, getMaxRows:()=>5000, insertRowsAfter(a,n){ while(g.length<a) g.push([]); g.splice(a,0,...Array.from({length:n},()=>[])); },
    deleteRow(r){ g.splice(r-1,1); }, deleteRows(r,n){ g.splice(r-1,n); },
    getRange(r,c,h=1,w=1){ const o={ getValues:()=>Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>cell(r+i,c+j))), setValues(v){ v.forEach((x,i)=>x.forEach((y,j)=>put(r+i,c+j,y))); return o; }, setValue(v){ put(r,c,v); return o; }, clearContent(){ for(let i=0;i<h;i++) for(let j=0;j<w;j++) put(r+i,c+j,""); return o; } }; return o; } };
  const cache={};
  const cx={ console, ss:()=>({ getSheetByName:()=>sh }), SpreadsheetApp:{ flush(){} }, Session:{ getScriptTimeZone:()=>"Asia/Ho_Chi_Minh" }, LockService:{ getScriptLock:()=>({ tryLock:()=>true, releaseLock(){} }) },
    Utilities:{ formatDate:(d,_z,f)=>{ const p=n=>("0"+n).slice(-2); return f.replace("yyyy",d.getFullYear()).replace("MM",p(d.getMonth()+1)).replace("dd",p(d.getDate())); } },
    whoAmI:p=>({ pic:p.pic, role:"pic", level:"pic", title:"Surgical Sales PIC" }), idemGet_:r=>cache[r]?JSON.parse(cache[r]):null };
  vm.createContext(cx); vm.runInContext(fs.readFileSync(GS,"utf8"),cx);
  const call=p=>{ if(p.rid && cache[p.rid]) return JSON.parse(cache[p.rid]); vm.runInContext("_ST=null",cx); const o=cx.stRoute_(p.action,p); if(p.rid && o && o.ok) cache[p.rid]=JSON.stringify(o); return JSON.parse(JSON.stringify(o)); };
  return { call, forget(){ for(const k in cache) delete cache[k]; }, rows(){ vm.runInContext("_ST=null",cx); return JSON.parse(JSON.stringify(cx.stRead_().all)).map(x=>[x.no,x.keyTask||"  ↳ "+x.subTask,x.pic,x.status,x.result].join(" | ")); } };
}
let bad=0; const ok=(c,m)=>{ console.log((c?"  ✓ ":"  ✗ ")+m); if(!c) bad++; };
(async()=>{
  const b=await chromium.launch();
  async function open(srv, o={}){
    const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true}:{viewport:{width:1440,height:900}});
    await ctx.addInitScript(()=>{ const T=new Date("2026-12-25T09:00:00+07:00").getTime(), D=Date; const t0=D.now(); window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-t0)])); } static now(){ return T+(D.now()-t0); } }; });
    await ctx.addInitScript(([pic,q])=>{ localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic:pic,email:"x@manimedicalhanoi.com",local:"x",level:"pic",admin:false}}));
      localStorage.setItem("mmh_auth_later","2026-12-25"); localStorage.setItem("mmh_team","surgical"); sessionStorage.setItem("mmh_wm_seen","1"); if(q && !localStorage.getItem("_qset")){ localStorage.setItem("_qset","1"); localStorage.setItem("mmh_crm_oq_surgical",JSON.stringify(q)); } }, [PIC,o.queue||null]);
    const p=await ctx.newPage(); p.errs=[]; p.sent=[]; p.on("pageerror",e=>p.errs.push(e.message)); p.on("dialog",d=>d.accept());
    await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
    await p.route(/script\.google\.com/, async r=>{ const u=new URL(r.request().url()); let q=Object.fromEntries(u.searchParams), body={}; try{ body=JSON.parse(r.request().postData()||"{}"); }catch(_){} q=Object.assign({},body,q);
      let out={ok:true}; if(q.action==="bundle") out={ok:true,picList:[{pic:PIC}],master:{pic:[PIC],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
      if(q.action==="visitFeed") out={ok:true,rows:[]};
      if(String(q.at)==="1"){ out=srv.call(q); if(q.action!=="weekly") p.sent.push(q.action+" "+(q.parentNo||q.no||"")+(out.ok?" OK":" LỖI "+out.error)); await new Promise(s=>setTimeout(s,250)); } else if(q.action==="weekly") out={ok:true,keyTasks:[]};
      r.fulfill({contentType:q.callback?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:q.callback?q.callback+"("+JSON.stringify(out)+");":JSON.stringify(out)}).catch(()=>{}); });
    await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(6000);
    await p.evaluate(()=>loadOther(true).then(()=>{ go("weekly"); S.wkTab="cal"; renderCal(); })); await p.waitForTimeout(300); return p;
  }
  const st=p=>p.evaluate(()=>({ q:OQ.q().map(x=>x.a+(x.err?" ERR "+x.err:"")), chip:(document.getElementById("oqc")||{}).className }));
  const ONLY=arg("--only",""), on=n=>!ONLY||ONLY.split(",").includes(String(n)); let srv,p;
  const old=[{ id:"oqold1", a:"addSub", at:1, n:0, f:3, err:"Không tìm thấy Key task toqmy2qno7aq0fnj9 — tải lại rồi thử lại.", par:{ no:"toqmy2qno7aq0fnj9", name:"", sub:false }, body:{ action:"addSub", parentNo:"toqmy2qno7aq0fnj9", name:"Làm báo cáo tháng", pic:PIC, actor:PIC, start:"2026-12-25", planned:"2026-12-25", status:"To Do", progress:0, rid:"oqold1" } }];
  const base=srv=>{ const c=(k,pic)=>srv.call({ at:"1", action:"addKey", keyTask:k, pic:pic, actor:pic }); c("Báo cáo và kế hoạch T12.2026","Khang"); c("Báo cáo và kế hoạch T12.2026","Viet Ha"); };

  if(on(1)){
  console.log("① Key task mới của tháng, gõ việc con SAU khi Key task đã ghi xong (lỗi Thắng báo)");
  srv=server(); base(srv); p=await open(srv);
  await p.evaluate(()=>{ fxOpen("2026-12-25"); fxPick(0); }); await p.waitForTimeout(1500);
  await p.fill("#os_name","Làm báo cáo tháng"); await p.evaluate(()=>[...document.querySelectorAll("button")].find(b=>/^saveOtherSub/.test(b.getAttribute("onclick")||"")).click());
  await p.waitForTimeout(3000); await p.waitForTimeout(p.sent.some(x=>/LỖI/.test(x))?9000:0);
  console.log("   gửi:",p.sent); let s=await st(p); console.log("   hàng đợi:",s.q);
  ok(srv.rows().some(x=>/^3\.1 .*Làm báo cáo tháng \| Thang/.test(x)),"việc con nằm dưới Key task của Thang trên Sheet"); ok(!s.q.length,"hàng đợi trống");

  console.log("② Sửa ngay bằng Cập nhật nhanh khi việc vừa đổi từ mã tạm sang No thật");
  await p.evaluate(()=>{ fxOpen("2026-12-25"); fxPick(0); }); await p.waitForTimeout(500);
  await p.fill("#os_name","Chuẩn bị họp nhóm");
  await p.evaluate(()=>{ [...document.querySelectorAll("button")].find(b=>/^saveOtherSub/.test(b.getAttribute("onclick")||"")).click(); return new Promise(r=>setTimeout(r,60)).then(()=>{ renderCal(); const it=Object.values(CAL.map).find(x=>x.title==="Chuẩn bị họp nhóm"); window.__no=it&&it.s.no; if(it) calQuick(it); }); });
  await p.waitForTimeout(1500);
  console.log("   mở form với No:",await p.evaluate(()=>window.__no));
  await p.fill("#q16_result","Đã xong slide"); await p.evaluate(()=>q16Save()); await p.waitForTimeout(3000);
  ok(srv.rows().some(x=>/Chuẩn bị họp nhóm.*Đã xong slide/.test(x)),"kết quả sửa trên app đã xuống Sheet");

  console.log("③ Một lệnh bị máy chủ từ chối không chặn lệnh sau");
  await p.evaluate(()=>{ hubPost({action:"addSub",parentNo:"99",name:"Việc hỏng"}); hubPost({action:"addKey",keyTask:"Đào tạo và nghiên cứu T12.2026"}); }); await p.waitForTimeout(13000);
  s=await st(p); console.log("   hàng đợi:",s.q);
  ok(srv.rows().some(x=>/Đào tạo và nghiên cứu T12.2026 \| Thang/.test(x)),"lệnh sau vẫn được ghi"); ok(s.q.length===1&&/ERR/.test(s.q[0]),"lệnh hỏng còn lại để xử lý");
  console.log(srv.rows().map(x=>"     "+x).join("\n")); ok(!p.errs.length,"không lỗi JS "+p.errs.slice(0,3)); await p.context().close(); }

  if(on(2)){
  console.log("④ Máy đang kẹt sẵn lệnh lỗi từ bản cũ ⇒ mở app bản mới tự ghi");
  srv=server(); base(srv); srv.call({ at:"1", action:"addKey", keyTask:"Báo cáo và kế hoạch T12.2026", pic:PIC, actor:PIC }); 
  p=await open(srv,{queue:JSON.parse(JSON.stringify(old))}); await p.waitForTimeout(3000); s=await st(p); console.log("   gửi:",p.sent,"· hàng đợi:",s.q);
  ok(srv.rows().some(x=>/^3\.1 .*Làm báo cáo tháng \| Thang/.test(x)),"việc kẹt đã vào đúng Key task của Thang"); ok(!s.q.length,"chip đỏ tự hết"); await p.context().close(); }

  if(on(3)){
  console.log("⑤ Kẹt mà tháng đó có 2 Key task ⇒ cho chọn, không đoán");
  srv=server(); base(srv); ["Báo cáo và kế hoạch T12.2026","Đào tạo và nghiên cứu T12.2026"].forEach(k=>srv.call({ at:"1", action:"addKey", keyTask:k, pic:PIC, actor:PIC }));
  p=await open(srv,{queue:JSON.parse(JSON.stringify(old))}); await p.waitForTimeout(12000); s=await st(p); console.log("   hàng đợi:",s.q);
  ok(!srv.rows().some(x=>/↳/.test(x)),"không tự ghi vào Key task nào"); await p.evaluate(()=>document.getElementById("oqc").click()); await p.waitForTimeout(400);
  const n=await p.evaluate(()=>{ const x=[...document.querySelectorAll("[data-oqk]")]; if(x[1]) x[1].click(); return x.length; }); await p.waitForTimeout(2500);
  ok(n===2,"hiện 2 lựa chọn"); ok(srv.rows().some(x=>/^4\.1 .*Làm báo cáo tháng/.test(x)),"ghi vào Key task đã chọn"); ok(!p.errs.length,"không lỗi JS "+p.errs.slice(0,3));
  }
  await b.close(); console.log(bad?"\n"+bad+" LỖI":"\nĐạt hết"); process.exit(bad?1:0);
})();
