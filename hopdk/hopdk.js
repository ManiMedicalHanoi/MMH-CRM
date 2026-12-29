/* ══════ HỌP ĐỊNH KỲ (HOPDK) v1.4 — 29/12/2026 — GIỐNG HỆT ở MMH-Report và MMH-CRM (sửa 1 nơi ⇒ chép sang nơi kia, tăng ?v=) ══════
   Giám đốc yêu cầu: họp nhóm giữa tháng (Meeting 1), cuối tháng (Meeting 2), họp công ty đầu tháng (MMH Monthly Meeting) có SẴN mỗi tháng;
   1 người ghi meeting note tạo sub-task đúng ngày họp ⇒ mọi thành viên tự có cuộc họp đó trong việc, lịch, báo cáo tuần của mình, CHỈ XEM.
   Việc cần follow sau họp: người ghi TÍCH người phụ trách (một hoặc nhiều người) + gõ tên công việc ⇒ mỗi người có luôn 1 việc (To Do, chưa có deadline); người phụ trách điền deadline, tiến độ, kết quả, chia đầu việc nhỏ nếu cần.
   v1.2 (người dùng yêu cầu): Report Hub (CFG.actKey) hiện mỗi việc đó là 1 KEY TASK của người phụ trách, đầu việc nhỏ là sub-task; CRM vẫn là sub-task dưới cuộc họp (Sales chỉ có Key task cố định).
   v1.4 (người dùng yêu cầu): lưu xong bấm Gửi meeting note ⇒ email mọi người tham dự, CC trưởng phòng, Giám đốc; chủ đề tiếng Anh, nội dung tiếng Việt; cuộc họp lần 2 của nhóm trong tháng nối vào email lần 1.
   v1.3 (người dùng yêu cầu): ① áp dụng từ 01/2027, bắt đầu bằng họp công ty đầu tháng; meeting note KHÔNG tính hạn, việc sau họp chưa đặt deadline không tính trễ.
   ② note là MỘT ô rộng, chia TAB (người dùng chốt 29/12/2026, không chia theo từng người): tab đầu = Nội dung chung; họp công ty thêm mỗi phòng ban một tab (việc cần làm chỉ chọn người của phòng ban đó, tab chung chọn cả công ty);
      họp nhóm thêm các hạng mục công việc lớn của nhóm (bảng CAT, đổi tên mục thì sửa ở đây; người phụ trách chính: OWN; loại Key task của hạng mục: KTY). Người ghi thêm được mục riêng. Ô ghi tự giãn theo chữ.
      Lưu vẫn là một đoạn chữ ở cột Note: mỗi phần mở đầu bằng dòng "■ <tên phần>", phần trống không ghi; việc sau họp nhớ phần của nó bằng "[<tên phần>]" ở đầu cột Work ⇒ máy chủ, email, báo cáo tuần không đổi.
   ③ trang mới của Report Hub (trang/trang.js) có mục Họp riêng, dùng chung HOPDK.model / commit / draft / actDo / mailTo.
   Máy chủ: Training Hub ▸ RH_Meeting.gs (mtgBoot / mtgSave / mtgDel / mtgTeam), RH_MeetFollow.gs (mtgAct, mtgMail, email sáng). Báo cáo tuần: MMH_Meeting.gs ở từng backend.
   App khai báo trước khi nạp: window.HOPDK_CFG = { url, me():PIC, lang():"vi"|"en", paint():vẽ lại, toast(chữ, "ok"|"err"|"warn"), ready():bool, ref(mã cuộc họp):HTML tổng hợp để tham khảo khi ghi note (CRM) }.
   Ghi: hiện ngay trên máy, hàng đợi lưu ở localStorage, mất mạng / máy chủ bận ⇒ tự gửi lại cùng rid. */
