/* Kiểm thử v41.7 — hết phiên đăng nhập: task, ảnh, đơn hàng, công việc khác chưa gửi vẫn nằm trên máy, đăng nhập lại tự gửi đúng 1 lần; app gọi lượt chạy riêng khi máy chủ nhờ.
   Chạy: NODE_PATH=$(npm root -g) node tools/t417.js [--mobile] [--team surgical] [--shots <thư mục>] · thoát mã 1 nếu có mục hỏng. */
const { chromium } = require("playwright"); const path=require("path");
const A=process.argv.slice(2), MOB=A.includes("--mobile"), SH=A.includes("--shots")?A[A.indexOf("--shots")+1]:"", TEAM=A.includes("--team")?A[A.indexOf("--team")+1]:"dental", PIC=TEAM==="dental"?"Phuong":"Khang";
let bad=0; const ok=(c,t,x)=>{ if(!c) bad++; console.log((c?"✓ ":"✗ ")+t+(c||x===undefined?"":" → "+JSON.stringify(x).slice(0,500))); };
(async()=>{
  const b=await chromium.launch(), ctx=await b.newContext(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900}}), p=await ctx.newPage(), errs=[], W=[], N={}; let lock=false, due=1;
  p.on("pageerror",e=>errs.push(e.message));
  const TK="moi.moi.moi.phien";
  await p.addInitScript(([pic,team])=>{ window.__HX_OFF=true; /* v42.0: bài này thử màn hình cũ, không tự mở Trang Sales */ if(!sessionStorage.getItem("t0")){ sessionStorage.setItem("t0","1"); localStorage.setItem("mmh_tk",JSON.stringify({tk:"cu.cu.cu.phien",exp:Date.now()+864e5,user:{pic,email:"x@manimedicalhanoi.com",local:"x",level:"pic",admin:false}})); }
    localStorage.setItem("mmh_team",team); sessionStorage.setItem("mmh_wm_seen","1"); },[PIC,TEAM]);
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent|accounts\.google|gstatic/,r=>r.fulfill({body:""}));
  await p.route(/script\.google\.com/, async r=>{ const u=new URL(r.request().url()), q=Object.fromEntries(u.searchParams); let body={}; try{ body=JSON.parse(r.request().postData()||"{}"); }catch(_){}
    const P={...body,...q}, a=P.action, cb=q.callback; N[a]=(N[a]||0)+1; let j={ok:true};
    if(a==="ping") j={ok:true}; if(a==="bundle") j={ok:true,picList:[{pic:PIC}],master:{pic:[PIC],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68",ver:"1",vers:{_all:"1"}};
    if(a==="version") j={ok:true,ver:"1",vers:{_all:"1"},...(P.nt==="1"&&due-->0?{due:1}:{})};
    if(a==="visitFeed") j={ok:true,rows:[]}; if(a==="weekly") j={ok:true,keyTasks:[]};
    if(a==="rhAuthStart") j={ok:true,gap:45}; if(a==="rhAuthVerify") j={ok:true,token:TK,exp:Date.now()+300*864e5,user:{pic:PIC,email:"x@manimedicalhanoi.com",local:"x",level:"pic",admin:false}};
    if(a==="rhAuthMe") j={ok:true,user:{pic:PIC,level:"pic"}};
    if(/^(saveWeekly|uploadPhoto|saveOrders|addSub|addKey|updateSub)$/.test(a)){
      if(lock && P.tk!==TK){ j={ok:false,code:"AUTH",crm:1,error:"Cần đăng nhập"}; W.push({a,no:1}); }
      else { W.push({a,rid:P.rid,row:P.row,b64:(P.b64||"").length}); j={ok:true,row:a==="saveWeekly"?77:undefined,no:a==="addSub"?"1.1":"No.5",rows:[88],orderNo:"No.5",url:"https://x/y",id:"z"}; } }
    await new Promise(z=>setTimeout(z,30));
    r.fulfill({contentType:cb?"application/javascript":"application/json",headers:{"access-control-allow-origin":"*"},body:cb?cb+"("+JSON.stringify(j)+");":JSON.stringify(j)}); });
  await p.goto("file://"+path.resolve(__dirname,"../index.html")); await p.waitForTimeout(6000);
  await p.evaluate(()=>{ try{ closeAllModals(); }catch(_){} document.querySelectorAll("#v402-ban").forEach(e=>e.remove()); });
  await p.evaluate(()=>verPoll()); await p.waitForTimeout(1200);
  ok(N.acTick===1,"Máy chủ nhờ ⇒ app gọi lượt chạy riêng đúng 1 lần",N);
  lock=true;
  const day=await p.evaluate(()=>todayISO());
  await p.evaluate(([pic,day])=>{ const px="data:image/jpeg;base64,"+"A".repeat(4000);
    WQ.add({action:"saveWeekly",data:{pic,account:"Nha khoa Thử/Clinic/Ho Chi Minh",start:day,finish:day,plan:"Gặp bác sĩ",typeTask:"Visiting"},photo:{b64:px,lat:0,lng:0}});
    obAddOrders([{account:"Nha khoa Thử/Clinic/Ho Chi Minh",pic,day,product:"JIZAI",qty:2,price:100000}],"Đơn thử");
    if(window.OQ&&OQ.on()) hubPost({action:"addSub",parentNo:"1",name:"Viết báo cáo",pic,planned:day}); },[PIC,day]);
  await p.waitForTimeout(16000);
  let st=await p.evaluate(()=>({wq:WQ.list().map(x=>({k:x.kind,n:x.n||0,err:x.err||""})),ob:OB.list().length,oq:OQ.q().map(x=>x.err||""),blob:0,open:!!(document.getElementById("au-ov")||{classList:{contains(){}}}).classList.contains("show"),wait:AUTH.waiting(),toast:document.body.innerText.includes("vẫn nằm trên máy")}));
  ok(st.wq.length===2 && st.wq.every(x=>!x.err),"Hết phiên: task + ảnh còn nguyên trên máy, không bị đánh dấu hỏng",st.wq);
  ok(st.wq.some(x=>x.n>=3),"Đã thử lại nhiều lần mà vẫn giữ",st.wq); ok(st.ob===1,"Đơn hàng còn trên máy",st); ok(st.oq.length<=1 && st.oq.every(x=>!x),"Công việc khác không bị đánh dấu hỏng",st.oq);
  ok(st.open,"Khung đăng nhập tự mở"); ok(st.wait>=3,"Đếm đúng số mục đang chờ",st.wait); ok(!W.some(x=>!x.no),"Chưa có gì được ghi khi chưa đăng nhập",W);
  if(SH) await p.screenshot({path:path.join(SH,"417-het-phien"+(MOB?"-m":"")+".png")});
  const t0=W.length; await p.fill("#au-email","x@manimedicalhanoi.com"); await p.locator("#au-ov .au-btn").click(); await p.waitForSelector("#au-code",{timeout:8000}); await p.fill("#au-code","123456"); await p.waitForTimeout(9000);
  const w=W.slice(t0).filter(x=>!x.no), c=k=>w.filter(x=>x.a===k).length;
  st=await p.evaluate(()=>({wq:WQ.list().length,ob:OB.list().length,oq:OQ.q().length,open:document.getElementById("au-ov").classList.contains("show")}));
  ok(c("saveWeekly")===1 && c("uploadPhoto")===1 && c("saveOrders")===1,"Đăng nhập xong tự gửi: task, ảnh, đơn hàng mỗi thứ đúng 1 lần",w);
  ok(w.find(x=>x.a==="uploadPhoto").b64>3000 && +w.find(x=>x.a==="uploadPhoto").row===77,"Ảnh còn đủ dữ liệu, gắn đúng dòng vừa lưu",w); ok(!st.wq && !st.ob && !st.oq && !st.open,"Hàng chờ trống, khung đăng nhập đóng",st);
  ok(!errs.length,"Không lỗi JavaScript",errs); await b.close(); console.log(bad?"SAI "+bad:"ĐẠT"); process.exit(bad?1:0);
})().catch(e=>{ console.log("✗ "+e.message.slice(0,400)); process.exit(1); });
