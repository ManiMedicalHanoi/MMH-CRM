/* ══════ VIỆC CẦN FOLLOW + GIAO VIỆC CHO NHAU (GVIEC) v1.1 — 29/12/2026 — GIỐNG HỆT ở MMH-Report và MMH-CRM (sửa 1 nơi ⇒ chép sang nơi kia, tăng ?v=) ══════
   Người dùng yêu cầu: MỌI NGƯỜI giao việc được cho nhau (không chỉ quản lý). Việc được giao hiện ở cả Report Hub và CRM, có chuông, email kèm hạn; đến hạn / quá hạn nhắc mỗi sáng;
   người nhận cập nhật tiến độ, hoàn thành kèm kết quả, hoặc ĐỀ XUẤT LẠI HẠN (người giao đồng ý thì hạn mới đổi). Follow-up sau họp (hopdk/hopdk.js) của tôi nằm chung danh sách.
   Máy chủ: Training Hub ▸ RH_CrmAssign.gs v2.0 (action crmAssign). Nạp SAU hopdk.js (dùng chung kiểu khung). Link email: #asg, #asg=<mã>.
   App khai báo trước: window.GVIEC_CFG = { url, key, home:"MMH-CRM"|"MMH-Report", me(), lang(), ready(), toast(chữ, "ok"|"err"|"warn"), busy():popup khác đang mở, paint(n):vẽ nút, accs():[tên khách], openRh(việc):mở task Report Hub }. */