(function(){
"use strict";
var C=window.HOPDK_CFG||{}, NAME={ MKT:"Marketing", DENTAL:"Dental Sales", SURG:"Surgical Sales", BO:"Back Office" }, FROM="202701", COM="Nội dung chung", EYE=["Trang"];   /* EYE: Eyeless Sales, chưa có nhóm họp riêng */
/* hạng mục công việc lớn của từng nhóm = các tab của meeting note */
var CAT={ MKT:["Dự án","Sự kiện","Marketing online","Thiết kế","Quà tặng, vật phẩm","Đào tạo","Cải tiến hệ thống","Sản phẩm, claim"], DENTAL:["Doanh số, nhà phân phối","Cơ hội bán hàng, thầu","Khách hàng, địa bàn","Đơn hàng","Đào tạo, thuyết trình"], SURG:["Doanh số, nhà phân phối","Cơ hội bán hàng, thầu","Khách hàng, địa bàn","Đào tạo, thuyết trình"], BO:["Đơn hàng, hàng mẫu","Kho, xuất nhập khẩu","Hồ sơ, đăng ký sản phẩm","Kế toán, thuế","Nhân sự, hành chính"] };
var CATE={ "Nội dung chung":"General", "Sự kiện":"Events", "Dự án":"Projects", "Marketing online":"Online marketing", "Thiết kế":"Design", "Quà tặng, vật phẩm":"Gifts, materials", "Đào tạo":"Training", "Cải tiến hệ thống":"System improvement", "Sản phẩm, claim":"Products, claims", "Doanh số, nhà phân phối":"Sales, distributors", "Cơ hội bán hàng, thầu":"Opportunities, tenders", "Khách hàng, địa bàn":"Customers, field visits", "Đơn hàng":"Orders", "Đào tạo, thuyết trình":"Training, presentations", "Đơn hàng, hàng mẫu":"Orders, samples", "Kho, xuất nhập khẩu":"Warehouse, import and export", "Hồ sơ, đăng ký sản phẩm":"Documents, registration", "Kế toán, thuế":"Accounting, tax", "Nhân sự, hành chính":"HR, admin", "Back Office, kế toán":"Back Office, accounting" };
/* nhóm họp lần lượt theo việc của từng người: người phụ trách chính của hạng mục (đứng đầu, tích sẵn khi thêm việc; đổi được) */
var OWN={ MKT:{ "Dự án":"Thuong", "Sự kiện":"Thuong", "Marketing online":"Minh Trang", "Thiết kế":"Duc Anh", "Quà tặng, vật phẩm":"Trang", "Đào tạo":"Giang", "Cải tiến hệ thống":"Giang", "Sản phẩm, claim":"Giang" } };
/* loại Key task (cột Type) thuộc hạng mục nào: để hiện Key task đang chạy bên cạnh ô ghi */
var KTY={ MKT:[[/training/i,"Đào tạo"],[/data organi|it support|system|web ?app/i,"Cải tiến hệ thống"],[/event|kol/i,"Sự kiện"],[/project/i,"Dự án"],[/digital|online/i,"Marketing online"],[/design/i,"Thiết kế"],[/material|promotion|gift/i,"Quà tặng, vật phẩm"],[/claim|product|research/i,"Sản phẩm, claim"]],
  BO:[[/financ|account|tax/i,"Kế toán, thuế"],[/hr|it support|people/i,"Nhân sự, hành chính"],[/registration|legal|sop|process|risk/i,"Hồ sơ, đăng ký sản phẩm"],[/inventory|logistic|purchas|material/i,"Kho, xuất nhập khẩu"],[/sales support|distributor|promotion|sample/i,"Đơn hàng, hàng mẫu"]] };
function catOf(team,type){ var L=KTY[team]||[]; for(var i=0;i<L.length;i++) if(L[i][0].test(String(type||""))) return L[i][1]; return ""; }
var RUN=false, LD=null, TM0=0, F=null, SURE=0, AFTER=null;
var en=function(){ try{ return C.lang&&C.lang()==="en"; }catch(_){ return false; } }, T=function(v,e){ return en()?e:v; };
function E(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function me(){ try{ return String((C.me&&C.me())||""); }catch(_){ return ""; } }
function lo(s){ return String(s||"").trim().toLowerCase(); }
function has(a,p){ return (a||[]).some(function(x){ return lo(x)===lo(p); }); }
function tk(){ try{ var o=JSON.parse(localStorage.getItem("mmh_tk")||"null"); return o&&o.tk&&(!o.exp||Date.now()<o.exp)?o.tk:""; }catch(_){ return ""; } }
function rd(k,d){ try{ return JSON.parse(localStorage.getItem(k)||"null")||d; }catch(_){ return d; } }
function wr(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){} }
function K(x){ return "mmh_hdk"+(x||"")+":"+lo(me()); }
function D(){ return rd(K(),{ gen:"", teams:[], items:[], me:{}, at:0 }); }
function Q(){ return rd(K("_q"),[]); }
function Qset(q){ wr(K("_q"),q); }
function iso(d){ return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
function today(){ return iso(new Date()); }
function ymAdd(ym,n){ var d=new Date(+ym.slice(0,4),+ym.slice(4)-1+n,1); return d.getFullYear()+("0"+(d.getMonth()+1)).slice(-2); }
function dm(s){ return s?s.slice(8,10)+"/"+s.slice(5,7):""; }
function dmy(s){ return s?dm(s)+"/"+s.slice(0,4):""; }
var WD=["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"], WE=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function wd(s){ return (en()?WE:WD)[new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10),12).getDay()]; }
function toast(m,k){ try{ C.toast(m,k); }catch(_){} }
function paint(){ try{ C.paint(); }catch(_){} try{ window.GVIEC&&GVIEC.pb(); }catch(_){} }

/* ── tên + mã ── (GIỐNG mmh-backend MMH_Meeting.gs ▸ mtgKeyName_ / mtgSubName_) */
function keyName(t,ym,n){ var m=ym.slice(4)+"/"+ym.slice(0,4); return t==="MMH"?"MMH Monthly Meeting · "+m+" (đầu tháng)":NAME[t]+" Meeting "+n+" · "+m+(n===1?" (giữa tháng)":" (cuối tháng)"); }
function subName(x){ return "Meeting note "+(x.team==="MMH"?"MMH Monthly Meeting":NAME[x.team]+" Meeting "+x.n)+" – "+dm(x.date)+(x.from?" ("+x.from+(x.to?"–"+x.to:"")+")":""); }
function noOf(slot){ return "H"+slot.replace(/\|/g,"-"); }                                   /* số tạm của Key task / sub-task ảo */
function slotOf(no){ var m=/^H(MKT|DENTAL|SURG|BO|MMH)-(20\d{4})-([012])(?:\.\d+){0,2}$/.exec(String(no||"")); return m?m[1]+"|"+m[2]+"|"+m[3]:""; }
function shortNo(no){ var m=/^H(MKT|DENTAL|SURG|BO|MMH)-(20\d{4})-([012])((?:\.\d+){0,2})$/.exec(String(no||"")); return m?(m[1]==="MMH"?"HM":"H"+m[3])+(m[4]||""):no; }

/* ── dữ liệu ── */
function items(){
  var a=D().items.slice();
  Q().forEach(function(q){
    if(q.act==="act"){ a=a.map(function(x){ return x.slot!==q.slot?x:mix(mix({},x),{ acts:(x.acts||[]).map(function(c){ return c.id===q.aid?mix(mix({},c),{ due:q.due, pct:q.op==="done"?100:q.pct, res:q.result, st:q.op==="done"?"done":"plan", subs:q.subs||c.subs, _q:1 }):c; }) }); }); return; }
    if(q.act==="del"){ a=a.filter(function(x){ return x.id!==q.id; }); return; }
    var s=q.slot.split("|"), old=a.filter(function(x){ return x.slot===q.slot; })[0];
    var it={ id:q.id||q.rid, slot:q.slot, team:s[0], ym:s[1], n:+s[2], date:q.date, from:q.from, to:q.to, by:old?old.by:me(), pics:q.pics, note:q.note, done:!!q.note, acts:(q.acts||[]).map(function(c,i){ var o=((old&&old.acts)||[]).filter(function(z){ return z.id===c.id; })[0]; return o?mix(mix({},o),{ pic:c.pic, task:c.task, work:c.work }):{ id:"t"+i, pic:c.pic, task:c.task, work:c.work, st:"open", _q:1 }; }), ver:old?old.ver:0, mail:old?old.mail:"", at:"", _q:1 };
    a=a.filter(function(x){ return x.slot!==q.slot; }).concat([it]);
  });
  return a;
}
function info(slot, its){
  var s=slot.split("|"), d=D(), t=d.teams.filter(function(x){ return x.id===s[0]; })[0]||{ id:s[0], name:NAME[s[0]]||"MMH", note:[], members:[] }, x=(its||items()).filter(function(i){ return i.slot===slot; })[0]||null, m=d.me||{};
  var a=s[1].slice(0,4)+"-"+s[1].slice(4)+"-", last=("0"+new Date(+s[1].slice(0,4),+s[1].slice(4),0).getDate()).slice(-2), w={ 0:["01","10"], 1:["11","20"], 2:["21",last] }[s[2]];
  var sec=has(t.note,me());
  return { slot:slot, team:s[0], ym:s[1], n:+s[2], t:t, item:x, name:keyName(s[0],s[1],+s[2]), note:t.note||[], member:has(t.members,me()), sec:sec, boss:!!m.boss,
    can:!!m.admin||(t.note&&t.note.length?sec:has(t.members,me())), edit:!!x&&(!!m.admin||sec||lo(x.by)===lo(me())), a:a+w[0], b:a+w[1] };
}
/* các cuộc họp của nhóm trong danh sách teams: đã tạo + có sẵn (chưa tạo) của tháng này, tháng sau, tháng trước tới ngày 07 */
function slots(teams){
  var its=items(), out={}, cur=today().slice(0,4)+today().slice(5,7), L=[cur,ymAdd(cur,1)]; if(+today().slice(8)<=7) L.push(ymAdd(cur,-1));
  its.forEach(function(x){ if(teams.indexOf(x.team)>=0) out[x.slot]=1; });
  teams.forEach(function(t){ L.forEach(function(ym){ if(ym<FROM) return; (t==="MMH"?[0]:[1,2]).forEach(function(n){ out[t+"|"+ym+"|"+n]=1; }); }); });
  return Object.keys(out).map(function(s){ return info(s,its); }).sort(function(p,q){ return p.a<q.a?-1:p.a>q.a?1:p.team<q.team?-1:1; });
}
/* Key task ảo cho danh sách việc. o: { teams, frac (tiến độ 0–1), key(k) / sub(s) bổ sung trường của app } */
function keys(o){
  if(!me()||!D().teams.length) return []; var out=[];
  slots(o.teams).filter(function(s){ return s.member||s.boss&&s.item||(s.item&&has(s.item.pics,me()))||s.sec; }).forEach(function(s){
    var x=s.item, mine=x?(has(x.pics,me())||lo(x.by)===lo(me())):s.member, no=noOf(s.slot), one=o.frac?1:100, done=!!(x&&(x.note||x.done)), past=!!x&&x.date<today();
    var by=x?x.by:(s.note[0]||""), base={ row:0, vSrc:"meet", vMeta:null, type:"Meeting", revised:"", priority:false, __hdk:s.slot, __by:by };
    var k=mix({ no:no, keyTask:s.name, subTask:"", pic:mine?me():by, fy:"", month:s.ym, start:x?x.date:s.a, planned:x?x.date:s.b, status:done?"Completed":"To Do", progress:done?one:0, actual:done?x.date:"", result:"", subs:[] },base);
    out.push(k);
    if(!x){ k.result=s.can?T("Chưa có meeting note. Tạo đúng ngày họp.","No meeting note yet. Create it on the meeting day."):T("Có sẵn, không cần tạo. ","Already set up, no need to create it. ")+(s.note.length?s.note.join(", ")+T(" sẽ ghi meeting note."," will write the meeting note."):""); k.__open=1; return; }
    var by1=lo(x.by)===lo(me()), st=done||(past&&!by1)?"Completed":"To Do", nm=subName(x);
    k.subs=[mix({ no:no+".1", parentNo:no, name:nm, subTask:nm, pic:k.pic, start:x.date, planned:x.date, status:st, progress:st==="Completed"?one:0, actual:st==="Completed"?x.date:"", tm:x.from?x.from+(x.to?"-"+x.to:""):"",
      result:x.note||(by1?"":T("Người ghi meeting note: ","Meeting note by: ")+x.by) },base)];
    (x.acts||[]).forEach(function(a,i){
      var no1=no+"."+(i+2), v=mix(mix({ no:no1, parentNo:no, name:a.task, subTask:a.task, pic:a.pic, start:x.date, planned:a.due||"", status:a.st==="done"?"Completed":a.pct?"In Progress":"To Do", progress:a.st==="done"?one:o.frac?(a.pct||0)/100:a.pct||0, actual:a.st==="done"?String(a.doneAt||today()).slice(0,10):"",
        result:a.res||(a.st==="open"?T("Chưa có deadline.","No deadline yet."):"") },base),{ __act:a.id });
      if(!C.actKey){ v.result+=subTxt(a); k.subs.push(v); return; }
      /* Report Hub: Key task riêng của người phụ trách, đầu việc nhỏ = sub-task */
      var from=T("Từ ","From ")+s.name.replace(/ \([^)]*\)$/,"")+".", kk=mix(mix({},v),{ keyTask:a.task, subTask:"", parentNo:"", fy:"", month:s.ym, result:from+(v.result?" "+v.result:""), subs:[] });
      if((a.subs||[]).length) kk.subs=a.subs.map(function(z,j){ var d=a.st==="done"||z.s; return mix(mix({ no:no1+"."+(j+1), parentNo:no1, name:z.n, subTask:z.n, pic:a.pic, start:x.date, planned:z.d||a.due||"", status:d?"Completed":"To Do", progress:d?one:0, actual:d?String(z.d||a.due||"").slice(0,10):"", result:"" },base),{ __act:a.id, __subi:j }); });
      else { kk.selfTask=true; kk.subs=[mix(mix({},v),{ __isKeyRow:true, parentNo:"", result:kk.result })]; }
      out.push(kk);
    });
    if(C.actKey) return;
    var left=(x.acts||[]).filter(function(a){ return a.st!=="done"&&lo(a.pic)===lo(me()); }).length; if(done&&left){ k.status="In Progress"; k.progress=o.frac?.5:50; k.actual=""; }
  });
  return out;
}
/* đầu việc nhỏ in kèm kết quả (CRM, xem nhanh) */
function subTxt(a){ return (a.subs||[]).map(function(z){ return "\n"+(z.s||a.st==="done"?T("Xong: ","Done: "):T("Còn: ","To do: "))+z.n+(z.d&&!z.s?" ("+dm(z.d)+")":""); }).join(""); }
function mix(a,b){ for(var i in b) a[i]=b[i]; return a; }
/* xem việc của người khác ⇒ PIC hiển thị = người đang lọc (nếu có dự họp), không lọc / lọc chính mình ⇒ chính mình */
function fit(list, sel){
  sel=(sel||[]).filter(Boolean); var m=me(), its=null;
  (list||[]).forEach(function(k){ if(!k||!k.__hdk||k.__act) return; if(!its) its=items(); var s=info(k.__hdk,its), P=s.item?s.item.pics.concat([s.item.by]):s.t.members, p=has(P,m)?m:k.__by;
    if(sel.length&&!has(sel,p)){ var h=sel.filter(function(z){ return has(P,z); })[0]; if(h) p=h; }
    k.pic=p; (k.subs||[]).forEach(function(z){ if(!z.__act) z.pic=p; }); });
  return list;
}
/* quá hạn: chỉ việc sau họp mà người phụ trách ĐÃ đặt deadline; meeting note không tính hạn */
function late(o){ var s=o&&o.__hdk?info(o.__hdk):null; if(!s) return false; var x=s.item; if(o.__act){ var a0=x&&aOf(x,o.__act); return !a0?false:o.__subi==null?lateAct(x,a0):lateSub(a0,o.__subi); } return false; }

function aOf(x,id){ return ((x&&x.acts)||[]).filter(function(a){ return a.id===id; })[0]||null; }
function lateAct(x,id){ var a=typeof id==="object"?id:aOf(x,id); return !!a&&lo(a.pic)===lo(me())&&a.st==="plan"&&!!a.due&&a.due<today(); }
function lateSub(a,j){ var z=(a.subs||[])[j], d=z&&(z.d||a.due); return !!z&&!z.s&&a.st!=="done"&&lo(a.pic)===lo(me())&&!!d&&d<today(); }
function myActs(){ var L=[]; items().forEach(function(x){ (x.acts||[]).forEach(function(a){ if(lo(a.pic)===lo(me())) L.push({ slot:x.slot, no:noOf(x.slot), meet:keyName(x.team,x.ym,x.n), date:x.date, act:a, late:lateAct(x,a) }); }); }); return L; }

