/* Giao diện Sales (hom/) — PHẦN DỮ LIỆU (v42.0, 28/12/2026).
   Chỉ ĐỌC dữ liệu app đang có trong bộ nhớ (S.custIndex, lượt gặp visitFeed, đơn hàng, KPI tab 9, CBC, Turnover, hàng đợi lưu) và kho Thị trường thầu
   (tender-info wMkFac), xếp lại theo khách hàng và theo ngày. KHÔNG tự đặt luật tính: lượt gặp = kpiVisitOk, KPI = S.kpi sau k8ApplyLive, đơn = ordGK + v316OrdAppr,
   khách của ai = picOwns, địa bàn Surgical = terrFix_ (wmap/terr.js) ⇒ số trùng với các màn hình cũ. */
(function(){
"use strict";
const nd=s=>String(s==null?"":s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
/* nhớ kết quả theo chữ: dựng lại màn hình sau mỗi lần lưu chỉ tính phần mới */
const memo=(f,n)=>{let m=new Map();return s=>{const k=s==null?"":String(s);let v=m.get(k);if(v===undefined){if(m.size>(n||4e4))m=new Map();v=f(k);m.set(k,v)}return v}};
const nk=memo(s=>nd(s).replace(/[^a-z0-9]+/g," ").trim());
const pad=n=>String(n).padStart(2,"0"), isoD=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const dO=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(s||"");return m?new Date(+m[1],+m[2]-1,+m[3]):null}, addD=(s,n)=>{const d=dO(s);d.setDate(d.getDate()+n);return isoD(d)};
const days=(a,b)=>Math.round((dO(b)-dO(a))/864e5), d10=v=>{const s=String(v==null?"":v),m=/^(\d{4}-\d\d-\d\d)/.exec(s);if(m)return m[1];const x=/^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s);return x?`${x[3]}-${pad(x[2])}-${pad(x[1])}`:""};
const num=v=>{if(typeof v==="number")return v;const x=parseFloat(String(v==null?"":v).replace(/[^\d.\-]/g,""));return isNaN(x)?0:x};
const G=(n,d)=>{try{const v=window[n];return v===undefined?d:v}catch(_){return d}};

/* ───── tên khách: viết hoa toàn bộ ⇒ viết thường, giữ chữ viết tắt ───── */
const UP=new Set("BV BVĐK TTYT NPP TP TP.HCM HCM SG BQP BS CKI CKII TNHH CP RHM ĐHYD ĐH PK ĐL VN II III IV KV ĐK TW QĐ".split(" "));
const title=memo(n=>{n=String(n||"").replace(/\s+/g," ").trim();const L=[...n].filter(c=>c.toLowerCase()!==c.toUpperCase());
  if(L.length>4&&L.filter(c=>c===c.toUpperCase()).length/L.length>.7)n=n.split(" ").map(w=>UP.has(w.replace(/[.,()\/]/g,""))||/\d/.test(w)?w:w.split("-").map(x=>x.slice(0,1).toUpperCase()+x.slice(1).toLowerCase()).join("-")).join(" ");
  return n.replace(/^Bệnh [Vv]iện /,"BV ").replace(/^Trung [Tt]âm [Yy] [Tt]ế /,"TTYT ").replace(/\b[Tt]hành [Pp]hố Hồ Chí Minh\b/g,"TP.HCM")});
/* khoá tên cơ sở y tế: bỏ chữ chung (bệnh viện, đa khoa, tỉnh…) để khớp CRM ⇄ kho thầu ⇄ danh mục */
const STOP=new Set("benh vien bv trung tam y te tt ttyt da khoa dk quan huyen thanh pho tp tinh khu vuc kv cong ty cp tnhh co so phong kham pk va cac so".split(" "));
const core=memo(n=>nk(String(n||"").replace(/\bBV[DĐ]K\b|\bBV\b/g,"Bệnh viện ")).replace(/\b(tp ?hcm|hcm|thanh pho ho chi minh|ho chi minh)\b/g," hcm ").replace(/\btw\b/g,"trung uong").replace(/rhm/g,"rang ham mat").replace(/duoc thanh pho ho chi minh/g,"duoc hcm").replace(/dhyd/g,"dai hoc y duoc").replace(/dh y/g,"dai hoc y").replace(/yhct/g,"y hoc co truyen").split(" ").filter(w=>w&&!STOP.has(w)).join(" "));

/* ───── nhóm sản phẩm ───── */
const PRD={jizai:["Trâm máy JIZAI","vỉ"],hand:["Trâm tay","vỉ"],dia:["DIA-BURS","vỉ"],carb:["Mũi khoan Carbide","vỉ"],micro:["Composite Mani Micro","tuýp"],flow:["Composite Mani Flo-V","tuýp"],bond:["Mani Bond","lọ"],bleach:["Bleach'n Shine","bộ"],sut:["Chỉ khâu","hộp"]};
const PRS={knife:["Dao nhãn khoa","cái"],suo:["Chỉ khâu nhãn khoa","sợi"],man:["Kìm đính da Manipler","cái"],forc:["Kìm vi phẫu","cái"],hook:["Móc mở vùng bè","cái"]};
const KGD={hand:["Trâm tay","cây"],jizai:["Trâm máy","cây"],dia:["Mũi khoan","cái"],micro:["Composite","tuýp"],sut:["Chỉ khâu","sợi"],bond:["Keo dán","lọ"],bleach:["Tẩy trắng","bộ"],bit:["Trám bít","cái"]};
const KGS={knife:["Dao nhãn khoa","cái"],suo:["Chỉ khâu","sợi"],man:["Ghim da","cái"],forc:["Kìm vi phẫu","cái"],hook:["Móc vùng bè","cái"]};
const pOf=(team,t,dt)=>{const s=nk(t),d=nk(dt);
  if(team==="surgical")return/knife|dao/.test(s)?"knife":/suture|chi khau/.test(s)?"suo":/manipler|stapler|ghim/.test(s)?"man":/forcep|kim vi phau/.test(s)?"forc":/hook|moc/.test(s)?"hook":"";
  return/jizai/.test(s)?"jizai":/composite/.test(s)?/flo/.test(d)?"flow":"micro":/carbide/.test(s)?"carb":/^dia ?bur|all burs|^ipr/.test(s)?"dia":/hand file|files/.test(s)?"hand":/bond/.test(s)?"bond":/bleach/.test(s)?"bleach":/suture/.test(s)?"sut":/mmg/.test(s)?"micro":""};
const KM={"Trâm nội nha cầm tay":"hand","Trâm máy nội nha":"jizai","Mũi khoan nha khoa":"dia","Composite (MMG)":"micro","Keo dán nha khoa (MMG)":"bond","Tẩy trắng răng (MMG)":"bleach","Chỉ khâu nha khoa":"sut","Dụng cụ trám bít ống tủy":"bit","Dao nhãn khoa":"knife","Chỉ khâu nhãn khoa":"suo","Ghim da (kìm đính da)":"man","Kìm vi phẫu":"forc","Móc mở vùng bè":"hook"};
const FK=(team,k)=>{const s=nk(k);return team==="surgical"?/^dao/.test(s)?"knife":/^chi/.test(s)?"suo":/^ghim/.test(s)?"man":/^kim|forcep/.test(s)?"forc":/^moc|hook/.test(s)?"hook":"":({diaburs:"dia",handfile:"hand",jizai:"jizai",rotary:"jizai",carbide:"dia",suture:"sut",composite:"micro",bond:"bond",bleach:"bleach",obt:"bit"})[s]||""};
const typ=(team,t,n)=>({clinic:"pk",dealer:"dl",hospital:"bv",university:"th",universities:"th",laboratory:"lb",labo:"lb",distributor:"npp",bqp:"bv"})[nk(t)]||(/\bbv|benh vien|bvdk/.test(nk(n))?"bv":team==="dental"||/phong kham/.test(nk(n))?"pk":"bv");

/* ───── vị trí ───── */
const DQ={1:[106.7,10.776],2:[106.749,10.787],3:[106.684,10.783],4:[106.705,10.76],5:[106.667,10.754],6:[106.635,10.746],7:[106.727,10.736],8:[106.65,10.727],9:[106.829,10.842],10:[106.668,10.773],11:[106.65,10.763],12:[106.654,10.867]};
const DN={"binh thanh":[106.709,10.81],"phu nhuan":[106.68,10.799],"go vap":[106.668,10.838],"tan binh":[106.652,10.802],"tan phu":[106.628,10.79],"binh tan":[106.604,10.765],"thu duc":[106.754,10.85],"binh chanh":[106.594,10.687],"hoc mon":[106.592,10.886],"cu chi":[106.494,10.973],"nha be":[106.735,10.687],"di an":[106.769,10.907],"thuan an":[106.712,10.932],"thu dau mot":[106.651,10.981],"bien hoa":[106.843,10.957],"vung tau":[107.084,10.346],
 "hoan kiem":[105.852,21.029],"ba dinh":[105.82,21.035],"dong da":[105.827,21.015],"hai ba trung":[105.853,21.008],"cau giay":[105.793,21.033],"thanh xuan":[105.808,20.994],"hoang mai":[105.855,20.976],"ha dong":[105.776,20.971],"long bien":[105.89,21.046],"tay ho":[105.824,21.069],"nam tu liem":[105.765,21.017],"bac tu liem":[105.762,21.07],"thanh tri":[105.846,20.942],"gia lam":[105.94,21.02],"dong anh":[105.849,21.139],
 "hai chau":[108.22,16.06],"thanh khe":[108.188,16.064],"son tra":[108.25,16.1],"ngu hanh son":[108.25,16.0],"lien chieu":[108.14,16.09],"cam le":[108.2,16.015]};
const PC={"ho chi minh":[106.69,10.777],"can tho":[105.779,10.034],"binh duong":[106.651,10.981],"kien giang":[105.081,10.012],"ba ria vung tau":[107.1,10.38],"dong thap":[105.633,10.46],"vinh long":[105.972,10.254],"tay ninh":[106.11,11.31],"dong nai":[106.843,10.957],"long an":[106.411,10.535],"tra vinh":[106.342,9.935],"an giang":[105.436,10.386],"ben tre":[106.375,10.241],"tien giang":[106.36,10.36],"soc trang":[105.974,9.603],"hau giang":[105.47,9.784],"bac lieu":[105.725,9.294],"ca mau":[105.15,9.177],"binh phuoc":[106.887,11.535],"binh thuan":[108.102,10.933],"ninh thuan":[108.989,11.565],"khanh hoa":[109.19,12.244],"lam dong":[108.441,11.94],"dak nong":[107.69,12.004],"dak lak":[108.05,12.667],"gia lai":[108,13.983],"kon tum":[108.008,14.35],"binh dinh":[109.22,13.776],"phu yen":[109.314,13.088],"quang ngai":[108.8,15.12],"quang nam":[108.474,15.573],"da nang":[108.214,16.06],"hue":[107.585,16.463],"thua thien hue":[107.585,16.463],"quang tri":[107.1,16.816],"quang binh":[106.6,17.47],"ha tinh":[105.905,18.342],"nghe an":[105.681,18.673],"thanh hoa":[105.776,19.807],"ninh binh":[105.975,20.254],"nam dinh":[106.178,20.434],"thai binh":[106.34,20.45],"ha nam":[105.914,20.541],"hung yen":[106.051,20.646],"hai duong":[106.314,20.94],"hai phong":[106.688,20.857],"quang ninh":[107.08,20.955],"ha noi":[105.85,21.028],"hanoi":[105.85,21.028],"bac ninh":[106.076,21.186],"bac giang":[106.197,21.273],"vinh phuc":[105.605,21.309],"phu tho":[105.402,21.323],"thai nguyen":[105.844,21.594],"bac kan":[105.834,22.147],"tuyen quang":[105.214,21.823],"ha giang":[104.984,22.823],"yen bai":[104.875,21.705],"lao cai":[103.97,22.486],"hoa binh":[105.338,20.813],"son la":[103.914,21.327],"dien bien":[103.017,21.386],"lai chau":[103.457,22.397],"lang son":[106.761,21.853],"cao bang":[106.257,22.666]};
const h32=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0},jit=(b,k,r)=>{const h=h32(k);return[+(b[0]+((h&255)/255-.5)*2*r).toFixed(5),+(b[1]+(((h>>8)&255)/255-.5)*2*r).toFixed(5)]};
const med=l=>{l=l.slice().sort((a,b)=>a-b);const n=l.length;return n%2?l[(n-1)/2]:(l[n/2-1]+l[n/2])/2};
let CX=null,PV={},NEWP={};   /* danh mục cơ sở y tế: tên lõi ⇒ [tỉnh mới, lng, lat]; tỉnh cũ ⇒ tỉnh mới */
const csyt=()=>{const V=(window.WM_DATA||{}).vnCsyt;if(!V||CX)return;const c=V.cols,i=n=>c.indexOf(n),R=V.rows||V.d||Object.values(V).find(v=>Array.isArray(v)&&Array.isArray(v[0])&&v.length>200)||[],cnt={};CX=new Map();
  R.forEach(r=>{const p=r[i("p")],o=r[i("o")],k=core(r[i("n")]);if(p){NEWP[nk(p)]=p;if(o){const z=nk(o);(cnt[z]=cnt[z]||{})[p]=(cnt[z][p]||0)+1}}const la=+r[i("lat")],ln=+r[i("lng")];if(k&&la&&ln){const l=CX.get(k)||[];l.push([p,ln,la]);CX.set(k,l)}});
  for(const z in cnt)PV[z]=Object.entries(cnt[z]).sort((a,b)=>b[1]-a[1])[0][0];for(const z in NEWP)PV[z]=NEWP[z];PV["hanoi"]=PV["ha noi"]||"Hà Nội";PV["thua thien hue"]=PV["hue"]||"Huế"};
