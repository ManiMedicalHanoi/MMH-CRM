/* Kiểm thử v42.0: Trang Sales (hom/) với máy chủ giả lập, dữ liệu bịa.
   Chạy: NODE_PATH=$(npm root -g) node tools/t420.js [--mobile] [--w 360] [--case sales|sua|khac] [--shots <thư mục>]
   --case sales: xem, thao tác, hướng dẫn · sua: nhập liệu và quy tắc ngày, ảnh · khac: nhóm và vai không tự mở. Không ghi --case ⇒ chạy cả ba. */
const { chromium } = require("playwright"), path=require("path"), fs=require("fs"), http=require("http");
const A=process.argv.slice(2), arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d, MOB=A.includes("--mobile"), W0=+arg("--w",390), SH=arg("--shots",""), CASE=arg("--case","");
const ROOT=path.resolve(__dirname,".."), MIME={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml"};
const srv=http.createServer((q,r)=>{ const f=path.join(ROOT,decodeURIComponent(q.url.split("?")[0])); if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200,{"content-type":MIME[path.extname(f)]||"application/octet-stream"}); fs.createReadStream(f).pipe(r); });
let ok=0, bad=0; const T=(c,t,x)=>{ c?ok++:bad++; console.log((c?"✓ ":"✗ ")+t+(c||x===undefined?"":" · "+JSON.stringify(x).slice(0,400))); };
const MON=["202609","202610","202611","202612","202701","202702","202703","202704","202705","202706","202707","202708"], TODAY="2026-12-28";
const add=n=>new Date(Date.parse(TODAY)+n*864e5).toISOString().slice(0,10);
/* dữ liệu bịa */
function data(team){
  const N=team==="dental"?[["Nha khoa Mẫu Một","Clinic"],["Nha khoa Mẫu Hai","Clinic"],["Nha khoa Mẫu Ba","Clinic"],["Đại lý Mẫu Bốn","Dealer"],["Bệnh viện Mẫu Năm","Hospital"],["Nha khoa Mẫu Sáu","Clinic"],["Nha khoa Mẫu Bảy","Clinic"],["Trường Mẫu Tám","University"]]
    :[["Bệnh viện Mắt Mẫu Một","Hospital"],["Bệnh viện Mẫu Hai","Hospital"],["Phòng khám Mắt Mẫu Ba","Clinic"],["Bệnh viện Mẫu Bốn","Hospital"],["Bệnh viện Mẫu Năm","Hospital"],["Bệnh viện Mẫu Sáu","Hospital"],["Bệnh viện Mẫu Bảy","Hospital"],["Bệnh viện Mẫu Tám","Hospital"]];
  const me=team==="dental"?"Vinh":"Khang", ot=team==="dental"?"Phuong":"Viet Ha", pv=team==="dental"?["Da Nang","Hue"]:["Ho Chi Minh","Can Tho"], ar=team==="dental"?"Central":"South";
  const C=N.map((x,i)=>({_row:10+i,code:"KH"+(100+i),name:x[0],type:x[1],address:"",province:pv[i%2],area:ar,pic:i===6?ot:me,fy:"FY68",openDate:"2026-09-0"+(i+1),nCbc:1,nOrder:0,note:""}));
  const acc=i=>[C[i].name,C[i].type,C[i].province,C[i].area].join("/");
  const v=(r,i,d,st,o)=>({_row:r,no:r,fy:"FY68",month:d.slice(0,4)+d.slice(5,7),start:d,finish:d,pic:me,account:acc(i),accName:C[i].name,accType:C[i].type,accProv:C[i].province,type:C[i].type,province:C[i].province,area:ar,product:team==="dental"?"Composite":"Ophthalmic Knife",typeTask:"Visit",typeAction:"Visiting",process:"Follow up",plan:"Kế hoạch mẫu "+r,result:"",status:st,feedback:"",nextAction:"",stopReason:"",photo:"",photos:[],gps:"",...(o||{})});
  const R="Người gặp: Bác sĩ Mẫu - Trưởng khoa\n1. Actions Taken: Giới thiệu sản phẩm mẫu\n2. Current Situation: Đang dùng thử\n3. Customer Feedback: Tốt\n4. Opportunities / Next Steps: Hẹn gặp lại";
  const W=[v(201,0,TODAY,"Not Started"),v(202,1,TODAY,"Not Started"),v(203,2,add(1),"Not Started"),v(204,3,add(-3),"Completed",{result:R,feedback:"Positive",nextAction:"Hẹn gặp lại",photo:"https://drive.google.com/open?id=1MAUMAUMAUMAUMAUMAUMAUMAU"}),
    v(205,0,add(-10),"Completed",{result:R,feedback:"Positive",nextAction:"Gọi lại",photo:"https://drive.google.com/open?id=1MAUMAUMAUMAUMAUMAUMAUMA2"}),v(206,4,add(-12),"Not Started")];
  const O=[1,2].map(i=>({_row:300+i,code:C[i].code,cbcCode:"",channel:"",fy:"FY68",month:"202612",day:"2026-12-10",orderNo:"No."+i,type:C[i].type,name:C[i].name,address:"",province:C[i].province,area:ar,contact:"Bác sĩ Mẫu",jobTitle:"",phone:"",pic:me,detail:"",ptype:team==="dental"?"Composite":"Ophthalmic Knife",qty:10,price:100000,amount:1000000,partner:"",partnerType:"",note:"",otype:"3",tender:"",tenderMon:"",docs:"x",appr:"Đã duyệt",apprBy:"",apprAt:"",apprNote:""}));
  const k=(code,key,name,unit,w,agg,t,a)=>({row:9,key,code,pic:me,name,unit,w,agg,tFY:t*12,t:MON.map(()=>t),a:MON.map((_,i)=>i<4?a:"")});
  const kpi={ok:true,fy:"FY68",months:MON,groups:[],settings:{},pics:[{pic:me,role:"",total:null,rows:team==="dental"?[k("C3-02","visit_dealer","Number of Visits to Dealers","Times",.3,"Sum",10,8),k("C3-05","visit_other","Number of Visits to others","Times",.3,"Sum",10,12),k("C1-02","newacct_dealer","New accounts","Accounts",.4,"Sum",1,1)]:[k("C3-05","visit","Number of Visits","Times",.6,"Sum",20,18),k("C1-05","newacct","New accounts","Accounts",.4,"Sum",1,1)]}]};
  const cols="id name prov pic spec grp st pr need other end left holder winner fu rev type last lastB qLast qAct qMani q12 dur bid win lose open pend sig brands up brA qA qAM aEst aEnd nA opp needV ty".split(" "), G=team==="dental"?["Composite (MMG)","Trâm nội nha cầm tay"]:["Dao nhãn khoa","Chỉ khâu nhãn khoa"];
  const mk={ok:true,at:TODAY,cols,rows:[3,4,5].map((i,n)=>{ const o={id:"x"+i,name:C[i].name,prov:C[i].province==="Ho Chi Minh"?"TP. Hồ Chí Minh":C[i].province==="Can Tho"?"Cần Thơ":C[i].province==="Hue"?"Huế":"Đà Nẵng",pic:me,spec:team==="dental"?"Nha khoa":"Nhãn khoa",grp:G[n%2],st:"C",pr:"P1",need:1000,other:600,end:add(60),left:2,holder:"Hãng mẫu",qAct:1000,qMani:400,q12:1000,dur:12,up:100000,needV:6000,rev:3000}; return cols.map(c=>o[c]??""); })};
  return {me,ot,C,W,O,kpi,mk,acc};
}
async function open(b,o){
  const team=o.team||"dental", D=data(team==="surgical"?"surgical":"dental"), pic=o.pic||D.me, mob=o.mob??MOB;
  const ctx=await b.newContext({viewport:mob?{width:W0,height:800}:{width:1440,height:900},isMobile:mob,hasTouch:mob,deviceScaleFactor:SH?2:1,locale:"vi-VN",timezoneId:"Asia/Ho_Chi_Minh",serviceWorkers:"block"}), p=await ctx.newPage();
  p.errs=[]; p.w=[]; p.on("pageerror",e=>p.errs.push(e.message)); p.on("dialog",d=>d.accept().catch(()=>{}));
  const now=TODAY+"T10:00:00+07:00"; await p.clock.install({time:new Date(now)}); await p.clock.resume();
  await p.addInitScript(([pic,team,lv,t])=>{ if(sessionStorage.__i) return; sessionStorage.__i=1; localStorage.setItem("mmh_tk",JSON.stringify({tk:"a.b.c",exp:t+864e8,user:{pic,email:"x@manimedicalhanoi.com",level:lv,admin:false}})); localStorage.setItem("mmh_dental_pic",pic); localStorage.setItem("mmh_team",team); localStorage.setItem("mmh_auth_later","2026-12-28"); localStorage.setItem("mmh_hx_3d","0"); },[pic,team,o.lv||"pic",+new Date(now)]);
  await p.route(/^https?:\/\/(?!localhost)/,r=>/script\.google/.test(r.request().url())?r.fallback():r.fulfill({status:404,body:""}));
  const vers={_all:"1",weekly:"1",cbc:"1",order:"1",customer:"1",master:"1",kpi:"1",monthly:"1",present:"1",adp:"1",pcode:"1"}, ci=["_row","code","name","type","province","area","pic","fy","openDate","nCbc","nOrder","note"]; let nr=900;
  await p.route(/script\.google\.com/,r=>{ const q=Object.fromEntries(new URL(r.request().url()).searchParams); let B={}; try{ B=JSON.parse(r.request().postData()||"{}"); }catch(_){ B=Object.fromEntries(new URLSearchParams(r.request().postData()||"")); } const P={...B,...q}, a=P.action, cb=q.callback, L={weekly:D.W,order:D.O}; let j={ok:true};
    if(a==="bundle") j={ok:true,picList:[D.me,D.ot].map(x=>({pic:x})),master:{pic:[D.me,D.ot],fy:["FY68"],status:["Not Started","In progress","Completed","Cancel","Stop"],typeAction:["Visiting","Telephone","Message"],typeTask:["Visit"],process:["Follow up"],feedback:["Positive","Neutral","Negative"],product:["Composite","Ophthalmic Knife"],accountType:["Clinic","Dealer","Hospital"],province:["Da Nang","Hue","Ho Chi Minh","Can Tho"],area:["Central","South"]},fyList:["FY68"],fyCurrent:"FY68",cidxCols:ci,cidx:D.C.map(c=>ci.map(k=>c[k])),kpi:D.kpi,stats:{},ver:"1",vers,nppByPic:{}};
    else if(a==="version") j={ok:true,ver:"1",vers}; else if(a==="customerIndex") j={ok:true,rows:D.C};
    else if(a==="visitFeed") j={ok:true,rows:D.W.filter(w=>!P.pic||w.pic===P.pic)};
    else if(a==="list"){ const R=(L[P.tab]||[]).filter(x=>!P.pic||x.pic===P.pic); j={ok:true,tab:P.tab,total:R.length,rows:R}; }
    else if(a==="kpi") j=D.kpi; else if(a==="wMkFac") j=D.mk; else if(a==="weekly") j={ok:true,keyTasks:[]};
    else if(/^(orderPending|naList|tfTrips|lvList|fuList|fuFcList)$/.test(a)) j={ok:true,groups:[],rows:[],trips:[],items:[],cols:[]};
    else if(/^rhAuth/.test(a)) j={ok:true,user:{pic,level:o.lv||"pic"}};
    else if(/^(saveWeekly|uploadPhoto|deleteRow|saveOrders)$/.test(a)){ let d=P.data; try{ if(typeof d==="string") d=JSON.parse(d); }catch(_){} p.w.push({a,P,d:d||{}}); j={ok:true,row:+P.row||++nr,photoUrl:"https://drive.google.com/file/d/1MAUMAUMAUMAUMAUMAUMAUMA3/view"}; }
    r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(j)+");":JSON.stringify(j)}).catch(()=>{}); });
  await p.goto("http://localhost:"+srv.address().port+"/index.html"); p.D=D; p.ctx=ctx;
  p.act=(a,k)=>p.evaluate(([a,k])=>HX.act(a,k),[a,k]); p.wait=ms=>p.waitForTimeout(ms);
  p.st=()=>p.evaluate(()=>({open:HX.state().open,sheet:HX.state().sheet,v:HX.state().U.v,day:HX.state().U.day,drw:document.getElementById("drw").classList.contains("on"),ov:document.getElementById("ov").classList.contains("on")}));
  p.wide=()=>p.evaluate(()=>{ const m=HX.el("#main"); return m.scrollWidth-m.clientWidth; });
  p.shut=()=>p.evaluate(()=>{ try{ closeModal(); }catch(_){} try{ closeDrw(true); }catch(_){} HX.act("close"); });
  p.pop=()=>p.evaluate(()=>{ ["UPD","DL"].forEach(k=>{ try{ window[k].close(); }catch(_){} }); const st=document.createElement("style"); st.textContent="#dl,#upd,#kpn{display:none!important}"; document.head.appendChild(st); const k=document.getElementById("kpn"); k&&k.classList.remove("show"); });
  p.shot=async n=>{ if(SH) await p.screenshot({path:SH+"/420-"+n+(mob?"-m":"")+".png"}); };
  return p;
}
const ready=p=>p.waitForFunction(()=>window.HX&&HX.state().open&&HX.state().M&&HX.state().M.C.length&&HX.state().M.DAY.size,null,{timeout:20000});
const C={
  async sales(b){ const p=await open(b,{}); await ready(p); await p.wait(2500); await p.pop(); let s=await p.st(); T(s.open&&s.v==="today","Sales đăng nhập: tự mở Trang Sales",s);
    const m=await p.evaluate(()=>{ const M=HX.state().M, d=HX.state().U.day, q=(M.DAY.get(d)||[]); return {n:q.length,v:M.C.filter(c=>c.mine).length,pic:HX.el("#main").textContent.includes("Mẫu Một")}; }); T(m.n===2&&m.pic,"Hôm nay có đúng 2 khách đã lên lịch",m);
    T(await p.wide()<=0,"Hôm nay không tràn ngang"); T(await p.evaluate(()=>[...HX.el("#main").querySelectorAll(".seg")].filter(e=>e.offsetWidth).length)===1,"Nút Ngày / Tuần chỉ hiện một lần"); await p.shot("today");
    for(const [v,t] of [["key","Ưu tiên"],["cust","Khách hàng"],["res","KPI"],["more","Thêm"]]){ await p.act("tab",v); await p.wait(700); const x=await p.wide(), tx=await p.evaluate(()=>HX.el("#main").textContent.trim().length); T(x<=0&&tx>20,t+": có nội dung, không tràn ngang",[x,tx]); await p.shot(v); }
    await p.act("tab","key"); await p.wait(400); T(await p.evaluate(()=>/Kênh thầu/.test(HX.el("#main").textContent)&&/Mẫu Năm/.test(HX.el("#main").textContent)),"Ưu tiên có tiêu đề Kênh thầu và bệnh viện hợp đồng sắp hết");
    await p.act("tab","res"); await p.wait(400); const k=await p.evaluate(()=>HX.el("#main").innerText); T(/Lượt gặp/i.test(k)&&/khách mới|đại lý mới|mở mới/i.test(k)&&/T12/.test(k),"KPI có đủ dòng và chọn được tháng",k);
    await p.evaluate(()=>TOUR.run("start")); await p.wait(400); T(!(await p.st()).open,"Chạy bài hướng dẫn cũ: Trang Sales nhường màn hình"); await p.evaluate(()=>TOUR.stop&&TOUR.stop(true)); await p.wait(1100); await p.shut(); T((await p.st()).open||!(await p.evaluate(()=>!!TOUR.stop)),"Xong bài hướng dẫn: trả lại Trang Sales");
    if(!(await p.st()).open) await p.evaluate(()=>HX.open());
    await p.act("old","order"); await p.wait(600); s=await p.evaluate(()=>[HX.state().open,S.tab]); T(!s[0]&&s[1]==="order","Mở màn hình Đơn hàng cũ",s); await p.evaluate(()=>HX.open()); await p.wait(300);
    await p.act("cls"); await p.wait(200); await p.reload(); await p.wait(4000); T(!(await p.st()).open,"Chọn Giao diện cũ: lần sau vẫn giao diện cũ"); await p.evaluate(()=>HX.open()); T((await p.st()).open,"Nút Trang Sales mở lại");
    T(!p.errs.length,"Không lỗi JavaScript",p.errs); await p.ctx.close(); },
  async sua(b){ const p=await open(b,{team:"surgical"}); await ready(p); await p.wait(2500); await p.pop();
    await p.act("task",201); await p.wait(500); T((await p.st()).drw,"Chạm kế hoạch: mở đúng form task"); await p.shut(); await p.wait(300);
    const fc=p.waitForEvent("filechooser",{timeout:4000}).catch(()=>null); await p.act("shoot",201); const f=await fc; T(!!f,"Chụp ảnh: mở máy ảnh của form cũ"); await p.shut(); await p.wait(300);
    await p.act("done",201); await p.wait(700); T(await p.evaluate(()=>document.getElementById("tk-status").value)==="Completed","Hoàn thành: chọn sẵn Completed"); let n=p.w.length; await p.evaluate(()=>saveTask()); await p.wait(600); T((await p.st()).drw&&!p.w.slice(n).some(x=>x.a==="saveWeekly"),"Thiếu kết quả hoặc ảnh: form cũ chặn lưu như trước"); await p.shut(); await p.wait(300);
    /* lỗi đã sửa ở v42.0: lượt gặp MỚI không được nhận ngày kết thúc của việc vừa xem */
    const id=await p.evaluate(()=>{ const c=HX.state().M.C.filter(c=>c.mine&&c.code&&!c.nw)[1]; return c.id; }); n=p.w.length; await p.act("plan",id); await p.wait(300); await p.act("pday","2027-01-05"); await p.evaluate(()=>{ const e=HX.el("#pt"); e.value="Kế hoạch mới"; e.dispatchEvent(new Event("input",{bubbles:true,composed:true})); }); await p.act("pok"); await p.wait(2500);
    const w=p.w.slice(n).filter(x=>x.a==="saveWeekly"); T(w.length===1&&w[0].d.start==="2027-01-05","Lên lịch: gửi 1 lượt đúng ngày đã chọn",w.map(x=>x.d)); T(w[0]&&(!w[0].d.finish||w[0].d.finish>=w[0].d.start),"Ngày kết thúc không sớm hơn ngày gặp",w[0]&&w[0].d);
    const s=await p.st(); T(s.open&&!s.ov&&s.day==="2027-01-05","Lên lịch xong: ở lại Trang Sales, sang đúng ngày",s); T(await p.evaluate(()=>(HX.state().M.DAY.get("2027-01-05")||[]).length===1),"Lịch mới hiện ngay");
    n=p.w.length; const c=await p.evaluate(()=>{ const q=[...HX.state().M.DAY].find(x=>x[0]==="2026-12-29"); return q&&q[1][0].id; }); await p.act("mv","2026-12-29:"+c); await p.wait(300); await p.act("mvd","2027-01-08"); await p.act("mvok"); await p.wait(1800); const z=p.w.slice(n).filter(x=>x.a==="saveWeekly"); T(z.length===1&&JSON.stringify(z[0].P).includes("2027-01-08"),"Đổi ngày: gửi 1 lệnh",z.length);
    T(!p.errs.length,"Không lỗi JavaScript",p.errs); await p.ctx.close(); },
  async khac(b){ const l=[["thaid","Yong","pic",0,"Thailand Dental"],["thai","Miew","pic",0,"Thailand Surgical"],["eyeless","Trang","pic",0,"Eyeless"],["dental","Tuyen","hod",0,"Quản lý (có nút Trang Sales)"]];
    await Promise.all(l.map(async([team,pic,lv,want,t])=>{ const p=await open(b,{team,pic,lv,mob:false}); await p.waitForFunction(()=>document.querySelector("#app.on"),null,{timeout:20000}); await p.wait(3500); const s=await p.evaluate(()=>({o:HX.state().open,b:(document.getElementById("hxBtn")||{style:{display:"none"}}).style.display!=="none",tm:curTeamKey()})); T(!s.o&&(lv==="hod")===s.b,t+": không tự mở, giao diện như trước",s); T(!p.errs.length,t+": không lỗi JavaScript",p.errs); await p.ctx.close(); })); }
};
(async()=>{ await new Promise(r=>srv.listen(0,r)); const b=await chromium.launch(); await Promise.all((CASE?[CASE]:Object.keys(C)).map(k=>C[k](b).catch(e=>T(false,k+": dừng giữa chừng",e.message)))); await b.close(); srv.close(); console.log(bad?"Sai "+bad:"Đạt "+ok+"/"+ok); process.exit(bad?1:0); })();