/* ── khung có sẵn của meeting note ── */
function frames(s){
  var tm=D().teams, mb=function(id){ var t=tm.filter(function(z){ return z.id===id; })[0]; return t?t.members.slice():[]; }, L=[{ id:"*", name:COM, pics:s.t.members.slice(), all:1 }];
  if(s.team!=="MMH") return L.concat((CAT[s.team]||[]).map(function(n){ var o=(OWN[s.team]||{})[n]||"", m=s.t.members.slice(); if(!has(m,o)) o=""; if(o) m=[o].concat(m.filter(function(p){ return lo(p)!==lo(o); })); return { id:n, name:n, pics:m, ow:o }; }));
  return L.concat([["MKT","Marketing"],["DENTAL","Dental Sales"],["SURG","Surgical Sales"],["EYE","Eyeless Sales"],["BO","Back Office, kế toán"]].map(function(z){ return { id:z[0], name:z[1], pics:z[0]==="EYE"?EYE.slice():mb(z[0]) }; }));
}
function secName(f){ return en()&&CATE[f.name]||f.name; }
/* mục người ghi tự thêm */
function addSec(m,n){ n=String(n||"").replace(/[\[\]■\n]/g," ").replace(/\s+/g," ").trim().slice(0,60); if(!n) return -1; for(var i=0;i<m.secs.length;i++) if(lo(m.secs[i].name)===lo(n)) return i; m.secs.push({ id:n, name:n, pics:info(m.slot).t.members.slice(), own:1, t:"", acts:[] }); return m.secs.length-1; }
/* chữ đã lưu ⇒ từng phần. Chữ không có dòng "■ …" nằm ở Nội dung chung; mục người ghi tự thêm = tab riêng */
function split(note,L){
  var o={}, cur="*"; String(note||"").split("\n").forEach(function(l){ var m=/^\s*■\s*(.+?)\s*$/.exec(l); if(!m){ o[cur]=o[cur]===undefined?l:o[cur]+"\n"+l; return; }
    var f=L.filter(function(z){ return lo(z.name)===lo(m[1]); })[0]; if(!f){ f={ id:m[1], name:m[1], pics:L[0].pics.slice(), own:1 }; L.push(f); } cur=f.id; });
  Object.keys(o).forEach(function(k){ o[k]=o[k].replace(/^\s*\n|\s+$/g,""); }); return o;
}
function joinS(S){ return S.filter(function(z){ return String(z.t||"").trim(); }).map(function(z){ return "■ "+z.name+"\n"+String(z.t).trim(); }).join("\n\n"); }
/* mẫu dữ liệu của khung ghi note: { date, from, to, pics, secs:[{ id, name, pics, t, acts:[{ task, work, pics, ids, sts }] }], kept } */
function toSecs(s,note,acts){
  var L=frames(s), tx=split(note,L), S=L.map(function(f){ return mix(mix({},f),{ t:tx[f.id]||"", acts:[] }); }), at=function(n){ return S.filter(function(z){ return lo(z.name)===lo(n); })[0]; };
  rowsOf(acts).forEach(function(a){ var m=/^\[([^\]]+)\]\s?/.exec(a.work), z=m&&at(m[1]); if(m&&!z){ z={ id:m[1], name:m[1], pics:s.t.members.slice(), own:1, t:"", acts:[] }; S.push(z); } if(m) a.work=a.work.slice(m[0].length); (z||S[0]).acts.push(a); });
  return S;
}
function fromSecs(m){ var A=[]; m.secs.forEach(function(z){ z.acts.forEach(function(a){ A.push({ task:a.task, work:("["+z.name+"] "+String(a.work||"").trim()).trim(), pics:a.pics, ids:a.ids||{}, sts:a.sts||{} }); }); }); return { date:m.date, from:m.from, to:m.to, pics:m.pics, note:joinS(m.secs), acts:A }; }
function model(slot){
  var s=info(slot), x=s.item, kept=rd(K("_d|"+slot),null), t=today(), t0=t>=s.a.slice(0,8)+"01"&&t<=s.b?t:s.a;
  var d=x?{ date:x.date, from:x.from, to:x.to, pics:x.pics.slice(), note:x.note, acts:x.acts||[] }:{ date:t0, from:"", to:"", pics:s.t.members.slice(), note:"", acts:[] };
  var sig=function(z){ return String(z.note||"").trim()+"|"+flat(rowsOf(z.acts)).map(function(a){ return a.pic+a.task+a.work.replace(/^\[[^\]]+\]\s?/,""); }).sort().join("|"); }, k=kept&&sig(kept)!=="|"&&sig(kept)!==sig(d);
  if(k){ d.note=kept.note; if(kept.acts) d.acts=kept.acts; if(!x){ d.date=kept.date||d.date; d.from=kept.from||""; d.to=kept.to||""; d.pics=kept.pics||d.pics; } }
  return { slot:slot, date:d.date, from:d.from, to:d.to, pics:d.pics, secs:toSecs(s,d.note,d.acts), kept:!!k };
}
function draft(m){ var d=fromSecs(m); if(d.note||d.acts.some(function(a){ return String(a.task||"").trim(); })) wr(K("_d|"+m.slot),d); }
/* kiểm + lưu. Trả "" nếu đã đưa vào hàng đợi, ngược lại là câu báo thiếu */
function commit(m){
  var s=info(m.slot), x=s.item, d=fromSecs(m), lim=iso(new Date(+s.ym.slice(0,4),+s.ym.slice(4),10)); if(x?!s.edit:!s.can) return T("Chỉ người ghi meeting note cập nhật được.","Only the note taker can update it."); if(x&&x._q) return T("Đang lưu lần trước, chờ vài giây rồi bấm lại.","Still saving, please try again in a few seconds.");
  d.acts=d.acts.filter(function(a){ return String(a.task||"").trim()||String(a.work||"").replace(/^\[[^\]]+\]\s*/,"")||flat([a]).some(function(z){ return z.id; }); });
  var bad=!d.date?T("Chọn ngày họp.","Choose the meeting date."):(d.date<iso(new Date(+s.ym.slice(0,4),+s.ym.slice(4)-1,-4))||d.date>lim)?T("Ngày họp phải thuộc tháng ","The date must be in ")+s.ym.slice(4)+"/"+s.ym.slice(0,4)+".":d.to&&(!d.from||d.to<=d.from)?T("Giờ kết thúc phải sau giờ bắt đầu.","The end time must be after the start time."):!d.pics.length?T("Chọn người tham dự.","Choose the attendees."):d.acts.some(function(a){ return !a.pics.length||!String(a.task||"").trim(); })?T("Mỗi việc cần làm cần có tên và người phụ trách.","Each task needs a name and a person in charge."):"";
  if(bad) return bad; try{ localStorage.removeItem(K("_d|"+m.slot)); }catch(_){}
  push({ act:"save", id:x?x.id:"", ver:x?x.ver:"", slot:m.slot, date:d.date, from:d.from, to:d.to, pics:d.pics, note:d.note, acts:flat(d.acts).map(function(a){ return { id:a.id, pic:a.pic, task:a.task, work:a.work }; }) }); return "";
}
/* cập nhật việc sau họp của tôi: op = upd | done | reopen. Trả "" hoặc câu báo thiếu */
function actDo(slot,id,op,d){
  var a=aOf(info(slot).item,id), bad=""; if(!a) return T("Việc này không còn trong cuộc họp.","This task is no longer in the meeting."); d=mix({ due:a.due||"", pct:a.pct||0, result:a.res||"", reason:"", subs:a.subs },d||{});
  if(op!=="reopen") bad=!d.due&&op!=="done"&&d.needDue?T("Điền deadline.","Enter the deadline."):d.due&&d.due!==a.due&&d.due<today()?T("Deadline phải từ hôm nay trở đi.","The deadline must be today or later."):a.due&&d.due>a.due&&!String(d.reason||"").trim()?T("Ghi lý do lùi deadline để cả nhóm biết.","Write why the deadline moves so the team knows."):op==="done"&&!String(d.result||"").trim()?T("Ghi kết quả trước khi hoàn thành.","Write the result before completing."):(d.subs||[]).some(function(z){ return z.d&&!String(z.n||"").trim(); })?T("Còn dòng chưa ghi tên: ","Missing name: ")+tSub().toLowerCase()+".":"";
  if(bad) return bad; try{ localStorage.removeItem(K("_d|"+id)); }catch(_){}
  push({ act:"act", slot:slot, aid:id, op:op, due:d.due||(op==="done"?today():""), pct:op==="reopen"?90:+d.pct||0, result:op==="reopen"?a.res:String(d.result||"").trim(), reason:String(d.reason||"").trim(), subs:op==="reopen"?undefined:(d.subs||[]).map(function(z){ return { n:String(z.n||"").trim(), d:z.d||"", s:z.s?1:0 }; }).filter(function(z){ return z.n; }) }); return "";
}
function mailTo(slot){
  var x=info(slot).item; if(!x) return Promise.reject(new Error("")); return post("mtgMail",{ id:x.id, rid:"mm"+Date.now().toString(36) }).then(function(j){ if(!j||!j.ok) throw new Error((j&&j.error)||""); if(j.item){ var d=D(); d.items=d.items.filter(function(z){ return z.slot!==j.item.slot; }).concat([j.item]); wr(K(),d); paint(); } return j; });
}

/* ── máy chủ ── */
function post(action,p){
  var b=mix({ tk:tk() },p||{}), ac=window.AbortController?new AbortController():null, t=setTimeout(function(){ if(ac) ac.abort(); },60000);
  return fetch(C.url+"?action="+action,{ method:"POST", credentials:"omit", headers:{ "Content-Type":"application/x-www-form-urlencoded;charset=UTF-8" }, body:"action="+action+"&payload="+encodeURIComponent(JSON.stringify(b)), signal:ac?ac.signal:undefined })
    .then(function(r){ clearTimeout(t); return r.json(); },function(e){ clearTimeout(t); throw e; });
}
function take(j){ var d=D(), old=JSON.stringify([d.items,d.teams,d.me]); d={ gen:j.gen, teams:j.teams||[], items:j.items||[], me:j.me||{}, people:j.people||[], at:Date.now() }; wr(K(),d); if(JSON.stringify([d.items,d.teams,d.me])!==old){ paint(); if(F&&(F.v==="list"||F.v==="view")) draw(); } }
function load(force){
  if(!me()||!tk()||!C.url) return Promise.resolve(null); if(LD) return LD;
  var d=D(); if(!force&&(Date.now()-(d.at||0)<240000||Date.now()-TM0<60000)) return Promise.resolve(d); TM0=Date.now();
  var who=me();
  return (LD=post("mtgBoot",{ since:d.teams.length?d.gen:"" }).then(function(j){ LD=null; if(who!==me()||!j||!j.ok) return null; if(j.same){ d=D(); d.at=Date.now(); wr(K(),d); return d; } take(j); return D(); },function(){ LD=null; return null; }));
}
function push(q){ q.rid="mt"+Date.now().toString(36)+Math.random().toString(36).slice(2,8); var a=Q().filter(function(x){ return !(q.act==="save"&&x.act==="save"&&x.slot===q.slot&&x.n===undefined&&!x._run); }); a.push(q); Qset(a); paint(); pump(); }
function pump(){
  if(RUN||!me()||!tk()) return; var a=Q(), q=a[0]; if(!q) return; RUN=true; q._run=1; Qset(a); var who=me();
  var p=q.act==="del"?{ id:q.id, ver:q.ver, rid:q.rid }:q.act==="act"?{ id:q.aid, op:q.op, due:q.due, pct:q.pct, result:q.result, reason:q.reason, subs:q.subs, rid:q.rid }:{ id:q.id||"", slot:q.slot, ver:q.ver||"", date:q.date, from:q.from, to:q.to, pics:q.pics, note:q.note, acts:q.acts, rid:q.rid };
  var drop=function(){ Qset(Q().filter(function(x){ return x.rid!==q.rid; })); };
  var again=function(){ RUN=false; if(who!==me()) return; var b=Q(); if(!b[0]) return; b[0].n=(b[0].n||0)+1; Qset(b); setTimeout(pump,Math.min(60,3*Math.pow(2,b[0].n-1))*1000); };
  post(q.act==="del"?"mtgDel":q.act==="act"?"mtgAct":"mtgSave",p).then(function(j){
    if(!j||j.code==="BUSY"||j.code==="FATAL") return again(); RUN=false; if(who!==me()) return; drop(); var d=D();
    if(!j.ok){
      if(q.act!=="del") wr(K("_d|"+(q.aid||q.slot)),q); if(j.item) d.items=d.items.filter(function(x){ return x.slot!==j.item.slot; }).concat([j.item]); wr(K(),d); paint();
      toast((q.act==="act"?T("Chưa lưu được công việc: ","The task was not saved: "):T("Chưa lưu được meeting note: ","The meeting note was not saved: "))+(j.error||"")+(q.act==="save"&&q.note?T(" Nội dung vừa ghi được giữ lại, mở lại cuộc họp để xem."," Your text is kept, open the meeting again to see it."):""),"err"); load(true);
    } else {
      if(q.act==="del") d.items=d.items.filter(function(x){ return x.id!==q.id; });
      else if(j.item){ d.items=d.items.filter(function(x){ return x.slot!==j.item.slot; }).concat([j.item]); var b=Q(); b.forEach(function(x){ if(x.act!=="act"&&(x.slot===j.item.slot||x.id===q.rid)){ x.id=j.item.id; x.ver=j.item.ver; } }); Qset(b); }
      wr(K(),d); paint(); if(F&&F.v==="view") draw();
    }
    pump();
  },again);
}

