/* Kiểm thử v43.1: hàng đợi Công việc khác không bị một việc lỗi chặn; việc đầu tiên của tháng (Key task cố định vừa tạo) lưu đúng; hộp xử lý việc chưa lưu; hộp Gửi báo cáo tuần.
   Chạy: NODE_PATH=$(npm root -g) node tools/t431.js [--mobile] [--shots <thư mục>] (dữ liệu giả, backend giả lập theo MMH_SalesTasks.gs) */
const { chromium } = require("playwright"); const path=require("path");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"", PIC="Khang", LS="mmh_crm_oq_surgical";
let bad=0,n=0; const ok=(c,t,d)=>{ n++; console.log((c?"✓ ":"✗ ")+t+(c||d===undefined?"":" — "+JSON.stringify(d).slice(0,400))); if(!c) bad++; };
const fresh=()=>[{no:"7",keyTask:"Báo cáo và kế hoạch T10.2026",type:"Sales",pic:PIC,status:"In Progress",progress:0,start:"2026-10-01",planned:"2026-10-31",result:"",subs:[{no:"7.1",subTask:"Họp tuần tháng 10",name:"Họp tuần tháng 10",parentNo:"7",pic:PIC,start:"2026-10-23",planned:"2026-10-23",status:"To Do",progress:0,result:""}]}];
(async()=>{
  const b=await chromium.launch(), errs=[];
  async function open(q, delay){
    const ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900},deviceScaleFactor:SH?2:1});
    await ctx.addInitScript(()=>{ const D=Date, T=new D("2026-12-31T09:00:00+07:00").getTime(), t0=D.now(); window.Date=class extends D{ constructor(...a){ super(...(a.length?a:[T+(D.now()-t0)])); } static now(){ return T+(D.now()-t0); } }; });
    const p=await ctx.newPage(); p.on("pageerror",e=>errs.push(e.message));
    await p.addInitScript(([pic,q,ls])=>{ if(sessionStorage.getItem("t431")) return; sessionStorage.setItem("t431","1"); localStorage.setItem("mmh_tk",JSON.stringify({tk:"xxxxxxxxxxxx.sig",exp:Date.now()+864e5,user:{pic:pic,email:"x@manimedicalhanoi.com",local:"x",level:"pic",admin:false}}));
      localStorage.setItem("mmh_auth_later","2026-12-31"); localStorage.setItem("mmh_team","surgical"); sessionStorage.setItem("mmh_wm_seen","1"); if(q) localStorage.setItem(ls,JSON.stringify(q)); }, [PIC,q||null,LS]);
    await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
    const db={ keys:fresh(), log:[], gaps:{cur:[],next:["2027-01-09"]}, upd:[], sent:0, deny:/Họp nội bộ tuần 52/ };
    const write=x=>{ const no=String(x.no||""), all=()=>({ok:true,keyTasks:JSON.parse(JSON.stringify(db.keys))}); db.log.push({a:x.action,no,parentNo:x.parentNo,name:x.name||x.keyTask||"",result:x.result});
      if(db.deny.test(x.name||x.keyTask||"")||db.deny.test(x.expect||"")) return {ok:false,error:"Công việc khác chỉ dùng 4 Key task cố định của tháng"};
      if(x.action==="addKey"){ const k={no:String(20+db.keys.length),keyTask:x.keyTask,type:x.type,pic:PIC,status:"To Do",progress:0,start:x.start,planned:x.planned,result:"",subs:[]}; db.keys.push(k); return {...all(),no:k.no}; }
      if(x.action==="addSub"){ const k=db.keys.find(k=>k.no===String(x.parentNo)); if(!k) return {ok:false,error:"Không tìm thấy Key task "+x.parentNo+" — tải lại rồi thử lại"}; const s={no:k.no+"."+(k.subs.length+1),subTask:x.name,name:x.name,parentNo:k.no,pic:PIC,start:x.start,planned:x.planned,status:x.status||"To Do",progress:0,result:x.result||""}; k.subs.push(s); return {...all(),no:s.no}; }
      let o=null; db.keys.forEach(k=>{ if(k.no===no) o=k; k.subs.forEach(s=>{ if(s.no===no) o=s; }); }); if(!o) return {ok:false,error:"Không tìm thấy việc "+no};
      ["status","result","start","planned"].forEach(f=>{ if(x[f]) o[f]=x[f]; }); if(x.progress) o.progress=+x.progress; return {...all(),no}; };
    await p.route(/script\.google\.com/, async r=>{ const req=r.request(), u=new URL(req.url()), P=Object.fromEntries(u.searchParams), cb=P.callback; let body={}; try{ body=JSON.parse(req.postData()||"{}"); }catch(_){ body=Object.fromEntries(new URLSearchParams(req.postData()||"")); }
      const x={...P,...body}, a=x.action; let o={ok:true};
      if(a==="bundle") o={ok:true,picList:[{pic:PIC}],master:{pic:[PIC],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
      else if(a==="weekly"&&!x.tab) o={ok:true,keyTasks:JSON.parse(JSON.stringify(db.keys))};
      else if(a==="visitFeed") o={ok:true,rows:[]};
      else if(a==="dayGaps"){ const g=db.gaps; o={ok:true,on:true,pic:PIC,cur:g.cur,next:g.next,n:g.cur.length+g.next.length,upd:db.upd,nu:db.upd.length}; }
      else if(a==="weeklyReport"){ db.sent++; o={ok:true,message:"Đã gửi báo cáo tuần"}; }
      else if(/^(add|update|delete)(Key|Sub|Progress|Status)$/.test(a)){ await new Promise(f=>setTimeout(f,delay||150)); o=write(x); }
      r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(o)+");":JSON.stringify(o)}).catch(()=>{}); });
    await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(6500); await p.evaluate(()=>loadOther(true)); await p.waitForTimeout(400);
    return { p, db, q:()=>p.evaluate(()=>OQ.q().map(x=>({a:x.a,err:x.err||"",f:x.f||0,name:x.body.name||x.body.keyTask||"",par:x.par,tgt:x.tgt}))), shot:f=>SH?p.screenshot({path:SH+"/"+f+(MOB?"-m":"")+".jpg",type:"jpeg",quality:86}):0, close:()=>ctx.close() };
  }
  const post=(p,o)=>p.evaluate(o=>hubPost(o),o), ERR="Công việc khác chỉ dùng 4 Key task cố định của tháng";
  const badOp=(id,x)=>Object.assign({id,a:"addKey",body:{action:"addKey",keyTask:"Họp nội bộ tuần 52",pic:PIC,actor:PIC,rid:id,start:"2026-12-20",planned:"2026-12-20"},at:1,n:0,f:3,err:ERR},x||{});

  /* ① một việc lỗi nằm đầu hàng đợi ⇒ việc sau vẫn lưu */
  { const T=await open([badOp("oqbad1")]); const {p,db}=T;
    await post(p,{action:"updateSub",no:"7.1",result:"Đã họp, chốt kế hoạch",status:"Completed",progress:100}); await post(p,{action:"addSub",parentNo:"7",name:"Việc sau",start:"2027-01-09",planned:"2027-01-09"}); await p.waitForTimeout(3500);
    ok(db.keys[0].subs[0].result==="Đã họp, chốt kế hoạch"&&db.keys[0].subs[0].status==="Completed","có việc lỗi đứng trước: kết quả việc khác vẫn ghi vào sheet",db.keys[0].subs); ok(db.keys[0].subs.some(s=>s.subTask==="Việc sau"),"việc thêm mới vẫn ghi vào sheet");
    await p.waitForTimeout(9000); const q=await T.q(); ok(q.length===1&&q[0].err&&q[0].name==="Họp nội bộ tuần 52","việc lỗi thật ở lại, có lý do",q);
    /* hộp xử lý */
    await p.evaluate(()=>document.getElementById("oqc").click()); await p.waitForTimeout(500); const t=await p.evaluate(()=>(document.getElementById("v431-q")||{}).innerText||""); ok(/Họp nội bộ tuần 52/.test(t)&&/4 Key task cố định/.test(t),"bấm dải đỏ: hộp liệt kê việc và lý do",t); await T.shot("chua-luu");
    db.deny=/@@/; await p.evaluate(()=>document.querySelector('#v431-q [data-re]').click()); await p.waitForTimeout(2500); ok(!(await T.q()).length&&db.keys.some(k=>k.keyTask==="Họp nội bộ tuần 52"),"Thử lại: lưu được thì hết dải đỏ",await T.q()); await T.close(); }

  /* ② việc đầu tiên của tháng: Key task tạo xong rồi mới gõ tên việc */
  { const T=await open(null); const {p,db}=T; const r=await post(p,{action:"addKey",keyTask:"Báo cáo và kế hoạch T01.2027",type:"Sales",pic:PIC,start:"2027-01-01",planned:"2027-01-31"}); await p.waitForTimeout(2500);
    ok(db.keys.some(k=>/T01\.2027/.test(k.keyTask)),"Key task tháng mới đã ghi"); await post(p,{action:"addSub",parentNo:r.no,name:"Làm báo cáo tuần",start:"2027-01-09",planned:"2027-01-09"}); await p.waitForTimeout(3000);
    const k=db.keys.find(k=>/T01\.2027/.test(k.keyTask)); ok(k&&k.subs.length===1&&k.subs[0].subTask==="Làm báo cáo tuần"&&!(await T.q()).length,"gõ lâu rồi mới lưu: việc vào đúng Key task",{q:await T.q(),log:db.log}); ok(await p.evaluate(()=>(S.other.keys||[]).some(k=>(k.subs||[]).some(s=>s.subTask==="Làm báo cáo tuần"&&!/^t/.test(s.no)))),"màn hình hiện việc với số thật"); await T.close(); }

  /* ③ việc đã kẹt sẵn trên máy vì số tạm (bản cũ) ⇒ mở app là tự lưu */
  { const T=await open([{id:"oqold1",a:"addSub",body:{action:"addSub",parentNo:"toqxyz",name:"Việc kẹt",pic:PIC,actor:PIC,rid:"oqold1",start:"2026-10-20",planned:"2026-10-20"},par:{no:"toqxyz",name:"",sub:false},at:1,n:0,f:3,err:"Không tìm thấy Key task toqxyz — tải lại rồi thử lại"}]); const {p,db}=T; await p.waitForTimeout(3000);
    ok(db.keys[0].subs.some(s=>s.subTask==="Việc kẹt")&&!(await T.q()).length,"việc kẹt vì số tạm: tự tìm Key task của tháng rồi lưu",{q:await T.q(),log:db.log}); await T.close(); }

  /* ④ sửa lại chính việc đang lỗi ⇒ dùng nội dung mới, không ghi bản cũ sau bản mới */
  { const T=await open([{id:"oqu1",a:"updateSub",body:{action:"updateSub",no:"7.1",result:"cũ",status:"In Progress",pic:PIC,actor:PIC,rid:"oqu1"},tgt:{no:"7.1",name:"Họp tuần tháng 10",sub:true},at:1,n:0,f:3,err:"Lỗi thử"}]); const {p,db}=T; await p.waitForTimeout(2500);
    ok(db.keys[0].subs[0].result==="cũ"&&!(await T.q()).length,"mở app: việc lỗi tự gửi lại một lần"); await p.evaluate(()=>{ OQ.q().push({id:"oqu2",a:"updateSub",body:{action:"updateSub",no:"7.1",result:"cũ 2",status:"Pending",rid:"oqu2"},tgt:{no:"7.1",name:"Họp tuần tháng 10",sub:true},at:1,n:0,f:3,err:"Lỗi thử"}); });
    await post(p,{action:"updateSub",no:"7.1",result:"mới"}); await p.waitForTimeout(2000); const s=db.keys[0].subs[0]; ok(s.result==="mới"&&s.status==="Pending"&&!(await T.q()).length,"sửa lại việc đang lỗi: gộp vào bản mới",{s,q:await T.q()}); await T.close(); }

  /* ⑤ gửi báo cáo tuần: còn việc chưa lưu ⇒ nói rõ; việc tuần cũ tách riêng; chỉ cần có task, không hỏi kế hoạch đi địa bàn */
  { const T=await open([badOp("oqbad2")]); const {p,db}=T; await p.waitForTimeout(9500); db.upd=[{k:"task",no:"7.1",row:9,name:"Họp tuần tháng 10",key:"Báo cáo và kế hoạch T10.2026",d:"2026-10-23",why:"res"}];
    const go=()=>p.evaluate(()=>{ S.rpKind="week"; S.rpFrom="2026-12-28"; S.rpTo="2027-01-03"; S._tbdFin=S.rpFrom+"|"+S.user.pic; S.rpPic=S.user.pic; S.tab="report"; window.SELFMAIL&&(SELFMAIL.warm=function(){}); sendReport("team",true); }); const t0=Date.now(); await go(); await p.waitForSelector("#v408-dg",{timeout:15000}); ok(Date.now()-t0<9000,"việc lỗi không làm bước kiểm tra chờ 25 giây",Date.now()-t0);
    const t=await p.evaluate(()=>document.getElementById("v408-dg").innerText); ok(/Họp nội bộ tuần 52/.test(t),"hộp gửi báo cáo nêu việc chưa lưu được",t); ok(/23\/10\/2026/.test(t)&&/tuần trước/.test(t)&&!/Việc tuần này cần cập nhật/.test(t),"việc tuần cũ ghi đủ ngày, tách khỏi việc tuần này",t); ok(/công việc khác/i.test(t)&&/không bắt buộc/i.test(t),"nói rõ chỉ cần có task, không bắt buộc đi địa bàn",t); await T.shot("gui-bao-cao"); if(SH) console.log(t);
    db.upd=[]; db.gaps={cur:[],next:[]}; db.deny=/@@/; await p.evaluate(()=>{ OQ.q().length=0; closeModal(); }); await go(); await p.waitForTimeout(4500); const m=await p.evaluate(()=>{ const x=document.querySelector("#ov.on"); return x?x.innerText:""; }); ok(db.sent===1&&!/kế hoạch đi địa bàn/.test(m),"đủ task mỗi ngày: gửi luôn, không hỏi thêm kế hoạch đi địa bàn",{sent:db.sent,m}); await T.close(); }
  ok(!errs.length,"không lỗi JS",errs.slice(0,3)); console.log(bad?"SAI "+bad+"/"+n:"ĐẠT "+n+"/"+n); await b.close(); process.exit(bad?1:0);
})();
