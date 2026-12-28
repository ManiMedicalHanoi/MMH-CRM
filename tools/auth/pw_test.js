/* Kiểm tra đăng nhập email + mã 6 số (v40.4: bỏ mật khẩu) với backend giả lập.
   Chạy: NODE_PATH=$(npm root -g) node tools/auth/pw_test.js [--en] [--mobile] [--shots <thư mục>] */
const { chromium } = require("playwright"); const path=require("path"); const fs=require("fs");
const A=process.argv.slice(2), EN=A.includes("--en"), MOB=A.includes("--mobile"), SHOTS=(A[A.indexOf("--shots")+1]&&A.includes("--shots"))?A[A.indexOf("--shots")+1]:"";
const PIC=EN?"Dao":"Viet", EMAIL=EN?"dao.test@manimedicalhanoi.com":"viet.test@manimedicalhanoi.com";
const DB={ pw:null, pwInUrl:0, calls:[] };
let ok=0, bad=0; const chk=(c,m)=>{ if(c){ ok++; console.log("✓ "+m); } else { bad++; console.log("✗ "+m); } };
(async()=>{
  const b=await chromium.launch();
  const ctx=await b.newContext(Object.assign(MOB?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:820},deviceScaleFactor:2},{locale:EN?"en-US":"vi-VN"}));
  const p=await ctx.newPage(); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
  const tok=()=>"eyJlIjoieCJ9.sig"+Date.now();
  const user={pic:PIC,email:EMAIL,local:EMAIL.split("@")[0],level:"staff"};
  await p.route(/fonts|cdnjs|drive\.google|googleusercontent/,r=>r.fulfill({body:""}));
  await p.route(/script\.google\.com/, async r=>{
    const rq=r.request(), u=new URL(rq.url()); let q=Object.fromEntries(u.searchParams);
    if(rq.method()==="POST"){ q=Object.assign(q, Object.fromEntries(new URLSearchParams(rq.postData()||""))); }
    if(u.searchParams.get("pw")) DB.pwInUrl++;
    const a=q.action, cb=u.searchParams.get("callback"); DB.calls.push(a+(rq.method()==="POST"?"(POST)":""));
    let o={ok:true};
    if(a==="bundle") o={ok:true,picList:[{pic:PIC}],master:{pic:[PIC],fy:["FY68"]},fyList:["FY68"],fyCurrent:"FY68"};
    if(a==="weekly") o={ok:true,keyTasks:[]};
    if(a==="rhAuthStart") o={ok:true,gap:45};
    if(a==="rhAuthVerify") o=q.code==="123456"?{ok:true,token:tok(),exp:Date.now()+30*864e5,user,hasPw:!!DB.pw}:{ok:false,code:"CODE",error:"Mã chưa đúng."};
    if(a==="rhAuthPw") o=!DB.pw?{ok:false,code:"NOPW",error:"Tài khoản chưa đặt mật khẩu — đăng nhập bằng mã email."}:q.pw===DB.pw&&q.email===EMAIL?{ok:true,token:tok(),exp:Date.now()+30*864e5,user,hasPw:true}:{ok:false,code:"PW",error:"Email hoặc mật khẩu chưa đúng."};
    if(a==="rhAuthPwSet"){ if(String(q.pw).length<8) o={ok:false,code:"WEAK",error:"Mật khẩu cần ít nhất 8 ký tự."}; else { DB.pw=q.pw; o={ok:true,hasPw:true,message:"Đã lưu mật khẩu — lần sau đăng nhập bằng email + mật khẩu."}; } }
    if(a==="rhAuthMe") o={ok:true,user,hasPw:!!DB.pw,exp:Date.now()+30*864e5};
    if(a==="rhAuthRenew") o={ok:true,token:tok(),exp:Date.now()+30*864e5,user,hasPw:!!DB.pw};
    r.fulfill({status:200,headers:{"access-control-allow-origin":"*"},contentType:cb?"application/javascript":"application/json",body:cb?cb+"("+JSON.stringify(o)+");":JSON.stringify(o)});
  });
  const URLX="file://"+path.resolve(__dirname,"../../index.html");
  const shot=async n=>{ if(SHOTS){ fs.mkdirSync(SHOTS,{recursive:true}); await p.screenshot({path:path.join(SHOTS,"pw_"+(EN?"en_":"")+(MOB?"m_":"")+n+".png")}); } };
  await p.addInitScript(()=>{ window.__HX_OFF=true; /* v42.0: bài này thử màn hình cũ, không tự mở Trang Sales */ try{ sessionStorage.setItem("mmh_wm_seen","1"); }catch(_){} });
  await p.goto(URLX); await p.waitForTimeout(2500);
  chk(await p.isVisible("#au-email") && !(await p.$("#au-pw")), "Màn đầu: chỉ ô email (không còn mật khẩu)");
  chk(await p.$eval("#au-email",e=>e.autocomplete)==="username", "Ô email autocomplete=username");
  await p.fill("#au-email", EMAIL); await shot("1_gate");
  await p.click(".au-btn"); await p.waitForTimeout(800);
  chk(await p.isVisible("#au-code"), "Gửi mã ⇒ ô nhập mã 6 số");
  chk(/(Đổi email|Change email)/.test(await p.textContent("#picGrid")), "Có link Đổi email (không còn 'Đăng nhập bằng mật khẩu')");
  await p.fill("#au-code","123456"); await p.waitForTimeout(3500);
  chk(!(await p.$("#au-n1")), "Nhập mã xong ⇒ KHÔNG hỏi tạo mật khẩu");
  chk(await p.evaluate(()=>!!(window.S&&S.user&&S.user.pic)), "Vào CRM ngay sau khi nhập mã");
  chk(!DB.calls.some(c=>/rhAuthPw/.test(c)), "Không gọi lệnh mật khẩu nào");
  await p.evaluate(()=>{ document.querySelectorAll("#upd,#dl,#kpn").forEach(e=>e.classList.remove("show")); window.__tourClean&&__tourClean(); const w=document.getElementById("wm"); if(w) w.remove(); });
  await p.waitForTimeout(1200);
  chk(!(await p.isVisible("#au-pwn")), "Không có dải mời tạo mật khẩu");
  await p.click("#btnUser"); await p.waitForTimeout(300);
  chk(await p.isVisible("#au-um") && !/(mật khẩu|password)/i.test(await p.textContent("#au-um")), "Menu tên: không còn mục mật khẩu");
  await shot("3_menu");
  chk(!errs.length, "Không lỗi trang"+(errs.length?": "+errs.join(" | "):""));
  console.log(ok+" đạt, "+bad+" lỗi"); await b.close(); process.exit(bad?1:0);
})();