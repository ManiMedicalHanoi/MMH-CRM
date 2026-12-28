/* Kiểm thử v41.8 — chia địa bàn Surgical miền Bắc Viet Ha / Thang từ 04/01/2027 (wmap/terr.js): trước ngày đó vẫn chung khách; từ ngày đó mỗi người khách riêng;
   máy chủ chưa kịp đổi cột PIC ⇒ tạm chung; nhà phân phối Hùng Vĩ / MHI vẫn chung; Khang chọn được khách Đà Nẵng cho Manipler.
   Chạy: NODE_PATH=$(npm root -g) node tools/t418.js · thoát mã 1 nếu có mục hỏng. Dữ liệu giả. */
const { chromium } = require("playwright"); const path=require("path");
let bad=0; const ok=(c,t,x)=>{ if(!c) bad++; console.log((c?"✓ ":"✗ ")+t+(c||x===undefined?"":" → "+JSON.stringify(x).slice(0,400))); };
const KH=doi=>[["A1","Bệnh viện Thử Thanh Hóa","Thanh Hóa","Viet Ha"],["A2","Bệnh viện Thử Hải Phòng","Hải Phòng",doi?"Thang":"Viet Ha"],["A3","Bệnh viện Thử Đà Nẵng","Đà Nẵng",doi?"Thang":"Viet Ha"],["A4","Bệnh viện Thử Cần Thơ","Cần Thơ","Khang"]]
  .map(r=>({code:r[0],name:r[1],type:"Hospital",province:r[2],area:"North",pic:r[3]}));
async function mo(b,pic,ngay,doi){
  const ctx=await b.newContext({viewport:{width:1440,height:900},serviceWorkers:"block"}), p=await ctx.newPage(), errs=[]; p.on("pageerror",e=>errs.push(e.message));
  await p.clock.setFixedTime(new Date(ngay+"T09:00:00+07:00"));
  await p.addInitScript(([pic,t])=>{ window.__HX_OFF=true; /* v42.0: bài này thử màn hình cũ, không tự mở Trang Sales */ localStorage.setItem("mmh_tk",JSON.stringify({tk:"a.b.c.d",exp:t+864e7,user:{pic,email:"x@manimedicalhanoi.com",level:"pic"}})); localStorage.setItem("mmh_dental_pic",pic);
    localStorage.setItem("mmh_team","surgical"); sessionStorage.setItem("mmh_wm_seen","1"); },[pic,+new Date(ngay)]);
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
  await p.route(/script\.google\.com/, async r=>{ const u=new URL(r.request().url()), q=Object.fromEntries(u.searchParams); let B={}; try{ B=JSON.parse(r.request().postData()||"{}"); }catch(_){}
    const P={...B,...q}, a=P.action, cb=q.callback; let j={ok:true}, PL=["Viet Ha","Khang","Thang"];
    if(a==="bundle") j={ok:true,picList:PL.map(x=>({pic:x})),master:{pic:PL,fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68",ver:"1",vers:{_all:"1"}};
    if(a==="version") j={ok:true,ver:"1",vers:{_all:"1"}}; if(a==="customerIndex") j={ok:true,rows:KH(doi)}; if(a==="visitFeed") j={ok:true,rows:[]}; if(a==="weekly") j={ok:true,keyTasks:[]};
    if(a==="rhAuthMe") j={ok:true,user:{pic,level:"pic"}};
    r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(j)+");":JSON.stringify(j)}); });
  await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(3500);
  const o=await p.evaluate(async pic=>{ await loadCustomerIndex(true); let ch=[]; const _c=window.combo; window.combo=combo=(id,f)=>{ ch=f().map(x=>x.raw.code+(/chung|Manipler|Shared/i.test(x.meta)?"*":"")); }; accountCombo("x","y"); window.combo=combo=_c;
    return { me:S.user.pic, team:curTeamKey(), kh:myCust().map(c=>c.code).join(), chon:ch.sort().join(), dv:myTerritories().map(c=>c.code).sort().join(), npp:mtNppsOfPic(pic).join(), own:nppOwns("Viet Ha",pic), lb:terrLb_(pic) }; },pic);
  o.errs=errs; await ctx.close(); return o;
}
(async()=>{
  const b=await chromium.launch(), J=await Promise.all([["Thang","2026-12-28",0],["Viet Ha","2026-12-28",0],["Khang","2026-12-28",0],["Thang","2027-01-04",0],["Thang","2027-01-04",1],["Viet Ha","2027-01-04",1],["Khang","2027-01-04",1]].map(a=>mo(b,...a)));
  const [t0,v0,k0,tc,t1,v1,k1]=J;
  ok(t0.me==="Thang"&&t0.team==="surgical","Đăng nhập đúng người, đúng nhóm",t0);
  ok(t0.kh==="A1,A2,A3"&&/A1\*,A2\*,A3\*/.test(t0.chon),"28/12/2026: Thang thấy và chọn được khách của Viet Ha",t0); ok(v0.kh==="A1,A2,A3","28/12/2026: Viet Ha giữ cả miền Bắc",v0);
  ok(k0.chon==="A3*,A4","Khang chọn được khách Đà Nẵng cho Manipler",k0);
  ok(tc.kh==="A1,A2,A3","04/01/2027, máy chủ chưa đổi cột PIC: tạm vẫn thấy chung",tc);
  ok(t1.kh==="A2,A3"&&t1.chon==="A2,A3"&&t1.dv==="A2,A3","04/01/2027: Thang chỉ còn khách của Thang",t1); ok(v1.kh==="A1"&&v1.chon==="A1","04/01/2027: Viet Ha chỉ còn khách của Viet Ha",v1);
  ok(k1.kh==="A4"&&k1.chon==="A3*,A4","04/01/2027: Khang vẫn chọn được khách Đà Nẵng cho Manipler",k1);
  ok(t1.own&&t1.npp===v1.npp&&t1.npp,"Nhà phân phối miền Bắc vẫn chung cho hai người",[t1.npp,v1.npp]); ok(t0.lb!==t1.lb&&/Huế/.test(t1.lb)&&/Thanh Hóa/.test(v1.lb),"Nhãn địa bàn đổi theo ngày",[t0.lb,t1.lb,v1.lb]);
  ok(J.every(x=>!x.errs.length),"Không lỗi JavaScript",J.map(x=>x.errs)); await b.close(); console.log(bad?"SAI "+bad:"ĐẠT"); process.exit(bad?1:0);
})().catch(e=>{ console.log("✗ "+e.message.slice(0,400)); process.exit(1); });