(function(){
"use strict";
var C=window.GVIEC_CFG||{}, A={ d:null, tab:"mine", flt:"open", act:{}, form:null, busy:false, hl:"", seen:{}, ask:"", err:{} }, LD=null;
var KIND=[["visit","Đi địa bàn, gặp khách","Customer visit"],["call","Gọi, nhắn khách","Call / message customer"],["order","Đơn hàng","Order"],["tender","Thầu, cơ hội","Tender / opportunity"],["report","Báo cáo","Report"],["other","Việc khác","Other task"]];
var en=function(){ try{ return C.lang&&C.lang()==="en"; }catch(_){ return false; } }, T=function(v,e){ return en()?e:v; };
function E(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function $(i){ return document.getElementById(i); }
function me(){ try{ return String((C.me&&C.me())||""); }catch(_){ return ""; } }
function lo(s){ return String(s||"").trim().toLowerCase(); }
function nd(s){ return lo(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d"); }
function tk(){ try{ var o=JSON.parse(localStorage.getItem("mmh_tk")||"null"); return o&&o.tk&&(!o.exp||Date.now()<o.exp)?o.tk:""; }catch(_){ return ""; } }
function iso(d){ return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
function today(){ return iso(new Date()); }
function dd(s){ s=String(s||"").slice(0,10); return /^\d{4}-/.test(s)?s.slice(8,10)+"/"+s.slice(5,7)+(s.slice(0,4)!==today().slice(0,4)?"/"+s.slice(0,4):""):s; }
function ago(s){ var t=new Date(String(s||"").replace(" ","T")); return isNaN(t)?"":dd(iso(t))+" "+("0"+t.getHours()).slice(-2)+":"+("0"+t.getMinutes()).slice(-2); }
function toast(m,k){ try{ C.toast(m,k); }catch(_){} }
function call(p){
  var b=Object.assign({ tk:tk(), rhKey:C.key||"", actor:me() },p), ac=window.AbortController?new AbortController():null, t=setTimeout(function(){ if(ac) ac.abort(); },60000);
  return fetch(C.url+"?action=crmAssign",{ method:"POST", credentials:"omit", headers:{ "Content-Type":"application/x-www-form-urlencoded;charset=UTF-8" }, body:"action=crmAssign&payload="+encodeURIComponent(JSON.stringify(b)), signal:ac?ac.signal:undefined })
    .then(function(r){ clearTimeout(t); return r.json(); }).catch(function(){ clearTimeout(t); return { ok:false, net:1, error:T("Mạng chậm hoặc máy chủ bận. Thử lại sau vài giây.","Slow network or busy server. Please try again in a few seconds.") }; });
}
function acts(){ try{ return window.HOPDK&&HOPDK.acts?HOPDK.acts():[]; }catch(_){ return []; } }
function mine(){ return (A.d&&A.d.mine)||[]; }
function by(){ return (A.d&&A.d.byMe)||[]; }
function waits(){ return by().filter(function(a){ return a.st==="open"&&a.ask&&a.ask.st==="wait"; }); }
/* số trên nút: việc mới, đến hạn, quá hạn + việc sau họp chưa có deadline / đến hạn + đề xuất hạn chờ tôi xác nhận */
function badge(){ var t=today(); return mine().filter(function(a){ return a.st==="open"&&(!a.seen||(a.due&&a.due<=t)); }).length+acts().filter(function(x){ return x.act.st==="open"||(x.act.st==="plan"&&x.act.due&&x.act.due<=t); }).length+waits().length; }
function pb(){ try{ C.paint&&C.paint(badge()); }catch(_){} }
function load(){
  if(!me()||!tk()||!C.url) return Promise.resolve(null); if(LD) return LD; var w=me();
  return (LD=call({ op:"list" }).then(function(j){ LD=null; if(w!==me()) return null; if(j&&j.ok) A.d=j; else if(!A.d) A.er=(j&&j.error)||""; pb(); return j; }));
}

/* v1.1: trang mới của Report Hub cập nhật việc được giao ngay trên thẻ (trang/trang.js) ⇒ hiện trước trên máy, gửi sau. Trả Promise({ok, item, error}) */
function op(id,p,first){ var a=find(id), old=a&&Object.assign({},a); if(a&&first){ put(Object.assign({},a,first)); pb(); } return call(Object.assign({ id:id },p)).then(function(j){ if(j&&j.ok){ if(p.op==="cancel") A.d.byMe=by().filter(function(z){ return z.id!==id; }); else put(j.item); } else if(old) put(old); pb(); if(on()) draw(); return j||{ ok:false }; }); }
/* ── khung ── */
var CSS='#gv .hd{border-bottom:0;padding-bottom:4px}#gv .tb{display:flex;gap:4px;flex-wrap:wrap;border-bottom:1px solid #E6EAEF;margin:0 0 12px}#gv .tb button{border:0;background:none;padding:8px 10px;font:inherit;font-size:13.5px;color:#5E738C;border-bottom:2px solid transparent;cursor:pointer}#gv .tb button.on{color:var(--t-ink,#003047);border-bottom-color:var(--t-pri,#3A5CAA);font-weight:700}#gv .tb i{font-style:normal;margin-left:6px;background:#A8433F;color:#fff;border-radius:8px;padding:0 6px;font-size:11px}'
+'#gv .cd{border:1px solid #E6EAEF;border-radius:12px;padding:12px 14px;margin:0 0 10px}#gv .sh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 8px}#gv .cd.hl{border-color:var(--t-pri,#3A5CAA);box-shadow:0 0 0 3px rgba(58,92,170,.12)}#gv .cd .t{display:flex;gap:8px;align-items:flex-start}#gv .cd .t b{flex:1;font-weight:700;color:var(--t-ink,#003047);overflow-wrap:anywhere}#gv .cd .s{color:#5E738C;font-size:13px;margin-top:2px}#gv .cd .s b{color:#22374A;font-weight:600}#gv .cd .n{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:6px}#gv .cd .rs{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:6px;color:#2F6E53;font-size:13px}'
+'#gv .pb{height:5px;border-radius:3px;background:#EEF1F5;margin-top:8px;overflow:hidden}#gv .pb i{display:block;height:100%;background:var(--t-pri,#3A5CAA)}#gv .ac{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}#gv .ed{margin-top:10px;display:grid;gap:8px}#gv .ed textarea,#gv .fm textarea{min-height:76px}#gv .er{color:#A8433F;font-size:13px}#gv .th{margin-top:8px;border-top:1px solid #EEF1F5;padding-top:6px;font-size:13px}#gv .th div{margin:4px 0;white-space:pre-wrap;overflow-wrap:anywhere}#gv .th small{color:#7A8999}'
+'#gv .fm{display:grid;grid-template-columns:1fr 1fr;gap:12px}#gv .fm .fl{grid-column:1/-1}#gv .pp{max-height:168px;overflow:auto;border:1px solid #E6EAEF;border-radius:10px;padding:8px 10px;margin-top:8px}#gv .pp small{display:block;color:#5E738C;font-size:12px;margin:6px 0 4px}#gv .pp small:first-child{margin-top:0}#gv .dt{display:grid;grid-template-columns:150px 1fr;gap:8px}'
+'#gv-ban{position:fixed;right:16px;bottom:86px;z-index:900;max-width:min(370px,92vw);background:#fff;border:1px solid #E3B45A;border-radius:12px;padding:12px 14px;box-shadow:0 10px 26px rgba(13,36,49,.16);font:13.5px/1.5 Aptos,"Segoe UI",sans-serif;color:#22374A}#gv-ban b{display:block;color:var(--t-ink,#003047)}#gv-ban div{display:flex;gap:8px;margin-top:9px}#gv-ban button{border:1px solid #C3CDD8;background:#fff;border-radius:8px;padding:5px 12px;font:inherit;cursor:pointer}#gv-ban button.p{background:var(--t-pri,#3A5CAA);border-color:var(--t-pri,#3A5CAA);color:#fff;font-weight:600}'
+'@media(max-width:720px){#gv .fm{grid-template-columns:1fr}#gv .dt{grid-template-columns:1fr}#gv .tb button{padding:8px 7px}}';
function box(){
  var o=$("gv"); if(o) return o; var s=document.createElement("style"); s.textContent=(window.HOPDK&&HOPDK.css?HOPDK.css("#gv").replace(/z-index:10050/,"z-index:10040"):"")+CSS; document.head.appendChild(s);
  o=document.createElement("div"); o.id="gv"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); document.body.appendChild(o);
  o.addEventListener("mousedown",function(e){ if(e.target===o&&A.tab!=="new"&&!Object.keys(A.act).length) close(); });
  o.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("[data-g]"); if(b){ e.preventDefault(); go(b.getAttribute("data-g"),b.getAttribute("data-v")||""); } });
  o.addEventListener("input",function(e){ grab(); if(e.target.id==="gv-q") people(); });
  o.addEventListener("change",grab);
  document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&o.classList.contains("on")&&!document.querySelector("#hdk.on")){ e.stopPropagation(); close(); } },true);
  return o;
}
function B(g,t,c,v){ return '<button type="button" class="b s1'+(c?" "+c:"")+'" data-g="'+g+'"'+(v?' data-v="'+E(v)+'"':"")+(A.busy?" disabled":"")+'>'+t+'</button>'; }
function val(i){ var e=$(i); return e?String(e.value||""):""; }
function grab(){
  if(A.tab==="new"&&A.form&&$("gv-t")){ A.form.title=val("gv-t"); A.form.due=val("gv-d"); A.form.kind=val("gv-k"); A.form.acc=val("gv-a"); A.form.note=val("gv-n"); A.form.q=val("gv-q"); }
  Object.keys(A.act).forEach(function(id){ var a=A.act[id]; if($("gv-x-"+id)) a.t=val("gv-x-"+id); if($("gv-p-"+id)) a.p=+val("gv-p-"+id); if($("gv-u-"+id)) a.u=val("gv-u-"+id); });
}
function close(){ grab(); var o=$("gv"); if(o){ o.classList.remove("on"); o.innerHTML=""; } A.act={}; A.hl=""; }
function on(){ var o=$("gv"); return !!(o&&o.classList.contains("on")); }
function draw(){
  var o=box(), bd=o.querySelector(".bd"), y=bd?bd.scrollTop:0, nm=mine().filter(function(a){ return a.st==="open"; }).length+acts().filter(function(x){ return x.act.st!=="done"; }).length;
  var tabs=[["mine",T("Việc cần follow","To follow"),nm],["by",T("Tôi đã giao","Assigned by me"),waits().length],["new",T("Giao việc mới","New task"),0]];
  o.innerHTML='<div class="bx w"><div class="hd"><h3>'+T("Việc cần follow","Follow list")+'</h3><button type="button" data-g="close" aria-label="'+T("Đóng","Close")+'">✕</button></div><div class="bd"><div class="tb">'+tabs.map(function(t){ return '<button type="button" data-g="tab" data-v="'+t[0]+'" class="'+(A.tab===t[0]?"on":"")+'">'+t[1]+(t[2]?"<i>"+t[2]+"</i>":"")+'</button>'; }).join("")+'</div>'+(A.tab==="new"?formHtml():listHtml())+'</div></div>';
  o.classList.add("on"); if(A.tab==="new") people(); bd=o.querySelector(".bd"); if(bd) bd.scrollTop=y;
  if(A.hl){ var c=$("gv-c-"+A.hl); if(c) c.scrollIntoView({ block:"center" }); }
}
function tag(a){ var t=today(); return a.st==="done"?'<span class="tg ok">'+T("Đã xong","Done")+'</span>':a.due&&a.due<t?'<span class="tg lt">'+T("Quá hạn","Overdue")+'</span>':a.due===t?'<span class="tg wn">'+T("Đến hạn hôm nay","Due today")+'</span>':'<span class="tg">'+(a.pct||0)+'%</span>'; }
function listHtml(){
  if(!A.d) return '<div class="i">'+(A.er?E(A.er):T("Đang tải…","Loading…"))+'</div>';
  var my=A.tab==="mine", L=(my?mine():by()).slice(), M=my?acts():[], f=A.flt, all=L.length+M.length, dn=L.filter(function(a){ return a.st==="done"; }).length+M.filter(function(x){ return x.act.st==="done"; }).length;
  var ok=function(st){ return f==="all"||(f==="done")===(st==="done"); };
  L=L.filter(function(a){ return ok(a.st); }).sort(function(p,q){ var a=p.st==="done"?"~"+(9e15-new Date(p.doneAt||0)):p.due||"9", b=q.st==="done"?"~"+(9e15-new Date(q.doneAt||0)):q.due||"9"; return a<b?-1:a>b?1:0; }); M=M.filter(function(x){ return ok(x.act.st); });
  return '<div class="ch" style="margin-bottom:10px">'+[["open",T("Chưa xong","Open")+" ("+(all-dn)+")"],["done",T("Đã xong","Done")+" ("+dn+")"],["all",T("Tất cả","All")+" ("+all+")"]].map(function(z){ return '<button type="button" class="c'+(f===z[0]?" on":"")+'" data-g="flt" data-v="'+z[0]+'">'+z[1]+'</button>'; }).join("")+'</div>'
    +(my?(L.length||!M.length?'<div class="h4 sh"><span>'+T("Việc được giao","Assigned tasks")+'</span></div>':"")+(L.length?L.map(function(a){ return card(a,1); }).join(""):M.length?"":'<div class="i">'+T("Không có việc nào được giao.","No assigned task.")+'</div>')
        +(M.length?'<div class="h4 sh"><span>'+T("Follow-up từ cuộc họp","Follow-up from meetings")+'</span></div>'+(M.length?M.map(meetCard).join(""):'<div class="i">'+T("Không có việc nào.","Nothing here.")+'</div>'):"")
      :L.map(function(a){ return card(a,0); }).join("")+(L.length?"":'<div class="i">'+T("Bạn chưa giao việc nào.","You have not assigned any task.")+'</div>'));
}
function meetCard(x){ var a=x.act, op=a.st==="open"; return '<div class="cd"><div class="t"><b>'+E(a.task)+'</b>'+(op?'<span class="tg wn">'+T("Chưa có deadline","No deadline")+'</span>':tag(a))+'</div><div class="s">'+E(x.meet)+(a.due?' · '+T("deadline ","due ")+"<b>"+dd(a.due)+"</b>":"")+'</div>'+(a.work?'<div class="n">'+E(a.work)+'</div>':"")+(a.res?'<div class="rs">'+E(a.res)+'</div>':"")
  +'<div class="ac">'+(a._q?'<span class="s">'+T("đang lưu…","saving…")+'</span>':B("meet",a.st==="done"?T("Xem","View"):T("Cập nhật","Update"),op?"p":"",x.no+"~"+a.id))+'</div></div>'; }
