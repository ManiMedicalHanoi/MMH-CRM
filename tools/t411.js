/* Kiểm thử v41.1 — Nghỉ phép: nút trên lịch, form, thẻ lịch, hộp thiếu ngày ⇒ Nghỉ phép ⇒ gửi được báo cáo tuần (máy chủ giả lập có trạng thái).
   Chạy: NODE_PATH=$(npm root -g) node tools/t411.js [--mobile] [--team surgical|eyeless] [--shots <thư mục>] · thoát mã 1 nếu có mục hỏng. */
const { chromium } = require("playwright"); const path=require("path");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"";
const TEAM=A.includes("--team")?A[A.indexOf("--team")+1]:"dental", PIC=TEAM==="dental"?"Phuong":"Khang", MATE=TEAM==="dental"?"Vinh":"Viet Ha";
let bad=0,n=0; const ok=(c,t,x)=>{ n++; if(!c) bad++; console.log((c?"✓ ":"✗ ")+t+(c||x===undefined?"":" → "+JSON.stringify(x).slice(0,500))); };
const add=(d,k)=>{ const x=new Date(d+"T00:00:00Z"); x.setUTCDate(x.getUTCDate()+k); return x.toISOString().slice(0,10); };
const OFF=["2027-01-01"], SAT=["2026-12-05","2026-12-19","2027-01-09","2027-01-23"];
const isW=d=>{ const w=new Date(d+"T00:00:00Z").getUTCDay(); return w===0?false:w===6?SAT.includes(d):!OFF.includes(d); };
const days=(a,b)=>{ const o=[]; for(let d=a;d<=b;d=add(d,1)) o.push(d); return o; }, wd=(a,b)=>days(a,b).filter(isW);
async function run(b, o){
  const DB={ items:[{id:"NPM",pic:MATE,from:"2026-12-23",to:"2026-12-23",note:"Khám sức khoẻ"}], seq:0, rid:{}, busy:o.busy||0, task:new Set(o.task||[]) }, CALLS=[];
  const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900},deviceScaleFactor:SH?2:1});
  await ctx.addInitScript(()=>{ const T=new Date("2026-12-25T09:00:00+07:00").getTime(), D=Date; window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-window.__t0)])); } static now(){ return T+(D.now()-window.__t0); } }; window.__t0=D.now(); });
  const p=await ctx.newPage(), errs=[]; p.on("pageerror",e=>errs.push(e.message+" @ "+String(e.stack||"").split("\n")[1]));
  const who=o.pic||PIC, lvl=o.level||"pic";
  await p.addInitScript(([pic,team,lvl])=>{ window.__HX_OFF=true; /* v42.0: bài này thử màn hình cũ, không tự mở Trang Sales */ localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic:pic,email:"x@manimedicalhanoi.com",local:"x",level:lvl,admin:false}}));
    localStorage.setItem("mmh_auth_later","2026-12-25"); localStorage.setItem("mmh_team",team); sessionStorage.setItem("mmh_wm_seen","1"); }, [who,o.team||TEAM,lvl]);
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
  await p.route(/script\.google\.com/, async r=>{ const u=new URL(r.request().url()), q=Object.fromEntries(u.searchParams); let body={}; try{ body=JSON.parse(r.request().postData()||"{}"); }catch(_){}
    const P={...body,...q}, a=P.action, cb=q.callback; CALLS.push(P); let j={ok:true}; const boss=lvl!=="pic";
    if(a==="bundle") j={ok:true,picList:[{pic:who}],master:{pic:[PIC,MATE],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
    if(a==="visitFeed") j={ok:true,rows:[...DB.task].map((d,i)=>({_row:10+i,no:i+1,pic:PIC,account:"Nha khoa Thử "+(i+1)+"/Clinic/Ho Chi Minh",start:d,finish:d,status:"Completed",typeTask:"Visiting",typeAction:"Visiting",result:"Đã gặp bác sĩ",plan:"Giới thiệu sản phẩm"}))};
    if(a==="weekly") j={ok:true,keyTasks:[]};
    const out=x=>({...x,wd:wd(x.from,x.to)});
    if(a==="lvList") j=o.old?{ok:false,error:"Unknown action: lvList"}:{ok:true,boss,items:DB.items.filter(x=>boss||x.pic===who).map(out),work:wd("2026-11-13","2027-05-24"),workFrom:"2026-11-13",workTo:"2027-05-24"};
    if(a==="lvSave"||a==="lvDel"){
      if(DB.busy-->0) j={ok:false,code:"BUSY",error:"Hệ thống đang bận, thử lại sau vài giây."};
      else if(DB.rid[P.rid]) j=DB.rid[P.rid];
      else { if(a==="lvDel"){ DB.items=DB.items.filter(x=>x.id!==P.id); j={ok:true,id:P.id}; }
        else if(o.reject) j={ok:false,code:"OVERLAP",error:"đã có nghỉ phép trùng ngày"};
        else { let x=DB.items.find(x=>x.id===P.id); if(!x){ x={id:"NP"+(++DB.seq)}; DB.items.push(x); } Object.assign(x,{pic:P.forPic,from:P.from,to:P.to,note:P.note}); j={ok:true,item:out(x)}; }
        DB.rid[P.rid]=j; } }
    if(a==="dayGaps"){ const lv=new Set(DB.items.filter(x=>x.pic===P.pic).flatMap(x=>days(x.from,x.to))), g=(f,t)=>wd(f,t).filter(d=>!DB.task.has(d)&&!lv.has(d)); const c=g(P.from,P.to), m=g(add(P.from,7),add(P.to,7)); j={ok:true,on:true,cur:c,next:m,n:c.length+m.length}; }
    if(a==="weeklyReport") j={ok:true,message:"Đã gửi báo cáo tuần",otherCount:0};
    await new Promise(z=>setTimeout(z,a==="lvSave"?500:20));
    r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(j)+");":JSON.stringify(j)}); });
  await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(6500);
  await p.evaluate(()=>{ try{ closeAllModals(); }catch(_){} document.querySelectorAll("#v402-ban").forEach(e=>e.remove()); window.SELFMAIL&&(SELFMAIL.warm=function(){}); });
  return { p, ctx, DB, CALLS, errs, shot:async(f)=>{ if(SH) await p.screenshot({path:path.join(SH,"411-"+f+(MOB?"-m":"")+".png")}); },
    cal:async(view)=>{ await p.evaluate(v=>{ S.wkTab="cal"; go("weekly"); S.wkTab="cal"; CAL.view=v||"week"; CAL.ref=new Date(); renderCal(); },view); await p.waitForTimeout(700); },
    title:()=>p.evaluate(()=>document.getElementById("ov").classList.contains("on")?document.getElementById("mTitle").textContent:""), ovf:()=>p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2) };
}
(async()=>{
  const b=await chromium.launch(), gated=TEAM!=="eyeless";
  /* 6 kịch bản độc lập chạy song song (mỗi kịch bản 1 ngữ cảnh trình duyệt) */
  await Promise.all([ (async()=>{ let t=await run(b,{ task:["2026-12-21","2026-12-22","2026-12-23"], busy:1 }), p=t.p;
  /* ① lịch + form */
  await t.cal(); ok(await p.locator("#main [data-lv411]").count()===1,"Lịch có đúng 1 nút Nghỉ phép"); await t.shot("lich-truoc");
  await p.locator("#main [data-lv411]").click(); await p.waitForTimeout(500); ok(await t.title()==="Nghỉ phép","Bấm nút mở form Nghỉ phép",await t.title());
  ok(await p.locator("#lv-pic").count()===0,"Sales không có ô chọn người"); ok(!/Khám sức khoẻ/.test(await p.locator("#lv-list").innerText()),"Sales không thấy nghỉ phép của người khác");
  await p.fill("#lv-from","2026-12-26"); await p.dispatchEvent("#lv-from","change"); ok(/không có ngày làm việc/.test(await p.locator("#lv-sum").innerText()),"Chọn thứ Bảy nghỉ ⇒ báo không cần nhập",await p.locator("#lv-sum").innerText());
  await p.fill("#lv-from","2026-12-29"); await p.dispatchEvent("#lv-from","change"); ok(await p.inputValue("#lv-to")==="2026-12-29","Đổi ngày đầu ⇒ ngày cuối tự theo");
  await p.fill("#lv-to","2027-01-04"); await p.dispatchEvent("#lv-to","change"); await p.fill("#lv-note","Về quê"); const s=await p.locator("#lv-sum").innerText(); ok(/^4 ngày làm việc/.test(s)&&!/T6 01\/01/.test(s),"29/12 – 04/01 = 4 ngày làm việc (bỏ T7, CN, 01/01)",s);
  await t.shot("form"); await p.click("#lv-save"); await p.waitForTimeout(250);
  ok((await p.evaluate(()=>V411.view().length))===1 && await p.evaluate(()=>V411.pending())===1,"Hiện ngay khi chưa ghi xong"); await p.waitForTimeout(5500);
  ok(t.DB.items.length===2 && t.CALLS.filter(x=>x.action==="lvSave").length===2 && new Set(t.CALLS.filter(x=>x.action==="lvSave").map(x=>x.rid)).size===1,"Máy chủ bận ⇒ tự gửi lại cùng rid, ghi đúng 1 lần",t.DB.items); ok(await p.evaluate(()=>V411.pending())===0,"Hàng đợi rỗng sau khi ghi");
  /* ② thẻ trên lịch tuần sau, tháng, danh sách */
  await p.evaluate(()=>calNav(1)); await p.waitForTimeout(500); const cards=()=>p.evaluate(()=>[...document.querySelectorAll("#main .cal-card")].filter(e=>/NGHỈ PHÉP/i.test(e.textContent)).map(e=>e.innerText.replace(/\s+/g," ")));
  let c=await cards(); ok(c.length===3 && /Về quê/.test(c[0]) && /29\/12 → 4\/1/.test(c[0]),"Lịch tuần sau có 3 thẻ (29, 30, 31/12)",c); ok(!(await p.evaluate(()=>[...document.querySelectorAll("#main .cal-card")].some(e=>/undefined|NaN/.test(e.textContent)))),"Thẻ không có chữ lỗi"); await t.shot("lich-tuan");
  const sm=await p.evaluate(()=>{ const r=calSummary(calItems()); return r.html.replace(/<[^>]+>/g," ").replace(/\s+/g," "); }); ok(/Nghỉ phép 3 ngày làm việc/.test(sm) && /Việc khác 0/.test(sm),"Thống kê: 3 ngày nghỉ, không cộng vào Việc khác",sm);
  if(!MOB){ await p.evaluate(()=>calView("month")); await p.waitForTimeout(400); ok(await p.evaluate(()=>[...document.querySelectorAll("#main .cal-ev")].filter(e=>/Về quê/.test(e.textContent)).length)>=3,"Lịch tháng có nghỉ phép"); await t.shot("lich-thang"); }
  await p.evaluate(()=>{ calView("list"); }); await p.waitForTimeout(400); ok(await p.evaluate(()=>/Về quê/.test(document.getElementById("main").textContent)),"Dạng danh sách có nghỉ phép"); await p.evaluate(()=>calView("week"));
  /* ③ sửa + trùng ngày */
  await p.evaluate(()=>{ [...document.querySelectorAll("#main .cal-card")].find(e=>/Về quê/.test(e.textContent)).click(); }); await p.waitForTimeout(500); ok(await t.title()==="Sửa nghỉ phép" && await p.inputValue("#lv-from")==="2026-12-29","Bấm thẻ ⇒ sửa đúng đợt nghỉ",await t.title());
  await p.fill("#lv-to","2026-12-30"); await p.dispatchEvent("#lv-to","change"); await p.click("#lv-save"); await p.waitForTimeout(1200); ok(t.DB.items.some(x=>x.pic===PIC&&x.to==="2026-12-30")&&t.DB.items.length===2,"Sửa ghi đúng, không thêm đợt mới",t.DB.items);
  await p.evaluate(()=>V411.open({from:"2026-12-30"})); await p.waitForTimeout(400); ok(/trùng ngày/.test(await p.locator("#lv-sum").innerText()),"Trùng ngày ⇒ báo ngay trên form"); await p.evaluate(()=>closeModal());
  /* ④ gửi báo cáo tuần: thiếu 24, 25, 28, 31 ⇒ đánh nghỉ phép ngay trong hộp */
  if(gated){
    await p.evaluate(()=>{ S.rpKind="week"; S.rpFrom="2026-12-21"; S.rpTo="2026-12-27"; S._tbdFin=S.rpFrom+"|"+S.user.pic; S.other=S.other||{keys:[]}; sendReport("team",true); }); await p.waitForTimeout(2500);
    ok(await p.locator("#v408-dg button[data-lv]").count()===4,"Hộp thiếu ngày: 4 ngày, mỗi ngày có nút Nghỉ phép",await p.locator("#v408-dg").innerText().catch(()=>"")); await t.shot("thieu-ngay");
    await p.locator('#v408-dg button[data-lv="2026-12-24"]').click(); await p.waitForTimeout(500); ok(await p.inputValue("#lv-from")==="2026-12-24","Mở form đúng ngày trống"); await p.fill("#lv-to","2026-12-25"); await p.dispatchEvent("#lv-to","change"); await p.click("#lv-save"); await p.waitForTimeout(3500);
    ok(await p.locator("#v408-dg button[data-lv]").count()===2 && !t.CALLS.some(x=>x.action==="weeklyReport"),"Lưu xong tự kiểm lại: còn 2 ngày, chưa gửi",await p.locator("#v408-dg").innerText().catch(()=>""));
    t.DB.task.add("2026-12-28"); await p.locator('#v408-dg button[data-lv="2026-12-31"]').click(); await p.waitForTimeout(500); await p.click("#lv-save"); await p.waitForTimeout(3500);
    ok(await p.locator("#v408-go").count()===1 && !t.CALLS.some(x=>x.action==="weeklyReport"),"Đủ ngày ⇒ hỏi gửi, chưa tự gửi"); await t.shot("du-ngay");
    await p.evaluate(()=>{ S._tbdOk=S.rpFrom+"|"+S.user.pic; }); await p.click("#v408-go"); await p.waitForTimeout(2500); ok(t.CALLS.filter(x=>x.action==="weeklyReport").length===1,"Bấm Gửi báo cáo tuần ⇒ gửi đúng 1 lần");
  }
  /* ⑤ trang Gửi báo cáo */
  await p.evaluate(()=>{ try{ closeAllModals(); }catch(_){} S.rpKind="week"; S.rpFrom="2026-12-21"; S.rpTo="2026-12-27"; S.rpPreview=1; go("report"); renderReport(); }); await p.waitForTimeout(900);
  const rp=await p.evaluate(()=>document.getElementById("main").innerText); ok(/Nghỉ phép[\s\S]*T3 29\/12 – T4 30\/12/.test(rp),"Trang Gửi báo cáo có mục Nghỉ phép",rp.slice(0,300)); await t.shot("bao-cao");
  /* ⑥ bỏ nghỉ phép */
  await p.evaluate(()=>V411.open()); await p.waitForTimeout(400); const k0=t.DB.items.length; await p.locator('#lv-list button[data-lv="del"]').first().click(); ok(t.DB.items.length===k0 && /Bấm lần nữa/.test(await p.locator("#lv-list").innerText()),"Bỏ: phải bấm lần nữa"); await p.locator('#lv-list button[data-lv="del"]').first().click(); await p.waitForTimeout(900); ok(t.DB.items.length===k0-1,"Bấm lần 2 ⇒ bỏ"); await p.evaluate(()=>closeModal());
  /* ⑦ hộp Thêm việc, Ghi nhanh, menu Thêm */
  await p.evaluate(()=>calAdd("2027-01-11")); await p.waitForTimeout(300); await t.shot("them-viec"); await p.locator("#mBody [data-lv411p]").click(); await p.waitForTimeout(400); ok(await p.inputValue("#lv-from")==="2027-01-11","Thêm việc ▸ Nghỉ phép lấy đúng ngày"); await p.evaluate(()=>closeModal());
  await p.evaluate(()=>pickTaskKind()); await p.waitForTimeout(300); ok(await p.locator("#mBody [data-lv411p]").count()===1,"Ghi nhanh có Nghỉ phép"); await p.evaluate(()=>closeModal());
  if(MOB){ await p.evaluate(()=>V30.more()); await p.waitForTimeout(300); ok(await p.locator("#v30-more [data-lv411]").count()===1,"Thêm ▸ Nghỉ phép"); await t.shot("menu"); await p.locator("#v30-more [data-lv411]").click(); await p.waitForTimeout(400); ok(await t.title()==="Nghỉ phép","Menu Thêm mở form"); await p.evaluate(()=>closeModal()); await p.evaluate(()=>V31.today()); await p.waitForTimeout(300); ok(await p.evaluate(()=>document.getElementById("v31-today").classList.contains("show")),"Bảng Hôm nay mở được"); }
  ok(!(await t.ovf()),"Không tràn ngang"); ok(!t.errs.length,"Không lỗi JavaScript",t.errs); await t.ctx.close(); })(),
  /* ⑧ nghỉ cả tuần sau ⇒ không hỏi TBD */
  (async()=>{ if(!gated) return; const t=await run(b,{ task:["2026-12-21","2026-12-22","2026-12-23","2026-12-24","2026-12-25"] }), p=t.p; t.DB.items.push({id:"X1",pic:PIC,from:"2026-12-28",to:"2026-12-31",note:""}); await p.evaluate(()=>V411.load(true)); await p.waitForTimeout(500);
    await p.evaluate(()=>{ S.rpKind="week"; S.rpFrom="2026-12-21"; S.rpTo="2026-12-27"; S._tbdFin=S.rpFrom+"|"+S.user.pic; S.other=S.other||{keys:[]}; sendReport("team",true); }); await p.waitForTimeout(3500);
    ok(t.CALLS.filter(x=>x.action==="weeklyReport").length===1 && await t.title()==="","Nghỉ cả tuần sau ⇒ gửi thẳng, không bắt chọn TBD",await t.title()); await t.ctx.close(); })(),
  /* ⑨ quản lý nhập thay; máy chủ từ chối ⇒ gỡ khỏi lịch; máy chủ cũ không làm hỏng lịch */
  (async()=>{ const t=await run(b,{ pic:"Tuyen", level:"hod" }), p=t.p; await t.cal(); await p.evaluate(()=>V411.open()); await p.waitForTimeout(600); ok(await p.locator("#lv-pic").count()===1 && await p.inputValue("#lv-pic")==="","Quản lý phải chọn người nghỉ"); await p.click("#lv-save"); ok(!t.CALLS.some(x=>x.action==="lvSave"),"Chưa chọn người ⇒ không ghi");
  await p.selectOption("#lv-pic",MATE); await p.fill("#lv-from","2027-01-11"); await p.dispatchEvent("#lv-from","change"); await t.shot("quan-ly"); await p.click("#lv-save"); await p.waitForTimeout(1200); ok(t.DB.items.some(x=>x.pic===MATE&&x.from==="2027-01-11"),"Quản lý nhập thay ghi đúng người",t.DB.items); ok((await p.evaluate(()=>{ CAL.pics=[]; renderCal(); return document.getElementById("main").textContent; })).includes("Khám sức khoẻ"),"Quản lý thấy nghỉ phép cả nhóm trên lịch"); ok(!t.errs.length,"Không lỗi JavaScript (quản lý)",t.errs); await t.ctx.close(); })(),
  (async()=>{ const t=await run(b,{ reject:1 }), p=t.p; await t.cal(); await p.evaluate(()=>V411.open({from:"2027-01-12"})); await p.waitForTimeout(400); await p.click("#lv-save"); await p.waitForTimeout(1500); ok(await p.evaluate(()=>V411.view().length===0&&V411.pending()===0),"Máy chủ từ chối ⇒ gỡ khỏi lịch + báo lý do"); await t.ctx.close(); })(),
  (async()=>{ const t=await run(b,{ old:1 }); await t.cal(); ok(await t.p.locator("#main .cal-week, #main .cal-wc").count()>0 && !t.errs.length,"Máy chủ chưa có lệnh mới ⇒ lịch vẫn chạy",t.errs); await t.ctx.close(); })(),
  (async()=>{ const t=await run(b,{ pic:"Yong", team:"thaid" }); await t.cal(); ok(await t.p.locator("[data-lv411]").count()===0 && !t.CALLS.some(x=>/^lv/.test(x.action)),"Nhóm Thái: không có nút, không gọi máy chủ"); await t.ctx.close(); })() ]);
  console.log(bad?"HỎNG "+bad+"/"+n:"Đạt "+n+"/"+n); await b.close(); process.exit(bad?1:0);
})();
