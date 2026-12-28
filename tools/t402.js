/* Kiểm thử v40.2: nút Chưa cập nhật + Tổng hợp đi địa bàn ở trang KPI (backend giả lập).
   Chạy: NODE_PATH=$(npm root -g) node tools/t402.js [--mobile] [--pic Phuong] [--shots <thư mục>] */
const { chromium } = require("playwright"); const path=require("path");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"";
const PIC=A.includes("--pic")?A[A.indexOf("--pic")+1]:"Viet";
const LEAD=PIC==="Viet";
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900},deviceScaleFactor:SH?2:1});
  await ctx.addInitScript(()=>{ const T=new Date("2026-12-11T09:00:00+07:00").getTime(), D=Date; window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-window.__t0)])); } static now(){ return T+(D.now()-window.__t0); } }; window.__t0=D.now(); });
  const p=await ctx.newPage();
  const errs=[]; p.on("pageerror",e=>errs.push(e.message));
  await p.addInitScript(([pic,lead])=>{ window.__HX_OFF=true; /* v42.0: bài này thử màn hình cũ, không tự mở Trang Sales */ localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic:pic,email:"x@manimedicalhanoi.com",local:"x",level:lead?"lead":"pic",admin:false}}));
    localStorage.setItem("mmh_auth_later","2026-12-11"); localStorage.setItem("mmh_team","dental"); sessionStorage.setItem("mmh_wm_seen","1"); }, [PIC,LEAD]);
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent/,r=>r.fulfill({body:""}));
  const row=(no,pic,acc,ta,st,s,f)=>({_row:100+no,no:no,pic:pic,account:acc,typeAction:ta,status:st,start:s,finish:f||s,product:"Composite",province:"Ha Noi"});
  const W=[row(1,"Viet","PK Nha khoa An/Clinic/Ha Noi/North","Visiting","Not Started","2026-12-08"),row(2,"Viet","Đại lý Lumident/Dealer/Ha Noi/North","Visiting","In progress","2026-12-01","2026-12-05"),
    row(3,"Viet","PK Smile/Clinic/Ha Noi/North","Visiting","Completed","2026-12-09"),row(4,"Phuong","PK Sài Gòn/Clinic/HCM/South","Telephone","Not Started","2026-12-03"),
    row(5,"Viet","TBD/Clinic/Ha Noi/North","Visiting","Not Started","2026-12-02"),row(6,"Viet","PK Cũ/Clinic/Ha Noi/North","Visiting","Not Started","2026-08-20"),row(7,"Viet","PK Mai/Clinic/Ha Noi/North","Visiting","Not Started","2026-12-15")];
  const VB={ok:true,v:"1.1",team:"dental",me:PIC,boss:LEAD,items:[
    {at:"2026-12-11 08:40",kind:"tuần",from:"2026-11-30",to:"2026-12-06",pic:"Viet",toName:"Viet",cc:"Tuyen, Nguyen Ha",status:"Bản mẫu (chưa gửi email)",lead:"Tuần này Viet chủ yếu **trực hội nghị ĐH Y Dược (01–03/12)**: bán được composite và mũi 1559L.",
     stats:[["Lượt gặp","5","4 ở trường / viện"],["Đơn hàng","8 đơn","≈ 144 tr đ"],["Ngày đi địa bàn","4",""]],
     sections:[{title:"Hiệu quả gặp khách",blocks:[{sub:"Tích cực",tone:"ok"},{ul:["Nhiều khách quan tâm composite","[[warn|Giá cao]] ở 1 đại lý"]}]},{title:"Việc quản lý nên làm",blocks:[{table:{head:["Việc","Hạn"],rows:[["Gửi mẫu cho 3 phòng khám","15/12"]]}}]}],mine:PIC==="Viet"},
    {at:"2026-12-11 08:40",kind:"tuần",from:"2026-11-30",to:"2026-12-06",pic:"Phuong",toName:"Viet",cc:"Tuyen, Nguyen Ha",status:"Đã gửi email 06/12/2026 16:05",lead:"Phuong có **2 lượt gặp trực tiếp**, phần lớn tư vấn qua tin nhắn.",stats:[["Lượt gặp","2",""]],sections:[]},
    {at:"2026-12-11 08:40",kind:"tháng",from:"2026-11-01",to:"2026-11-30",pic:"Viet",toName:"Viet",cc:"Tuyen, Nguyen Ha",status:"Bản mẫu (chưa gửi email)",lead:"Viet gặp **38 lượt / 35 khách** trong 12 ngày.",stats:[["Lượt gặp","38",""]],sections:[]}].filter(x=>LEAD||x.pic===PIC)};
  await p.route(/script\.google\.com/, r=>{ const u=new URL(r.request().url()); const a=u.searchParams.get("action"), cb=u.searchParams.get("callback");
    let o={ok:true};
    if(a==="bundle") o={ok:true,picList:[{pic:"Viet"},{pic:"Vinh"},{pic:"Phuong"}],master:{pic:["Viet","Vinh","Phuong"],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
    if(a==="visitFeed") o={ok:true,rows:W.filter(w=>LEAD||w.pic===PIC)};
    if(a==="weekly") o={ok:true,keyTasks:[{no:"1",keyTask:"Báo cáo và kế hoạch T12.2026",pic:PIC,type:"Sales-Dental",subs:[{no:"1.1",subTask:"Báo cáo tháng 11",pic:PIC,status:"In Progress",start:"2026-12-01",planned:"2026-12-05",progress:0.3}]}]};
    if(a==="vbList") o=VB;
    r.fulfill({contentType:cb?"application/javascript":"application/json",body:cb?cb+"("+JSON.stringify(o)+");":JSON.stringify(o)}); });
  await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(7000);
  const st=await p.evaluate(()=>({n:V402.n(), list:V402.compute().map(x=>x.id+" "+x.pic+" "+x.d+" "+x.title), btn:!!document.getElementById("odBtn"), ban:!!document.getElementById("v402-ban")}));
  console.log("Việc chưa cập nhật:",JSON.stringify(st,null,1));
  if(SH) await p.screenshot({path:SH+"/402-ban"+(MOB?"-m":"")+".png"});
  await p.evaluate(()=>{ const b=document.getElementById("v402-ban"); if(b) b.remove(); V402.open(); }); await p.waitForTimeout(500);
  if(SH) await p.screenshot({path:SH+"/402-od"+(MOB?"-m":"")+".png"});
  await p.evaluate(()=>V402.go(V402.compute().filter(x=>x.k==="o")[0].id)); await p.waitForTimeout(500);
  console.log("Mở việc khác:", await p.evaluate(()=>(document.getElementById("mTitle")||{}).textContent));
  await p.evaluate(()=>{ try{ closeAllModals(); }catch(_){ closeModal(); } }); await p.waitForTimeout(400);
  console.log("Sau khi đóng:", await p.evaluate(()=>[...document.querySelectorAll("#ov.on,#ov2.on")].map(x=>x.id+":"+((x.querySelector("h2,h3,.mTitle,#mTitle,#mTitle2")||{}).textContent||""))));
  await p.evaluate(()=>{ location.hash="#vb"; }); await p.waitForTimeout(3500);
  console.log("Sau #vb:", await p.evaluate(()=>[...document.querySelectorAll("#ov.on,#ov2.on")].map(x=>x.id)), await p.evaluate(()=>S.tab));
  console.log("Khối tổng hợp:", await p.evaluate(()=>{ const b=document.getElementById("v402-vb"); return b?b.innerText.slice(0,300):"KHÔNG THẤY"; }));
  if(SH){ const el=await p.$("#v402-vb"); if(el) await el.screenshot({path:SH+"/402-vb"+(MOB?"-m":"")+".png"}); }
  const ovf=await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2);
  console.log("Tràn ngang:",ovf,"· Lỗi JS:",errs.slice(0,6));
  await b.close();
})();