/* ── khung ── */
var CSS='#hdk{position:fixed;inset:0;z-index:10050;background:rgba(15,30,45,.42);display:none;align-items:center;justify-content:center;padding:16px;font-family:Aptos,"Segoe UI",sans-serif}#hdk.on{display:flex}'
+'#hdk .bx{background:#fff;border-radius:14px;width:min(640px,100%);max-height:92vh;display:flex;flex-direction:column;color:#22374A;font-size:14px;line-height:1.5}#hdk .bx.w{width:min(760px,100%)}'
+'#hdk .hd{display:flex;align-items:flex-start;gap:12px;padding:16px 20px 12px;border-bottom:1px solid #E6EAEF}#hdk .hd h3{flex:1;margin:0;font-size:17px;line-height:1.35;color:var(--t-ink,#003047);font-weight:700}#hdk .hd button{border:0;background:none;font-size:20px;line-height:1;color:#5E738C;cursor:pointer;padding:4px 6px}'
+'#hdk .bd{padding:14px 20px;overflow:auto;-webkit-overflow-scrolling:touch}#hdk .ft{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;padding:12px 20px;border-top:1px solid #E6EAEF}'
+'#hdk .b{border:1px solid #C3CDD8;background:#fff;color:#22374A;border-radius:9px;padding:8px 15px;font:inherit;font-size:13.5px;cursor:pointer}#hdk .b:hover{border-color:var(--t-pri,#3A5CAA)}#hdk .b.p{background:var(--t-pri,#3A5CAA);border-color:var(--t-pri,#3A5CAA);color:#fff;font-weight:600}#hdk .b.d{color:#A8433F;margin-right:auto}#hdk .b.d.s{background:#A8433F;border-color:#A8433F;color:#fff}#hdk .b.s1{padding:6px 12px;font-size:13px;white-space:nowrap}'
+'#hdk .g{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:10px 12px}#hdk label{display:block;font-weight:600;font-size:13px;color:var(--t-ink,#003047);margin:0 0 4px}#hdk label small{font-weight:400;color:#5E738C}'
+'#hdk input,#hdk select,#hdk textarea{width:100%;box-sizing:border-box;border:1px solid var(--fld-line,#C3CDD8);border-radius:9px;padding:9px 11px;font:inherit;font-size:14px;color:#22374A;background:#fff;min-width:0}#hdk textarea{min-height:180px;resize:vertical;line-height:1.55}#hdk input:focus,#hdk select:focus,#hdk textarea:focus{outline:none;border-color:var(--t-pri,#3A5CAA);box-shadow:0 0 0 3px rgba(58,92,170,.14)}'
+'#hdk .f{margin-top:14px}#hdk .ch{display:flex;flex-wrap:wrap;gap:6px}#hdk .c{border:1px solid #C3CDD8;background:#fff;color:#5E738C;border-radius:16px;padding:4px 12px;font:inherit;font-size:13px;cursor:pointer}#hdk .c.on{background:var(--t-soft,#F0F7FF);border-color:var(--t-pri,#3A5CAA);color:var(--t-ink,#003047);font-weight:600}#hdk span.c{cursor:default}'
+'#hdk .kv{display:grid;grid-template-columns:130px 1fr;gap:7px 12px}#hdk .kv dt{color:#5E738C}#hdk .kv dd{margin:0;overflow-wrap:anywhere}#hdk .nt{white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid #E6EAEF;background:#FAFBFC;border-radius:10px;padding:12px 14px;margin-top:6px}#hdk .nt a{color:var(--t-pri,#3A5CAA)}'
+'#hdk .i{background:var(--t-soft,#F0F7FF);border:1px solid var(--t-line,#CFE2F3);border-radius:10px;padding:10px 13px;margin:0 0 12px;font-size:13.5px}#hdk .i.wn{background:#FFF8E8;border-color:#E3B45A;color:#5A3B00}#hdk .m{color:#5E738C;font-size:12.5px;margin-top:8px}'
+'#hdk .r{display:flex;align-items:center;gap:12px;border:1px solid #E6EAEF;border-radius:10px;padding:10px 13px;margin:8px 0 0}#hdk .r .x{flex:1;min-width:0}#hdk .r b{display:block;color:var(--t-ink,#003047);font-weight:600}#hdk .r small{color:#5E738C;font-size:12.5px}#hdk .r.ok{border-color:#BFE0C9;background:#F6FBF7}#hdk .r .lt{color:#A8433F;font-weight:600}'
+'#hdk .nv{display:flex;align-items:center;gap:8px;margin-bottom:6px}#hdk .nv b{min-width:120px;text-align:center;color:var(--t-ink,#003047)}#hdk .h4{font-weight:700;color:var(--t-ink,#003047);margin:18px 0 0}#hdk .tm{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid #EEF1F5}#hdk .tm .x{flex:1;min-width:0}'
+'#hdk .bx.xl{width:min(1320px,97vw);height:93vh;max-height:93vh}#hdk .xl .bd{flex:1;display:flex;flex-direction:column;min-height:0}#hdk .bx.xl{width:min(1180px,97vw)}#hdk .mt0{display:grid;grid-template-columns:repeat(3,minmax(0,190px));gap:10px 14px}#hdk .at0{margin:12px 0 0}#hdk .at0 summary{cursor:pointer;color:#5E738C;font-size:13.5px;padding:4px 0}#hdk .at0 summary b{color:var(--t-ink,#003047)}#hdk .at0 .ch{margin-top:8px}#hdk .tbs{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 10px}#hdk .tb1{border:1px solid #C3CDD8;background:#fff;color:#4A5D72;border-radius:9px;padding:7px 13px;font:inherit;font-size:13.5px;cursor:pointer;white-space:nowrap}#hdk .tb1.has{color:var(--t-ink,#003047);font-weight:600;border-color:#9DB4C7}#hdk .tb1.on{background:var(--t-pri,#3A5CAA);border-color:var(--t-pri,#3A5CAA);color:#fff;font-weight:600}#hdk .tb1 i{font-style:normal;margin-left:5px;opacity:.85}#hdk .tb1.add{border-style:dashed}#hdk .nws{display:flex;gap:8px;margin:0 0 10px;max-width:420px}#hdk .nb{flex:1;display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,340px);gap:18px;align-items:stretch;min-height:340px}#hdk .nl{display:flex}#hdk .nl textarea{flex:1;min-height:100%;field-sizing:content;resize:none;font-size:15px;line-height:1.65;padding:14px 16px}#hdk .nr>label{font-size:14.5px}#hdk .nr .b{margin-top:10px}#hdk .nt .sh1{display:block;margin-top:2px;color:var(--t-ink,#003047)}#hdk .rf{margin:0 0 8px}#hdk .rf .rb{margin-top:8px;max-height:36vh;overflow:auto;border:1px solid var(--t-line,#CFE2F3);background:#FAFCFE;border-radius:10px;padding:10px 14px;font-size:13px}#hdk .rf ul{margin:4px 0;padding-left:18px}'
+'#hdk .ar{border:1px solid #DCE4EC;border-radius:11px;padding:10px 12px 12px;margin-top:10px}#hdk .ar .at{display:grid;grid-template-columns:1fr 34px;gap:8px;align-items:center}#hdk .ar .at input{font-weight:600}#hdk .ar textarea{min-height:46px;font-size:13px;margin-top:9px}#hdk .x1{border:0;background:none;color:#A8433F;font-size:17px;cursor:pointer;padding:9px 4px}#hdk .ar .ch{margin-top:9px}#hdk .ar .c.on::before{content:"✓ "}#hdk .c:disabled{opacity:.75;cursor:default}#hdk .sb{display:grid;grid-template-columns:22px 1fr 148px 30px;gap:8px;align-items:center;margin-top:7px}#hdk .sb input[type=checkbox]{width:18px;height:18px;padding:0;margin:0;accent-color:var(--t-pri,#3A5CAA)}#hdk .sb.ok input[type=text]{color:#5E738C;text-decoration:line-through}#hdk .q{border-left:0;color:#4A5D72;font-size:13px;white-space:pre-wrap;overflow-wrap:anywhere}#hdk .tg{display:inline-block;border-radius:10px;padding:1px 9px;font-size:12px;background:#F1F4F7;color:#4A5D72;font-weight:600}#hdk .tg.ok{background:#E7F3EC;color:#2F6E53}#hdk .tg.wn{background:#FFF1D6;color:#8A4B00}#hdk .tg.lt{background:#FBEAE8;color:#A8433F}'
+'.hdk-b{border:1px solid var(--t-pri,#3A5CAA);background:#fff;color:var(--t-pri,#3A5CAA);border-radius:8px;padding:4px 11px;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap}.hdk-b.p{background:var(--t-pri,#3A5CAA);color:#fff}'
+'@media(max-width:720px){#hdk{padding:0;align-items:flex-end}#hdk .bx,#hdk .bx.w{width:100%;max-height:94vh;border-radius:16px 16px 0 0}#hdk .g{grid-template-columns:1fr 1fr}#hdk .g .fl{grid-column:1/-1}#hdk input,#hdk select,#hdk textarea{font-size:16px}#hdk .kv{grid-template-columns:1fr;gap:0}#hdk .kv dd{margin-bottom:8px}#hdk .r{flex-wrap:wrap}#hdk .bx.xl{width:100%;height:94vh;max-height:94vh}#hdk .mt0{grid-template-columns:1fr 1fr}#hdk .mt0>:first-child{grid-column:1/-1}#hdk .nb{display:block}#hdk .nl textarea{min-height:44vh;font-size:16px}#hdk .nr{margin-top:16px}#hdk .ar .c{padding:7px 13px}#hdk .sb{grid-template-columns:24px 1fr 30px}#hdk .sb input[type=date]{grid-column:2}#hdk .sb .x1{grid-column:3;grid-row:1}#hdk .ft .b{flex:1}#hdk .ft .b.d{margin:0}}';
(function(){ var s=document.createElement("style"); s.id="hdk-css"; s.textContent=CSS; document.head.appendChild(s); })(); // nạp ngay: nút trong bảng việc cần kiểu trước khi mở hộp
function box(){
  var o=document.getElementById("hdk"); if(o) return o;
  o=document.createElement("div"); o.id="hdk"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); document.body.appendChild(o);
  o.addEventListener("mousedown",function(e){ if(e.target===o&&(!F||(F.v!=="form"&&F.v!=="act"))) close(); });
  o.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("[data-h]"); if(b){ e.preventDefault(); act(b.getAttribute("data-h"),b.getAttribute("data-v")||"",b); } });
  o.addEventListener("input",function(e){ if(F&&F.bad){ F.bad=""; var bx=o.querySelector(".hdk-bad"); if(bx) bx.remove(); } if(F&&F.v==="form"){ grab(); draft(F.d); if(e.target.tagName==="TEXTAREA") grow(e.target); } if(F&&F.v==="act"){ grab(); why(); wr(K("_d|"+F.id),F.d); } });
  o.addEventListener("change",function(e){ if(F&&(F.v==="form"||F.v==="act")){ grab(); if(F.v==="act") why(); } });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&o.classList.contains("on")){ e.stopPropagation(); close(); } },true);
  return o;
}
function show(title,body,foot,wide){ var o=box(); o.innerHTML='<div class="bx'+(wide==="xl"?" xl":wide?" w":"")+'"><div class="hd"><h3>'+title+'</h3><button type="button" data-h="close" aria-label="'+T("Đóng","Close")+'">✕</button></div><div class="bd">'+body+'</div><div class="ft">'+foot+'</div></div>'; o.classList.add("on"); }
function close(){ if(F&&F.v==="form") grab(); F=null; SURE=0; var o=document.getElementById("hdk"); if(o){ o.classList.remove("on"); o.innerHTML=""; } var a=AFTER; AFTER=null; if(a) setTimeout(a,60); }
function B(h,t,c,v){ return '<button type="button" class="b'+(c?" "+c:"")+'" data-h="'+h+'"'+(v?' data-v="'+E(v)+'"':"")+'>'+t+'</button>'; }
function noteHtml(t){ return link(t).replace(/(^|\n)\s*■\s*([^\n]+)/g,function(m,a,n){ return a+'<b class="sh1">'+(lo(n)===lo(COM)?T("Việc chung","Shared"):n)+'</b>'; }); }
function workOf(a){ return String(a.work||"").replace(/^\[([^\]]+)\]\s?/,function(m,n){ return lo(n)===lo(a.pic)?"":n+(m.length<String(a.work).length?": ":""); }); }
function link(t){ return E(t).replace(/https?:\/\/[^\s<]+/g,function(u){ return '<a href="'+u+'" target="_blank" rel="noopener">'+u+'</a>'; }); }
function val(i){ var e=document.getElementById(i); return e?String(e.value||""):""; }
function grab(){ if(F&&F.v==="form"&&document.getElementById("hdk-date")){ F.d.date=val("hdk-date"); F.d.from=val("hdk-from"); F.d.to=val("hdk-to"); F.d.secs.forEach(function(z,i){ var e=document.getElementById("hdk-t"+i); if(e) z.t=e.value; z.acts.forEach(function(a,j){ var q=document.getElementById("hdk-a"+i+"-"+j); if(q) a.task=q.value; }); }); }
  if(F&&F.v==="act"&&document.getElementById("hdk-due")){ F.d.due=val("hdk-due"); F.d.pct=+val("hdk-pct"); F.d.result=val("hdk-res"); F.d.reason=val("hdk-why"); F.d.subs=[].map.call(document.querySelectorAll("#hdk .sb"),function(e){ return { n:e.querySelector("input[type=text]").value, d:e.querySelector("input[type=date]").value, s:e.querySelector("input[type=checkbox]").checked?1:0 }; }); } }
