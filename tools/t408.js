/* Kiểm thử v40.8: gửi báo cáo tuần bị chặn khi còn ngày làm việc chưa có task (backend giả lập dayGaps).
   Chạy: NODE_PATH=$(npm root -g) node tools/t408.js [--mobile] [--team surgical] [--shots <thư mục>] */
const { chromium } = require("playwright"); const path=require("path");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"";
const TEAM=A.includes("--team")?A[A.indexOf("--team")+1]:"dental", PIC=TEAM==="surgical"?"Khang":"Phuong";
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900},deviceScaleFactor:SH?2:1});
  await ctx.addInitScript(()=>{ const T=new Date("2026-12-25T09:00:00+07:00").getTime(), D=Date; window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-window.__t0)])); } static now(){ return T+(D.now()-window.__t0); } }; window.__t0=D.now(); });
  const p=await ctx.newPage();
  const errs=[]; p.on("pageerror",e=>errs.push(e.message));
  await p.addInitScript(([pic,team])=>{ localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic:pic,email:"x@manimedicalhanoi.com",local:"x",level:"pic",admin:false}}));
    localStorage.setItem("mmh_auth_later","2026-12-25"); localStorage.setItem("mmh_team",team); sessionStorage.setItem("mmh_wm_seen","1"); }, [PIC,TEAM]);
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
  let GAPS={cur:["2026-12-22","2026-12-23"],next:["2026-12-29"]}; const CALLS=[];
  await p.route(/script\.google\.com/, async r=>{ const req=r.request(); const u=new URL(req.url()); let a=u.searchParams.get("action"), cb=u.searchParams.get("callback");
    let body={}; try{ body=JSON.parse(req.postData()||"{}"); }catch(_){ try{ body=Object.fromEntries(new URLSearchParams(req.postData()||"")); }catch(__){} }
    a=a||body.action; CALLS.push(a);
    let o={ok:true};
    if(a==="bundle") o={ok:true,picList:[{pic:PIC}],master:{pic:[PIC],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
    if(a==="visitFeed") o={ok:true,rows:[]};
    if(a==="weekly") o={ok:true,keyTasks:[]};
    if(a==="dayGaps"){ const n=GAPS.cur.length+GAPS.next.length; o={ok:true,on:true,pic:u.searchParams.get("pic"),cur:GAPS.cur,next:GAPS.next,n:n}; }
    if(a==="weeklyReport") o={ok:true,message:"Đã gửi báo cáo tuần",otherCount:0};
    r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(o)+");":JSON.stringify(o)}); });
  await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(7000);
  await p.evaluate(()=>{ S.rpKind="week"; S.rpFrom="2026-12-21"; S.rpTo="2026-12-27"; S._tbdOk=S.rpFrom+"|"+S.user.pic; S._tbdFin=S.rpFrom+"|"+S.user.pic; S.other=S.other||{keys:[]}; window.SELFMAIL&&(SELFMAIL.warm=function(){}); sendReport("team",true); });
  await p.waitForTimeout(2500);
  const m1=await p.evaluate(()=>{ const b=document.getElementById("v408-dg"); return b?b.innerText:"KHÔNG THẤY"; });
  console.log("Hộp cảnh báo:\n"+m1);
  console.log("Đã gọi:", CALLS.filter(x=>/dayGaps|weeklyReport/.test(x)));
  if(SH){ await p.screenshot({path:SH+"/408-gaps"+(MOB?"-m":"")+".png"}); }
  /* bấm Thêm task ngày đầu ⇒ hộp chọn loại việc của đúng ngày */
  await p.evaluate(()=>document.querySelector("#v408-dg button[data-d]").click()); await p.waitForTimeout(600);
  console.log("Thêm task mở:", await p.evaluate(()=>(document.getElementById("mTitle")||{}).textContent));
  if(SH) await p.screenshot({path:SH+"/408-add"+(MOB?"-m":"")+".png"});
  await p.evaluate(()=>closeModal()); await p.waitForTimeout(300);
  /* đã nhập đủ ⇒ Kiểm tra lại ⇒ gửi */
  GAPS={cur:[],next:[]};
  await p.evaluate(()=>sendReport("team",true)); await p.waitForTimeout(3500);
  console.log("Lần 2 đã gọi:", CALLS.filter(x=>/dayGaps|weeklyReport/.test(x)), "· hộp còn mở:", await p.evaluate(()=>!!document.getElementById("v408-dg")));
  const ovf=await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2);
  console.log("Tràn ngang:",ovf,"· Lỗi JS:",errs.slice(0,6));
  await b.close();
})();