function kindLb(k){ var x=KIND.filter(function(z){ return z[0]===k; })[0]||KIND[5]; return T(x[1],x[2]); }
function card(a,my){
  var dn=a.st==="done", o=A.act[a.id], k=a.ask, h='<div class="cd'+(A.hl===a.id?" hl":"")+'" id="gv-c-'+E(a.id)+'"><div class="t"><b>'+E(a.title)+'</b>'+(my&&!a.seen&&!dn?'<span class="tg wn">'+T("Mới","New")+'</span>':"")+tag(a)+'</div>'
    +'<div class="s">'+(my?T("Người giao ","From "):T("Người làm ","To "))+'<b>'+E(my?a.by:a.pic)+'</b> · '+(a.due?T("hạn ","due ")+"<b>"+dd(a.due)+"</b>":T("không có hạn","no due date"))+(a.kind&&a.kind!=="other"?" · "+E(kindLb(a.kind)):"")+(a.acc?" · "+E(a.acc):"")+(a.rh?" · Report Hub":"")+(my?"":" · "+(a.seen?T("đã xem","seen"):T("chưa xem","not seen")))+'</div>'
    +(a.note?'<div class="n">'+E(a.note)+'</div>':"")+(!dn&&!a.rh?'<div class="pb"><i style="width:'+(a.pct||0)+'%"></i></div>':"")+(a.result?'<div class="rs">'+T("Kết quả: ","Result: ")+E(a.result)+'</div>':"");
  if(k&&k.st==="wait"&&!dn) h+='<div class="i wn" style="margin:8px 0 0"><b>'+(my?T("Bạn đề xuất hạn mới ","You proposed "):E(a.pic)+T(" đề xuất hạn mới "," proposes "))+dd(k.due)+'</b><br>'+E(k.text)+(my?'<br>'+T("Đang chờ ","Waiting for ")+E(a.by)+T(" xác nhận.","."):'<div class="ac">'+B("ansok",T("Đồng ý hạn mới","Accept new date"),"p",a.id)+B("ansno",T("Giữ hạn cũ","Keep current date"),"",a.id)+'</div>')+'</div>';
  else if(k&&my&&!dn) h+='<div class="s" style="margin-top:6px">'+(k.st==="ok"?E(a.by)+T(" đã đồng ý hạn mới."," accepted the new date."):E(a.by)+T(" giữ hạn cũ."," kept the current date."))+(k.ans?" "+E(k.ans):"")+'</div>';
  if((a.replies||[]).length) h+='<div class="th">'+a.replies.map(function(r){ return '<div><b>'+E(r.by)+'</b> <small>'+ago(r.at)+'</small><br>'+E(r.text)+'</div>'; }).join("")+'</div>';
  if(o) h+='<div class="ed">'+edHtml(a,o)+(A.err[a.id]?'<div class="er">'+E(A.err[a.id])+'</div>':"")+'</div>';
  h+='<div class="ac">';
  if(o) h+=B("send",A.busy?T("Đang gửi…","Sending…"):{ prog:T("Lưu tiến độ","Save progress"), done:T("Hoàn thành","Complete"), redue:T("Gửi đề xuất","Send proposal"), reply:T("Gửi","Send"), remind:T("Gửi nhắc việc","Send reminder") }[o.o],"p",a.id)+B("act",T("Bỏ","Cancel"),"",a.id+"~");
  else if(a.rh){ if(!dn) h+=B("rh",my?T("Cập nhật trên Report Hub","Update in Report Hub"):T("Mở công việc","Open task"),my?"p":"",a.id); h+=B("act",T("Trao đổi","Message"),"",a.id+"~reply"); }
  else {
    if(my&&!dn) h+=B("act",T("Hoàn thành","Complete"),"p",a.id+"~done")+B("act",T("Cập nhật tiến độ","Update progress"),"",a.id+"~prog")+(k&&k.st==="wait"?"":B("act",T("Đề xuất lại hạn","Propose new due date"),"",a.id+"~redue"));
    if(!my&&!dn) h+=B("act",T("Nhắc việc","Remind"),"",a.id+"~remind");
    h+=B("act",T("Trao đổi","Message"),"",a.id+"~reply"); if(dn&&my) h+=B("undo",T("Mở lại","Reopen"),"",a.id);
    if(!my&&!dn) h+=B("cancel",A.ask===a.id?T("Bấm lần nữa để huỷ","Click again to cancel"):T("Huỷ việc","Cancel task"),A.ask===a.id?"d s":"",a.id);
  }
  return h+'</div></div>';
}
function edHtml(a,o){
  var ta=function(ph){ return '<textarea id="gv-x-'+E(a.id)+'" maxlength="2000" placeholder="'+E(ph)+'">'+E(o.t||"")+'</textarea>'; };
  if(o.o==="prog") return '<div class="dt"><select id="gv-p-'+E(a.id)+'" aria-label="'+T("Tiến độ","Progress")+'">'+[0,10,20,30,40,50,60,70,80,90].map(function(n){ return '<option value="'+n+'"'+(n===(o.p||0)?" selected":"")+'>'+n+'%</option>'; }).join("")+'</select>'+ta(T("Kết quả tới hôm nay","Result so far"))+'</div>';
  if(o.o==="redue") return '<div class="dt"><input type="date" id="gv-u-'+E(a.id)+'" min="'+today()+'" value="'+E(o.u||"")+'" aria-label="'+T("Hạn mới","New due date")+'">'+ta(T("Lý do cần thêm thời gian","Why more time is needed"))+'</div>';
  return ta(o.o==="done"?T("Kết quả, người giao nhận được email","Result, the assigner gets an email"):o.o==="remind"?T("Lời nhắn thêm (không bắt buộc)","Extra message (optional)"):T("Nội dung trao đổi","Message"));
}
function formHtml(){
  var f=A.form||(A.form={ pics:[], title:"", kind:"other", acc:"", due:(function(){ var d=new Date(); d.setDate(d.getDate()+2); return iso(d); })(), note:"", q:"", rid:"" }), ac=[]; try{ ac=(C.accs&&C.accs())||[]; }catch(_){}
  return (A.err["new"]?'<div class="i wn">'+E(A.err["new"])+'</div>':"")+'<div class="fm"><div class="fl"><label for="gv-q">'+T("Giao cho","Assign to")+' <small>('+T("chọn một hoặc nhiều người, mỗi người nhận một việc riêng","one or more people, each gets their own task")+')</small></label><input id="gv-q" placeholder="'+T("Tìm tên…","Search…")+'" value="'+E(f.q||"")+'" autocomplete="off"><div class="pp" id="gv-pp"></div></div>'
    +'<div class="fl"><label for="gv-t">'+T("Công việc","Task")+'</label><input id="gv-t" maxlength="200" value="'+E(f.title)+'" placeholder="'+T("VD: Gửi danh sách khách tham dự sự kiện","e.g. Send the event attendee list")+'"></div>'
    +'<div><label for="gv-d">'+T("Hạn","Due date")+'</label><input type="date" id="gv-d" min="'+today()+'" value="'+E(f.due)+'"></div><div><label for="gv-k">'+T("Loại việc","Type")+'</label><select id="gv-k">'+KIND.map(function(k){ return '<option value="'+k[0]+'"'+(k[0]===f.kind?" selected":"")+'>'+T(k[1],k[2])+'</option>'; }).join("")+'</select></div>'
    +'<div class="fl"><label for="gv-a">'+T("Khách hàng, địa bàn","Customer, account")+' <small>('+T("không bắt buộc","optional")+')</small></label><input id="gv-a" list="gv-al" value="'+E(f.acc)+'"><datalist id="gv-al">'+ac.slice(0,1500).map(function(x){ return '<option value="'+E(x)+'">'; }).join("")+'</datalist></div>'
    +'<div class="fl"><label for="gv-n">'+T("Nội dung, yêu cầu","Details")+'</label><textarea id="gv-n" maxlength="2000">'+E(f.note)+'</textarea></div></div>'
    +'<div class="m">'+T("Người nhận có email kèm hạn, thông báo ở Report Hub và CRM, và được nhắc mỗi sáng khi đến hạn hoặc quá hạn.","The person gets an email with the due date, a notification in Report Hub and CRM, and a reminder every morning when it is due or overdue.")+'</div><div class="ac" style="justify-content:flex-end">'+B("add",A.busy?T("Đang gửi…","Sending…"):T("Giao việc","Assign")+(f.pics.length>1?" ("+f.pics.length+")":""),"p")+'</div>';
}
function people(){
  var e=$("gv-pp"), f=A.form; if(!e||!f) return; var q=nd(f.q), G={}, P=((A.d&&A.d.people)||[]).filter(function(u){ return lo(u.p)!==lo(me()); });
  P.forEach(function(u){ if(q&&nd(u.p).indexOf(q)<0&&nd(u.d).indexOf(q)<0&&f.pics.indexOf(u.p)<0) return; (G[u.d||"MMH"]=G[u.d||"MMH"]||[]).push(u.p); });
  e.innerHTML=Object.keys(G).sort().map(function(d){ return '<small>'+E(d)+'</small><div class="ch">'+G[d].map(function(p){ var on=f.pics.indexOf(p)>=0; return '<button type="button" class="c'+(on?" on":"")+'" data-g="pic" data-v="'+E(p)+'" aria-pressed="'+on+'">'+E(p)+'</button>'; }).join("")+'</div>'; }).join("")||'<span class="s">'+(P.length?T("Không tìm thấy.","No match."):T("Đang tải danh sách nhân sự…","Loading people…"))+'</span>';
}
function put(it){ if(!it||!A.d) return; ["mine","byMe"].forEach(function(k){ A.d[k]=(A.d[k]||[]).map(function(a){ return a.id===it.id?it:a; }); }); }
function find(id){ return mine().concat(by()).filter(function(a){ return a.id===id; })[0]; }
function run(id,p,msg,fin){ if(A.busy) return; A.busy=true; A.err[id]=""; draw(); return call(p).then(function(r){ A.busy=false; if(!r||!r.ok){ A.err[id]=(r&&r.error)||T("Chưa gửi được. Thử lại.","Not sent. Please try again."); if(!A.act[id]&&id!=="new") toast(A.err[id],"err"); } else { put(r.item); delete A.act[id]; if(fin) fin(r); toast(msg,"ok"); } if(on()) draw(); pb(); return r; }); }
function go(g,v){
  grab(); var i=v.split("~"), a;
  if(g==="close") return close(); if(g==="tab"){ A.tab=v; A.ask=""; A.act={}; A.hl=""; draw(); return seen(); } if(g==="flt"){ A.flt=v; return draw(); }
  if(g==="meet"){ var H=i[0], x=acts().filter(function(z){ return z.act.id===i[1]; })[0]; if(!x) return; var L=HOPDK.items().filter(function(z){ return z.slot===x.slot; })[0], n=(L.acts||[]).map(function(z){ return z.id; }).indexOf(i[1]); return HOPDK.open(H+"."+(n+2),function(){ if(on()) draw(); pb(); }); }
  if(g==="act"){ A.act={}; A.err={}; if(i[1]){ a=find(i[0]); A.act[i[0]]={ o:i[1], p:Math.min(90,Math.round(((a&&a.pct)||0)/10)*10), t:/prog|done/.test(i[1])?(a&&a.result)||"":"" }; } draw(); var t=$("gv-u-"+i[0])||$("gv-x-"+i[0]); if(t) t.focus(); return; }
  if(g==="send"){ var o=A.act[v]; if(!o) return; var tx=String(o.t||"").trim();
    if(o.o==="redue"&&!o.u){ A.err[v]=T("Chọn hạn mới.","Choose the new date."); return draw(); } if((o.o==="redue"||o.o==="reply"||o.o==="done")&&!tx){ A.err[v]=o.o==="redue"?T("Ghi lý do đề xuất lại hạn.","Write the reason."):o.o==="done"?T("Ghi kết quả trước khi hoàn thành.","Write the result before completing."):T("Nhập nội dung.","Write a message."); return draw(); }
    return run(v,o.o==="prog"?{ op:"prog", id:v, pct:o.p||0, result:tx }:o.o==="done"?{ op:"done", id:v, result:tx }:o.o==="redue"?{ op:"redue", id:v, due:o.u, text:tx }:{ op:o.o, id:v, text:tx },
      { prog:T("Đã lưu tiến độ","Progress saved"), done:T("Đã hoàn thành, người giao nhận được email","Completed, the assigner gets an email"), redue:T("Đã gửi đề xuất tới người giao","Proposal sent to the assigner"), reply:T("Đã gửi","Sent"), remind:T("Đã gửi nhắc việc","Reminder sent") }[o.o]); }
  if(g==="ansok"||g==="ansno") return run(v,{ op:"askans", id:v, ok:g==="ansok"?1:0 },g==="ansok"?T("Đã đồng ý hạn mới","New date accepted"):T("Đã giữ hạn cũ","Current date kept"));
  if(g==="undo") return run(v,{ op:"done", id:v, undo:1 },T("Đã mở lại việc","Task reopened"),function(){ A.flt="open"; });
  if(g==="cancel"){ if(A.ask!==v){ A.ask=v; return draw(); } A.ask=""; return run(v,{ op:"cancel", id:v },T("Đã huỷ việc","Task cancelled"),function(){ A.d.byMe=A.d.byMe.filter(function(z){ return z.id!==v; }); }); }
  if(g==="rh"){ a=find(v); if(a){ close(); if(C.openRh) C.openRh(a); else window.open("https://manimedicalhanoi.github.io/MMH-Report/#task="+encodeURIComponent(a.src)+":"+encodeURIComponent(a.no),"_blank"); } return; }
  if(g==="pic"){ var f=A.form; f.pics=f.pics.indexOf(v)>=0?f.pics.filter(function(p){ return p!==v; }):f.pics.concat([v]); people(); var b=document.querySelector('#gv [data-g="add"]'); if(b) b.textContent=T("Giao việc","Assign")+(f.pics.length>1?" ("+f.pics.length+")":""); return; }
  if(g==="add"){ var q=A.form, t0=String(q.title||"").trim(); A.err["new"]=!q.pics.length?T("Chọn người nhận việc.","Choose who gets the task."):!t0?T("Nhập tên công việc.","Enter the task."):!q.due?T("Chọn hạn hoàn thành.","Choose the due date."):q.due<today()?T("Hạn phải từ hôm nay trở đi.","The due date must be today or later."):""; if(A.err["new"]) return draw();
    q.rid=q.rid||"gv"+Date.now().toString(36)+Math.random().toString(36).slice(2,7); var ps=q.pics.join(", ");
    return run("new",{ op:"add", pics:q.pics.join(","), title:t0, kind:q.kind, acc:q.acc, due:q.due, note:q.note, rid:q.rid },T("Đã giao việc cho ","Assigned to ")+ps,function(r){ var ids={}; (r.items||[]).forEach(function(z){ ids[z.id]=1; }); A.d.byMe=(r.items||[]).concat(A.d.byMe.filter(function(z){ return !ids[z.id]; })); A.form=null; A.tab="by"; A.flt="open"; }); }
}
function seen(){ if(A.tab!=="mine"||!on()) return; var L=mine().filter(function(a){ return !a.seen&&!A.seen[a.id]; }).map(function(a){ A.seen[a.id]=1; return a.id; }); if(L.length) call({ op:"seen", ids:L.join(",") }).then(function(){ mine().forEach(function(a){ if(A.seen[a.id]) a.seen=true; }); pb(); }); }
function open(tab,id){ if(!me()) return; A.act={}; A.err={}; A.ask=""; A.hl=id||""; if(tab) A.tab=tab; else if(waits().length&&!mine().some(function(a){ return a.st==="open"; })&&!acts().length) A.tab="by"; else A.tab="mine"; A.flt=id?"all":"open"; draw(); load().then(function(){ if(!on()) return; if(id&&!tab){ A.tab=mine().some(function(a){ return a.id===id; })?"mine":by().some(function(a){ return a.id===id; })?"by":A.tab; } if(!Object.keys(A.act).length&&A.tab!=="new") draw(); else people(); seen(); }); }

