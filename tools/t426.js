/* Kiểm thử v42.6 — Mở mới: lịch sử chăm sóc tính mọi loại hoạt động (dữ liệu bịa, máy chủ giả lập).
   Chạy: NODE_PATH=$(npm root -g) node tools/t426.js [--mobile] [--shots <thư mục>] · thoát mã 1 nếu có mục hỏng. */
const { chromium } = require("playwright"); const path=require("path");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"";
let bad=0,n=0; const ok=(c,t,x)=>{ n++; if(!c) bad++; console.log((c?"✓ ":"✗ ")+t+(c||x===undefined?"":" → "+JSON.stringify(x).slice(0,500))); };
const PICS={surgical:"Khang",dental:"Phuong",eyeless:"Tuyen",thai:"Miew",thaid:"Yong"};
async function run(b, team, o){
  o=o||{}; const pic=o.pic||PICS[team], own=PICS[team];
  const R=(i,acc,ta,d,x)=>({_row:10+i,no:i,pic:own,account:acc+"/Hospital/Ho Chi Minh/South",accName:acc,accType:"Hospital",start:d,finish:d,status:"Completed",typeAction:ta,result:"Nội dung "+ta,plan:"p",...x});
  const ROWS=[R(1,"Khách A","Telephone","2026-12-10"),R(2,"Khách B","Email","2026-12-10"),R(3,"Khách C","Message","2026-12-10"),R(4,"Khách D","Visiting","2026-12-10"),R(5,"Khách E","Telephone","2026-12-22"),
    R(6,"Khách F","Telephone","2026-12-10",{status:"Cancel"}),R(7,"Khách G","Telephone","2026-12-10",{pic:"Người khác"}),R(8,"Khách H","Telephone","2026-12-01"),R(9,"Khách H","Visiting","2026-12-05"),R(10,"Khách H","Telephone","2026-12-09"),R(11,"Khách I","Email","2026-08-10")];
  const C=(id,acc,weekly,st)=>({id,type:"new_account",pic:own,account:acc,npp:"NPP thử",status:st||"Pending",orderDate:"2026-12-20",month:"202612",weekly,files:[],lines:[],checklist:{},canDecide:true});
  const NA=[C("N1","Khách A","Chưa có lượt nào trên báo cáo tuần"),C("N2","Khách G","Chưa có lượt nào trên báo cáo tuần"),C("N3","Khách A","Chưa có lượt nào trên báo cáo tuần","Approved"),C("N4","Khách D","1 lượt trên báo cáo tuần · gần nhất 2026-12-10")];
  const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900},deviceScaleFactor:SH?2:1});
  await ctx.addInitScript(()=>{ const T=new Date("2026-12-29T09:00:00+07:00").getTime(), D=Date, z=D.now(); window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-z)])); } static now(){ return T+(D.now()-z); } }; });
  await ctx.addInitScript(([pic,team,lvl])=>{ window.__HX_OFF=true; localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic,email:"x@manimedicalhanoi.com",level:lvl}})); localStorage.setItem("mmh_auth_later","2026-12-29"); localStorage.setItem("mmh_team",team); sessionStorage.setItem("mmh_wm_seen","1"); },[pic,team,o.level||"pic"]);
  const p=await ctx.newPage(), errs=[], F={hold:!!o.hold,fail:!!o.fail}; p.on("pageerror",e=>errs.push(e.message));
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
  await p.route(/script\.google\.com/,async r=>{ const u=new URL(r.request().url()),q=Object.fromEntries(u.searchParams); let bd={}; try{bd=JSON.parse(r.request().postData()||"{}")}catch(_){} const P={...bd,...q},a=P.action,cb=q.callback; let j={ok:true};
    if(a==="bundle") j={ok:true,picList:[{pic:own}],master:{pic:[own],fy:["FY68"],typeAction:["Visiting","Telephone","Email","Message"]},fyList:["FY68"],fyCurrent:"FY68"};
    if(a==="visitFeed"){ while(F.hold) await new Promise(z=>setTimeout(z,100)); j=F.fail?{ok:false,error:"lỗi thử"}:{ok:true,rows:ROWS.filter(x=>x.start>=P.from&&x.start<=P.to&&(!P.pic||x.pic===P.pic||x.pic==="Người khác"))}; }
    if(a==="naList") j={ok:true,na:1,rows:NA,cfg:{pics:[own],needOrder:team==="dental"},me:{pic,all:o.level==="hod"}};
    if(a==="weekly") j={ok:true,keyTasks:[]};
    try{ await r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(j)+");":JSON.stringify(j)}); }catch(_){} });
  await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(6000);
  await p.evaluate(()=>{ try{closeAllModals()}catch(_){} go("newacc"); }); await p.waitForTimeout(600);
  const box=()=>p.evaluate(()=>{ const e=document.getElementById("v426-care"); return [e?e.innerText:"", e?e.className:"", naMissing().filter(x=>/Lịch sử chăm sóc|Care history/.test(x)).join("|"), document.querySelectorAll("#naAccInfo #v426-care").length]; });
  return { p, ctx, errs, F, box, pick:async(acc,day)=>{ await p.evaluate(([a,d])=>{ if(!naWzOpen()) naForm(null); $("na_acc").value=a; S.na.wz.acc={name:a,code:"X",type:"Hospital",province:"HCM"}; $("na_date").value=d||"2026-12-20"; naAccInfo(); naChk(); },[acc,day]); await p.waitForTimeout(500); return box(); },
    shot:async f=>{ if(SH) await p.locator("#v426-care").scrollIntoViewIfNeeded().then(()=>p.screenshot({path:path.join(SH,"426-"+f+(MOB?"-m":"")+".png")})); } };
}
(async()=>{
  const b=await chromium.launch(), J=[];
  for(const team of ["surgical","dental","thaid"]) J.push((async()=>{
    const t=await run(b,team), th=team==="thaid", need=team!=="dental", tag=team+": "; let r;
    for(const [a,k] of [["Khách A","Telephone"],["Khách B","Email"],["Khách C","Message"],["Khách D","Visiting"]]){ r=await t.pick(a); ok(r[0].includes("("+k+" 1)")&&/\bok\b/.test(r[1])&&!r[2]&&r[3]===1,tag+k+" được tính",r); }
    r=await t.pick("Khách H"); ok(/Telephone 2, Visiting 1/.test(r[0]),tag+"đếm từng loại",r); await t.shot(team+"-dem");
    r=await t.pick("Khách I"); ok(/Email 1/.test(r[0])&&!r[2],tag+"hoạt động trước năm tài chính vẫn tính",r);
    r=await t.pick("Khách E"); ok(/22\/12\/2026/.test(r[0])&&/bad/.test(r[1])&&(need?!!r[2]:!r[2]),tag+"ghi sau ngày ghi nhận ⇒ nói rõ",r); await t.shot(team+"-sau-ngay");
    await t.p.fill("#na_date","2026-12-23"); await t.p.dispatchEvent("#na_date","change"); r=await t.box(); ok(/Telephone 1/.test(r[0])&&!r[2],tag+"đổi ngày ⇒ khung đổi theo",r);
    for(const a of ["Khách F","Khách G"]){ r=await t.pick(a); ok(/bad/.test(r[1])&&(need?!!r[2]:!r[2]),tag+a+" (huỷ / của người khác) không tính",r); }
    if(th) ok(!/[àáảãạăâđêôơưếệốộ]/i.test(r[0]+r[2]),tag+"tiếng Anh, không lẫn chữ Việt",r);
    ok(!t.errs.length,tag+"không lỗi trang",t.errs); ok(!(await t.p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2)),tag+"không tràn ngang"); await t.ctx.close(); })());
  J.push((async()=>{ const t=await run(b,"surgical",{hold:true}); let r=await t.pick("Khách A"); ok(/Đang đọc/.test(r[0])&&!/bad/.test(r[1]),"chưa tải xong ⇒ không báo thiếu",r); t.F.hold=false; await t.p.waitForTimeout(2500); r=await t.box(); ok(/Telephone 1/.test(r[0]),"tải xong ⇒ tự cập nhật",r); ok(!t.errs.length,"tải chậm: không lỗi trang",t.errs); await t.ctx.close(); })());
  J.push((async()=>{ const t=await run(b,"surgical",{fail:true}); await t.pick("Khách A"); await t.p.waitForTimeout(6000); let r=await t.box(); ok(/Chưa đọc được/.test(r[0]),"đọc lỗi ⇒ báo đúng, có nút Thử lại",r); t.F.fail=false; await t.p.evaluate(()=>V426.again()); await t.p.waitForTimeout(3000); r=await t.box(); ok(/Telephone 1/.test(r[0]),"Thử lại ⇒ có số",r); await t.ctx.close(); })());
  J.push((async()=>{ const t=await run(b,"surgical",{pic:"Tuyen",level:"hod"}); await t.p.waitForTimeout(1500); const c=await t.p.evaluate(()=>["N1","N2","N3","N4"].map(i=>naChecks(naGet(i))[0])); ok(c[0][0]&&/Telephone 1/.test(c[0][2]),"người duyệt: PIC ghi thêm sau khi lưu ⇒ lấy số mới",c[0]); ok(!c[1][0],"người duyệt: thật sự chưa có ⇒ vẫn báo thiếu",c[1]); ok(!c[2][0],"case đã duyệt giữ nguyên chữ đã lưu",c[2]); ok(c[3][0]&&/1 lượt/.test(c[3][2]),"chữ lưu theo mẫu cũ vẫn đọc được",c[3]); await t.p.evaluate(()=>naView("N1")); await t.p.waitForTimeout(500); if(SH) await t.p.screenshot({path:path.join(SH,"426-duyet"+(MOB?"-m":"")+".png")}); ok(!t.errs.length,"người duyệt: không lỗi trang",t.errs); await t.ctx.close(); })());
  await Promise.all(J); await b.close(); console.log((bad?"✗ "+bad+"/":"✓ ")+n+(bad?" mục hỏng":" mục đạt")); process.exit(bad?1:0);
})();
