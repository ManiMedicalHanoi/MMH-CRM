/* Kiểm thử v42.2 — việc Back Office giao cho Sales hiện + cập nhật được trong CRM (2 máy chủ giả: CRM nhóm + Back Office). Dữ liệu bịa.
   Chạy: NODE_PATH=$(npm root -g) node tools/t422.js [--mobile] [--shots <thư mục>] · thoát mã 1 nếu có mục hỏng. */
const { chromium } = require("playwright"), path=require("path"), fs=require("fs"), http=require("http");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"", ROOT=path.resolve(__dirname,"..");
let bad=0; const ok=(c,t,x)=>{ if(!c) bad++; console.log((c?"✓ ":"✗ ")+t+(c||x===undefined?"":" → "+JSON.stringify(x).slice(0,600))); };
const sub=(no,subTask,pic,x={})=>({no,subTask,pic,status:"To Do",progress:0,start:"2026-12-21",planned:"2026-12-29",revised:"",result:"",...x});
async function run(b,o){
  const BO=[{no:"112",keyTask:"Đặt hàng tháng 01 (mẫu)",type:"Reporting",pic:"Dam Viet",status:"In Progress",progress:40,result:"ghi chú nội bộ",subs:[sub("112.1","Gửi dự trù hàng khu vực miền Nam","Phuong",{result:"Đã xem file"}),sub("112.2","Gửi dự trù hàng miền Trung","Vinh"),sub("112.3","Tổng hợp dự trù","Dam Viet")]},
    {no:"130",keyTask:"Đối chiếu công nợ (mẫu)",type:"Financial",pic:"Ngoc",status:"In Progress",progress:0,subs:[sub("130.1","Xác nhận công nợ khách","Phuong",{planned:"2026-12-23",status:"In Progress",progress:25})]},
    {no:"140",keyTask:"Nộp bản sao hợp đồng (mẫu)",type:"Legal",pic:"Phuong",status:"To Do",progress:0,start:"2026-12-25",planned:"2026-12-30",subs:[]}];
  const HOME=/^(Phuong|Vinh|Viet|Khang|Viet Ha|Thang|Tuyen|Giang)$/, AT=[{no:"5",row:12,keyTask:"Báo cáo và kế hoạch T12.2026",type:"Sales-Dental",pic:"Phuong",status:"In Progress",progress:.5,start:"2026-12-01",planned:"2026-12-31",subs:[{no:"5.1",row:13,...sub("5.1","Báo cáo tuần 52","Phuong"),progress:0}]}];
  const W=[], CALLS=[]; let ver=1, slow=0, dead=!!o.dead;
  const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,serviceWorkers:"block"}:{viewport:{width:1440,height:900},deviceScaleFactor:SH?2:1,serviceWorkers:"block"});
  await ctx.addInitScript(()=>{ const T=new Date("2026-12-25T09:00:00+07:00").getTime(), D=Date; window.__t0=window.__t0||D.now(); window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-window.__t0)])); } static now(){ return T+(D.now()-window.__t0); } }; });
  const p=await ctx.newPage(), errs=[]; p.on("pageerror",e=>errs.push(e.message)); p.on("dialog",d=>d.accept());
  await p.addInitScript(([pic,lvl,hx])=>{ if(!hx) window.__HX_OFF=true; localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic,email:"x@manimedicalhanoi.com",local:"x",level:lvl,admin:false}})); localStorage.setItem("mmh_auth_later","2026-12-25"); localStorage.setItem("mmh_team","dental"); sessionStorage.setItem("mmh_wm_seen","1"); },[o.pic,o.level||"pic",!!o.hx]);
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic|openfreemap/,r=>r.fulfill({body:""}));
  await p.route(/script\.google\.com/, async r=>{ const u=new URL(r.request().url()), q=Object.fromEntries(u.searchParams); let body={}; try{ body=JSON.parse(r.request().postData()||"{}"); }catch(_){} const P={...body,...q}, a=P.action, cb=q.callback, bo=/AKfycbxWT_M07/.test(u.pathname); let j={ok:true};
    CALLS.push([bo?"BO":"CRM",a]);
    if(bo){ const all=BO.flatMap(k=>[k,...k.subs]), v="v"+ver;
      if(dead) return r.abort();
      if(a==="crossTasks") j=P.since===v?{ok:true,same:true,v}:{ok:true,v,keyTasks:JSON.parse(JSON.stringify(BO)).map(k=>({...k,fxN:k.subs.length,fxPct:k.progress,subs:k.subs.filter(s=>HOME.test(s.pic))}))};
      else if(a==="tkfDlReq"){ W.push(P); j={ok:true,pending:true,approver:"Hoa",message:"Đã gửi yêu cầu gia hạn tới Hoa."}; }
      else if(/^update/.test(a)){ W.push(P); const x=all.find(x=>x.no===P.no); if(!x||(x.subTask||x.keyTask)!==P.expect) j={ok:false,stale:true,error:"stale"}; else { ["status","result","planned","revised","start"].forEach(f=>{ if(P[f]!==undefined) x[f]=P[f]; }); if(P.progress!==undefined) x.progress=+P.progress; ver++; j={ok:true,message:"Đã cập nhật"}; } }
      else j={ok:false,error:"lạ "+a}; }
    else if(a==="bundle") j={ok:true,picList:[{pic:o.pic}],master:{pic:["Viet","Vinh","Phuong"],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
    else if(a==="visitFeed") j={ok:true,rows:[]};
    else if(a==="weekly"&&P.at) j={ok:true,keyTasks:JSON.parse(JSON.stringify(AT))}; else if(a==="weekly") j={ok:true,keyTasks:[]};
    else if(/^(update|add|delete)/.test(a)&&P.at){ W.push({crm:1,...P}); if(a==="updateProgress"){ const s=AT[0].subs[0]; s.status=P.status; s.progress=P.progress/100; } j={ok:true,keyTasks:JSON.parse(JSON.stringify(AT))}; }
    await new Promise(z=>setTimeout(z,/^update/.test(a)?400:20));
    r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(j)+");":JSON.stringify(j)}); });
  await p.goto("http://127.0.0.1:"+PORT+"/index.html"); await p.waitForFunction(()=>window.S&&S.user&&S.user.pic&&document.getElementById("app").classList.contains("on"),null,{timeout:20000}); await p.waitForTimeout(o.wait||6500);
  await p.evaluate(()=>{ document.querySelectorAll("#v402-ban").forEach(e=>e.remove()); });
  return { p,ctx,BO,AT,W,CALLS,errs, tab:async t=>{ await p.evaluate(t=>{ S.wkTab=t; go("weekly"); S.wkTab=t; S.vMode="fy"; if(t==="cal"){ CAL.view="week"; CAL.ref=new Date(); renderCal(); } else { S.otherView="table"; (S.other.keys||[]).forEach(k=>S.otherOpen[k.no]=1); renderOther(); } },t); await p.waitForTimeout(500); }, idle:()=>p.waitForFunction(()=>!OQ.q().length,null,{timeout:15000}).then(()=>p.waitForTimeout(200)), txt:()=>p.evaluate(()=>document.getElementById("main").innerText) };
}
let PORT=0;
(async()=>{
  const srv=http.createServer((q,r)=>{ const f=path.join(ROOT,decodeURIComponent(q.url.split("?")[0])); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); return r.end(); } r.writeHead(200,{"content-type":/\.js$/.test(f)?"text/javascript":/\.css$/.test(f)?"text/css":/\.html$/.test(f)?"text/html; charset=utf-8":"application/octet-stream"}); r.end(d); }); }); await new Promise(z=>srv.listen(0,"127.0.0.1",z)); PORT=srv.address().port;
  const b=await chromium.launch();
  await Promise.all([ (async()=>{ const t=await run(b,{pic:"Phuong"}), p=t.p; await t.tab("other"); let x=await t.txt();
    const nos=await p.evaluate(()=>S.other.keys.filter(k=>k._bo).map(k=>k.no+":"+k.subs.map(s=>s.no).join("/")).join(" ")); ok(nos==="B112:B112.1 B130:B130.1 B140:","Sales chỉ thấy việc của mình ở Back Office",nos);
    ok(/Gửi dự trù hàng khu vực miền Nam/.test(x)&&/Back Office/i.test(x)&&/Báo cáo tuần 52/.test(x),"Công việc khác: có cả việc của nhóm lẫn việc Back Office"); ok(!/ghi chú nội bộ/.test(x),"không hiện ghi chú của Key task người khác");
    ok(await p.evaluate(()=>[...document.querySelectorAll("#main [onclick*=\"delOther('B\"],#main [onclick*=\"formOtherSub('B\"][onclick*=\",'')\"]")].every(e=>getComputedStyle(e).display==="none")),"không có nút xoá / thêm việc dưới key Back Office");
    if(SH) await p.screenshot({path:path.join(SH,"viec"+(MOB?"-m":"")+".png")});
    /* cập nhật tiến độ */
    await p.evaluate(()=>otherCommitProg("B112.1",50)); await p.waitForTimeout(700); await t.idle(); let w=t.W.at(-1); ok(!w.crm&&w.no==="112.1"&&w.expect==="Gửi dự trù hàng khu vực miền Nam"&&w.actor==="Phuong"&&+w.progress===50,"đổi % ⇒ ghi đúng dòng file Back Office",w); ok(t.BO[0].subs[0].status==="In Progress"&&t.BO[0].subs[0].result==="Đã xem file","chỉ đổi phần vừa sửa",t.BO[0].subs[0]);
    /* form đầy đủ */
    await p.evaluate(()=>formOtherSub("B112","B112.1")); await p.waitForTimeout(200); ok(await p.evaluate(()=>$("os_name").readOnly&&/Back Office/.test($("mBody").innerText)&&[...document.querySelectorAll("#ov .btn.dg")].every(x=>x.style.display==="none")),"form: tên khoá, có dòng Back Office giao, không có nút Xoá");
    if(SH) await p.screenshot({path:path.join(SH,"form"+(MOB?"-m":"")+".png")});
    await p.fill("#os_result","Đã gửi file dự trù, 32 mã"); await p.evaluate(()=>saveOtherSub("B112","B112.1")); await p.waitForTimeout(300); await t.idle(); w=t.W.at(-1); ok(w.result==="Đã gửi file dự trù, 32 mã"&&w.planned===undefined&&w.name===undefined&&w.type===undefined,"lưu kết quả ⇒ không gửi lại tên / hạn",w);
    await p.waitForTimeout(6800); ok(await p.evaluate(()=>otherFindSub("B112.1").result)==="Đã gửi file dự trù, 32 mã","đọc lại vẫn đúng");
    /* dời hạn muộn hơn ⇒ xin gia hạn */
    let n=t.W.length; await p.evaluate(()=>formOtherSub("B112","B112.1")); await p.fill("#os_planned","2027-01-08"); await p.evaluate(()=>saveOtherSub("B112","B112.1")); await p.waitForTimeout(1300); ok(await p.evaluate(()=>$("mTitle").textContent)==="Xin gia hạn"&&await p.inputValue("#box-due")==="2027-01-08","dời hạn muộn hơn ⇒ hộp Xin gia hạn"); ok(t.BO[0].subs[0].planned==="2026-12-29"&&await p.evaluate(()=>otherFindSub("B112.1").planned)==="2026-12-29","hạn chưa đổi khi chưa duyệt");
    if(SH) await p.screenshot({path:path.join(SH,"giahan"+(MOB?"-m":"")+".png")});
    await p.fill("#box-why","Chờ NPP xác nhận"); await p.click("#box-go"); await p.waitForTimeout(600); w=t.W.at(-1); ok(w.action==="tkfDlReq"&&w.no==="112.1"&&w.newDue==="2027-01-08"&&w.reason==="Chờ NPP xác nhận","gửi yêu cầu gia hạn",w);
    /* kéo hạn sớm hơn thì đổi luôn */
    await p.evaluate(()=>hubPost({action:"updateSub",no:"B112.1",planned:"2026-12-28"})); await p.waitForTimeout(200); await t.idle(); ok(t.BO[0].subs[0].planned==="2026-12-28","hạn sớm hơn ⇒ đổi luôn",t.BO[0].subs[0]);
    /* quá hạn + lịch */
    await p.waitForTimeout(6500); ok(await p.evaluate(()=>V402.compute().filter(x=>x.k==="o").map(x=>x.id).join())==="oB130.1","việc quá hạn vào danh sách Chưa cập nhật",await p.evaluate(()=>V402.compute().map(x=>x.id)));
    await t.tab("cal"); x=await t.txt(); ok(/Nộp bản sao hợp đồng/.test(x)&&/Gửi dự trù hàng/.test(x),"Lịch có việc Back Office",x.slice(0,300)); if(SH) await p.screenshot({path:path.join(SH,"lich"+(MOB?"-m":"")+".png")});
    await p.evaluate(()=>{ V402.compute(); V402.done("oB130.1"); }); await p.waitForTimeout(600); await t.idle(); w=t.W.at(-1); ok(w.no==="130.1"&&w.status==="Completed"&&w.revised===undefined&&t.BO[1].subs[0].status==="Completed","Hoàn thành việc quá hạn ⇒ không dời hạn",w);
    await p.evaluate(()=>{ closeModal(); calItems(); calOpen("oB140"); }); await p.waitForTimeout(300); ok(await p.evaluate(()=>/Cập nhật nhanh/.test($("mTitle").textContent)&&$("q16_name").readOnly),"Key task của mình chưa có đầu việc ⇒ cập nhật nhanh được"); await p.fill("#q16_result","Đã nộp"); await p.evaluate(()=>q16Save()); await p.waitForTimeout(300); await t.idle(); ok(t.BO[2].result==="Đã nộp"&&t.W.at(-1).keyTask===undefined&&t.W.at(-1).type===undefined,"lưu đúng Key task",t.W.at(-1));
    /* việc của nhóm vẫn ghi file CRM */
    await p.evaluate(()=>{ closeModal(); otherCommitProg("5.1",25); }); await p.waitForTimeout(700); await t.idle(); ok(t.W.at(-1).crm&&t.W.at(-1).no==="5.1","việc của nhóm vẫn ghi vào ALL TASK",t.W.at(-1)); ok(await p.evaluate(()=>S.other.keys.filter(k=>k._bo).length)===3,"ghi việc nhóm xong, việc Back Office vẫn còn");
    n=t.W.length; await p.evaluate(()=>hubPost({action:"deleteSub",no:"B112.1"}).catch(()=>{})); await p.evaluate(()=>hubPost({action:"addSub",parentNo:"B112",name:"x"}).catch(()=>{})); await p.waitForTimeout(500); ok(t.W.length===n,"không xoá / thêm được vào file Back Office");
    const pl=await p.evaluate(()=>{ S.rpFrom="2026-12-21"; S.rpTo="2026-12-27"; return JSON.stringify(rpOtherPayload()); }); ok(/Gửi dự trù hàng khu vực miền Nam/.test(pl)&&!/miền Trung/.test(pl),"báo cáo tuần gửi kèm việc Back Office của mình"); ok(!t.errs.length,"không lỗi trang",t.errs); await t.ctx.close(); })(),
  (async()=>{ const t=await run(b,{pic:"Tuyen",level:"hod"}), p=t.p; await t.tab("other"); const nos=await p.evaluate(()=>S.other.keys.filter(k=>k._bo).map(k=>k.no+":"+k.subs.map(s=>s.no).join("/")).join(" ")); ok(nos==="B112:B112.1/B112.2 B130:B130.1 B140:","quản lý thấy việc của cả nhóm",nos); ok(await p.evaluate(()=>BOX.lock(otherFindKey("B112"))),"quản lý không sửa Key task của Back Office"); ok(!t.errs.length,"không lỗi trang (quản lý)",t.errs); await t.ctx.close(); })(),
  (async()=>{ const t=await run(b,{pic:"Phuong",dead:1}), p=t.p; await t.tab("other"); ok(/Báo cáo tuần 52/.test(await t.txt())&&!t.errs.length,"máy chủ Back Office hỏng ⇒ việc của nhóm vẫn hiện bình thường",t.errs); await t.ctx.close(); })(),
  (async()=>{ const t=await run(b,{pic:"Phuong",hx:1,wait:9000}), p=t.p; const h=await p.evaluate(()=>{ const e=document.getElementById("hx"); return e&&e.shadowRoot?e.shadowRoot.textContent:""; }); ok(/Gửi dự trù hàng|Nộp bản sao/.test(h),"Trang Sales có việc Back Office",h.slice(0,300)); if(SH) await p.screenshot({path:path.join(SH,"sales"+(MOB?"-m":"")+".png")}); ok(!t.errs.length,"không lỗi trang (Trang Sales)",t.errs); await t.ctx.close(); })() ]);
  await b.close(); srv.close(); console.log(bad?"Sai "+bad:"Đạt hết"); process.exit(bad?1:0);
})();