/* nhắc khi mở app, 1 lần / ngày: việc đến hạn, quá hạn, việc sau họp chưa có deadline */
function banner(n){
  var t=today(), L=mine().filter(function(a){ return a.st==="open"&&a.due&&a.due<=t; }), M=acts(), op=0, P=M.filter(function(x){ return x.act.st==="plan"&&x.act.due<=t; });
  var td=L.filter(function(a){ return a.due===t; }).length+P.filter(function(x){ return x.act.due===t; }).length, od=L.length+P.length-td, w=waits().length, k="mmh_gv_ban_"+lo(me())+"_"+t;
  if(!(td+od+op+w)||on()) return; try{ if(localStorage.getItem(k)) return; }catch(_){}
  if(window.__tourOn||document.querySelector("#hdk.on")||(C.busy&&C.busy())){ if((n||0)<150) setTimeout(function(){ banner((n||0)+1); },3000); return; }
  var b=document.createElement("div"); b.id="gv-ban"; b.innerHTML='<b>'+T("Việc cần bạn cập nhật","Tasks that need your update")+'</b>'+[td?td+T(" việc đến hạn hôm nay"," due today"):"",od?od+T(" việc quá hạn"," overdue"):"",op?op+T(" việc sau họp chưa có deadline"," follow-up(s) without a deadline"):"",w?w+T(" đề xuất hạn mới chờ bạn xác nhận"," new date(s) waiting for you"):""].filter(Boolean).join(", ")+'. '+T("Vui lòng cập nhật thông tin, tiến độ hoặc đề xuất lại hạn.","Please update the progress or propose a new due date.")+'<div><button type="button" class="p">'+T("Xem","View")+'</button><button type="button">'+T("Để sau","Later")+'</button></div>';
  box(); document.body.appendChild(b); var s=b.querySelectorAll("button"); s[0].onclick=function(){ b.remove(); open(td+od+op?"mine":"by"); }; s[1].onclick=function(){ b.remove(); }; try{ localStorage.setItem(k,"1"); }catch(_){}
}
function hash(){ var m=/^#asg(?:=([\w\-.]+))?$/.exec(decodeURIComponent(String(location.hash||""))); if(!m||!me()) return false; try{ history.replaceState(null,"",location.pathname+location.search); }catch(_){} open("",m[1]||""); return true; }
window.addEventListener("hashchange",hash);
/* chuông Nhắc tôi: link của chính app này mở ngay tại chỗ */
(function bell(n){ var R=window.RHN_CFG; if(!R){ if(n<40) setTimeout(function(){ bell(n+1); },1500); return; } var g=R.go; R.go=function(u){ var s=String(u||""), m=/#(asg|hdk)(=.*)?$/.exec(s); if(m&&s.indexOf(C.home)>=0){ location.hash=m[0]; return true; } return g?g(u):false; }; })(0);
window.GVIEC={ v:"1.1", op:op, seen:function(id){ var a=find(id); if(a&&!a.seen){ a.seen=true; pb(); call({ op:"seen", ids:id }); } }, open:open, close:close, load:load, badge:badge, pb:function(){ pb(); if(on()&&A.tab==="mine"&&!Object.keys(A.act).length&&!A.busy) draw(); }, data:function(){ return A.d; }, tab:function(t){ go("tab",t); }, on:on };
(function wait(n){ var ok=false; try{ ok=!!me()&&!!tk()&&(!C.ready||C.ready()); }catch(_){} if(ok){ pb(); load().then(function(){ if(!hash()) setTimeout(function(){ banner(0); },2500); }); setInterval(pb,5000); setInterval(function(){ if(!document.hidden&&!A.busy) load(); },240000); return; } setTimeout(function(){ wait(n+1); },n>120?10000:1200); })(0);
})();