const provN=p=>{const z=nk(p).replace(/^(tinh|thanh pho|tp) /,"");return PV[z]||(z==="hcm"||z==="tphcm"?PV["ho chi minh"]:"")||p||""};
const place=(c,hosp)=>{if(c.gps.length)return[[+med(c.gps.map(g=>g[0])).toFixed(5),+med(c.gps.map(g=>g[1])).toFixed(5)],0];
  const P=nk(c.prov);if(hosp&&CX){const q=(CX.get(core(c.raw))||[]).filter(x=>x[0]===provN(c.prov));if(q.length)return[[q[0][1],q[0][2]],0]}
  const a=" "+nk(c.addr)+" "+nk(c.raw)+" ",m=/ (?:q|quan) ?(\d{1,2}) /.exec(a);let b=null,r=.018;
  if((P==="ho chi minh"||!P)&&m&&DQ[m[1]]){b=DQ[m[1]];r=.009}
  if(!b&&PC[P])for(const k in DN)if(a.includes(" "+k+" ")&&Math.abs(DN[k][0]-PC[P][0])<1&&Math.abs(DN[k][1]-PC[P][1])<1){b=DN[k];r=.01;break}
  if(!b){b=PC[P]||PC[nk(provN(c.prov))]||PC["ho chi minh"];r=P==="ho chi minh"||P==="ha noi"?.03:.02}
  return[jit(b,c.k,r),1]};