function why(){ var w=document.getElementById("hdk-whyb"), a=aOf(info(F.slot).item,F.id); if(w) w.style.display=a&&a.due&&F.d.due>a.due?"":"none"; }
/* việc follow-up trong khung xem */
function tagOf(x,a){ return a.st==="done"?'<span class="tg ok">'+T("Đã hoàn thành","Done")+'</span>':a.st==="open"?'<span class="tg wn">'+T("Chưa có deadline","No deadline")+'</span>':a.due<today()?'<span class="tg lt">'+T("Quá hạn","Overdue")+'</span>':a.due===today()?'<span class="tg wn">'+T("Đến hạn hôm nay","Due today")+'</span>':'<span class="tg">'+(a.pct||0)+'%</span>'; }
function actsHtml(x){
  var L=(x&&x.acts)||[]; if(!L.length) return ""; var m=L.filter(function(a){ return lo(a.pic)===lo(me()); }), d=m.filter(function(a){ return a.st==="done"; }).length;
  return '<div class="h4">'+T("Việc cần follow sau họp","Follow-up work")+' ('+L.length+')</div>'+(m.length?'<div class="m" style="margin-top:2px">'+T("Bạn có ","You have ")+m.length+T(" việc: "," item(s): ")+d+T(" đã hoàn thành, "," done, ")+(m.length-d)+T(" chưa hoàn thành"," not done")+'</div>':"")
    +L.map(function(a){ var my=lo(a.pic)===lo(me())&&!a._q; return '<div class="r'+(a.st==="done"?" ok":"")+'"><div class="x"><b>'+E(a.pic)+": "+E(a.task)+'</b> '+tagOf(x,a)+(a.due?' <small>'+T("deadline ","due ")+dmy(a.due)+'</small>':"")+''+(workOf(a)?'<div class="q">'+E(workOf(a))+'</div>':"")+((a.subs||[]).length?'<small>'+tSub()+": "+a.subs.filter(function(z){ return z.s||a.st==="done"; }).length+"/"+a.subs.length+T(" xong"," done")+'</small> ':"")+(a.res?'<small>'+T("Kết quả: ","Result: ")+E(a.res)+'</small>':"")+'</div>'+(my?B("act",a.st==="done"?T("Xem","View"):T("Cập nhật","Update"),"s1"+(a.st==="done"?"":" p"),a.id):a._q?'<small>'+T("đang lưu…","saving…")+'</small>':"")+'</div>'; }).join("");
}
/* thư ký gửi meeting note cho mọi người tham dự, CC trưởng phòng, Giám đốc; các lần sau của nhóm trong tháng nối vào thư đầu (máy chủ RH_MeetFollow.gs) */
function mailHtml(s,x){
  if(!s.edit||!(x.note||(x.acts||[]).length)) return ""; var m=String(x.mail||"").split("|"), wait=x._q||(x.acts||[]).some(function(a){ return a._q; }), nw=!m[0]||String(x.at||"")>m[0];
  return '<div class="i" style="margin:14px 0 0"><b>'+(m[0]?T("Đã gửi email lúc ","Email sent at ")+E(m[0].slice(11,16)+" "+dmy(m[0].slice(0,10)))+(nw?T(", có thay đổi sau lần gửi",", changed since then"):""):T("Chưa gửi meeting note","Not sent yet"))+'</b><br>'+T("Gửi tới mọi người tham dự, CC trưởng phòng và Giám đốc.","To all attendees, CC the head of department and the Director.")
    +'<div style="margin-top:9px"><button type="button" class="b s1'+(nw?" p":"")+'" data-h="mail"'+(wait||MAILING?" disabled":"")+'>'+(MAILING?T("Đang gửi…","Sending…"):wait?T("Đang lưu, chờ vài giây…","Saving, please wait…"):m[0]?T("Gửi lại meeting note","Send the note again"):T("Gửi meeting note","Send the note"))+'</button></div></div>';
}
var MAILING=false;
function mail(){
  var sl=F.slot; if(!info(sl).item||MAILING) return; MAILING=true; draw(); var end=function(m,k){ MAILING=false; toast(m,k); if(F&&F.v==="view") draw(); };
  mailTo(sl).then(function(){ end(T("Đã gửi meeting note, mọi người nhận được sau khoảng 2 phút","Note sent. It arrives in about 2 minutes"),"ok"); },function(e){ if(e&&e.message&&!/fetch|abort|network/i.test(e.message)) return end(T("Chưa gửi được email. ","Email not sent. ")+e.message,"err"); end(T("Mạng chậm, chưa rõ email đã gửi chưa. Đợi 1 phút rồi mở lại cuộc họp để xem.","Slow network. Wait a minute and reopen the meeting to check."),"warn"); load(true); });
}
function drawAct(){
  var s=info(F.slot), x=s.item, a=aOf(x,F.id), d=F.d; if(!a){ F={ v:"view", slot:F.slot }; return draw(); }
  var head='<div class="i"><b>'+E(s.name)+"</b>, "+dm(x.date)+(workOf(a)?'<div class="q" style="margin-top:4px">'+E(workOf(a))+'</div>':"")+'</div>'+(F.bad?'<div class="i wn hdk-bad">'+E(F.bad)+'</div>':"");
  if(a.st==="done") return show(E(a.task),head+'<dl class="kv"><dt>Deadline</dt><dd>'+dmy(a.due)+'</dd><dt>'+T("Hoàn thành","Completed")+'</dt><dd>'+E(a.doneAt||"")+'</dd><dt>'+T("Kết quả","Result")+'</dt><dd style="white-space:pre-wrap">'+link(a.res)+'</dd>'+((a.subs||[]).length?'<dt>'+tSub()+'</dt><dd>'+a.subs.map(function(z){ return E(z.n); }).join("<br>")+'</dd>':"")+'</dl>',B("reopen",T("Mở lại","Reopen"))+B("back",T("Đóng","Close"),"p"));
  show(E(a.task),head
    +'<div class="g" style="grid-template-columns:1fr 1fr"><div><label for="hdk-due">Deadline</label><input type="date" id="hdk-due" value="'+E(d.due)+'"></div><div><label for="hdk-pct">'+T("Tiến độ","Progress")+'</label><select id="hdk-pct">'+[0,10,20,30,40,50,60,70,80,90].map(function(n){ return '<option value="'+n+'"'+(n===Math.min(90,Math.floor((d.pct||0)/10)*10)?" selected":"")+'>'+n+'%</option>'; }).join("")+'</select></div></div>'
    +'<div class="f" id="hdk-whyb" style="display:none"><label for="hdk-why">'+T("Lý do lùi deadline","Reason for the later deadline")+' <small>('+T("cả nhóm nhận email","the team gets an email")+')</small></label><input id="hdk-why" maxlength="500" value="'+E(d.reason||"")+'"></div><div class="f"><label for="hdk-res">'+T("Kết quả","Result")+' <small>('+T("cần có khi hoàn thành","required to complete")+')</small></label><textarea id="hdk-res" maxlength="4000" style="min-height:110px">'+E(d.result)+'</textarea></div>'
    +'<div class="f"><label>'+tSub()+' <small>('+T("không bắt buộc, chia nhỏ việc này để theo dõi","optional, split this task to follow it")+')</small></label>'+(d.subs||[]).map(function(z,j){ return '<div class="sb'+(z.s?" ok":"")+'"><input type="checkbox" data-h2="s" aria-label="'+T("Đã xong","Done")+'"'+(z.s?" checked":"")+'><input type="text" maxlength="200" aria-label="'+tSubN()+'" placeholder="'+tSubN()+'" value="'+E(z.n)+'"><input type="date" aria-label="Deadline" value="'+E(z.d||"")+'"><button type="button" class="x1" data-h="sdel" data-v="'+j+'" aria-label="'+T("Bỏ","Remove")+'">✕</button></div>'; }).join("")+'<div style="margin-top:8px">'+B("sadd",(C.actKey?T("+ Thêm sub-task","+ Add sub-task"):T("+ Thêm đầu việc","+ Add sub-task")),"s1")+'</div></div>',
    B("back",T("Huỷ","Cancel"))+B("aupd",T("Lưu","Save"))+B("adone",T("Hoàn thành","Complete"),"p")); why();
}
function act1(id){ var s=info(F.slot), a=aOf(s.item,id); if(!a||a._q) return toast(T("Đang lưu, chờ vài giây rồi mở lại.","Still saving, please try again in a few seconds."),"warn"); var k=rd(K("_d|"+id),null), d={ due:a.due||"", pct:a.pct||0, result:a.res||"", reason:"", subs:(a.subs||[]).map(function(z){ return mix({},z); }) };
  if(k&&a.st!=="done") d={ due:k.due||d.due, pct:k.pct==null?d.pct:k.pct, result:k.result||d.result, reason:k.reason||"", subs:k.subs||d.subs }; F={ v:"act", slot:F.slot, id:id, d:d }; draw(); var e=document.getElementById(a.st==="open"?"hdk-due":"hdk-res"); if(e) e.focus(); }
