/* Kiểm thử v40.8: gửi báo cáo tuần bị chặn khi còn ngày làm việc chưa có task (backend giả lập dayGaps).
   Chạy: NODE_PATH=$(npm root -g) node tools/t408.js [--mobile] [--team surgical] [--shots <thư mục>] */
const { chromium } = require("playwright"); const path=require("path");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"";
const TEAM=A.includes("--team")?A[A.indexOf("--team")+1]:"dental", PIC={surgical:"Khang",eyeless:"Trang",thai:"Miew",thaid:"Yong"}[TEAM]||"Phuong", TH=/^thai/.test(TEAM);
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900},deviceScaleFactor:SH?2:1});
  await ctx.addInitScript(()=>{ const T=new Date("2026-12-25T09:00:00+07:00").getTime(), D=Date; window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-window.__t0)])); } static now(){ return T+(D.now()-window.__t0); } }; window.__t0=D.now(); });
  const p=await ctx.newPage();
  const errs=[], WHO=[]; p.on("pageerror",e=>errs.push(e.message));
  await p.addInitScript(([pic,team])=>{ localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic:pic,email:"x@manimedicalhanoi.com",local:"x",level:"pic",admin:false}}));
    localStorage.setItem("mmh_auth_later","2026-12-25"); localStorage.setItem("mmh_team",team); sessionStorage.setItem("mmh_wm_seen","1"); }, [PIC,TEAM]);
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
  let GAPS={cur:["2026-12-22","2026-12-23"],next:["2026-12-29"]}; const CALLS=[]; if(TEAM!=="dental"&&TEAM!=="surgical") GAPS.cur=[]; let UPD=[{k:"visit",no:"12",row:12,name:"BV Thử",key:"Visiting",d:"2026-12-23",why:"st"},{k:"task",no:"1.1",row:9,name:"Việc Y",key:"Báo cáo",d:"2026-12-01",why:"old"}];
  const ROW={_row:12,no:12,pic:PIC,account:"BV Thử/Hospital/Hà Nội/North",accName:"BV Thử",accType:"Hospital",accProv:"Hà Nội",typeTask:"Sale-Hospital",typeAction:"Visiting",start:"2026-12-23",finish:"2026-12-23",status:"In Progress",plan:"Gặp BS",result:""};
  await p.route(/script\.google\.com/, async r=>{ const req=r.request(); const u=new URL(req.url()); let a=u.searchParams.get("action"), cb=u.searchParams.get("callback");
    let body={}; try{ body=JSON.parse(req.postData()||"{}"); }catch(_){ try{ body=Object.fromEntries(new URLSearchParams(req.postData()||"")); }catch(__){} }
    a=a||body.action; CALLS.push(a);
    let o={ok:true};
    if(a==="bundle") o={ok:true,picList:[{pic:PIC}],master:{pic:[PIC],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
    if(a==="visitFeed") o={ok:true,rows:[ROW]};
    if(a==="weekly") o={ok:true,keyTasks:[{no:"1",keyTask:"Báo cáo",type:"Sales",pic:PIC,status:"In Progress",subs:[{no:"1.1",subTask:"Việc Y",name:"Việc Y",pic:PIC,start:"2026-12-01",planned:"2026-12-31",status:"In Progress",progress:30,result:"a"}]}]};
    if(a==="dayGaps"){ WHO.push(u.searchParams.get("pic")); const n=GAPS.cur.length+GAPS.next.length; o={ok:true,on:true,pic:u.searchParams.get("pic"),cur:GAPS.cur,next:GAPS.next,n:n,upd:UPD,nu:UPD.length}; }
    if(a==="weeklyReport") o={ok:true,message:"Đã gửi báo cáo tuần",otherCount:0};
    r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(o)+");":JSON.stringify(o)}); });
  await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(7000);
  await p.evaluate(()=>{ S.rpKind="week"; S.rpFrom="2026-12-21"; S.rpTo="2026-12-27"; S._tbdFin=S.rpFrom+"|"+S.user.pic; S.tab="report"; S.other={keys:[{no:"1",keyTask:"Báo cáo",type:"Sales",pic:S.user.pic,subs:[{no:"1.1",subTask:"Việc Y",name:"Việc Y",pic:S.user.pic,start:"2026-12-01",planned:"2026-12-31",status:"In Progress",progress:30,result:"a"}]}]}; window.SELFMAIL&&(SELFMAIL.warm=function(){}); sendReport("team",true); });
  await p.waitForTimeout(2500);
  const m1=await p.evaluate(()=>{ const b=document.getElementById("v408-dg"); return b?b.innerText:"KHÔNG THẤY"; });
  console.log("Hộp cảnh báo:\n"+m1);
  console.log("Đã gọi:", CALLS.filter(x=>/dayGaps|weeklyReport/.test(x)));
  if(SH){ await p.screenshot({path:SH+"/408-gaps"+(MOB?"-m":"")+".png"}); }
  let bad=0; const ok=(c,t)=>{ console.log((c?"✓ ":"✗ ")+t); if(!c) bad++; };
  ok(TH?/2 tasks need an update/.test(m1)&&/Please add a plan for: Tue 29\/12/.test(m1)&&!/[àáảãạăâđêôơưếềệốộớờợứừựịỉủ]/i.test(m1.replace(/BV Thử|Việc Y|Báo cáo/g,"")):/2 việc chưa cập nhật kết quả/.test(m1)&&/không bắt buộc đi địa bàn/.test(m1)&&/Thứ Ba 01\/12\/2026/.test(m1)&&/Thứ Ba 29\/12/.test(m1),"hộp nêu đủ 2 loại thiếu, đúng ngôn ngữ");
  await p.evaluate(()=>document.querySelector('#v408-dg button[data-u="0"]').click()); await p.waitForTimeout(900);
  ok(await p.evaluate(()=>{ const d=document.querySelector("#drw.on"); return !!d&&/BV Thử/.test(d.innerText); }),"Cập nhật lượt đi địa bàn ⇒ mở đúng việc"); await p.evaluate(()=>closeDrw(true)); await p.waitForTimeout(1800);
  ok(await p.evaluate(()=>document.querySelectorAll("#v408-dg button[data-u]").length)===1,"đóng ⇒ quay lại danh sách, còn 1 việc");
  await p.evaluate(()=>document.querySelector('#v408-dg button[data-u="0"]').click()); await p.waitForTimeout(700); ok(await p.evaluate(()=>document.querySelector("#ov.on #q16_name")&&document.querySelector("#q16_name").value==="Việc Y"),"Cập nhật công việc khác ⇒ mở đúng việc");
  const st=TH?"[Update 25/12]":"[Cập nhật 25/12]"; ok(await p.inputValue("#q16_result")==="a\n"+st+" ","việc kéo dài ⇒ thêm sẵn dòng ngày cập nhật"); await p.click("#q16_save"); await p.waitForTimeout(300); ok(await p.evaluate(()=>!!document.querySelector("#ov.on #q16_save")),"chưa ghi kết quả tuần này ⇒ chưa lưu"); await p.evaluate(()=>closeModal()); await p.waitForTimeout(1600);
  UPD=[];
  /* bấm Thêm task ngày đầu ⇒ hộp chọn loại việc của đúng ngày */
  await p.evaluate(()=>document.querySelector("#v408-dg button[data-d]").click()); await p.waitForTimeout(600);
  console.log("Thêm task mở:", await p.evaluate(()=>(document.getElementById("mTitle")||{}).textContent));
  if(SH) await p.screenshot({path:SH+"/408-add"+(MOB?"-m":"")+".png"});
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  /* v41.5 — Tải PDF cũng bị chặn khi còn thiếu; đủ rồi thì gọi máy chủ dựng file */
  await p.evaluate(()=>sendReport("download",true)); await p.waitForTimeout(2500);
  const dl=await p.evaluate(()=>(document.getElementById("v408-dg")||{}).innerText||""); if(SH) await p.screenshot({path:SH+"/408-pdf"+(MOB?"-m":"")+".png"});
  ok((TH?/PDF cannot be downloaded yet/:/Chưa thể tải PDF/).test(dl)&&!CALLS.includes("weeklyReport"),"còn thiếu ⇒ không tải được PDF");
  /* v41.6 — Gửi thử cũng bị chặn khi còn thiếu */
  await p.evaluate(()=>{ closeModal(); window.__p0=S.rpPic; S.rpPic="Người khác"; sendReport("self",true); }); await p.waitForTimeout(2500);
  ok(await p.evaluate(()=>!!document.querySelector("#ov.on #v408-dg"))&&!CALLS.includes("weeklyReport"),"còn thiếu ⇒ không gửi thử được");
  ok(WHO[WHO.length-1]===(TH?"Người khác":PIC),"gửi thử xét đúng người"); await p.evaluate(()=>{ closeModal(); S.rpPic=window.__p0; window.__CRM_TEST=1; sendReport("self",true); }); await p.waitForTimeout(2500);
  ok(!(await p.evaluate(()=>!!document.querySelector("#ov.on #v408-dg"))),"chế độ thử của Admin ⇒ không kiểm"); await p.evaluate(()=>{ delete window.__CRM_TEST; }); CALLS.length=0;
  await p.evaluate(()=>sendReport("download",true)); await p.waitForTimeout(2500);
  GAPS={cur:[],next:[]}; await p.evaluate(()=>document.getElementById("v408-re").click()); await p.waitForTimeout(3000);
  ok(CALLS.filter(x=>x==="weeklyReport").length===1&&!(await p.evaluate(()=>{ const x=document.querySelector("#ov.on"); return !!x&&!!x.querySelector("#v408-dg"); })),"đủ ⇒ tải PDF được"); CALLS.length=0;
  await p.evaluate(()=>{ S.rpFrom="2026-12-28"; S.rpTo="2027-01-03"; S._tbdFin=S.rpFrom+"|"+S.user.pic; });
  if(TEAM==="thai") ok(await p.evaluate(()=>/copy to your own/.test(mailTargets().cc.join())),"người gửi thấy mình trong danh sách nhận");
  /* đã nhập đủ ⇒ gửi */
  await p.evaluate(()=>sendReport("team",true)); await p.waitForTimeout(3500);
  console.log("Lần 2 đã gọi:", CALLS.filter(x=>/dayGaps|weeklyReport/.test(x)), "· hộp còn mở:", await p.evaluate(()=>!!document.getElementById("v408-dg")));
  /* v41.4 — hạn đã dời (Revised) + kỳ báo cáo trọn tuần */
  const rw=await p.evaluate(()=>{ S.rpFrom="2026-12-21"; S.rpTo="2026-12-27"; const pic=S.user.pic, k=S.other; S.other={keys:[{no:"31",keyTask:"Others 11/2026",type:"Sales",pic,subs:[{no:"31.5",subTask:"Dời hạn",pic,start:"2026-11-02",planned:"2026-11-30",revised:"2026-12-29",status:"In Progress",progress:90}]}]};
    const o=rpOtherPayload()[pic]; S.other=k; rpWeekSet("2026-12-24"); const w=S.rpFrom+">"+S.rpTo; renderReport(); return {c:o.cur.length,n:o.next.length,d:(((o.next[0]||{}).subs||[])[0]||{}).planned,w,ro:document.getElementById("rp-to").readOnly}; });
  ok(rw.c===1&&rw.n===1&&rw.d==="2026-12-29","việc đã dời hạn có trong tuần này + tuần sau"); ok(rw.w==="2026-12-21>2026-12-27"&&rw.ro,"kỳ báo cáo luôn thứ Hai → Chủ nhật");
  const ovf=await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2);
  console.log("Tràn ngang:",ovf,"· Lỗi JS:",errs.slice(0,6));
  ok(CALLS.includes("weeklyReport")&&!ovf&&!errs.length,"đủ thông tin ⇒ gửi được, không tràn ngang, không lỗi JS");
  await b.close(); process.exit(bad?1:0);
})();