/* ───── nội dung 1 lượt gặp: Task Result 4 mục (hoặc kiểu cũ) ───── */
const SEC=/(?:^|\n|\s)\s*(?:\d\.\s*)?(Actions Taken|Current Situation|Customer Feedback|Opportunities ?\/ ?Next Steps|Opportunities)\s*:/gi;
const split=memo(t=>{const w=/Người gặp\s*:\s*(.+)/.exec(t),o={w:w?w[1].trim():""},p=[];let m;SEC.lastIndex=0;while((m=SEC.exec(t)))p.push([m.index,SEC.lastIndex,m[1].toLowerCase().slice(0,3)]);
  p.forEach((x,i)=>{o[x[2]]=t.slice(x[1],i+1<p.length?p[i+1][0]:undefined).replace(/\s+/g," ").replace(/^[\s-]+|[\s-]+$/g,"")});
  if(!p.length)o.act=t.replace(/Người gặp\s*:.*/g,"").replace(/\d\.\s*(Liên hệ|Nội dung)\s*:?/g,"").replace(/\d\.\s*Kế hoạch tiếp theo\s*:?/g,"Tiếp theo:").replace(/\s*\n+\s*/g,". ").replace(/\.\./g,".").replace(/Tiếp theo:?\s*$/,"").replace(/^[\s.,]+|[\s.,]+$/g,"");return o},12e3);
const cut=(t,n)=>t.length<=n?t:t.slice(0,n).replace(/\s+\S*$/,"")+"…";
const body=o=>o._b??=(()=>{const x=[];["act","cur","cus","opp"].forEach(k=>{const v=o[k]||"";if(v.length>2&&x.every(y=>!nk(y).includes(nk(v))))x.push(v[0].toUpperCase()+v.slice(1))});return x.join(". ").replace(/\.\. /g,". ")})();
const MT={Message:"Nhắn tin",Telephone:"Gọi điện","Online meeting":"Họp trực tuyến",Email:"Email",Document:"Gửi tài liệu"},isVis=a=>/visiting/i.test(String(a||""))||!a;
const stK=s=>/^complete/i.test(s)?1:/^(cancel|stop)/i.test(s)?-1:0;
const fid=u=>(/(?:id=|\/d\/)([\w-]{20,})/.exec(u||"")||[])[1]||"";
/* ảnh: lấy thẳng máy chủ ảnh Google (bớt 1 lần chuyển hướng), lỗi thì quay về đường dẫn cũ */
const IMG=(id,w)=>`https://lh3.googleusercontent.com/d/${id}=w${w||480}`;