function actSave(op){
  grab(); var a=aOf(info(F.slot).item,F.id), d=F.d, bad; if(!a) return close();
  bad=actDo(F.slot,F.id,op,mix({ needDue:1 },d)); if(bad){ F.bad=bad; draw(); return; }
  toast(op==="done"?T("Đã hoàn thành, cả nhóm sẽ nhận email kết quả","Completed, the team will get the result by email"):T("Đã lưu","Saved"),"ok"); close();
}
function who(s){ return s.item?s.item.by:s.note.join(", "); }
function draw(){
  if(!F) return; if(F.v==="list") return drawList(); if(F.v==="team") return drawTeam(); if(F.v==="block") return drawBlock(); if(F.v==="act") return drawAct();
  var s=info(F.slot), x=s.item; if(F.v==="form") return drawForm(s,x);
  if(!x) return show(E(s.name),'<div class="i">'+(s.can?T("Key task này có sẵn. Tạo <b>meeting note</b> đúng ngày họp, hệ thống tự thêm mọi thành viên.","This key task is already set up. Create the <b>meeting note</b> on the meeting day; all members are added automatically."):
      T("Key task này có sẵn, bạn <b>không cần tạo gì</b>. ","This key task is already set up, <b>you do not need to create anything</b>. ")+(s.note.length?"<b>"+E(s.note.join(", "))+"</b>"+T(" sẽ ghi meeting note, sau đó cuộc họp tự hiện trong việc và báo cáo tuần của bạn."," will write the meeting note, then the meeting appears in your tasks and weekly report."):T("Cuộc họp tự hiện trong việc và báo cáo tuần của bạn khi người ghi meeting note tạo xong.","The meeting appears in your tasks and weekly report once the note is created.")))+'</div>'
      +'<dl class="kv"><dt>'+T("Thời gian","Period")+'</dt><dd>'+dm(s.a)+' – '+dmy(s.b)+'</dd><dt>'+T("Người ghi","Note taker")+'</dt><dd>'+(E(s.note.join(", "))||T("Chưa phân công","Not assigned"))+'</dd><dt>'+T("Thành viên","Members")+'</dt><dd>'+E(s.t.members.join(", "))+'</dd></dl>',
      B("list",T("Mọi cuộc họp","All meetings"))+(s.can?B("form",T("Tạo meeting note","Create meeting note"),"p"):B("close",T("Đóng","Close"))));
  show(E(s.name),'<dl class="kv"><dt>'+T("Ngày họp","Date")+'</dt><dd><b>'+wd(x.date)+" "+dmy(x.date)+'</b>'+(x.from?" · "+E(x.from+(x.to?" – "+x.to:"")):"")+(x._q?" · <i>"+T("đang lưu…","saving…")+"</i>":"")+'</dd><dt>'+T("Người ghi","Note taker")+'</dt><dd>'+E(x.by)+'</dd><dt>'+T("Tham dự","Attendees")+' ('+x.pics.length+')</dt><dd>'+E(x.pics.join(", "))+'</dd></dl>'
      +'<div class="h4">Meeting note</div>'+(x.note?'<div class="nt">'+noteHtml(x.note)+'</div>':'<div class="i'+(s.edit?" wn":"")+'" style="margin-top:6px">'+(x.hid&&x.done?T("Chỉ thành viên của nhóm xem được nội dung.","Only team members can read the note."):s.edit?T("Chưa có nội dung. Bấm Cập nhật để ghi meeting note.","No content yet. Click Update to write the note."):E(x.by)+T(" chưa cập nhật nội dung."," has not added the content yet."))+'</div>')+actsHtml(x)
      +mailHtml(s,x)+(s.edit?"":'<div class="m">'+T("Chỉ xem. Người ghi meeting note là ","View only. The note is kept by ")+E(x.by)+'.</div>'),
      (s.edit&&!x._q?B("del",SURE?T("Bấm lần nữa để xoá","Click again to delete"):T("Xoá","Delete"),"d"+(SURE?" s":"")):"")+B("list",T("Mọi cuộc họp","All meetings"))+(s.edit?B("form",T("Cập nhật","Update"),"p"):B("close",T("Đóng","Close"))));
}
/* CRM ▸ Họp nhóm: số liệu tự tổng hợp hiện ngay trong khung ghi note, chỉ để tham khảo */
function refHtml(){ var h=""; try{ h=C.ref?C.ref(F.slot):""; }catch(_){} if(!h) return ""; return '<div class="rf"><button type="button" class="b s1" data-h="ref">'+(F.ref?T("Ẩn tổng hợp từ CRM","Hide the CRM summary"):T("Xem tổng hợp từ CRM để tham khảo","Show the CRM summary for reference"))+'</button>'+(F.ref?'<div class="rb">'+h+'</div>':"")+'</div>'; }
function drawForm(s,x){
  var d=F.d, bad=F.bad||"", co=s.team==="MMH";
  show(E(s.name),(d.kept?'<div class="i">'+T("Đang hiện nội dung bạn ghi dở lần trước.","Showing the text you were writing last time.")+'</div>':"")+(bad?'<div class="i wn hdk-bad">'+E(bad)+'</div>':"")
    +'<div class="mt0"><div><label for="hdk-date">'+T("Ngày họp","Meeting date")+'</label><input type="date" id="hdk-date" value="'+E(d.date)+'"></div><div><label for="hdk-from">'+T("Từ","From")+'</label><input type="time" id="hdk-from" value="'+E(d.from)+'"></div><div><label for="hdk-to">'+T("Đến","To")+'</label><input type="time" id="hdk-to" value="'+E(d.to)+'"></div></div>'
    +'<details class="at0"'+(F.at?" open":"")+'><summary data-h="att">'+T("Người tham dự","Attendees")+' <b>'+d.pics.length+"/"+s.t.members.length+'</b> <small>'+T("bấm để bỏ người vắng","click to remove absentees")+'</small></summary><div class="ch">'+s.t.members.concat(d.pics.filter(function(p){ return !has(s.t.members,p); })).map(function(p){ return '<button type="button" class="c'+(has(d.pics,p)?" on":"")+'" data-h="pic" data-v="'+E(p)+'" aria-pressed="'+has(d.pics,p)+'">'+E(p)+'</button>'; }).join("")+'</div></details>'
    +refHtml()+'<div class="tbs" role="tablist">'+d.secs.map(function(z,i){ var n=z.acts.length; return '<button type="button" role="tab" aria-selected="'+(i===F.tb)+'" class="tb1'+(i===F.tb?" on":"")+(String(z.t||"").trim()||n?" has":"")+'" data-h="tab" data-v="'+i+'">'+E(secName(z))+(n?' <i>'+n+'</i>':"")+'</button>'; }).join("")+'<button type="button" class="tb1 add" data-h="snew">'+T("+ Mục khác","+ Other")+'</button></div>'
    +(F.nw?'<div class="nws"><input id="hdk-sn" maxlength="60" placeholder="'+T("Tên mục","Section name")+'" aria-label="'+T("Tên mục","Section name")+'">'+B("sadd1",T("Thêm","Add"),"p")+'</div>':"")+secHtml(d.secs[F.tb]||d.secs[0],F.tb||0),
    B("back",T("Huỷ","Cancel"))+B("save",T("Lưu meeting note","Save meeting note"),"p"),"xl");
  [].forEach.call(document.querySelectorAll("#hdk .nb textarea"),grow); var sn=document.getElementById("hdk-sn"); if(sn) sn.focus();
}
function grow(e){ if(!(window.CSS&&CSS.supports&&CSS.supports("field-sizing","content"))){ e.style.height="auto"; e.style.height=Math.max(64,e.scrollHeight+2)+"px"; } }
function secHtml(z,i){
  return '<div class="nb"><div class="nl"><textarea id="hdk-t'+i+'" maxlength="20000" aria-label="'+E(secName(z))+'" placeholder="'+E(z.all?T("Ghi meeting note tại đây","Write the meeting note here"):T("Nội dung ","Notes: ")+secName(z))+'">'+E(z.t)+'</textarea></div><div class="nr"><label>'+T("Việc cần làm","Tasks")+'</label>'
    +z.acts.map(function(a,j){ var dn=a.pics.some(function(p){ return a.sts[lo(p)]==="done"; }), P=z.pics.concat(a.pics.filter(function(p){ return !has(z.pics,p); }));
      return '<div class="ar"><div class="at"><input id="hdk-a'+i+"-"+j+'" maxlength="200" aria-label="'+tName()+'" placeholder="'+T("Tên việc","Task name")+'" value="'+E(a.task)+'"'+(dn?" readonly":"")+'>'+(dn?"<span></span>":'<button type="button" class="x1" data-h="adel" data-v="'+i+"~"+j+'" aria-label="'+T("Bỏ việc này","Remove")+'">✕</button>')+'</div>'
        +'<div class="ch" role="group" aria-label="'+T("Người phụ trách","In charge")+'">'+P.map(function(p){ var on=has(a.pics,p), lk=on&&/plan|done/.test(a.sts[lo(p)]||""); return '<button type="button" class="c'+(on?" on":"")+'" data-h="apic" data-v="'+i+"~"+j+"~"+E(p)+'" aria-pressed="'+on+'"'+(lk?' disabled title="'+(a.sts[lo(p)]==="done"?T("Đã hoàn thành","Done"):T("Đã điền deadline","Deadline already set"))+'"':"")+'>'+E(p)+'</button>'; }).join("")+'</div></div>'; }).join("")
    +B("aadd",T("+ Thêm việc cần làm","+ Add a task"),"s1",String(i))+'</div></div>';
}
function tSub(){ return C.actKey?T("Sub-task","Sub-tasks"):T("Đầu việc nhỏ","Sub-tasks"); }
function tSubN(){ return C.actKey?T("Tên sub-task","Sub-task name"):T("Tên đầu việc","Sub-task name"); }
function tName(){ return C.actKey?T("Tên Key task","Key task name"):T("Tên công việc","Task name"); }
/* danh sách việc trong form: 1 dòng = 1 tên việc + nhiều người phụ trách (mỗi người 1 việc riêng khi lưu) */
function rowsOf(L){
  var out=[]; (L||[]).forEach(function(a){ if(a.pics) return out.push({ task:a.task||"", work:a.work||"", pics:a.pics.slice(), ids:a.ids||{}, sts:a.sts||{} });
    var g=out.filter(function(z){ return z.task===(a.task||"")&&z.work===(a.work||"")&&a.pic&&!has(z.pics,a.pic); })[0]; if(!g){ g={ task:a.task||"", work:a.work||"", pics:[], ids:{}, sts:{} }; out.push(g); }
    if(a.pic){ g.pics.push(a.pic); if(a.id) g.ids[lo(a.pic)]=a.id; if(a.st) g.sts[lo(a.pic)]=a.st; } }); return out;
}
function flat(R){ var out=[]; (R||[]).forEach(function(a){ a.pics.forEach(function(p){ out.push({ id:a.ids[lo(p)]||"", pic:p, task:String(a.task||"").trim(), work:String(a.work||"").trim(), st:a.sts[lo(p)]||"" }); }); }); return out; }
function form(){
  var s=info(F.slot), x=s.item; if(x?!s.edit:!s.can) return draw(); if(x&&x._q) return toast(T("Đang lưu, chờ vài giây rồi mở lại.","Still saving, please try again in a few seconds."),"warn");
  F={ v:"form", slot:F.slot, d:model(F.slot), tb:0 }; draw(); var e=document.getElementById("hdk-t0"); if(e&&x) e.focus();
}
function save(){
  grab(); var d=F.d, bad=commit(d); if(bad){ F.bad=bad; draw(); var bd=document.querySelector("#hdk .bd"); if(bd) bd.scrollTop=0; return; }
  toast(T("Đã lưu meeting note, ","Meeting note saved, ")+d.pics.length+T(" người tham dự cùng thấy"," attendees can see it"),"ok"); if(d.secs.some(function(z){ return z.acts.some(function(a){ return a.pics.some(function(p){ return a.sts[lo(p)]!=="done"; }); }); })){ F={ v:"view", slot:F.slot }; draw(); } else close();
}
function drawList(){
  var ym=F.ym, its=items(), d=D(), T0=d.teams.filter(function(t){ return d.me.boss||has(t.members,me())||has(t.note,me()); }), S=[];
  T0.forEach(function(t){ (t.id==="MMH"?[0]:[1,2]).forEach(function(n){ S.push(info(t.id+"|"+ym+"|"+n,its)); }); }); S.sort(function(p,q){ return p.a<q.a?-1:p.a>q.a?1:0; });
  var h='<div class="nv">'+(ym>FROM?B("ym","‹","s1",ymAdd(ym,-1)):'<span style="width:34px"></span>')+'<b>'+T("Tháng ","")+ym.slice(4)+"/"+ym.slice(0,4)+'</b>'+B("ym","›","s1",ymAdd(ym,1))+'</div>'
    +(S.length?S.map(function(s){ var x=s.item, ok=x&&(x.note||x.done), lt=false;
      return '<div class="r'+(ok?" ok":"")+'"><div class="x"><b>'+E(s.name)+'</b><small>'+(x?E(wd(x.date)+" "+dm(x.date)+" · "+x.by)+" · "+(ok?T("đã có meeting note","note added"):lt?'<span class="lt">'+T("chưa có nội dung","no content yet")+'</span>':T("chưa có nội dung","no content yet")):(lt?'<span class="lt">'+T("Chưa tạo","Not created")+'</span>':T("Chưa tạo","Not created"))+" · "+T("người ghi: ","note taker: ")+(E(s.note.join(", "))||T("chưa phân công","not assigned")))+'</small></div>'
        +(x?B("open",s.edit?T("Cập nhật","Update"):T("Xem","View"),"s1",s.slot):s.can?B("new",T("Tạo meeting note","Create note"),"s1 p",s.slot):"")+'</div>'; }).join(""):'<div class="i">'+(d.teams.length?T("Bạn chưa có trong nhóm họp nào. Trưởng bộ phận thêm bạn ở mục Người ghi meeting note.","You are not in any meeting group yet. Your head of department can add you."):T("Đang tải…","Loading…"))+'</div>')
    +(d.me.boss?'<div class="h4">'+T("Người ghi meeting note","Note takers")+'</div>'+d.teams.map(function(t){ return '<div class="tm"><div class="x"><b>'+(t.id==="MMH"?T("Họp công ty (MMH Monthly Meeting)","Company (MMH Monthly Meeting)"):E(t.name))+'</b><br><small>'+(E(t.note.join(", "))||'<span class="lt" style="color:#A8433F">'+T("Chưa phân công","Not assigned")+'</span>')+" · "+t.members.length+T(" thành viên"," members")+'</small></div>'+B("team",T("Phân công","Assign"),"s1",t.id)+'</div>'; }).join(""):"");
  show(T("Họp định kỳ","Regular meetings"),h,B("close",T("Đóng","Close")),1);
}
function drawTeam(){
  var d=D(), t=d.teams.filter(function(x){ return x.id===F.id; })[0]; if(!t) return close(); var co=F.id==="MMH", rest=(d.people||[]).filter(function(p){ return !has(F.mem,p); });
  show(co?T("Họp công ty","Company meeting"):E(t.name),'<label>'+T("Người ghi meeting note","Note taker")+' <small>('+T("bấm tên để chọn, tối đa 3 người","click to choose, up to 3")+')</small></label><div class="ch">'+(co?t.members:F.mem).map(function(p){ return '<button type="button" class="c'+(has(F.note,p)?" on":"")+'" data-h="tnote" data-v="'+E(p)+'">'+E(p)+'</button>'; }).join("")+'</div>'
    +(co?'<div class="m">'+T("Họp công ty gồm mọi thành viên của các nhóm và Giám đốc.","The company meeting includes all team members and the Director.")+'</div>':'<div class="f"><label>'+T("Thành viên của nhóm","Team members")+' <small>('+T("tự có mọi cuộc họp của nhóm; bấm ✕ để bỏ","they get every meeting of the team; click ✕ to remove")+')</small></label><div class="ch">'+F.mem.map(function(p){ return '<button type="button" class="c on" data-h="tdel" data-v="'+E(p)+'">'+E(p)+' ✕</button>'; }).join("")+'</div><div style="display:flex;gap:8px;margin-top:10px"><select id="hdk-add" aria-label="'+T("Thêm thành viên","Add member")+'">'+'<option value="">'+T("Thêm thành viên…","Add member…")+'</option>'+rest.map(function(p){ return '<option>'+E(p)+'</option>'; }).join("")+'</select>'+B("tadd",T("Thêm","Add"))+'</div></div>'),
    B("list",T("Quay lại","Back"))+B("tsave",T("Lưu","Save"),"p"));
}
function drawBlock(){
  var its=items(), cur=today().slice(0,4)+today().slice(5,7), S=[]; D().teams.forEach(function(t){ if(has(t.members,me())||has(t.note,me())) (t.id==="MMH"?[0]:[1,2]).forEach(function(n){ [cur,ymAdd(cur,1)].forEach(function(ym,i){ if(!i||t.id==="MMH") S.push(info(t.id+"|"+ym+"|"+n,its)); }); }); });
  show(T("Key task họp đã có sẵn","The meeting key task already exists"),'<div class="i wn"><b>'+T("Không tạo thêm Key task hoặc sub-task cho họp nhóm, họp công ty.","Please do not create a key task or sub-task for team or company meetings.")+'</b> '+T("Người ghi meeting note tạo một lần, cuộc họp tự có trong việc và báo cáo tuần của mọi người.","The note taker creates it once and it appears in everyone's tasks and weekly report.")+'</div>'
    +S.sort(function(p,q){ return p.a<q.a?-1:1; }).map(function(s){ var x=s.item; return '<div class="r'+(x&&x.note?" ok":"")+'"><div class="x"><b>'+E(s.name)+'</b><small>'+(x?E(wd(x.date)+" "+dm(x.date)+" · "+x.by):T("Người ghi: ","Note taker: ")+(E(s.note.join(", "))||T("chưa phân công","not assigned")))+'</small></div>'+(x?B("open",s.edit?T("Cập nhật","Update"):T("Xem","View"),"s1",s.slot):s.can?B("new",T("Tạo meeting note","Create note"),"s1 p",s.slot):"")+'</div>'; }).join("")
    +'<div class="m">'+T("Cuộc họp khác (nhà phân phối, đối tác, sự kiện…): ghi rõ họp với ai hoặc về việc gì trong tên công việc, vd. “Họp NPP Meci: kế hoạch tháng 1”.","For other meetings (distributors, partners, events…), say who or what it is about in the task name, e.g. “Meeting with distributor Meci: January plan”.")+'</div>',B("close",T("Đã hiểu","Got it"),"p"),1);
}
function act(h,v,b){
  if(h==="close") return close(); if(h==="list"){ SURE=0; F={ v:"list", ym:F&&F.slot?F.slot.split("|")[1]:(F&&F.ym)||cym() }; return draw(); }
  if(h==="ym"){ F.ym=v; return draw(); } if(h==="open") return open(v,AFTER); if(h==="new"){ F={ v:"view", slot:v }; return form(); } if(h==="form") return form();
  if(h==="back"){ grab(); var sl=F.slot; F={ v:"view", slot:sl }; return draw(); }
  if(h==="pic"){ grab(); F.d.pics=has(F.d.pics,v)?F.d.pics.filter(function(p){ return lo(p)!==lo(v); }):F.d.pics.concat([v]); return keepY(); }
  if(h==="tab"){ grab(); F.tb=+v; F.nw=0; return keepY(); } if(h==="snew"){ grab(); F.nw=!F.nw; return keepY(); } if(h==="sadd1"){ grab(); var ni=addSec(F.d,val("hdk-sn")); if(ni>=0){ F.tb=ni; F.nw=0; } return keepY(); }
  if(h==="att"){ grab(); F.at=!F.at; return keepY(); }
  if(h==="aadd"){ grab(); var z0=F.d.secs[+v]; if(!z0) return; if(!z0.acts.some(function(a){ return !String(a.task||"").trim(); })) z0.acts.push({ task:"", work:"", pics:z0.ow?[z0.ow]:[], ids:{}, sts:{} }); keepY(); var se=document.getElementById("hdk-a"+v+"-"+(z0.acts.length-1)); if(se) se.focus(); return; }
  if(h==="apic"){ grab(); var ip=v.split("~"), ro=(F.d.secs[+ip[0]]||{ acts:[] }).acts[+ip[1]], pn=ip.slice(2).join("~"); if(ro) ro.pics=has(ro.pics,pn)?ro.pics.filter(function(p){ return lo(p)!==lo(pn); }):ro.pics.concat([pn]); draft(F.d); return keepY(); }
  if(h==="sadd"||h==="sdel"){ grab(); if(h==="sadd") F.d.subs.push({ n:"", d:"", s:0 }); else F.d.subs.splice(+v,1); wr(K("_d|"+F.id),F.d); keepY(); why(); var sn=document.querySelectorAll("#hdk .sb input[type=text]"); if(h==="sadd"&&sn.length) sn[sn.length-1].focus(); return; }
  if(h==="adel"){ grab(); var iq=v.split("~"); F.d.secs[+iq[0]].acts.splice(+iq[1],1); return keepY(); } if(h==="act") return act1(v); if(h==="aupd") return actSave("upd"); if(h==="adone") return actSave("done"); if(h==="reopen") return actSave("reopen");
  if(h==="ref"){ grab(); F.ref=!F.ref; return keepY(); } if(h==="mail") return mail(); if(h==="save") return save();
  if(h==="del"){ if(!SURE){ SURE=1; draw(); setTimeout(function(){ if(SURE){ SURE=0; if(F&&F.v==="view") draw(); } },5000); return; } SURE=0; var x=info(F.slot).item; if(x) push({ act:"del", id:x.id, ver:x.ver, slot:F.slot }); toast(T("Đã xoá meeting note","Meeting note deleted"),"ok"); return close(); }
  if(h==="team"){ var t=D().teams.filter(function(z){ return z.id===v; })[0]; F={ v:"team", id:v, ym:F.ym, mem:t.members.slice(), note:t.note.slice() }; return draw(); }
  if(h==="tnote"){ F.note=has(F.note,v)?F.note.filter(function(p){ return lo(p)!==lo(v); }):F.note.concat([v]).slice(-3); return draw(); }
  if(h==="tdel"){ F.mem=F.mem.filter(function(p){ return lo(p)!==lo(v); }); F.note=F.note.filter(function(p){ return lo(p)!==lo(v); }); return draw(); }
  if(h==="tadd"){ var a=val("hdk-add"); if(a&&!has(F.mem,a)) F.mem.push(a); return draw(); }
  if(h==="tsave"){ b.disabled=true; b.textContent=T("Đang lưu…","Saving…"); var ym=F.ym, q={ team:F.id, note:F.note }; if(F.id!=="MMH") q.members=F.mem;
    return post("mtgTeam",q).then(function(j){ if(!j||!j.ok) throw new Error((j&&j.error)||""); take(j); toast(T("Đã lưu phân công","Saved"),"ok"); if(F&&F.v==="team"){ F={ v:"list", ym:ym }; draw(); } }).catch(function(e){ b.disabled=false; b.textContent=T("Lưu","Save"); toast(T("Chưa lưu được. ","Not saved. ")+(e.message&&!/fetch|abort/i.test(e.message)?e.message:T("Kiểm tra mạng rồi thử lại.","Please check your connection and try again.")),"err"); }); }
}
function keepY(){ var q=["#hdk .bd"], y=q.map(function(z){ var e=document.querySelector(z); return e?e.scrollTop:0; }); draw(); q.forEach(function(z,i){ var e=document.querySelector(z); if(e) e.scrollTop=y[i]; }); }
function cym(){ return today().slice(0,4)+today().slice(5,7); }
function open(x,after){ var s=slotOf(x)||(/\|/.test(String(x))?String(x):""); if(!s) return false; if(after) AFTER=after; SURE=0; F={ v:"view", slot:s }; var m=/^H[A-Z]+-\d+-\d\.(\d+)/.exec(String(x)), a=m&&+m[1]>1?((info(s).item||{}).acts||[])[+m[1]-2]:null; if(a&&!a._q&&lo(a.pic)===lo(me())) act1(a.id); else draw(); load(false); return true; }
function byName(name,after,sub){ var s=slots(["MKT","DENTAL","SURG","BO","MMH"]).filter(function(z){ return z.name===String(name||"").trim(); })[0];
  if(!s){ var ma=myActs().filter(function(z){ return z.act.task===String(name||"").trim(); }).sort(function(p,q){ return (p.act.st==="done")-(q.act.st==="done"); })[0]; if(!ma) return false; open(ma.slot,after); act1(ma.act.id); return true; } open(s.slot,after); var a=((s.item||{}).acts||[]).filter(function(z){ return z.task&&z.task===String(sub||"").trim()&&lo(z.pic)===lo(me()); })[0]; if(a) act1(a.id); else if(s.item?s.edit:s.can) form(); return true; }

