/* MMH CRM · BÁO CÁO THÁNG POWERPOINT (MRP) — v1.0 · 04/12/2026 (CRM v39.7)
   Người dùng yêu cầu: CRM tự xuất báo cáo tháng dạng PowerPoint theo bố cục deck họp tháng MMH (Style M) + khung PDF
   "Monthly report · Plan next month": ngắn gọn, tổng hợp số chính, ít slide. Đợt 1: Surgical Việt Nam, tiếng Anh,
   chỉ Team leader / Manager (isMgrView()).
   6 slide: Summary · Forecast · Tenders · Tender list · Field work & events · KPI.
   Nguồn (tự lấy): Turnover (MT.npp + getExplanations) · Tender Map (fuFcList, fuList) · tender-info wMeet (Thông tin thầu MANI)
   · file thầu NPP Hùng Vĩ / iCare (winMap) · CRM (visitFeed, Thuyết trình, Mở mới) · KPI (tab TARGET & KPI).
   Số liệu Họp nhóm dùng chung qua window.MTSAPI (khối v382-js) ⇒ luật tính giống Họp nhóm / Tender Map.
   Phần chữ "Results / Plan / Priorities" tự soạn từ số liệu, người dùng sửa được trước khi xuất (nháp lưu trên máy). */
(function(){
"use strict";
var VER="1.0";
var WIN={ HV:"https://script.google.com/macros/s/AKfycbyL5FRVXl0Zr35ndE1PGJMGXzHOYzHjdsyQK7vHwIYhqe5owjSg3o1QtH-i8qGNBKJ-/exec",
          IC:"https://script.google.com/macros/s/AKfycbx8xuGaBOVgLxb8JtaH25t1pcisacigDecTMLKOVaBucuDWZ7hw2W_W4IngA1nSODg4/exec" };
var LIB=["https://cdnjs.cloudflare.com/ajax/libs/pptxgenjs/3.12.0/pptxgen.bundle.js","https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js"];
var RATE=26000;
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
var C={ NAVY:"2C4A5E", STEEL:"5A84A6", INK:"232C36", GRAY:"4F5B68", LINE:"E0E3E6", LT:"E3ECF4", LT2:"F5F8FB", BORDER:"BCD4E6",
        GREEN:"4E9A78", RED:"C2605C", GT:"F1F8F4", RT:"FBF1F0", BT:"F3F7FB", CREAM:"FBE9B7", WHITE:"FFFFFF", PALE:"8FB0CC" };
var FONT="Aptos";
var $=function(id){ return document.getElementById(id); };
var E=function(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){ return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]; }); };
var nn=function(v){ v=+v; return isFinite(v)?v:0; };
var d10=function(s){ return String(s||"").slice(0,10); };
var cut=function(s,k){ s=String(s||"").replace(/\s+/g," ").trim(); return s.length>k?s.slice(0,k-1).trim()+"…":s; };
var ymLb=function(ym){ ym=String(ym||""); return (MON[+ym.slice(4,6)-1]||"")+" "+ym.slice(0,4); };
var ymShort=function(ym){ ym=String(ym||""); return (MON[+ym.slice(4,6)-1]||"")+"-"+ym.slice(2,4); };
var k1=function(v){ v=nn(v); return Math.abs(v)>=1e6?"$"+(Math.round(v/1e5)/10)+"M":Math.abs(v)>=1e3?"$"+(Math.round(v/100)/10).toLocaleString("en-US")+"K":"$"+Math.round(v).toLocaleString("en-US"); };
var num=function(v){ return Math.round(nn(v)).toLocaleString("en-US"); };
var mvnd=function(v){ v=nn(v)/1e6; return v>=100?Math.round(v).toLocaleString("en-US"):(Math.round(v*10)/10).toLocaleString("en-US"); };
var bn=function(v){ v=nn(v); return v>=1e9?(Math.round(v/1e8)/10)+" bn VND":Math.round(v/1e6).toLocaleString("en-US")+"M VND"; };
var pctTx=function(a,b){ return b>0?Math.round(a/b*100)+"%":"—"; };
var gapTx=function(a,b){ if(!(b>0)) return a>0?"no budget":"—"; var p=Math.round((a/b-1)*100); return (p>=0?"+":"")+p+"%"; };
var nk=function(s){ return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase(); };
var tb0=function(t){ return String(t||"").trim().replace(/-\d{2}$/,""); };
var enLb=function(s){ return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").replace(/^I-CARE$/i,"ICARE"); };
var plain=function(s){ return String(s||"").replace(/\*\*/g,""); };

/* ── quyền + nhóm ── */
function allowed(){ try{ return typeof isMgrView==="function" && isMgrView(); }catch(_){ return false; } }
function teamOk(){ try{ return curTeamKey()==="surgical"; }catch(_){ return false; } }

/* ── kỳ báo cáo ── */
function defMonth(){ var t=todayISO(), d=+t.slice(8,10), ym=ymOf(t); if(d>=25) return ym; var y=+ym.slice(0,4), m=+ym.slice(4,6)-1; if(m<1){ m=12; y--; } return String(y)+(m<10?"0":"")+m; }
function monthRange(ym){ var y=+ym.slice(0,4), m=+ym.slice(4,6), a=ym.slice(0,4)+"-"+ym.slice(4,6)+"-01", last=new Date(Date.UTC(y,m,0)).getUTCDate(); return [a, ym.slice(0,4)+"-"+ym.slice(4,6)+"-"+(last<10?"0":"")+last]; }
function ymAdd(ym,k){ var y=+ym.slice(0,4), m=+ym.slice(4,6)-1+k; y+=Math.floor(m/12); m=((m%12)+12)%12+1; return String(y)+(m<10?"0":"")+m; }

/* ── nạp thư viện PptxGenJS ── */
function loadLib(){
  if(window.PptxGenJS) return Promise.resolve();
  var i=0;
  return new Promise(function(ok,no){ (function next(){ if(i>=LIB.length) return no(new Error("Could not load the PowerPoint library — check the internet connection."));
    var s=document.createElement("script"); s.src=LIB[i++]; s.onload=function(){ window.PptxGenJS?ok():next(); }; s.onerror=next; document.head.appendChild(s); })(); });
}
function jp(url,q,ms){ var f=window.__phaJp||window.jsonpTo; return f(url,q,ms||120000); }

/* ═════════ NẠP DỮ LIỆU ═════════ */
var ST={ ym:"", a:"", b:"", raw:{}, model:null, busy:false };
function loadAll(ym){
  var R=monthRange(ym), a=R[0], b=R[1], f0=(function(){ var m=fyMonths(S.fy)[0]; return m.slice(0,4)+"-"+m.slice(4,6)+"-01"; })();
  ST.ym=ym; ST.a=a; ST.b=b; ST.f0=f0; ST.raw={}; ST.err={};
  var mark=function(k){ return function(v){ ST.raw[k]=v; paintProg(); return v; }; }, fail=function(k){ return function(e){ ST.raw[k]=null; ST.err[k]=String(e&&e.message||e); paintProg(); }; };
  window.MTSAPI.load(a,b,true);
  var from=ymAdd(f0.slice(0,4)+f0.slice(5,7),-12);
  var va=ymAdd(ym,-1), vb=ymAdd(ym,1), vR=[monthRange(va)[0], monthRange(vb)[1]];
  var jobs=[
    jp(window.MTSAPI.run(a,b,function(X){ return X.TI_URL; }),{ action:"wMeet", from:f0, to:b, line:"surg", _ts:Date.now() },150000).then(function(j){ if(!j||j.ok===false) throw new Error((j&&j.error)||"wMeet"); return j; }).then(mark("fy"),fail("fy")),
    jp(WIN.HV,{ action:"winMap", from:from },90000).then(function(j){ return (j&&j.rows)||[]; }).then(mark("hv"),fail("hv")),
    jp(WIN.IC,{ action:"winMap", from:from },90000).then(function(j){ return (j&&j.rows)||[]; }).then(mark("ic"),fail("ic")),
    apiGet("visitFeed",{ pic:"", from:vR[0], to:vR[1], _ts:Date.now() }).then(function(x){ return (x&&x.rows)||[]; }).then(mark("vf3"),fail("vf3")),
    Promise.resolve(typeof k8Ensure==="function"?k8Ensure(true):null).then(mark("kpi"),fail("kpi")),
    Promise.resolve(typeof naLoad==="function"?naLoad(true):null).then(mark("na"),function(){ ST.raw.na=null; })
  ];
  var t0=Date.now();
  var waitMts=new Promise(function(ok){ (function tick(){ var r=window.MTSAPI.ready(a,b); ST.rdy=r; paintProg();
    if((r.fu&&r.vf&&r.pres&&r.mk&&r.npp&&r.ex) || Date.now()-t0>150000) return ok(r); setTimeout(tick,1000); })(); });
  return Promise.all(jobs.concat([waitMts]));
}

/* ═════════ DỰNG MÔ HÌNH SỐ LIỆU ═════════ */
function exShort(e){ var s=String(e||""), m=/■\s*Key Factors\s*([\s\S]*?)(?=■|$)/i.exec(s); var t=(m?m[1]:s).replace(/■[^\n]*/g," ").replace(/[✅❌➡️•\-]+/g," ").replace(/\s+/g," ").trim(); return cut(t,230); }
function buildFc(X){
  var A=X.fcAgg(); if(!A||A.none) return null;
  var ym=ST.ym, nx=ymAdd(ym,1), B=null; try{ B=mtNppAgg({ labels:X.nppLabels(), name:"Surgical", all:true },nx); }catch(_){}
  var ex={}; try{ var EX=X.ex(); (EX&&EX.list||[]).forEach(function(v){ ((v.s||{}).distributors||[]).forEach(function(d){ if(String(d.e||"").trim()&&!ex[d.name]) ex[d.name]=exShort(d.e); }); }); }catch(_){}
  var exOf=function(l){ var k=Object.keys(ex).filter(function(n){ return nk(n).indexOf(nk(l))>=0||nk(l).indexOf(nk(n))>=0; })[0]; return k?ex[k]:""; };
  var rows=(A.byD||[]).map(function(x){ var bx=B&&(B.byD||[]).filter(function(y){ return y.label===x.label; })[0];
    var pic=""; try{ var d=mtNppList().filter(function(n){ return n.label===x.label; })[0]; pic=d&&d.pic||""; }catch(_){}
    return { label:enLb(x.label), pic:pic, bm:x.m.bm, v:x.m.v, ytdV:x.ytd.v, ytdB:x.ytd.bm, nxV:bx?bx.m.v:0, nxB:bx?bx.m.bm:0, ex:exOf(x.label) }; })
    .filter(function(r){ return r.bm||r.v||r.ytdV||r.nxV||r.pic; });
  var zero=(A.byD||[]).filter(function(x){ if(x.fy&&x.fy.v) return false; try{ var d=mtNppList().filter(function(n){ return n.label===x.label; })[0]; return !!(d&&d.pic); }catch(_){ return false; } }).map(function(x){ return enLb(x.label); });
  return { zero:zero, ym:ym, nx:nx, closed:A.closed, m:A.m, ytd:A.ytd, fy:A.fy, nxm:B?B.m:null, rows:rows, qi:A.qi };
}
function pkgsFromFiles(){
  var f0=ST.f0, b=ST.b, out={};
  [["Hung Vi","Viet Ha",ST.raw.hv||[]],["ICARE","Khang",ST.raw.ic||[]]].forEach(function(z){
    z[2].forEach(function(r){ var sg=d10(r.signed), ap=d10(r.approve);
      var bo=d10(r.bidOpen), pend=/pend/i.test(r.result||""), f90=addDays(f0,-90);
      if(!((sg&&sg>=f0&&sg<=b)||(ap&&ap>=f0&&ap<=b)||(pend&&((sg&&sg>=f90&&sg<=b)||(!sg&&bo&&bo>=f90))))) return;
      var k=tb0(r.tbmt)||("~"+nk(r.hospital)); var g=out[z[0]+"|"+k]=out[z[0]+"|"+k]||{ npp:z[0], pic:z[1], tb:k, hosp:String(r.hospital||""), prov:String(r.city||""), items:[], res:{}, v:0, q:0, sg:sg, appr:ap, src:"file" };
      g.q+=nn(r.qty); if(sg&&(!g.sg||sg<g.sg)) g.sg=sg;
      var v=nn(r.total)||nn(r.qty)*nn(r.price); g.v+=v; g.items.push({ c:String(r.pcode||"").trim(), q:nn(r.qty) }); var rs=/win/i.test(r.result)?"W":/fail|lose|lost/i.test(r.result)?"F":"P"; g.res[rs]=(g.res[rs]||0)+1;
      if(ap&&ap>(g.appr||"")) g.appr=ap; }); });
  return out;
}
function nppKey(s){ s=nk(s); return /hung\s*vi/.test(s)?"Hung Vi":/i-?care/.test(s)?"ICARE":""; }
function buildTd(X){
  var FY=ST.raw.fy||{}, cols=FY.cols||{}, rows=function(k){ var Cc=cols[k]||[]; return (FY[k]||[]).map(function(r){ var o={}; Cc.forEach(function(c,i){ o[c]=r[i]; }); return o; }); };
  var N=rows("N"), W=rows("W"), O=rows("O"), P=rows("P");
  var G=pkgsFromFiles();
  /* muasamcong (Thông tin thầu MANI ②): kết quả ưu tiên hơn file NPP; gói NPP đã có kết quả mà file chưa ghi ⇒ thêm */
  var byTb={}; N.forEach(function(r){ var n=nppKey(r.npp); if(!n) return; var k=n+"|"+tb0(r.b), o=byTb[k]=byTb[k]||{ npp:n, tb:tb0(r.b), inv:r.inv, prov:r.prov, pic:r.pic, res:{}, usd:0, appr:d10(r.appr), win:{}, grp:{}, vnd:0 };
    o.res[r.res]=(o.res[r.res]||0)+1; o.vnd+=nn(r.bid); if(r.res==="F"&&r.winner) o.win[cut(r.winner,40)]=1; if(r.grp) o.grp[X.mkKind(r.grp)]=1; });
  Object.keys(byTb).forEach(function(k){ var m=byTb[k], g=G[k], st=m.res.W?"W":m.res.P?"":"F";
    if(g){ if(st) g.mres=st; g.winner=Object.keys(m.win).join(", "); return; }
    if(!st || !(m.appr&&m.appr>=ST.f0&&m.appr<=ST.b)) return;
    var q={}; W.forEach(function(w){ if(tb0(w.b)===m.tb){ var kd=X.mkKind(w.grp); q[kd]=(q[kd]||0)+nn(w.qty); } });
    G[k]={ npp:m.npp, pic:m.npp==="Hung Vi"?"Viet Ha":"Khang", tb:m.tb, hosp:m.inv, prov:m.prov, items:Object.keys(q).map(function(kd){ return { c:"MANI "+kd.toLowerCase(), q:q[kd] }; }), q:Object.keys(q).reduce(function(a,kd){ return a+q[kd]; },0), sg:"", res:{}, mres:st, v:m.vnd, appr:m.appr, src:"msc", winner:Object.keys(m.win).join(", ") }; });
  var L0=Object.keys(G).map(function(k){ var g=G[k]; g.st=g.mres||(g.res.W?"W":g.res.P?"P":"F"); return g; });
  var by=function(n){ return L0.filter(function(g){ return g.npp===n; }); };
  var agg=function(L){ var o={ n:L.length, W:0, F:0, P:0, vW:0, vF:0, vP:0 }; L.forEach(function(g){ o[g.st]++; o["v"+g.st]+=g.v; }); return o; };
  /* thị phần số lượng MANI trong kết quả trúng thầu FY (muasamcong) */
  var Q={}, mk={}; W.forEach(function(r){ var k=X.mkKind(r.grp); (Q[k]=Q[k]||{ m:0, o:0 }).m+=nn(r.qty); });
  O.forEach(function(r){ var k=X.mkKind(r.grp); (Q[k]=Q[k]||{ m:0, o:0 }).o+=nn(r.qty); var nm=String(r.maker||"").replace(/\b(co\.?,?|ltd\.?|inc\.?|limited|private|corporation|công ty|tnhh|cổ phần)\b/ig,"").replace(/[.,]+/g," ").trim().split(/\s+/)[0]||"Other";
    if(/chỉ phẫu thuật|cpt/i.test(r.maker)) nm="CPT"; var mm=mk[k]=mk[k]||{}; mm[nm]=(mm[nm]||0)+nn(r.qty); });
  var share=Object.keys(Q).map(function(k){ var o=Q[k], top=Object.keys(mk[k]||{}).sort(function(a,b){ return mk[k][b]-mk[k][a]; }).slice(0,3);
    return { k:k, m:o.m, o:o.o, p:(o.m+o.o)?o.m/(o.m+o.o):0, top:top.map(function(n){ return { n:n, q:mk[k][n] }; }) }; })
    .filter(function(x){ return x.m+x.o>=100 && /knife|knives|suture|manipler|stapler|ghim|dao|chỉ/i.test(x.k); }).sort(function(a,b){ return (b.m+b.o)-(a.m+a.o); }).slice(0,3);
  var ft=X.faTiers(), D=X.mkData();
  var soon=P.filter(function(r){ return r.close&&r.close>=todayISO(); }).sort(function(a,b){ return a.close<b.close?-1:1; });
  return { L:L0, hv:agg(by("Hung Vi")), ic:agg(by("ICARE")), tot:agg(L0), share:share, ft:ft, D:D, soon:soon, fyOk:!!ST.raw.fy };
}
function buildVis(X){
  var rows=(ST.raw.vf3||[]).filter(function(w){ var n=parseAcc(w.account).name||""; return !/^MMH\b/i.test(n); });
  var pics=X.teamPics(), yms=[ymAdd(ST.ym,-1),ST.ym,ymAdd(ST.ym,1)], today=todayISO();
  var chart=pics.map(function(p){ return { pic:p, v:yms.map(function(ym,i){ return rows.filter(function(w){ return mtPicEq(w.pic,p) && ymOf(d10(w.start))===ym && (i<2?/complet/i.test(w.status||""):true); }).length; }) }; });
  var cur=rows.filter(function(w){ return ymOf(d10(w.start))===ST.ym && /complet/i.test(w.status||""); });
  var cnt=function(f){ var o={}; cur.forEach(function(w){ [].concat(f(w)).forEach(function(k){ if(k) o[k]=(o[k]||0)+1; }); }); return Object.keys(o).sort(function(a,b){ return o[b]-o[a]; }).map(function(k){ return [k,o[k]]; }); };
  var acc={}; cur.forEach(function(w){ acc[parseAcc(w.account).name]=1; });
  var fb=pics.map(function(p){ var c=cur.filter(function(w){ return mtPicEq(w.pic,p); }), pos=c.filter(function(w){ return /tích\s*cực|positive/i.test(w.feedback||""); }).length,
    none=c.filter(function(w){ return /không phản hồi|no response/i.test(w.feedback||""); }).length; var pt=0, pa=0; try{ var mi=k8Months().indexOf(ST.ym); k8Pics().forEach(function(q){ if(!mtPicEq(q.pic,p)) return; (q.rows||[]).forEach(function(r){ if(r.key==="event_mmh"){ pt=nn((r.t||[])[mi]); pa=nn((r.a||[])[mi]); } }); }); }catch(_){}
    return { pic:p, n:c.length, pos:pos, none:none, k:X.kpiVisits(p), pt:pt, pa:pa }; });
  var na=X.naIn(ST.a,ST.b), pr=X.prData(), prM=(X.ms.pres||[]).filter(function(r){ return ymOf(d10(r.day))===ST.ym && !/^TEST/i.test(r.pic||""); });
  var bookedBy={}; rows.forEach(function(w){ if(ymOf(d10(w.start))===yms[2]){ var p=pics.filter(function(q){ return mtPicEq(q,w.pic); })[0]; if(p) bookedBy[p]=(bookedBy[p]||0)+1; } });
  return { rows:cur, bookedBy:bookedBy, chart:chart, yms:yms, n:cur.length, acc:Object.keys(acc).length, prov:cnt(function(w){ return parseAcc(w.account).province||w.province; }).slice(0,4),
    prod:cnt(function(w){ return X.prodsOf(w); }).slice(0,4), stage:cnt(function(w){ return w.process; }).slice(0,4), fb:fb, na:na, pres:prM,
    booked:rows.filter(function(w){ return ymOf(d10(w.start))===yms[2]; }).length };
}
function buildKpi(){
  if(!S.kpi||!S.kpi.pics) return null;
  var ms=k8Months(), mi=ms.indexOf(ST.ym); if(mi<0) return null;
  var cap=window.kpiCapP||function(p){ return p; };
  var TP=window.MTSAPI.run(ST.a,ST.b,function(X){ return X.teamPics(); }), pics=k8Pics().filter(function(p){ return !/^TEST/i.test(p.pic) && TP.some(function(t){ return mtPicEq(t,p.pic); }); });
  var codes=[], meta={};
  pics.forEach(function(p){ (p.rows||[]).forEach(function(r){ var k=r.code+"|"+r.key; if(!meta[k]){ meta[k]={ code:r.code, name:r.name||r.key, unit:r.unit }; codes.push(k); } }); });
  var cell=function(p,k){ var r=(p.rows||[]).filter(function(x){ return x.code+"|"+x.key===k; })[0]; if(!r) return null;
    var ag=window.k8AggOf?k8AggOf(r):"SUM", t=window.k8AggV?k8AggV(r.t,[mi],ag):nn((r.t||[])[mi]), av=(r.a||[])[mi], has=av!=null&&av!=="", a=window.k8AggV?k8AggV(r.a,[mi],ag):nn(av);
    var p2=t?a/t:null; if(!has&&t) p2=null; return { t:t, a:a, has:has, p:p2, pc:cap(p2,r.code), w:nn(r.w), usd:/usd/i.test(String(r.unit||"")) }; };
  var cols=pics.map(function(p){ var sw=0, sp=0, cells={}; codes.forEach(function(k){ var c=cell(p,k); cells[k]=c; if(c&&c.w){ if(c.pc!=null){ sw+=c.w; sp+=c.pc*c.w; } else if(c.t) sw+=c.w; } });
    return { pic:p.pic, role:p.role||"", cells:cells, score:sw?sp/sw:null }; });
  return { codes:codes, meta:meta, cols:cols, ym:ST.ym };
}

/* ── chữ tự soạn (Results / Plan) — người dùng sửa được ── */
var CAP=function(w){ return /^(sg|hcm|tp|tw|bv|ii|iii|qd)$/i.test(w)?w.toUpperCase():w.charAt(0).toUpperCase()+w.slice(1).toLowerCase(); };
function asc(s){ return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D"); }
function hospEN(name){
  var a=asc(name).replace(/\s+/g," ").trim().replace(/^cong ty (?:co phan |tnhh |cp )?(?=benh vien)/i,""), l=a.toLowerCase(), m, t=function(x){ return x.split(/\s+/).filter(Boolean).map(CAP).join(" ").replace(/\bTp\b/i,"").trim(); };
  if(/trung uong quan doi 108/.test(l)) return "108 Military Central Hospital";
  if(/dai hoc y duoc (?:tp\.? ?|thanh pho )?(?:ho chi minh|hcm)/.test(l)) return "University Medical Center HCMC";
  if(/^(benh vien |bv )?mat trung uong\b/.test(l)) return "National Eye Hospital"+a.slice(a.toLowerCase().indexOf("trung uong")+10);
  if((m=/^(?:benh vien|bv) mat (?:sg|sai gon)\s*-?\s*(.*)$/i.exec(a))) return "Saigon Eye "+t(m[1]);
  if((m=/^(?:benh vien|bv) mat (?:tp\.? ?)?(?:hcm|ho chi minh)\b(.*)$/i.exec(a))) return "HCMC Eye Hospital"+m[1];
  if((m=/^(?:benh vien|bv) mat\s*(?:-|va)?\s*da lieu\s*(.*)$/i.exec(a))) return (t(m[1])+" Eye & Dermatology Hospital").trim();
  if((m=/^(?:benh vien|bv) mat (.+)$/i.exec(a))) return t(m[1])+" Eye Hospital";
  if((m=/^(?:benh vien|bv|bvdk) (?:da khoa )(?:tinh |thanh pho |khu vuc |tp\.? )?(.+)$/i.exec(a))) return t(m[1])+" General Hospital";
  if((m=/^(?:benh vien|bv) (?:quan y|quan doi) (.+)$/i.exec(a))) return "Military Hospital "+t(m[1]);
  if((m=/^(?:benh vien|bv) (.+)$/i.exec(a))) return t(m[1])+" Hospital";
  if((m=/^(?:trung tam y te|ttyt) (?:huyen |thanh pho |thi xa )?(.+)$/i.exec(a))) return t(m[1])+" Health Centre";
  if((m=/^so y te (?:tinh |thanh pho )?(.+)$/i.exec(a))) return t(m[1])+" Health Department";
  return /[A-Z]{4,}/.test(a)&&a===a.toUpperCase()?t(a):a;
}
/* tên bệnh viện trong câu tự soạn (lấy từ Họp nhóm) ⇒ tiếng Anh, bỏ dấu */
function enText(x){ return asc(String(x||"").replace(/((?:BỆNH VIỆN|Bệnh viện|BV|TRUNG TÂM Y TẾ|Trung tâm Y tế|SỞ Y TẾ|Sở Y tế)\s[^·,;()—\n:]+)/g,function(m0){ return hospEN(m0.trim())+(/\s$/.test(m0)?" ":""); })); }
function shortH(s){ return cut(hospEN(s),42); }
function lines(x,n){ if(!x||x.wait) return { res:[], plan:[] }; var f=function(L){ return (L||[]).map(function(s){ var a=plain(s).split("\n"), h=a[0], sub=a.slice(1).filter(function(t){ return t.trim(); }); return enText(cut(h+(sub.length?(/[:]\s*$/.test(h)?" ":" — ")+sub.slice(0,2).join("; "):""),170)); }).slice(0,n); };
  return { res:f(x.res), plan:f(x.plan) }; }
function tdText(M){
  var td=M.td, R=[], I=[], P=[]; if(!td) return { res:[], imp:[], plan:[] };
  var t=td.tot, ft=td.ft||{}, inM=function(g){ return g.appr&&ymOf(g.appr)===ST.ym; };
  R.push("Distributors in "+t.n+" packages since 1 Sep: "+t.W+" won, "+t.F+" lost, "+t.P+" pending ("+bn(t.vP)+")");
  var w=td.L.filter(function(g){ return g.st==="W"&&inM(g); }), l=td.L.filter(function(g){ return g.st==="F"&&(inM(g)||true); });
  if(w.length) R.push("Won in "+ymShort(ST.ym)+": "+w.slice(0,3).map(function(g){ return shortH(g.hosp)+" "+bn(g.v)+" ("+g.npp+")"; }).join("; "));
  R.push("FY estimate "+k1((nn(ft.won)+nn(ft.bid))/RATE)+": "+k1(nn(ft.won)/RATE)+" confirmed + "+k1(nn(ft.bid)/RATE)+" bidding");
  if(l.length) I.push("Lost: "+l.slice(0,3).map(function(g){ return shortH(g.hosp)+(g.winner?" ("+winShort(g.winner)+")":""); }).join("; "));
  if(nn(ft.no)) I.push(k1(nn(ft.no)/RATE)+" of contracts expiring in "+S.fy+" not yet updated on Tender Map");
  var low=td.share.filter(function(x){ return x.p<0.3; }); if(low.length) I.push("MANI share of FY awards: "+low.map(function(x){ return x.k.toLowerCase()+" "+Math.round(x.p*100)+"% (vs "+x.top.slice(0,2).map(function(z){ return z.n; }).join(", ")+")"; }).join("; "));
  var big=td.L.filter(function(g){ return g.st==="P"; }).sort(function(a,b){ return b.v-a.v; }).slice(0,3);
  if(big.length) P.push("Follow evaluation: "+big.map(function(g){ return shortH(g.hosp)+" "+bn(g.v); }).join("; "));
  if(td.soon.length) P.push("Bid on time: "+td.soon.slice(0,3).map(function(r){ return shortH(r.inv)+" (closes "+ddm(r.close)+")"; }).join("; "));
  if(nn(ft.no)) P.push("Update Tender Map for hospitals with contracts expiring in "+S.fy);
  return { res:R.map(enText), imp:I.map(enText), plan:P.map(enText) };
}
function winShort(w){ return cut(asc(w).replace(/cong ty|tnhh|co phan|mot thanh vien|thuong mai|dich vu|thiet bi y te|va |\bcp\b/ig,"").replace(/\s+/g," ").trim(),30); }
function fcText(M){
  var fc=M.fc, R=[], I=[], P=[]; if(!fc) return { res:[], imp:[], plan:[] };
  R.push(ymShort(M.ym)+(fc.closed?" actual ":" A/F ")+k1(fc.m.v)+" ("+gapTx(fc.m.v,fc.m.bm)+" vs budget); FY to date "+k1(fc.ytd.v)+" ("+gapTx(fc.ytd.v,fc.ytd.bm)+")");
  var up=fc.rows.filter(function(r){ return r.bm>0&&r.v>=r.bm; }), dn=fc.rows.filter(function(r){ return r.bm>0&&r.v<r.bm*0.9; });
  if(up.length) R.push("Above budget: "+up.map(function(r){ return r.label+" "+gapTx(r.v,r.bm); }).join(", "));
  if(dn.length) I.push("Under 90% of budget: "+dn.map(function(r){ return r.label+" "+pctTx(r.v,r.bm); }).join(", "));
  if(fc.zero.length) I.push(fc.zero.join(", ")+": no sales yet in "+S.fy);
  if(fc.nxm) P.push(ymShort(fc.nx)+" forecast "+k1(fc.nxm.v)+" ("+gapTx(fc.nxm.v,fc.nxm.bm)+" vs budget): "+fc.rows.map(function(r){ return r.label+" "+k1(r.nxV); }).join(", "));
  P.push("Follow distributor demand plans and orders every week");
  return { res:R, imp:I, plan:P };
}
function visText(M,X){
  var v=M.vis, R=[], I=[], P=[]; if(!v) return { res:[], imp:[], plan:[] };
  R.push(v.n+" visits · "+v.acc+" accounts ("+v.fb.map(function(f){ return f.pic+" "+f.n; }).join(", ")+"); focus "+v.prod.slice(0,3).map(function(x){ return x[0]; }).join(", "));
  if(v.pres.length) R.push(v.pres.length+" product presentation"+(v.pres.length>1?"s":"")+": "+v.pres.slice(0,3).map(function(r){ return shortH(parseAcc(r.account).name||r.account)+" ("+nn(r.actual)+" doctors)"; }).join("; "));
  if(v.na.length) R.push(v.na.length+" new account / SKU proposals ("+v.na.filter(function(o){ return o.status==="Approved"; }).length+" approved)");
  v.fb.forEach(function(f){ var bits=[]; if(f.k&&f.k.t&&f.k.n<f.k.t) bits.push("visits "+f.k.n+"/"+f.k.t); if(f.none) bits.push(f.none+" visits with no customer response"); if(f.pt&&f.pa<f.pt) bits.push("presentations "+f.pa+"/"+f.pt); if(bits.length) I.push(f.pic+": "+bits.join(", ")); });
  P.push(v.booked+" visits booked for "+ymShort(ymAdd(M.ym,1))+" so far (target "+v.fb.reduce(function(a,f){ return a+nn(f.k&&f.k.t); },0)+")");
  try{ var pl=lines(X.sumOf("pr"),2).plan.filter(function(x){ return !/^No presentation/.test(x); }); P=P.concat(pl); }catch(_){}
  return { res:R.map(enText), imp:I.map(enText), plan:P.map(enText) };
}
function autoText(M,X){ return { fc:fcText(M), td:tdText(M), vis:visText(M,X) }; }
function ddm(s){ s=d10(s); return s?s.slice(8,10)+"/"+s.slice(5,7):""; }

function buildModel(){
  return window.MTSAPI.run(ST.a,ST.b,function(X){
    var M={ ym:ST.ym, at:new Date(), team:"Surgical Vietnam", pics:X.teamPics() };
    try{ M.fc=buildFc(X); }catch(e){ M.fcErr=String(e.message||e); }
    try{ M.td=buildTd(X); }catch(e){ M.tdErr=String(e.message||e); }
    try{ M.vis=buildVis(X); }catch(e){ M.visErr=String(e.message||e); }
    try{ M.kpi=buildKpi(); }catch(e){ M.kpiErr=String(e.message||e); }
    M.txt=autoText(M,X);
    return M;
  });
}

/* ═════════ HỘP THOẠI ═════════ */
var CSS='#mrp-ov{position:fixed;inset:0;background:rgba(20,30,40,.35);z-index:9000;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:28px 12px}'+
'#mrp-box{background:#fff;border-radius:12px;max-width:880px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.18);font-family:Aptos,Segoe UI,Arial,sans-serif;color:#232C36}'+
'#mrp-box .hd{display:flex;align-items:center;gap:10px;padding:16px 20px;border-bottom:1px solid #E6EAEF}#mrp-box .hd b{font-size:17px;color:#2C4A5E}#mrp-box .hd .sp{flex:1}'+
'#mrp-box .bd{padding:16px 20px}#mrp-box .ft{display:flex;gap:8px;justify-content:flex-end;padding:12px 20px;border-top:1px solid #E6EAEF}'+
'#mrp-box .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px}#mrp-box .mut{color:#6B7B8C;font-size:12.5px}'+
'#mrp-box .pg{list-style:none;margin:8px 0;padding:0;font-size:13px}#mrp-box .pg li{padding:3px 0}#mrp-box .pg i{display:inline-block;width:16px;font-style:normal}'+
'#mrp-box .sec{border:1px solid #E0E3E6;border-radius:10px;padding:10px 12px;margin-bottom:10px}#mrp-box .sec h4{margin:0 0 6px;font-size:13px;color:#2C4A5E;text-transform:uppercase;letter-spacing:.02em}'+
'#mrp-box .sec label{display:block;font-size:12px;color:#5A84A6;margin:6px 0 3px;font-weight:600}#mrp-box textarea{width:100%;box-sizing:border-box;min-height:74px;font:inherit;font-size:13px;border:1px solid #C3CDD8;border-radius:8px;padding:7px 9px;resize:vertical}'+
'#mrp-box textarea:focus{outline:none;border-color:#3A5CAA;box-shadow:0 0 0 3px rgba(58,92,170,.12)}#mrp-box .err{color:#A8433F;font-size:12.5px}';
function ensureCss(){ if($("mrp-css")) return; var s=document.createElement("style"); s.id="mrp-css"; s.textContent=CSS; document.head.appendChild(s); }
function close(){ var o=$("mrp-ov"); if(o) o.remove(); }
function shell(body,foot){ ensureCss(); close(); var o=document.createElement("div"); o.id="mrp-ov";
  o.innerHTML='<div id="mrp-box"><div class="hd"><b>Monthly report · PowerPoint</b><span class="mut">Surgical Vietnam · English</span><span class="sp"></span><button class="btn sm" onclick="MRP.close()">Close</button></div><div class="bd" id="mrp-bd">'+body+'</div><div class="ft" id="mrp-ft">'+(foot||"")+'</div></div>';
  o.addEventListener("click",function(e){ if(e.target===o) close(); }); document.body.appendChild(o); }
function monthOpts(sel){ var ms=fyMonths(S.fy).map(String), cur=ymOf(todayISO()); return ms.filter(function(m){ return m<=cur; }).map(function(m){ return '<option value="'+m+'"'+(m===sel?" selected":"")+'>'+ymLb(m)+'</option>'; }).join(""); }
function open(ym){
  if(!allowed()){ toast("Monthly report PowerPoint is for team leaders and managers.","err",4000); return; }
  if(!teamOk()){ toast("Monthly report PowerPoint: Surgical Vietnam only for now — switch the team to Surgical.","err",5000); return; }
  if(!window.MTSAPI){ toast("Please reload the app (Team meeting module not ready).","err",4000); return; }
  ym=ym&&/^\d{6}$/.test(ym)?ym:defMonth();
  shell('<div class="row"><span>Report month</span><select class="inp" id="mrp-ym">'+monthOpts(ym)+'</select><span class="mut">Plan = the following month</span></div>'+
    '<div class="mut">6 slides — Summary · Forecast · Tenders · Tender list · Field work &amp; events · KPI. Data: Turnover, Tender Map, tender results (muasamcong), distributor tender files, CRM, KPI. You can edit the text before the file is created.</div>'+
    '<ul class="pg" id="mrp-pg"></ul>',
    '<button class="btn" id="mrp-go" onclick="MRP.load()">Load data</button>');
}
var PG=[["npp","Turnover (sales, forecast)"],["ex","Forecast explanations"],["fu","Tender Map (FY estimate, follow-up)"],["mk","Tender results in the month"],["fy","Tender results FY (muasamcong)"],["hv","Hung Vi tender file"],["ic","ICARE tender file"],["vf","CRM field visits"],["pres","Product presentations"],["kpi","KPI"]];
function paintProg(){ var u=$("mrp-pg"); if(!u) return; var r=ST.rdy||{};
  u.innerHTML=PG.map(function(p){ var k=p[0], ok=(k in r)?r[k]:(k==="vf"?("vf3" in ST.raw):(k in ST.raw)), er=(ST.err||{})[k==="vf"?"vf3":k]||(r.err||{})[k];
    return '<li><i>'+(er?"⚠":ok?"✓":"…")+'</i>'+E(p[1])+(er?' <span class="err">'+E(cut(er,90))+'</span>':"")+'</li>'; }).join(""); }
function load(){
  var ym=($("mrp-ym")||{}).value||defMonth(); if(ST.busy) return; ST.busy=true;
  var g=$("mrp-go"); if(g){ g.disabled=true; g.textContent="Loading…"; }
  paintProg();
  loadAll(ym).then(function(){ ST.busy=false; ST.model=buildModel(); edit(); }).catch(function(e){ ST.busy=false; if(g){ g.disabled=false; g.textContent="Load data"; } toast(String(e&&e.message||e),"err",5000); });
}
function dKey(){ return "mmh_mrp_txt_surgical_"+ST.ym; }
function edit(){
  var M=ST.model, saved=null; try{ saved=JSON.parse(localStorage.getItem(dKey())||"null"); }catch(_){}
  var T=saved&&saved.v===2?saved.t:M.txt, ta=function(id,L){ return '<textarea id="mrp-'+id+'">'+E((L||[]).join("\n"))+'</textarea>'; };
  var sec=function(h,k){ return '<div class="sec"><h4>'+h+'</h4><label>✓ '+ymLb(M.ym)+' results</label>'+ta(k+"-res",T[k].res)+'<label>✗ To improve</label>'+ta(k+"-imp",T[k].imp)+'<label>▸ '+ymLb(ymAdd(M.ym,1))+' plan</label>'+ta(k+"-plan",T[k].plan)+'</div>'; };
  var warn=[]; ["fc","td","vis","kpi"].forEach(function(k){ if(M[k+"Err"]) warn.push(k+": "+M[k+"Err"]); }); if(!M.fc) warn.push("Turnover data not available — the Forecast slide will be empty.");
  shell('<div class="mut" style="margin-bottom:10px">Summary slide text — one line = one bullet, max 3 per box. Written from the data'+(saved?' (your saved edits loaded)':'')+'; keep it short. '+(warn.length?'<div class="err">'+E(warn.join(" · "))+'</div>':"")+'</div>'+
    sec("Forecast","fc")+sec("Tenders","td")+sec("Field work & events","vis"),
    '<span class="mut" style="margin-right:auto">Data loaded '+new Date().toLocaleTimeString("en-GB").slice(0,5)+'</span><button class="btn" onclick="MRP.reset()">Reset text</button><button class="btn" onclick="MRP.open(\''+M.ym+'\')">Change month</button><button class="btn pri primary" id="mrp-mk" onclick="MRP.make()">Create PowerPoint</button>');
}
function readText(){ var g=function(id){ var e=$("mrp-"+id); return e?e.value.split("\n").map(function(s){ return s.trim(); }).filter(Boolean):[]; };
  var T={}; ["fc","td","vis"].forEach(function(k){ T[k]={ res:g(k+"-res"), imp:g(k+"-imp"), plan:g(k+"-plan") }; }); return T; }

/* ═════════ DỰNG POWERPOINT — ĐÚNG STYLE DECK HỌP THÁNG MMH (20261204_MMH_Monthly_Meeting) ═════════
   Thông số đo từ file gốc (inch, slide 13.333 × 7.5): tiêu đề 26pt đậm navy · phụ đề 14pt steel · vạch dưới tiêu đề y 1.05 ·
   thẻ số trắng viền DCE4EC · bảng = dải tiêu đề E3ECF4 + gạch 5A84A6, dòng kẻ ngang E0E3E6, vạch trạng thái trái ·
   lưới ✓ Kết quả / ✗ Cần cải thiện / ▸ Kế hoạch · bảng KPI cột PIC · chân trang TURNOVER · BACK OFFICE · MARKETING · SALES + logo MANI. */
var LOGO="image/png;base64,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";
var X0=0.595, XW=12.03, X1=X0+XW;
var G={ NAVY:"2C4A5E", STEEL:"5A84A6", INK:"232C36", GRAY:"4F5B68", LINE:"E0E3E6", CARD:"DCE4EC", HEAD:"E3ECF4", ALT:"F5F8FB", ALT2:"F7F9FB", GREEN:"4E9A78", RED:"C2605C",
  GT:"F1F8F4", RT:"FBF1F0", BT:"F3F7FB", GH:"E4F1EA", RH:"F7E5E3", GP:"DDEFE7", WHITE:"FFFFFF", TL:"595959", PALE:"8FB0CC" };
function T_(s,t,x,y,w,h,o){ o=o||{}; s.addText(t,{ x:x, y:y, w:w, h:h, fontFace:FONT, fontSize:o.sz||11, color:o.c||G.INK, bold:!!o.b, valign:o.va||"middle", align:o.al||"left", margin:0, isTextBox:true, fit:o.fit||"shrink", paraSpaceAfter:o.ps||0 }); }
function R_(t,sz,c,b,br){ return { text:t, options:{ fontSize:sz, color:c, bold:!!b, breakLine:!!br } }; }
function rect(s,x,y,w,h,fill,line,lw){ s.addShape("rect",{ x:x, y:y, w:w, h:h, fill:{ color:fill }, line:line?{ color:line, width:lw||0.75 }:{ type:"none" } }); }
function rrect(s,x,y,w,h,fill,line){ s.addShape("roundRect",{ x:x, y:y, w:w, h:h, rectRadius:0.06, fill:{ color:fill }, line:line?{ color:line, width:0.75 }:{ type:"none" } }); }
function hl(s,x,y,w,c,pt){ s.addShape("line",{ x:x, y:y, w:w, h:0, line:{ color:c, width:pt||0.5 } }); }
function frame(P,M,title,sub,no){
  var s=P.addSlide();
  T_(s,"IV. SALES · SURGICAL VIETNAM"+(title?" · "+title:""),X0,0.14,12,0.5,{ sz:26, b:true, c:G.NAVY });
  T_(s,sub,X0,0.63,12,0.34,{ sz:14, c:G.STEEL });
  hl(s,X0,1.05,XW,G.TL,0.75); hl(s,X0,6.68,XW,G.LINE,0.5);
  [["TURNOVER",0.635],["BACK OFFICE",3.374],["MARKETING",6.113]].forEach(function(z){ T_(s,z[0],z[1],7.0,2.54,0.27,{ sz:10, c:G.GRAY }); });
  rrect(s,8.751,7.0,2.66,0.27,G.STEEL); T_(s,"SALES",8.851,7.0,2.54,0.27,{ sz:10, b:true, c:G.WHITE });
  s.addImage({ data:LOGO, x:11.75, y:6.99, w:0.74, h:0.32 });
  T_(s,String(no),12.53,6.93,0.58,0.40,{ sz:10, c:G.GRAY, al:"right" });
  return s;
}
/* thẻ số: nhãn 10pt đậm xám · số 22pt navy + "vs …" 11pt + chênh lệch 13pt xanh / đỏ */
function stat(s,x,y,w,h,label,val,vs,gap,pc,good){
  rrect(s,x,y,w,h,G.WHITE,G.CARD);
  T_(s,String(label).toUpperCase(),x+0.2,y+0.07,w-0.28,0.22,{ sz:10, b:true, c:G.GRAY });
  var r=[R_(val,22,G.NAVY,true)]; if(vs) r.push(R_("   "+vs+"   ",11,G.GRAY)); if(gap) r.push(R_(gap,13,good===false?G.RED:G.GREEN,true)); if(pc) r.push(R_("  "+pc,11,G.GRAY));
  s.addText(r,{ x:x+0.2, y:y+0.30, w:w-0.28, h:Math.max(0.45,h-0.38), fontFace:FONT, valign:"middle", margin:0, isTextBox:true, fit:"shrink" });
}
/* bảng kiểu deck: cols [{h, w, al}]; rows [{ c:[cell], h, bar, fill }], cell = chuỗi | mảng run | { t, sz, c, b } */
function grid(s,x,y,cols,rows,o){ o=o||{};
  var W=cols.reduce(function(a,c){ return a+c.w; },0), hh=o.hh||0.30;
  rect(s,x,y,W,hh,G.HEAD); hl(s,x,y+hh,W,G.STEEL,1);
  var cx=x+0.1; cols.forEach(function(c){ T_(s,String(c.h).toUpperCase(),cx,y,c.w-0.08,hh,{ sz:o.hsz||9, b:true, c:G.NAVY, al:c.al||"left" }); cx+=c.w; });
  var yy=y+hh;
  rows.forEach(function(r){ var h=r.h||o.rh||0.5;
    if(r.fill) rect(s,x,yy,W,h,r.fill);
    if(r.bar) rect(s,x,yy+0.06,0.06,h-0.12,r.bar);
    var cx=x+0.18; r.c.forEach(function(c,i){ var col=cols[i], w=col.w-(i===0?0.16:0.08);
      if(Array.isArray(c)) s.addText(c,{ x:cx, y:yy, w:w, h:h, fontFace:FONT, valign:"middle", align:col.al||"left", margin:0, isTextBox:true, fit:"shrink" });
      else { var o2=(c&&typeof c==="object")?c:{ t:c }; T_(s,o2.t==null?"":String(o2.t),cx,yy,w,h,{ sz:o2.sz||o.sz||11, c:o2.c||G.INK, b:!!o2.b, al:col.al||"left" }); }
      cx+=(i===0?col.w-0.08:col.w); });
    hl(s,x,yy+h,W,G.LINE,0.5); yy+=h; });
  return yy;
}
function nameCell(n,sub){ return [R_(n,11.5,G.NAVY,true,!!sub)].concat(sub?[R_(sub,9.5,G.GRAY)]:[]); }
/* lưới ✓ Kết quả · ✗ Cần cải thiện · ▸ Kế hoạch (như slide "activities by customer type") */
function grid3(s,y,rows,ym){
  var cx=[[2.02,3.76],[5.86,3.44],[9.39,3.23]], hd=[["✓  "+ymShort(ym).toUpperCase()+" · RESULTS",G.GH,G.GREEN],["✗  "+ymShort(ym).toUpperCase()+" · TO IMPROVE",G.RH,G.RED],["▸  PLAN "+ymShort(ymAdd(ym,1)).toUpperCase(),G.HEAD,G.STEEL]], cf=[G.GT,G.RT,G.BT], mk=["✓  ","✗  ","▸  "];
  hd.forEach(function(h,i){ rect(s,cx[i][0],y,cx[i][1],0.34,h[1]); rect(s,cx[i][0],y+0.31,cx[i][1],0.03,h[2]); T_(s,h[0],cx[i][0]+0.15,y,cx[i][1]-0.2,0.34,{ sz:11, b:true, c:h[2] }); });
  var yy=y+0.42, avail=6.55-yy, h=(avail-(rows.length-1)*0.08)/rows.length;
  rows.forEach(function(r,j){
    rect(s,X0,yy,1.35,h,j===0?G.NAVY:G.STEEL); T_(s,r.label,X0+0.12,yy,1.15,h,{ sz:11, b:true, c:G.WHITE, al:"center" });
    [r.res,r.imp,r.plan].forEach(function(L,i){ rect(s,cx[i][0],yy,cx[i][1],h,cf[i]); L=(L||[]).slice(0,3);
      var runs=L.length?[]:[R_("—",10.5,G.GRAY)]; L.forEach(function(t,k){ runs.push(R_(mk[i],10.5,hd[i][2],true)); runs.push({ text:t, options:{ fontSize:10.5, color:G.INK, breakLine:k<L.length-1 } }); });
      s.addText(runs,{ x:cx[i][0]+0.13, y:yy+0.06, w:cx[i][1]-0.22, h:h-0.1, fontFace:FONT, valign:"top", margin:0, isTextBox:true, fit:"shrink", paraSpaceAfter:3 }); });
    yy+=h+0.08; });
}
function sect(s,t,y,x,w){ T_(s,String(t).toUpperCase(),x==null?X0:x,y,w||XW,0.26,{ sz:10.5, b:true, c:G.STEEL }); }
var kk=function(v){ return Math.round(nn(v)/1000).toLocaleString("en-US"); };
var sg=function(v){ var r=Math.round(v/1000); return r===0?"0":(r>0?"+":"")+r.toLocaleString("en-US"); };

function slideSummary(P,M,T,no){
  var nx=ymAdd(M.ym,1), s=frame(P,M,"SUMMARY",ymLb(M.ym)+" results and "+ymLb(nx)+" plan — "+M.pics.map(function(p){ return p+(/viet ha/i.test(p)?" (North)":/khang/i.test(p)?" (South)":""); }).join(" · ")+"   |   USD",no);
  var w=3.89, xs=[0.595,4.6,8.605], fc=M.fc, td=M.td, v=M.vis;
  if(fc) stat(s,xs[0],1.25,w,0.86,ymShort(M.ym)+" sales",k1(fc.m.v),"vs "+k1(fc.m.bm),sg(fc.m.v-fc.m.bm)+"K","("+gapTx(fc.m.v,fc.m.bm)+")",fc.m.v>=fc.m.bm); else stat(s,xs[0],1.25,w,0.86,ymShort(M.ym)+" sales","—");
  if(td){ var ft=td.ft||{}; stat(s,xs[1],1.25,w,0.86,S.fy+" tender estimate",k1((nn(ft.won)+nn(ft.bid))/RATE),k1(nn(ft.won)/RATE)+" + "+k1(nn(ft.bid)/RATE)+" bidding"); } else stat(s,xs[1],1.25,w,0.86,"Tender estimate","—");
  if(v){ var tg=v.fb.reduce(function(a,f){ return a+nn(f.k&&f.k.t); },0); stat(s,xs[2],1.25,w,0.86,ymShort(M.ym)+" customer visits",String(v.n),tg?"vs "+tg+" target":"",tg?(v.n-tg>=0?"+":"")+(v.n-tg):"",tg?"("+pctTx(v.n,tg)+")":"",!tg||v.n>=tg); }
  grid3(s,2.3,[{ label:"Forecast", res:T.fc.res, imp:T.fc.imp, plan:T.fc.plan },{ label:"Tenders", res:T.td.res, imp:T.td.imp, plan:T.td.plan },{ label:"Field work\n& events", res:T.vis.res, imp:T.vis.imp, plan:T.vis.plan }],M.ym);
  s.addNotes("Auto-generated by MMH CRM (Turnover, Tender Map, muasamcong results, distributor tender files, CRM, KPI). Text reviewed by the user before export.");
}
function slideForecast(P,M,T,no){
  var fc=M.fc, nx=ymAdd(M.ym,1), s=frame(P,M,"","Knives, sutures and Manipler by distributor — "+ymShort(M.ym)+" actual, "+S.fy+" cumulative, "+ymShort(nx)+" forecast   |   K USD",no);
  if(!fc){ T_(s,"Turnover data not available at export time.",X0,1.4,XW,0.4,{ sz:12, c:G.GRAY }); return; }
  var xs=[0.595,4.6,8.605], cc=function(v,b){ return [sg(v-b)+"K","("+gapTx(v,b)+")",v>=b]; };
  [[ymShort(M.ym)+(fc.closed?" actual":" A/F"),fc.m.v,fc.m.bm],[S.fy+" cumulative",fc.ytd.v,fc.ytd.bm],[ymShort(nx)+" forecast",fc.nxm?fc.nxm.v:0,fc.nxm?fc.nxm.bm:0]].forEach(function(z,i){ var c=cc(z[1],z[2]); stat(s,xs[i],1.25,3.89,0.86,z[0],k1(z[1]),"vs "+k1(z[2]),c[0],c[1],c[2]); });
  var ms=ymShort(M.ym).split("-")[0].toUpperCase(), ns=ymShort(nx).split("-")[0].toUpperCase();
  var cols=[{ h:"Distributor", w:1.99 },{ h:ms+" bud.", w:0.82, al:"right" },{ h:ms+" act.", w:0.82, al:"right" },{ h:"Gap", w:0.65, al:"right" },{ h:"FY gap", w:0.75, al:"right" },{ h:ns+" fcst", w:0.99, al:"right" },{ h:"Explanation", w:6.01 }];
  var n=fc.rows.length+1, rh=Math.min(0.85,(6.6-2.55)/n);
  var rows=fc.rows.map(function(r){ var g=r.v-r.bm, gy=r.ytdV-r.ytdB, bar=!(r.bm||r.v)?G.CARD:r.v>=r.bm?G.GREEN:G.RED;
    return { bar:bar, h:rh, c:[nameCell(r.label,(r.pic||"")+(/viet ha/i.test(r.pic)?" · North":/khang/i.test(r.pic)?" · South":"")),{ t:kk(r.bm) },{ t:kk(r.v), b:true, c:G.NAVY },{ t:sg(g), b:true, c:g>=0?G.GREEN:G.RED },{ t:sg(gy), b:true, c:gy>=0?G.GREEN:G.RED },{ t:kk(r.nxV) },{ t:r.ex||"—", sz:10.5, c:r.ex?G.INK:G.GRAY }] }; });
  var tg=fc.m.v-fc.m.bm, ty=fc.ytd.v-fc.ytd.bm;
  rows.push({ fill:G.ALT, bar:G.NAVY, h:rh, c:[[R_("Surgical total",11.5,G.NAVY,true)],{ t:kk(fc.m.bm), b:true },{ t:kk(fc.m.v), b:true, c:G.NAVY },{ t:sg(tg), b:true, c:tg>=0?G.GREEN:G.RED },{ t:sg(ty), b:true, c:ty>=0?G.GREEN:G.RED },{ t:fc.nxm?kk(fc.nxm.v):"—", b:true },{ t:(T.fc.res.concat(T.fc.imp)).join(" · "), sz:10 }] });
  grid(s,X0,2.25,cols,rows,{ sz:11 });
}
function slideTenders(P,M,T,no){
  var td=M.td, s=frame(P,M,"TENDERS","Tenders by distributor — "+S.fy+" to date and "+ymLb(M.ym)+"   |   Value: million VND (M) · quantity: pieces",no);
  if(!td){ T_(s,"Tender data not available at export time.",X0,1.4,XW,0.4,{ sz:12, c:G.GRAY }); return; }
  var xs=[0.595,2.44,4.16,5.88,7.6,9.32,11.04,12.625];
  rect(s,2.44,1.30,6.83,0.30,G.NAVY); T_(s,S.fy+" CUMULATIVE TO "+ddm(ST.b)+"/"+ST.b.slice(0,4),2.44,1.30,6.83,0.30,{ sz:9.5, b:true, c:G.WHITE, al:"center" });
  rect(s,9.32,1.30,3.29,0.30,G.STEEL); T_(s,ymLb(M.ym).toUpperCase(),9.32,1.30,3.29,0.30,{ sz:9.5, b:true, c:G.WHITE, al:"center" });
  rect(s,X0,1.64,XW,0.32,G.HEAD); hl(s,X0,1.96,XW,G.STEEL,1);
  ["Distributor","Joined","Won","Lost","Waiting result","Joined","Won / lost"].forEach(function(h,i){ T_(s,h,xs[i]+0.1,1.64,xs[i+1]-xs[i]-0.12,0.32,{ sz:10, b:true, c:G.NAVY }); });
  var inM=function(d){ return d&&ymOf(d)===M.ym; };
  var cell=function(L,c){ if(!L.length) return [R_("0",13,G.GRAY,true)]; var v=L.reduce(function(a,g){ return a+g.v; },0), q=L.reduce(function(a,g){ return a+g.q; },0);
    return [R_(String(L.length),13,c,true),R_(L.length>1?" pkgs":" pkg",9.5,G.GRAY,false,true),R_(mvnd(v)+"M"+(q?" · "+num(q)+" pcs":""),9.5,G.INK)]; };
  var rowOf=function(L){ var W=L.filter(function(g){ return g.st==="W"; }), F=L.filter(function(g){ return g.st==="F"; }), Pn=L.filter(function(g){ return g.st==="P"; }),
      jm=L.filter(function(g){ return inM(g.sg); }), wl=L.filter(function(g){ return g.st!=="P"&&inM(g.appr); });
    return [cell(L,G.NAVY),cell(W,G.GREEN),cell(F,G.RED),cell(Pn,G.NAVY),cell(jm,G.NAVY),wl.length?[R_(wl.filter(function(g){ return g.st==="W"; }).length+" / "+wl.filter(function(g){ return g.st==="F"; }).length,13,G.NAVY,true)]:[R_("0",13,G.GRAY,true)]]; };
  var yy=1.96;
  [["Hung Vi","Viet Ha · North",td.L.filter(function(g){ return g.npp==="Hung Vi"; })],["ICARE","Khang · South",td.L.filter(function(g){ return g.npp==="ICARE"; })],["Total","Hung Vi + ICARE",td.L]].forEach(function(z,j){
    if(j===2) rect(s,X0,yy,XW,0.6,G.ALT);
    T_(s,z[0],0.69,yy+0.08,1.65,0.25,{ sz:12, b:true, c:G.NAVY, va:"top" }); T_(s,z[1],0.69,yy+0.33,1.65,0.22,{ sz:9.5, c:G.GRAY, va:"top" });
    rowOf(z[2]).forEach(function(r,i){ s.addText(r,{ x:xs[i+1]+0.1, y:yy, w:xs[i+2]-xs[i+1]-0.12, h:0.6, fontFace:FONT, valign:"middle", margin:0, isTextBox:true, fit:"shrink" }); });
    hl(s,X0,yy+0.6,XW,G.LINE,0.5); yy+=0.6; });
  var ft=td.ft||{}; sect(s,S.fy+" MMH sales estimate (Tender Map, full year)",yy+0.1);
  var w4=(XW-0.36)/4, y4=yy+0.38;
  [["Confirmed",nn(ft.won)/RATE,"Running MANI contracts, FY portion"],["Bidding",nn(ft.bid)/RATE,"Distributor packages awaiting result, if won"],["Expected",nn(ft.exp)/RATE,"Hospitals updated by Sales on Tender Map"],["Not yet updated",nn(ft.no)/RATE,"Contracts expiring in the FY, no Sales update"]].forEach(function(z,i){
    var x=X0+i*(w4+0.12); rrect(s,x,y4,w4,0.78,i===3?"FBE9B7":G.WHITE,G.CARD); T_(s,z[0].toUpperCase(),x+0.2,y4+0.06,w4-0.28,0.22,{ sz:10, b:true, c:G.GRAY }); T_(s,k1(z[1]),x+0.2,y4+0.27,w4-0.28,0.3,{ sz:20, b:true, c:G.NAVY }); T_(s,z[2],x+0.2,y4+0.56,w4-0.28,0.18,{ sz:9, c:G.GRAY }); });
  var y5=y4+0.86; sect(s,"MANI share of "+S.fy+" awards on muasamcong — pieces and % of awarded quantity",y5);
  var pc=function(q,t){ return t?Math.round(q/t*100)+"%":"—"; };
  var cell=function(nm,q,t,mani){ return nm?[R_(nm+"  ",10,mani?G.NAVY:G.INK,true),R_(num(q),10,G.GRAY),R_("  "+pc(q,t),10.5,mani?(q/t>=0.3?G.GREEN:G.RED):G.NAVY,true)]:{ t:"—", c:G.GRAY }; };
  var rows=td.share.map(function(z){ var t=z.m+z.o, oth=z.o-z.top.reduce(function(a,x){ return a+x.q; },0);
    return { h:0.3, bar:z.p>=0.3?G.GREEN:G.RED, c:[{ t:z.k, b:true, c:G.NAVY, sz:10.5 },{ t:num(t), b:true },cell("MANI",z.m,t,true),cell(z.top[0]&&z.top[0].n,z.top[0]&&z.top[0].q,t),cell(z.top[1]&&z.top[1].n,z.top[1]&&z.top[1].q,t),cell(z.top[2]&&z.top[2].n,z.top[2]&&z.top[2].q,t),oth>0?[R_(num(oth),10,G.GRAY),R_("  "+pc(oth,t),10.5,G.NAVY,true)]:{ t:"—", c:G.GRAY }] }; });
  if(rows.length) grid(s,X0,y5+0.28,[{ h:"Product", w:1.75 },{ h:"Awarded", w:1.0, al:"right" },{ h:"MANI", w:1.85 },{ h:"No. 1 competitor", w:2.0 },{ h:"No. 2", w:1.95 },{ h:"No. 3", w:1.95 },{ h:"Others", w:1.53 }],rows,{ hh:0.28, hsz:8.5 });
  else T_(s,"No award with quantities in the FY yet.",X0,y5+0.3,XW,0.3,{ sz:10, c:G.GRAY });
  s.addNotes("Packages = distributor tender files (Hung Vi, ICARE) signed or approved in the FY; muasamcong results take priority. FY estimate = Tender Map rules, VND / "+RATE+".");
}
function slideList(P,M,no){
  var td=M.td, s=frame(P,M,"TENDERS","Distributor packages "+S.fy+" — status, items and value; pending first   |   Value: million VND (M)",no);
  if(!td){ T_(s,"Tender data not available at export time.",X0,1.4,XW,0.4,{ sz:12, c:G.GRAY }); return; }
  var ord={ P:0, W:1, F:2 }, L=td.L.slice().sort(function(a,b){ return ord[a.st]-ord[b.st]||(a.st==="P"?b.v-a.v:String(b.appr||"").localeCompare(String(a.appr||""))); }), MAX=13;
  var codes=function(g){ var it=g.items.filter(function(x){ return x.c; }); if(it.length>4) return it.length+" items · "+num(it.reduce(function(a,x){ return a+x.q; },0))+" pcs"; return it.map(function(x){ return x.c+" "+num(x.q); }).join(" · "); };
  var cols=[{ h:"Account", w:3.35 },{ h:"Distrib.", w:0.95 },{ h:"Status", w:1.35 },{ h:"Items · quantity", w:3.55 },{ h:"M VND", w:0.85, al:"right" },{ h:"Result / note", w:1.98 }];
  var rows=L.slice(0,MAX).map(function(g){ var c=g.st==="W"?G.GREEN:g.st==="F"?G.RED:G.STEEL;
    return { bar:c, h:0.355, c:[{ t:cut(shortH(g.hosp)+(g.prov?" · "+asc(g.prov).replace(/^(Thanh pho|Tinh)\s+/i,""):""),52), sz:10, b:true, c:G.NAVY },{ t:g.npp, sz:9.5 },{ t:g.st==="W"?"Won"+(g.appr?" "+ddm(g.appr):""):g.st==="F"?"Lost"+(g.appr?" "+ddm(g.appr):""):"Waiting result", sz:9.5, b:true, c:c },
      { t:cut(codes(g),62), sz:9.5 },{ t:mvnd(g.v), sz:10, b:true },{ t:g.st==="F"&&g.winner?"Winner: "+winShort(g.winner):g.src==="msc"?"muasamcong result":"", sz:9, c:G.GRAY }] }; });
  var yy=grid(s,X0,1.25,cols,rows,{});
  var hid=L.slice(MAX), t=td.tot;
  rect(s,X0,Math.min(yy+0.1,6.2),XW,0.4,G.ALT);
  s.addText([R_("In play: "+bn(t.vP)+" in "+t.P+" packages.  ",10.5,G.NAVY,true),R_("Won "+t.W+" ("+bn(t.vW)+") · lost "+t.F+(hid.length?" · "+hid.length+" more not shown (won / lost)":""),10,G.INK)],{ x:X0+0.12, y:Math.min(yy+0.1,6.2), w:XW-0.2, h:0.4, fontFace:FONT, valign:"middle", margin:0, isTextBox:true, fit:"shrink" });
}
function slideField(P,M,T,no){
  var v=M.vis, nx=ymAdd(M.ym,1), s=frame(P,M,"FIELD WORK & EVENTS","Customer visits, product presentations and new accounts — "+ymLb(M.ym)+"   |   source: CRM",no);
  if(!v){ T_(s,"CRM data not available at export time.",X0,1.4,XW,0.4,{ sz:12, c:G.GRAY }); return; }
  var tg=v.fb.reduce(function(a,f){ return a+nn(f.k&&f.k.t); },0), pt=v.fb.reduce(function(a,f){ return a+nn(f.pt); },0), w4=(XW-0.36)/4;
  [[ymShort(M.ym)+" visits",String(v.n),tg?"vs "+tg+" target":"",tg?(v.n-tg>=0?"+":"")+(v.n-tg):"",tg?"("+pctTx(v.n,tg)+")":"",!tg||v.n>=tg],["Accounts visited",String(v.acc),"","","",true],
   ["Product presentations",String(v.pres.length),pt?"vs "+pt+" target":"",pt?(v.pres.length-pt>=0?"+":"")+(v.pres.length-pt):"","",!pt||v.pres.length>=pt],["New account / SKU",String(v.na.length),v.na.filter(function(o){ return o.status==="Approved"; }).length+" approved","","",true]]
   .forEach(function(z,i){ stat(s,X0+i*(w4+0.12),1.25,w4,0.86,z[0],z[1],z[2],z[3],z[4],z[5]); });
  var cols=[{ h:"PIC", w:1.95 },{ h:"Visits", w:1.15, al:"right" },{ h:"Accounts", w:1.05, al:"right" },{ h:"Positive / no response", w:1.9, al:"right" },{ h:"Presentations", w:1.35, al:"right" },{ h:ymShort(nx)+" booked", w:1.25, al:"right" },{ h:"Where · products", w:3.38 }];
  var rows=v.fb.map(function(f){ var c=v.rows.filter(function(w){ return mtPicEq(w.pic,f.pic); }), pv={}, pr={};
    c.forEach(function(w){ var p0=parseAcc(w.account).province||w.province; if(p0) pv[p0]=(pv[p0]||0)+1; String(w.product||"").split(/[,;]/).forEach(function(x){ x=x.trim(); if(x) pr[x]=(pr[x]||0)+1; }); });
    var top=function(o,n){ return Object.keys(o).sort(function(a,b){ return o[b]-o[a]; }).slice(0,n).join(", "); }, ok=!f.k||!f.k.t||f.k.n>=f.k.t;
    return { bar:ok?G.GREEN:G.RED, h:0.62, c:[nameCell(f.pic,/viet ha/i.test(f.pic)?"North":/khang/i.test(f.pic)?"South":""),[R_(String(f.n),13,G.NAVY,true),R_(f.k&&f.k.t?"  / "+f.k.t:"",9.5,G.GRAY)],{ t:String(Object.keys(c.reduce(function(o,w){ o[parseAcc(w.account).name]=1; return o; },{})).length) },
      { t:f.pos+" / "+f.none }, [R_(String(f.pa||v.pres.filter(function(r){ return mtPicEq(r.pic,f.pic); }).length),13,G.NAVY,true),R_(f.pt?"  / "+f.pt:"",9.5,G.GRAY)], { t:String(v.bookedBy[f.pic]||0) }, { t:top(pv,3)+(Object.keys(pr).length?" · "+top(pr,3):""), sz:10 }] }; });
  var yy=grid(s,X0,2.3,cols,rows,{});
  sect(s,"Visits by month (completed; "+ymShort(nx)+" = booked)",yy+0.15,X0,5.6);
  s.addChart("bar",v.chart.map(function(c){ return { name:c.pic, labels:[ymShort(v.yms[0]),ymShort(v.yms[1]),ymShort(v.yms[2])], values:c.v }; }),
    { x:X0, y:yy+0.42, w:5.6, h:6.55-yy-0.45, barDir:"col", barGrouping:"clustered", chartColors:[G.NAVY,G.STEEL,G.PALE], showValue:true, dataLabelPosition:"outEnd", dataLabelFontSize:10, dataLabelFontFace:FONT, dataLabelColor:G.INK,
      catAxisLabelFontSize:10, catAxisLabelFontFace:FONT, catAxisLabelColor:G.GRAY, valAxisHidden:true, valGridLine:{ style:"none" }, catGridLine:{ style:"none" }, catAxisLineColor:G.LINE, showLegend:true, legendPos:"r", legendFontSize:10, legendFontFace:FONT, legendColor:G.GRAY, barGapWidthPct:70 });
  var x2=X0+5.9, w2=X1-x2; sect(s,"Presentations & new accounts",yy+0.15,x2,w2); 
  var L=v.pres.map(function(r){ return ddm(r.day)+"  "+shortH(parseAcc(r.account).name||r.account)+" · "+r.pic+" · "+nn(r.actual)+" doctors"; }).concat(v.na.filter(function(o){ return String(o.account||"").trim(); }).slice(0,4).map(function(o){ return "New "+(/sku/i.test(o.type||"")?"SKU":"account")+": "+shortH(parseAcc(o.account).name||o.account)+" ("+o.pic+", "+String(o.status||"").toLowerCase()+")"; }));
  s.addText(L.length?L.slice(0,7).map(function(t,k,a){ return [R_("▸  ",10.5,G.STEEL,true),{ text:enText(t), options:{ fontSize:10.5, color:G.INK, breakLine:k<a.length-1 } }]; }).reduce(function(a,b){ return a.concat(b); },[]):[R_("No presentation or new account in the month.",10.5,G.GRAY)],
    { x:x2, y:yy+0.45, w:w2, h:6.55-yy-0.5, fontFace:FONT, valign:"top", margin:0, isTextBox:true, fit:"shrink", paraSpaceAfter:4 });
}
function slideKpi(P,M,no){
  var K=M.kpi, s=frame(P,M,"KPI","KPI "+ymLb(M.ym)+" — each member and the team (actual vs. target; turnover cumulative from September)",no);
  if(!K||!K.cols.length){ T_(s,"KPI data not available at export time.",X0,1.4,XW,0.4,{ sz:12, c:G.GRAY }); return; }
  var tone=function(p){ return p==null?G.GRAY:p>=1?G.GREEN:p>=0.8?G.STEEL:G.RED; }, tint=function(p){ return p==null?G.HEAD:p>=1?G.GP:p>=0.8?G.HEAD:G.RH; };
  var fmt=function(c,v){ return c&&c.usd?k1(v):num(v); };
  var team={ pic:"TEAM", role:"sum of members", cells:{}, score:null }, ss=K.cols.filter(function(c){ return c.score!=null; });
  team.score=ss.length?ss.reduce(function(a,c){ return a+c.score; },0)/ss.length:null;
  K.codes.forEach(function(k){ var t=0, a=0, has=false, usd=false, any=false; K.cols.forEach(function(c){ var x=c.cells[k]; if(!x) return; any=true; t+=x.t; a+=x.a; has=has||x.has; usd=usd||x.usd; });
    if(any){ var p=t?a/t:null; team.cells[k]={ t:t, a:a, has:has, usd:usd, p:has?p:null, pc:has&&p!=null?(window.kpiCapP?kpiCapP(p,K.meta[k].code):p):null }; } });
  var cols=K.cols.concat([team]), cw=Math.min(2.95,(XW-3.2)/cols.length), x0=X0+3.2;
  rect(s,X0,1.25,3.12,0.78,G.HEAD); s.addText([R_("KPI",12,G.NAVY,true,true),R_("actual / target · result %",9.5,G.GRAY)],{ x:X0+0.15, y:1.25, w:2.9, h:0.78, fontFace:FONT, valign:"middle", margin:0, isTextBox:true });
  cols.forEach(function(c,i){ var x=x0+i*cw, tm=c===team; rect(s,x,1.25,cw-0.08,0.78,tm?G.NAVY:G.STEEL);
    s.addText([R_(String(c.pic).toUpperCase(),13,G.WHITE,true,true),R_(tm?"sum of members":(/viet ha/i.test(c.pic)?"North · Hung Vi, MHI":/khang/i.test(c.pic)?"South · ICARE, An Tam":c.role||""),9.5,G.WHITE)],{ x:x+0.15, y:1.31, w:cw-0.3, h:0.4, fontFace:FONT, valign:"top", margin:0, isTextBox:true, fit:"shrink" });
    rrect(s,x+cw-0.08-0.9,1.69,0.82,0.26,tint(c.score)); T_(s,(tm?"avg ":"")+(c.score==null?"—":(Math.round(c.score*1000)/10)+"%"),x+cw-0.08-0.9,1.69,0.82,0.26,{ sz:10.5, b:true, c:tone(c.score), al:"center" }); });
  var rh=Math.min(0.6,(6.45-2.11)/Math.max(1,K.codes.length)), yy=2.11;
  K.codes.forEach(function(k,j){ var m=K.meta[k]; if(j%2===0) rect(s,X0,yy,XW,rh,G.ALT2);
    s.addText([R_(m.code+"  ",9,G.GRAY),R_(cut(m.name,60),9,G.INK)],{ x:X0+0.15, y:yy, w:2.9, h:rh, fontFace:FONT, valign:"middle", margin:0, isTextBox:true, fit:"shrink" });
    cols.forEach(function(c,i){ var x=x0+i*cw, z=c.cells[k]; if(!z){ T_(s,"—",x+0.13,yy,1.9,rh,{ sz:12, c:G.GRAY }); return; }
      s.addText([R_(z.has?fmt(z,z.a):"—",12,G.NAVY,true),R_("  / "+fmt(z,z.t),9.5,G.GRAY)],{ x:x+0.13, y:yy, w:cw-0.85, h:rh, fontFace:FONT, valign:"middle", margin:0, isTextBox:true, fit:"shrink" });
      T_(s,z.pc==null?"—":Math.round(z.pc*100)+"%",x+cw-0.8,yy,0.62,rh,{ sz:12, b:true, c:tone(z.pc), al:"right" }); });
    hl(s,X0,yy+rh,XW,G.LINE,0.5); yy+=rh; });
  s.addText([R_("■ ",9.5,G.GREEN),R_("≥ 100%   ",9.5,G.GRAY),R_("■ ",9.5,G.STEEL),R_("80–99%   ",9.5,G.GRAY),R_("■ ",9.5,G.RED),R_("< 80%   ·   member score = weighted KPI result (process KPIs capped at 130%)",9.5,G.GRAY)],{ x:X0, y:6.42, w:12, h:0.24, fontFace:FONT, valign:"middle", margin:0, isTextBox:true });
}
function make(){
  var M=ST.model; if(!M) return; var T=readText();
  try{ localStorage.setItem(dKey(),JSON.stringify({ v:2, t:T, at:Date.now() })); }catch(_){}
  var b=$("mrp-mk"); if(b){ b.disabled=true; b.textContent="Creating…"; }
  loadLib().then(function(){
    var P=new PptxGenJS(); P.layout="LAYOUT_WIDE"; P.author="MMH CRM"; P.company="MANI Medical Hanoi"; P.title="Monthly report "+ymLb(M.ym)+" · Surgical Vietnam";
    P.theme={ headFontFace:FONT, bodyFontFace:FONT };
    var no=1; slideSummary(P,M,T,no++); slideForecast(P,M,T,no++); slideTenders(P,M,T,no++); slideList(P,M,no++); slideField(P,M,T,no++); slideKpi(P,M,no++);
    var d=todayISO().replace(/-/g,"");
    return P.writeFile({ fileName:d+"_MMH_Monthly_Report_Surgical_VN_"+ymShort(M.ym)+".pptx" });
  }).then(function(){ if(b){ b.disabled=false; b.textContent="Create PowerPoint"; } toast("PowerPoint created — check your downloads.","ok",4000); })
    .catch(function(e){ if(b){ b.disabled=false; b.textContent="Create PowerPoint"; } toast(String(e&&e.message||e),"err",6000); });
}
function reset(){ try{ localStorage.removeItem(dKey()); }catch(_){} edit(); }

window.MRP={ ver:VER, open:open, close:close, load:load, make:make, reset:reset, model:function(){ return ST.model; }, allowed:function(){ return allowed()&&teamOk(); } };

/* ── nút "PowerPoint" cạnh "Báo cáo Word" (Gửi báo cáo ▸ Báo cáo tháng, Kế hoạch tháng) — chỉ Team leader / Manager, nhóm Surgical VN ── */
function btn(sm){ var e=document.createElement("button"); e.className="btn"+(sm?" sm":""); e.id="mrp-btn"; e.textContent="PowerPoint";
  e.title="Monthly report PowerPoint (English): summary, forecast, tenders, field work, KPI — data loaded automatically"; e.onclick=function(){ MRP.open(S.rpMonth||S.mnMonth); }; return e; }
function mount(){ try{ if(!allowed()||!teamOk()||$("mrp-btn")) return; var w=$("mrw-npp")||$("mrw-btn"); if(w) w.parentNode.insertBefore(btn(w.classList.contains("sm")),w.nextSibling); }catch(_){} }
["renderReport","renderMonthly"].forEach(function(f){ var _f=window[f]; if(typeof _f!=="function") return;
  window[f]=function(){ var r=_f.apply(this,arguments); mount(); return r; };
  try{ if(f==="renderReport") renderReport=window[f]; else renderMonthly=window[f]; }catch(_){} });
try{ (window.QS_EXTRA_CMDS=window.QS_EXTRA_CMDS||[]).push(function(){ return allowed()&&teamOk()?{ ic:"doc", title:"Monthly report PowerPoint (Surgical VN)", hay:"monthly report powerpoint ppt bao cao thang", run:function(){ MRP.open(); } }:null; }); }catch(_){}
})();