/* ───── gói thầu của 1 bệnh viện × nhóm hàng (kho Thị trường thầu) ───── */
const D={mk:null,mkAt:0,fu:null,addr:null,hist:{},busy:{}};
/* hãng đang trúng: [mã logo trong hom/br/ ("" = chưa có logo, hiện tên), tên ngắn, từ nhận diện]. Tên hãng do kho Thị trường thầu chuẩn hoá (mmh-backend tools/market/build.mjs ▸ BRANDS) */
const BRD=[["mani","MANI",/^mani$/],["cpt","CPT",/\bcpt\b/],["smi","SMI",/\bsmi\b/],["surgistar","Surgistar",/surgistar/],["","Ethicon",/ethicon|^j j$|johnson/],["dentsply","Dentsply",/dentsply|maillefer/],["ivoclar","Ivoclar",/ivoclar/],["prevest","Prevest",/prevest/],["mmm","3M",/^3m\b|solventum/],["vericom","Vericom",/vericom/],["orion","Orion",/orion/],["","Vigodent",/vigodent/],["nti","NTI",/^nti\b/],["gc","GC",/^gc\b/],["aurolab","Aurolab",/aurolab/],["kai","KAI",/^kai\b/],["meta","Meta Biomed",/meta biomed/],["fkg","FKG",/fkg/,1],["oasis","Oasis",/oasis/,1],["ultradent","Ultradent",/ultradent/],["sswhite","SS White",/ss ?w*hite/],["feather","Feather",/feather/],["","Rumex",/rumex/],["bbraun","B. Braun",/b braun/],["","Coltene",/coltene/],["sdi","SDI",/^sdi\b/],["kerr","Kerr",/^kerr\b/],["heil","Heil Pharma",/^heil\b/],["ophtechnics","Ophtechnics",/opht\w*chnics/],["meril","Meril",/^meril\b/],["shah","Shah Eye Care",/shah eye/],["devine","Devine",/devine/],["madhu","Madhu",/madhu/],["dfs","DFS",/^dfs\b/],["medtronic","Medtronic",/medtronic/],["spident","Spident",/spident/],["demetech","DemeTECH",/demetech/],["edenta","Edenta",/edenta/],["vedkang","Vedkang",/vedkang/],["fci","FCI",/^fci\b/,1],["alcon","Alcon",/^alcon\b/],["geuder","Geuder",/geuder/],["vortex","Vortex",/vortex/],["healthium","Healthium",/healthium/],["micromega","Micro-Mega",/micro mega/],["kollsut","Kollsut",/kollsut/],["tokuyama","Tokuyama",/tokuyama/],["schutz","Schütz",/schutz/],["trillium","Trillium",/trillium/],["microtrack","Microtrack",/microtrack/],
  ["","Feihuan",/feihuan/],["","United Dental",/united dental/],["","Sinyuan",/sinyuan/],["","Iscon",/iscon/],["","Haidike",/haidike/],["","Huaian Angel",/huaian angel/],["","Huaiyin",/huaiyin/],["","Superline",/superline/],["","Kaydee",/kaydee/],["","Ripe",/jiangsu ripe/],["","Coopwin",/coopwin/],["","Sinolinks",/sinolinks/],["","Advan",/ningbo advan/],["","Covidien",/covidien/],["","Hopf",/^hopf/],["","Peters",/peters/],["","USM",/^usm\b/],["","Mebiphar",/duoc pham va sinh hoc y/],["","Medico",/medico/],["","Dentscare",/dentscare/],["","Hudson",/^hudson/],["","Zener",/^zener/]],
  brd=memo(n=>{const k=nk(n);if(!k||/khong ro|chua ro|khong yeu cau|^khong co$/.test(k)||/^(viet nam|trung quoc|nhat ban|han quoc|my|duc|thuy sy|an do|g7|eu|liechtenstein|shenzhen|1 viet nam.*)$/.test(k))return["","Chưa rõ hãng",0];const b=BRD.find(x=>x[2].test(k));if(b)return[b[0],b[1],b[3]||0];
    let t=String(n).split(/[;\/(]| - |,/)[0].replace(/\b(Công ty|CTY)( Cổ phần| CP| TNHH)?\b/gi," ").replace(/\b(Co|Ltd|Inc|Corp(oration)?|Limited|Company|GmbH|S\.?A|S\.?r\.?l|LLC|AG|Pvt|Medical|Instruments?|Industr(y|ies|ial)|Technolog(y|ies)|Innovation|Medizintechnik|Dental)\b\.?/gi," ").replace(/\s+/g," ").trim().replace(/[.,]+$/,"");if(t.length<2)t=String(n).trim();return["",t.length>18?t.slice(0,17).trim()+"…":t,0]}),
  /* [[mã logo, tên ngắn, % số lượng, hiện kèm tên]…] của MỌI hợp đồng còn hiệu lực (brA); hết hiệu lực thì lấy gói gần nhất (brands) */
  brOf=r=>{const on=!!(r.brA&&r.brA.length),L=on?r.brA:r.brands&&r.brands.length?r.brands:r.holder&&r.holder!=="?"?[[r.holder,1]]:[],m=new Map();L.forEach(x=>{const b=brd(x[0]),z=m.get(b[1])||[b[0],b[1],0,b[2]];z[2]+=num(x[1])||0;m.set(b[1],z)});const l=[...m.values()].sort((a,b)=>(a[1]==="Chưa rõ hãng")-(b[1]==="Chưa rõ hãng")||b[2]-a[2]),t=l.reduce((s,x)=>s+x[2],0)||1;l.forEach(x=>x[2]=Math.round(x[2]/t*100));return{on,l}};
function mkRows(team,pic){const j=D.mk;if(!j||j.team!==team)return[];const ix={};j.cols.forEach((c,i)=>ix[c]=i);const fix=G("terrFix_",null);
  return j.rows.map(r=>{const o={};for(const k in ix)o[k]=r[ix[k]];return o}).filter(o=>{if(!KM[o.grp])return false;if(!pic)return true;let p=o.pic;if(team==="surgical"){const own=G("terrWho_",null);if(own){const w=own({prov:o.prov,name:o.name,kinds:[KM[o.grp]==="man"?"ghim":"dao"]});p=w.pic||p}const sh=G("PIC_SHARE",{});if(sh[pic]&&p===sh[pic]&&!(G("terrOn_",()=>false)()))return true}return p===pic})}
const org=n=>/^(so y te|ban quan ly|tram y te|vien sot)/.test(nk(n)),kindH=n=>/^(truong|dai hoc|dh)/.test(nk(n))?"th":"bv";
const planLn=s=>String(s||"").split("\n").map(l=>/^(KH|TBMT) (\S+) · (\d\d\/\d\d\/\d{4}) · (.*?)(?: · ([\d.,]+) tr đ)?$/.exec(l.trim())).filter(Boolean).map(x=>({k:x[1],no:x[2],d:d10(x[3]),n:title(x[4]),g:x[5]||""}));

/* ───── dựng toàn bộ cho 1 người (pic) hoặc cả nhóm ("") ───── */
const GK=new Map();let SEQ={},NID=1;const idOf=k=>SEQ[k]??=NID++;
function build(pic,today){
  const S=window.S,team=G("curTeamKey",()=>"dental")(),den=team==="dental",owns=G("picOwns",(a,b)=>a===b),L=[],ix=new Map(),bn=new Map(),bc=new Map();csyt();
  const AD=D.addr&&D.addr.team===team?D.addr.m:{},add=(o,mine)=>{const k=o.code?"#"+o.code:nk(o.name)+"|"+nk(o.type)+"|"+nk(o.province);if(ix.has(k))return ix.get(k);
    const c={id:idOf(team+k),k,code:o.code||"",raw:o.name,n:title(o.name),t:typ(team,o.type,o.name),type:o.type||"",area:o.area||"",addr:AD[o.code]||"",prov:o.province||"",pic:o.pic||"",mine:!!mine,gps:[],h:[],lk:{},like:[],buy:[],who:[],last:null,mk:null};
    ix.set(k,c);const a=nk(o.name);(bn.get(a)||bn.set(a,[]).get(a)).push(c);if(c.code)bc.set(c.code,c);L.push(c);return c};
  const all=S.custIndex||[],byName=new Map();all.forEach(c=>{const a=nk(c.name);(byName.get(a)||byName.set(a,[]).get(a)).push(c)});
  all.forEach(c=>{if(!pic||owns(c.pic,pic))add(c,1)});
  const find=(acc,code)=>{if(code&&bc.has(code))return bc.get(code);const p=String(acc||"").split("/").map(x=>x.trim()),o=p.length>=4?{name:p.slice(0,-3).join("/"),type:p[p.length-3],province:p[p.length-2],area:p[p.length-1]}:{name:String(acc||"").trim(),type:"",province:"",area:""},a=nk(o.name);if(!a)return null;
    const pick=l=>l&&l.length?(l.find(c=>nk(c.type)===nk(o.type)&&nk(c.prov??c.province)===nk(o.province))||l.find(c=>nk(c.prov??c.province)===nk(o.province))||l[0]):null;
    return pick(bn.get(a))||(x=>x?add(x,0):null)(pick(byName.get(a)))||add(o,0)};
  /* lượt gặp */
  const tbd=G("isTbdAcc",()=>false),DY=new Map(),W=G("terrRows",()=>[])(),me=pic,hist=pic&&D.hist[pic]?D.hist[pic].rows:[],eqP=(a,b)=>nk(a)===nk(b);
  const eat=(w,own)=>{if(!w||tbd(w.account))return;const nm=nk(String(w.account||"").split("/")[0]);if(!nm)return;const c=find(w.account),t=d10(w.start),st=stK(String(w.status||"")),v=isVis(w.typeAction);if(!c||!t)return;
    const g=/(-?\d{1,3}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/.exec(String(w.gps||""));if(g&&v&&+g[2]>102&&+g[2]<110)c.gps.push([+g[2],+g[1]]);
    const q=pOf(team,w.product,"");if(q)c.lk[q]=(c.lk[q]||0)+1;
    const m=v?"":MT[w.typeAction]||String(w.typeAction||"");
    if(st===1&&t<=today){const o=split(w.result),p0=(w.photos||[])[0]||{},im=p0.id||fid(w.photo),ph=!p0.id&&p0.thumb||"";c.h.push({d:t,tx:body(o)||String(w.plan||"").replace(/\s+/g," ").trim()||"Chưa ghi nội dung",m,im,ph,v,row:own?w._row:0,pic:w.pic||"",fb:w.feedback||""});if(v){const n=days(t,today);if(c.last==null||n<c.last)c.last=n}if(o.w)c.who.push([o.w.split(/\s+-\s+/)[0].trim(),o.w.split(/\s+-\s+/).slice(1).join(", ").trim(),"h"])}
    if(own&&st>=0){const l=DY.get(t)||DY.set(t,[]).get(t);l.push({c:c.id,row:w._row,done:st===1,v,m,pic:w.pic||"",ph:!!((w.photos||[])[0]||fid(w.photo)),tx:cut((m?m+": ":"")+(String(w.plan||"").replace(/\s+/g," ").trim()||body(split(w.result))),120)})}};
  W.forEach(w=>{if(!pic||eqP(w.pic,pic))eat(w,1)});hist.forEach(w=>{if(!pic||!eqP(w.pic,pic)){const a=nk(String(w.account||"").split("/")[0]);if(bn.has(a))eat(w,0)}});
  /* người liên hệ */
  const cb=new Map();(S.cbcRows||[]).forEach(r=>{if(!String(r.contact||"").trim())return;const c=bc.get(r.code)||(bn.get(nk(r.name))||[])[0];if(c)(cb.get(c.id)||cb.set(c.id,[]).get(c.id)).push([String(r.contact).trim(),[r.jobTitle,r.role].filter(Boolean).join(", "),String(r.phone||"").trim(),+r._row||0])});
  /* đơn hàng */
  const OM=new Map(),need=G("v316OrdNeed",()=>true),ap=G("v316OrdAppr",()=>""),gk0=G("ordGK",o=>String(o.orderNo)+"|"+o.name+"|"+o.day),gk=o=>{if(!String(o.orderNo||"").trim())return gk0(o);const k=[o.orderNo,o.pic,o.name,o.day,o.month,o.fy].join("|");let v=GK.get(k);if(v===undefined){if(GK.size>2e4)GK.clear();GK.set(k,v=gk0(o))}return v};
  const OR=G("k8OrderRows",()=>[])();OR.forEach(o=>{if(!String(o.name||"").trim()||pic&&!String(o.pic||"").split(/[,;\/&+]+/).some(x=>eqP(x,pic)))return;const k=gk(o),t=d10(o.day),c=find([o.name,o.type,o.province,o.area].join("/"),o.code);if(!c)return;let g=OM.get(k);
    if(!g){const a=need(o)?ap(o.appr)||"wait":"old",nt=String(o.apprNote||"");OM.set(k,g={k,no:String(G("v336OrdNo",x=>x.orderNo)(o)||"").replace(/^No\.?\s*/i,""),c:c.id,d:t,ym:G("k8Ym",()=>t.slice(0,7).replace("-",""))(o),m:0,p:[],row:o._row||0,pic:o.pic||"",
      s:a==="ok"?["k","Đã duyệt"]:a==="no"?["r","Từ chối"]:a==="old"?["g","Đơn cũ"]:/^Cần bổ sung/.test(nt)?["r","Cần chỉnh sửa"]:!String(o.docs||"").trim()&&need(o)?["r","Thiếu chứng từ"]:["w","Chờ duyệt"],a})}
    g.m+=num(o.amount);const q=pOf(team,o.ptype,o.detail);if(q&&!g.p.includes(q))g.p.push(q);if(q&&t&&g.a!=="no"){const b=c.by??={},z=b[q]??={};z[t]=(z[t]||0)+num(o.qty);c.lk[q]=(c.lk[q]||0)+1}});
  const O=[...OM.values()].sort((a,b)=>b.d.localeCompare(a.d)||String(b.no).localeCompare(String(a.no),"vi",{numeric:true}));
  /* kho thị trường thầu */
  const by=new Map(),put=(k,c)=>{if(k)(by.get(k)||by.set(k,[]).get(k)).push(c)};L.forEach(c=>{if(c.t==="bv"||c.t==="th"||/^(bv|bvdk|benh vien|ttyt|trung tam y te) /.test(nk(c.raw))){const z=core(c.raw);put(z,c);if(z.split(" ").length>=4&&!z.includes("hcm"))put(z+" hcm",c)}});
  const H=new Map();mkRows(team,pic).forEach(r=>{const k=r.id||nk(r.name)+"|"+nk(r.prov);(H.get(k)||H.set(k,[]).get(k)).push(r)});const got=new Set();
  H.forEach((R,k)=>{const nm=R[0].name,pv=R[0].prov;let c=org(nm)?null:(by.get(core(nm))||[]).find(x=>!got.has(x.id)&&kindH(x.raw)===kindH(nm)&&(provN(x.prov)===pv||!x.prov));
    if(!c){c=add({name:nm,type:kindH(nm)==="th"?"University":"Hospital",province:pv,area:"",code:""},0);c.nw=!c.h.length&&!c.by;c.mkOnly=1}
    got.add(c.id);c.pv=pv;const mk=[],td=new Map(),tg=[];
    R.forEach(r=>{const g=KM[r.grp],q=num(r.need),u=num(r.needV),e=d10(r.end),ac=num(r.qAct),ma=num(r.qMani),ty=String(r.ty||"");let sh=0;
      if(ac>0)sh=ma/ac;else{const b=r.brands||[],t=b.reduce((s,x)=>s+x[1],0);sh=t?(b.find(x=>x[0]==="MANI")||[0,0])[1]/t:/MANI/i.test(r.holder||"")?1:0}
      if(q&&u&&e)mk.push([g,Math.round(q),Math.round(u),Math.min(100,Math.round(sh*100)),e,brOf(r)]);
      if(/^bid/.test(ty)&&u)(c.bd??={})[g]=Math.round(u);if(/^(bi|po|pu|pd|me|mn)/.test(ty))tg.push([g,ty]);
      planLn(r.sig).forEach(x=>{if(!td.has(x.no))td.set(x.no,{...x,p:[]})});const x=/(IB\d+) \(đóng (\d{4}-\d\d-\d\d)\)/.exec(r.open||"");if(x){const z=td.get(x[1])||{k:"TBMT",no:x[1],d:"",n:"",g:"",p:[]};z.c=x[2];z.p.push(g);td.set(x[1],z)}});
    if(mk.length)c.mk=mk;
    const rx=den?/răng|nha khoa|RHM/i:/nhãn khoa|mắt|phẫu thuật|phaco/i,cd=addD(today,-46),sc=n=>3*/nhãn khoa|răng|nha khoa|RHM|chỉ khâu|dao/i.test(n)+rx.test(n)-3*/thay thế|sửa chữa|bảo trì|răng giả/i.test(n);
    const l=[...td.values()].filter(x=>x.c||x.d>=cd).sort((a,b)=>!!b.c-!!a.c||sc(b.n)-sc(a.n)||(b.k==="TBMT")-(a.k==="TBMT")||b.d.localeCompare(a.d)),x=l[0],GG=tg.filter(y=>!/^(me|mn)$/.test(y[1])).map(y=>y[0]);
    if(x&&(GG.length||x.c||rx.test(x.n))){const late=tg.some(y=>/c$/.test(y[1])||y[1]==="pu"),v=num(String(x.g).replace(/\./g,"").replace(",","."));c.td={n:x.n||"Gói đang mời thầu",no:x.no,d:x.d,st:x.k==="KH"?0:late&&!x.c?2:1,c:x.c||"",p:[...new Set([...GG,...x.p])],g:v?v>=1000?(v/1000).toFixed(1).replace(".",",")+" tỷ đồng":Math.round(v)+" triệu đồng":""}}
    if(!mk.length&&!c.td&&c.mkOnly&&c.nw){c.drop=1}});
  /* Sales kỳ vọng */
  const X={},nx=new Map();L.forEach(c=>{if(c.mk)[core(c.raw),core(c.n)].filter((k,i,a)=>k&&a.indexOf(k)===i).forEach(k=>(nx.get(k)||nx.set(k,[]).get(k)).push(c))});
  ((D.fu&&D.fu.team===team&&D.fu.rows)||[]).forEach(r=>{if(pic&&!eqP(r.pic,pic)&&!owns(r.pic,pic))return;(nx.get(core(r.hosp))||[]).forEach(c=>{const m=c.mk.find(x=>x[0]===r.g);if(!m)return;const z=X[c.id]??={};z[r.g]=(z[r.g]||0)+r.q})});
  for(const id in X)for(const g in X[id]){const m=L.find(c=>c.id===+id).mk.find(x=>x[0]===g);if(X[id][g]>3*m[1]){(D.big??=[]).push([+id,g,X[id][g],m[1]]);delete X[id][g]}}
  /* hoàn thiện từng khách */
  const C=L.filter(c=>!c.drop);C.forEach(c=>{c.h.sort((a,b)=>b.d.localeCompare(a.d)||b.v-a.v);c.like=Object.entries(c.lk).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
    if(c.by)c.buy=Object.entries(c.by).map(([g,z])=>{const t=Object.keys(z).sort().pop();return[g,z[t],Math.max(0,days(t,today)),t]}).sort((a,b)=>a[2]-b[2]).slice(0,5);
    if(c.mk&&!c.like.length)c.like=c.mk.slice().sort((a,b)=>b[2]-a[2]).slice(0,2).map(m=>m[0]);
    const w=[],see=[];(cb.get(c.id)||[]).concat(c.who.slice(-8).reverse()).forEach(x=>{const k=nk(x[0]);if(k&&!see.some(y=>y===k||y.includes(k)||k.includes(y))){see.push(k);w.push([title(x[0]).slice(0,60),cut(x[1]||"",70),x[2]==="h"?"":x[2]||"",x[3]||0])}});c.who=w.slice(0,8);
    const a=c.h.find(h=>h.ph||h.im);c.av=a?a.ph||IMG(a.im):"";
    const pv=provN(c.prov),pl=c.prov&&nk(pv)!==nk(c.prov)?`${c.prov} cũ, ${pv}`:pv;let ad=String(c.addr||"").replace(/^[A-Z0-9]{4}\+[A-Z0-9]{2,3},? */,"").replace(/,? *(TP\.?|Thành phố)? *(Hồ Chí Minh|HCM)( *\d*)?$|,? *Tỉnh [^,]+$/i,"").trim();ad=cut(ad,46).replace(/…$/,"");
    c.p=(ad&&!nk(ad).includes(nk(c.prov||"~"))?ad+", "+pl:ad||pl).replace(/Hồ Chí Minh/g,"TP.HCM")||"Chưa có địa chỉ";c.pv=c.pv||pv;
    const[ll,apx]=place(c,c.t==="bv"||c.t==="th");c.ll=ll;c.ap=apx;delete c.lk;delete c.by});
  /* 1 khách nhiều việc trong ngày ⇒ 1 điểm: việc chưa xong đứng trước, lượt gặp đứng trước gọi điện */
  const DAY=new Map();DY.forEach((l,t)=>{const m=new Map();l.forEach(x=>(m.get(x.c)||m.set(x.c,[]).get(x.c)).push(x));DAY.set(t,[...m].map(([id,r])=>{r.sort((a,b)=>a.done-b.done||b.v-a.v||(b.row<0?1e9:b.row)-(a.row<0?1e9:a.row));return{id,r,done:r.every(x=>x.done),v:r.some(x=>x.v)}}).sort((a,b)=>b.v-a.v))});
  const vok=G("kpiVisitOk",()=>false),ym=today.slice(0,7),visT={pk:0,bv:0,npp:0},VK={pk:"pk",lb:"pk",bv:"bv",th:"bv",dl:"npp",npp:"npp"};let vis=0;W.forEach(w=>{if((pic&&!eqP(w.pic,pic))||d10(w.start).slice(0,7)!==ym||!vok(w))return;vis++;const c=find(w.account);visT[c?VK[c.t]||"pk":"pk"]++});
  return{team,den,pic,C,by:new Map(C.map(c=>[c.id,c])),DAY,O,X,vis,visT,PR:den?PRD:PRS,KG:den?KGD:KGS,today,find:(a,c)=>find(a,c)};
}

/* ───── tải thêm (không chặn màn hình, có bản lưu trên máy) ───── */
const kvG=k=>{try{return window.kvGet(window.ckey(k))}catch(_){return null}},kvS=(k,v)=>{try{window.kvSet(window.ckey(k),v)}catch(_){}};
const tbase=()=>{const s=document.querySelector('script[src*="hom/hom-data.js"]');return s?s.src.replace(/hom\/hom-data\.js.*$/,""):""};
const js=f=>D.busy[f]??=new Promise(ok=>{const s=document.createElement("script");s.src=tbase()+f;s.onload=()=>ok(true);s.onerror=()=>{D.busy[f]=null;ok(false)};document.head.appendChild(s)});
const once=(k,fn)=>D.busy[k]??=fn().finally(()=>{D.busy[k]=null});
const age=x=>x&&x.at?Date.now()-x.at:1/0;
function extra(cb,force){const team=window.curTeamKey(),S=window.S,jobs=[],ok=()=>{try{cb()}catch(e){console.warn("hom",e)}},run=(k,f)=>jobs.push(once(team+k,f).then(ok).catch(e=>{D.err=D.err||{};D.err[k]=String(e&&e.message||e)}));
  const go=(a,p,ms)=>window.apiGet(a,p);
  if(!(window.WM_DATA||{}).vnCsyt)run("csyt",()=>js("geo/wm-vn-csyt.js?v=2.7"));
  /* kho thầu */
  if(!D.mk||D.mk.team!==team){const c=kvG("hxmk");if(c&&c.rows)D.mk=c,ok()}
  if(force||age(D.mk&&D.mk.team===team?D.mk:null)>6*36e5)run("mk",()=>window.__phaJp(window.WM.cfg.TENDER_INFO,{action:"wMkFac",spec:team==="dental"?"dent":"surg"},60000).then(j=>{if(!j||j.ok===false||!j.rows)throw new Error((j&&j.error)||"wMkFac");D.mk={team,cols:j.cols,rows:j.rows,src:j.at||"",at:Date.now()};kvS("hxmk",D.mk)}));
  /* cơ hội Sales đang theo dõi ⇒ số lượng mỗi năm */
  if(!D.fu||D.fu.team!==team){const c=kvG("hxfu");if(c&&c.rows)D.fu=c,ok()}
  if(force||age(D.fu&&D.fu.team===team?D.fu:null)>20*6e4)run("fu",()=>go(team==="surgical"?"fuFcList":"fuList",{_ts:Date.now()}).then(j=>{if(!j||j.ok===false)throw new Error((j&&j.error)||"fuList");const c=j.cols||[],i=n=>c.indexOf(n),R=[];
    if(team==="surgical")(j.rows||[]).forEach(r=>{const man=String(r[i("man")]||"");if(!/^S\|/.test(r[i("id")])&&!/(^|,)\s*(sl|qty)\s*(,|$)/i.test(man))return;const q=num(r[i("qty")]),g=FK(team,r[i("kind")]);if(q>0&&g)R.push({pic:r[i("pic")],hosp:r[i("hosp")],g,q:Math.round(q/Math.max(12,num(r[i("dur")])||12)*12)})});
    else{const cur={};(j.rows||[]).forEach(r=>{const k=r[i("id")];if(!cur[k]||num(r[i("rev")])>=num(cur[k][i("rev")]))cur[k]=r});Object.values(cur).forEach(r=>{const st=num(r[i("stage")]);if([8,9,10,18,19].includes(st))return;let it=[];try{it=JSON.parse(r[i("items")]||"[]")}catch(_){}const dur=Math.max(12,num(r[i("fcDur")])||12);it.forEach(x=>{const g=FK(team,x.kind||x.g),q=num(x.qty);if(g&&q>0)R.push({pic:r[i("pic")],hosp:r[i("hosp")],g,q:Math.round(q/dur*12)})})})}
    D.fu={team,rows:R,at:Date.now()};kvS("hxfu",D.fu)}));
  /* địa chỉ khách (CUSTOMER CODE) để đặt đúng quận */
  if(!D.addr||D.addr.team!==team){const c=kvG("hxaddr");if(c&&c.m)D.addr=c,ok()}
  if(age(D.addr&&D.addr.team===team?D.addr:null)>24*36e5)run("addr",()=>go("list",{tab:"customer",fy:"",pic:"",limit:9000,lean:1}).then(j=>{if(!j||j.unchanged)return;const m={};window.unlean(j).forEach(r=>{if(r.code&&r.address)m[r.code]=String(r.address).slice(0,140)});D.addr={team,m,at:Date.now()};kvS("hxaddr",D.addr)}));
  /* khách dùng chung / mới nhận từ đồng nghiệp: đọc thêm lịch sử gặp của người trước (chỉ xem) */
  const me=S.user&&S.user.pic,mate=(G("PIC_SHARE",{}))[me];if(mate&&!window.isMgrView()){if(!D.hist[me]){const c=kvG("hxhist:"+me);if(c&&c.rows)D.hist[me]=c,ok()}
    if(age(D.hist[me])>6*36e5)run("hist",()=>{const r=window.fyRange();return go("visitFeed",{pic:mate,from:r.from,to:r.to}).then(j=>{if(!j||!j.rows)return;D.hist[me]={rows:j.rows.map(w=>({account:w.account,start:w.start,status:w.status,typeAction:w.typeAction,product:w.product,plan:w.plan,result:w.result,photo:w.photo,gps:w.gps,pic:w.pic,feedback:w.feedback})),at:Date.now()};kvS("hxhist:"+me,D.hist[me])})})}
  if(!window.tGet("order"))run("order",()=>window.fetchTab("order",{}));
  if(window.k8Ensure)run("kpi",()=>window.k8Ensure().then(()=>{try{window.k8ApplyLive(S.kpi)}catch(_){}}));
  if(window.mtNppLoad)run("npp",()=>window.mtNppLoad());
  if(!S.turnover&&window.loadTurnover)run("to",()=>Promise.resolve(window.loadTurnover()));
  if(!S.cbcRows)try{window.ensureCbc()}catch(_){}
  if(!(S.na&&S.na.rows)&&window.naLoad)run("na",()=>window.naLoad());
  return Promise.all(jobs)}

/* ───── KPI: đúng dòng của tab TARGET & KPI, gộp vài dòng cùng loại cho dễ nhìn ───── */
const KI={visit:["visit",""],supp_jizai:["p","jizai"],supp_comp:["p","micro"],supp_amt:["box",""],newacct:["newc",""],event:["pres",""],turnover:["npp",""],kpifile:["task",""]};
const KN={supp_jizai:["JIZAI hỗ trợ","vỉ"],supp_comp:["Composite hỗ trợ","tuýp"],supp_amt:["Doanh số hỗ trợ","USD"],newacct_dealer:["Đại lý mới, SKU mới","nơi"],newacct_all:["Khách mới, SKU mới","nơi"],event_trn:["Đào tạo khách hàng","buổi"],event_mmh:["Thuyết trình sản phẩm","buổi"]},
FN=n=>/jizai/i.test(n)?["Doanh số JIZAI","p","jizai"]:/composite/i.test(n)?["Doanh số Composite","p","micro"]:/manipler/i.test(n)?["Doanh số kìm đính da","p","man"]:/knife|suture/i.test(n)?["Doanh số dao, chỉ khâu","p","knife"]:["Doanh số NPP","npp",""];
function kpi(M){const S=window.S,P=M.pic;if(!S.kpi||S.kpi._fy!==S.fy||!P)return null;try{window.k8ApplyLive(S.kpi)}catch(_){}const p=(window.k8Pics()||[]).find(x=>nk(x.pic)===nk(P));if(!p)return{rows:[],npp:[]};
  const ms=window.k8Months(),cur=M.today.slice(0,7).replace("-",""),K=ms.indexOf(cur),agg=G("k8AggOf",()=>"SUM"),nv=v=>v===""||v==null?null:+(+v).toFixed(2),R=[];
  (p.rows||[]).forEach(r=>{const k=String(r.key||""),c=String(r.code||""),F=/^F/i.test(c),un=(G("k8Unit",x=>x.unit)(r)||"").replace(/^(times|visits?)$/i,"lượt").replace(/^(events?|sessions?)$/i,"buổi").replace(/^(tubes?)$/i,"tuýp").replace(/^(accounts?|cases?)$/i,"nơi").replace(/^(points?|score)$/i,"điểm"),
      t=(r.t||[]).map(nv),v=(r.a||[]).map((x,i)=>ms[i]<=cur?nv(x):null),z=k.split("_")[0],key=/^supp_/.test(k)?k.replace(/^supp_/,"supp_").split("_").slice(0,2).join("_"):z,fx=F?FN(r.name||""):null,kn=/^kpifile/.test(k)?/^L3/i.test(c)?["KBI","điểm"]:["Đào tạo nội bộ","buổi"]:KN[k],ic=fx?[fx[1],fx[2]]:/^newacct/.test(k)?KI.newacct:/^event/.test(k)?KI.event:KI[key]||KI[z]||["task",""];
    R.push({code:c,key:k,F,i:ic[0],g:ic[1],n:fx?fx[0]:kn?kn[0]:window.k3Name?window.k3Name(r):r.name,nm:r.name||"",u:kn?kn[1]:F?"USD":un||"",a:({LAST:"L",AVG:"A",AVERAGE:"A"})[agg(r)]||"S",w:+r.w||0,t,v,s:[]})});
  /* gộp các dòng Viếng thăm (đại lý + khách khác) thành 1 thẻ có 2 dòng nhỏ */
  const vs=R.filter(x=>/^visit/.test(x.key)),out=[];
  if(vs.length>1){const ad=(q)=>ms.map((_,i)=>vs.every(x=>x[q][i]==null)?null:vs.reduce((s,x)=>s+(x[q][i]||0),0));out.push({...vs[0],code:vs.map(x=>x.code).join(", "),n:"Lượt gặp khách",u:"lượt",w:vs.reduce((s,x)=>s+x.w,0),t:ad("t"),v:ad("v"),s:vs.map(x=>[/dealer/.test(x.key)?"Đại lý":/other/.test(x.key)?"Phòng khám, bệnh viện":x.n.replace(/^Viếng thăm /,""),x.t,x.v])})}
  R.forEach(x=>{if(/^visit/.test(x.key)){if(vs.length===1)out.push({...x,n:"Lượt gặp khách",u:"lượt"})}else out.push(x)});
  /* doanh số từng nhà phân phối: chỉ hiện khi cộng lại khớp chỉ tiêu và thực tế của file KPI */
  const N=G("MT",{}).npp,T=S.turnover;out.filter(x=>x.F).forEach(x=>{let rows=null;const e=x.v.reduce((k,v,i)=>v!=null?i:k,-1),done=m=>ms.indexOf(m)<=e;
    const dist=G("distributorOf",()=>null),nppO=G("nppOwns",(a,b)=>a===b),mk=(L,mf,tf,vf,flt,cl)=>{const o={};L.forEach(r=>{const i=ms.indexOf(String(r[mf]));if(i<0||flt&&!flt(r))return;const d=dist(r.d||r.distributor);if(!d||!nppO(d.pic,P))return;const z=o[d.label]??=[d.label,Array(12).fill(0),Array(12).fill(0)];z[1][i]+=num(r[tf]);if(!cl||cl(ms[i]))z[2][i]+=num(r[vf])});return Object.values(o)};
    if(x.key==="turnover"||/^turnover/.test(x.key)){if(N&&N.rows){const an=/An Tam/i.test(x.nm),ic=/icare|i-care/i.test(x.nm),hv=/hung vi/i.test(nd(x.nm)),mh=/mhi/i.test(x.nm);
        rows=mk(N.rows,"m","bm","ac",null);if(M.team==="surgical"&&(an||ic||hv||mh)&&!(hv&&mh))rows=rows.filter(r=>an?/An Tâm/.test(r[0]):ic?/CARE/i.test(r[0]):hv?/Hùng/.test(r[0]):/MHI/.test(r[0]))}
      if(/jizai/i.test(x.nm))rows=T?mk(T.jizai||[],"month","budget","forecast",null,done):null;else if(/composite/i.test(x.nm))rows=T?mk(T.composite||[],"month","budget","forecast",null,done):null}
    if(!rows||!rows.length)return;const L=x.a==="L",cum=(a,i)=>a.slice(0,i+1).reduce((s,b)=>s+b,0),fy=x.t[11]!=null?L?x.t[11]:cum(x.t.map(v=>v||0),11):null,F=rows.reduce((s,r)=>s+cum(r[1],11),0),A=e<0?0:rows.reduce((s,r)=>s+cum(r[2],e),0),av=e<0?0:L?x.v[e]:cum(x.v.map(v=>v||0),e),near=(a,b)=>Math.abs(a-b)<=Math.max(12,Math.abs(b)*.004);
    if(fy!=null&&near(F,fy)&&near(A,av)){x.d=rows.sort((a,b)=>cum(b[1],11)-cum(a[1],11));x.e=e}else x.dx=[Math.round(F),Math.round(fy||0),Math.round(A),Math.round(av)]});
  /* đơn chờ duyệt theo tháng (chưa tính vào KPI hỗ trợ) */
  out.forEach(x=>{if(!/^supp_/.test(x.key))return;x.w8=Array(12).fill(0);G("k8OrderRows",()=>[])().forEach(o=>{if(!String(o.pic||"").split(/[,;\/&+]+/).some(q=>nk(q)===nk(P)))return;const i=ms.indexOf(G("k8Ym",()=>"")(o));if(i<0||!G("v316OrdNeed",()=>true)(o)||(G("v316OrdAppr",()=>"")(o.appr)||"wait")!=="wait")return;const s=nk(o.ptype+" "+o.detail);x.w8[i]+=/amt/.test(x.key)?num(o.amount)/26700:(/jizai/.test(x.key)?/jizai/:/composite/).test(s)?num(o.qty):0});x.w8=x.w8.map(Math.round)});
  return{rows:out,ms,K:K<0?11:K,all:R}}

window.HXD={build,extra,kpi,D,IMG,nd,nk,num,isoD,dO,addD,days,d10,cut,core,js};
})();