/* ── tên việc là họp định kỳ (họp nhóm / công ty / hằng tháng)? — họp với NPP, đối tác, sự kiện… thì không */
function routine(name){
  var s=String(name||"").normalize("NFC").replace(/hợp|hộp/gi,"_").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase().replace(/[^a-z0-9./]+/g," ").replace(/\b(tong|phoi|phu|ket|truong|thich|phong) hop\b|\bhop (dong|tac|le|ly)\b/g," ").trim(); if(!s) return false;
  if(!/\b(hop|meeting|mtg)\b/.test(s)) return false;
  if(/\b(npp|nha phan phoi|dai ly|khach|bac si|bs|kol|doi tac|partner|distributor|dealer|customer|ncc|nha cung cap|supplier|mani hq|hq|mani inc|training|dao tao|su kien|event|hoi nghi|hoi thao|trien lam|workshop|seminar|exhibition|wg|tuan|weekly|benh vien|bv|phong kham|du an|project|online report|phong van|interview)\b/.test(s)) return false;
  var team="(noi bo|nhom|team|bo phan|phong|cong ty|toan cong ty|mmh|company|internal|marketing|mkt|back ?office|bo|sales?|sale team|dental|surgical|nha khoa|ngoai khoa)", when="(thang|giua thang|cuoi thang|dau thang|dinh ky|hang thang|monthly|mid month|month end|t ?\\d{1,2}|\\d{1,2}[./]\\d{1,4}|[12])";
  return new RegExp("\\b(hop|meeting|mtg)( note)? "+team+"\\b").test(s)||new RegExp("\\b"+team+"( team)? (hop|meeting|mtg)\\b").test(s)||new RegExp("\\b(hop|meeting|mtg)( note)? "+when+"(\\b|$)").test(s)||new RegExp("\\b(monthly|dinh ky|hang thang) (hop|meeting)\\b").test(s)||/^(hop|meeting|meeting note|internal meeting)$/.test(s);
}
function guard(name){ if(!me()||!D().teams.length||!routine(name)) return false; F={ v:"block" }; draw(); load(false); return true; }
function btn(o){ var s=o&&o.__hdk?info(o.__hdk):null; if(!s) return ""; var x=s.item, a=o.__act?aOf(x,o.__act):null; if(a){ var my=lo(a.pic)===lo(me()); return '<button type="button" class="hdk-b'+(my&&a.st!=="done"?" p":"")+'" onclick="event.stopPropagation();HOPDK.open(\''+o.no+'\')" ondblclick="event.stopPropagation()">'+(my?(a.st==="done"?T("Xem","View"):T("Cập nhật","Update")):T("Xem","View"))+'</button>'; } var p=x?s.edit&&!x.note:s.can; return '<button type="button" class="hdk-b'+(p?" p":"")+'" onclick="event.stopPropagation();HOPDK.open(\''+noOf(s.slot)+'\')" ondblclick="event.stopPropagation()">'+(x?(s.edit?T("Cập nhật note","Update note"):T("Xem note","View note")):s.can?T("Tạo meeting note","Create note"):T("Xem","View"))+'</button>'; }

window.HOPDK={ v:"1.4", FROM:FROM, slots:slots, model:model, draft:draft, commit:commit, actDo:actDo, mailTo:mailTo, secName:secName, addSec:addSec, catOf:catOf, split:function(slot,note){ var L=frames(info(slot)), o=split(note,L); return L.filter(function(f){ return o[f.id]; }).map(function(f){ return mix(mix({},f),{ t:o[f.id] }); }); }, workOf:workOf, secOf:function(a){ var m=/^\[([^\]]+)\]/.exec(String(a.work||"")); return m?m[1]:""; }, info:info, teamMeets:function(t){ return slots([t]); }, shortKey:keyName, acts:myActs, css:function(id){ return CSS.replace(/#hdk/g,id); }, load:load, keys:keys, fit:fit, late:late, open:open, byName:byName, list:function(){ if(!me()) return; F={ v:"list", ym:cym() }; draw(); load(true); }, guard:guard, routine:routine, btn:btn, slotOf:slotOf, shortNo:shortNo, close:close, pending:function(){ return Q().length; }, data:D, items:items, pump:pump };
window.addEventListener("online",function(){ setTimeout(pump,500); });
document.addEventListener("visibilitychange",function(){ if(!document.hidden) load(false); });
/* link trong email: #hdk=H<nhóm>-<yyyyMM>-<lần> */
function hash(){ var m=/^#hdk=(H[A-Z]+-\d{6}-\d)/.exec(String(location.hash||"")); if(!m||!me()) return; try{ history.replaceState(null,"",location.pathname+location.search); }catch(_){} load(true).then(function(){ if(info(slotOf(m[1])).t.members.length) open(m[1]); }); }
window.addEventListener("hashchange",hash);
(function wait(n){ var ok=false; try{ ok=!!me()&&!!tk()&&(!C.ready||C.ready()); }catch(_){} if(ok){ hash(); setTimeout(function(){ load(true); pump(); },n?2500:0); setInterval(function(){ if(!document.hidden) load(false); pump(); },300000); return; } setTimeout(function(){ wait((n||0)+1); },n>120?10000:1500); })(1);
})();
