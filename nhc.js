/* ================= Giáo trình New HSK (HSK 3.0 – bản tiếng Việt) ================= */
/* Dữ liệu: newhsk.js (NHC). Trang: #nhc, #nhc-B (danh sách bài), #nhc-B-N (bài học). */
const NHB={1:{n:"New HSK 1",c:"#e8505b",sub:"Giáo trình New HSK 1 · chuẩn HSK 3.0 · 15 bài"},2:{n:"New HSK 2",c:"#2b9fd9",sub:"Giáo trình New HSK 2 · chuẩn HSK 3.0"},3:{n:"New HSK 3",c:"#f08a24",sub:"Giáo trình New HSK 3 · chuẩn HSK 3.0"},4:{n:"New HSK 4",c:"#7c5cff",sub:"Giáo trình New HSK 4 (quyển thượng + hạ) · chuẩn HSK 3.0 · 20 bài · dịch tiếng Việt"},
 11:{n:"BCT 1",c:"#0f9d8a",lv:1,bct:1,sub:"Tiếng Trung thương mại BCT 1 · 20 bài · dịch tiếng Việt"},12:{n:"BCT 2",c:"#0b7fb5",lv:2,bct:1,sub:"Tiếng Trung thương mại BCT 2 · dịch tiếng Việt"},13:{n:"BCT 3",c:"#6d4fd8",lv:3,bct:1,sub:"Tiếng Trung thương mại BCT 3 · dịch tiếng Việt"},14:{n:"Winning in China 1",c:"#c2410c",lv:1,bct:1,sub:"赢在中国 · 商务汉语 基础篇1 · 5 đơn vị, 15 bài khoá · dịch tiếng Việt",book:"<i>赢在中国：商务汉语系列教程 基础篇1 – Winning in China, Basic 1</i> (bản tiếng Việt). Tiếng Trung thương mại nhập môn: làm quen, quốc tịch, công việc, thời gian, mua sắm."},15:{n:"Winning in China 2",c:"#b45309",lv:2,bct:1,sub:"赢在中国 · 商务汉语 基础篇2 · 5 đơn vị, 14 bài khoá · dịch tiếng Việt",book:"<i>赢在中国：商务汉语系列教程 基础篇2 – Winning in China, Basic 2</i> (bản tiếng Việt). Siêu thị và sân bay, mời khách ăn uống, gọi điện thoại, thời tiết, thể thao – golf và team-building."},16:{n:"Winning in China 3",c:"#92400e",lv:3,bct:1,sub:"赢在中国 · 商务汉语 基础篇3 · 5 đơn vị, 16 bài khoá · dịch tiếng Việt",book:"<i>赢在中国：商务汉语系列教程 基础篇3 – Winning in China, Basic 3</i> (bản tiếng Việt). Đi khám bệnh, thuê nhà – thuê văn phòng, ngân hàng, mua sắm trực tuyến – thương mại điện tử B2B, khách sạn và đón tiếp khách."},17:{n:"Con đường Tơ lụa – Sơ cấp 1",c:"#be123c",lv:1,bct:1,sub:"新丝路 初级速成商务汉语 I · 12 bài · dịch tiếng Việt",book:"<i>新丝路：初级速成商务汉语 I – New Silk Road Business Chinese, Elementary I</i> (bản tiếng Việt). Tiền tệ, thời gian, danh thiếp, gia đình, nhà hàng, giao thông, thời tiết, trang phục, sở thích, lý lịch, số liệu công ty, ngày lễ."},18:{n:"Con đường Tơ lụa – Sơ cấp 2",c:"#9f1239",lv:2,bct:1,sub:"新丝路 初级速成商务汉语 II · 12 bài · dịch tiếng Việt",book:"<i>新丝路：初级速成商务汉语 II – New Silk Road Business Chinese, Elementary II</i> (bản tiếng Việt). Miêu tả, giới thiệu sản phẩm, so sánh, kể chuyện, xin nghỉ, xin lỗi, góp ý, mời, chúc mừng, phàn nàn, khen ngợi, cảm ơn."},19:{n:"Con đường Tơ lụa – Trung cấp 1",c:"#7e22ce",lv:4,bct:1,sub:"新丝路 中级速成商务汉语 I · 10 bài · dịch tiếng Việt",book:"<i>新丝路：中级速成商务汉语 I – New Silk Road Business Chinese, Intermediate I</i> (bản tiếng Việt). Đón khách, đặt phòng, gọi điện, hẹn gặp, tiệc chiêu đãi, mua sắm, hỏi đường, ngân hàng, thuê nhà, đặt vé."},20:{n:"Con đường Tơ lụa – Trung cấp 2",c:"#6b21a8",lv:5,bct:1,sub:"新丝路 中级速成商务汉语 II · 10 bài · dịch tiếng Việt",book:"<i>新丝路：中级速成商务汉语 II – New Silk Road Business Chinese, Intermediate II</i> (bản tiếng Việt). Tham quan nhà máy, họp, giới thiệu sản phẩm, báo giá – mặc cả, giao hàng – vận tải, thanh toán, bảo hiểm – đóng gói, đại lý, hợp đồng, khiếu nại bồi thường."},21:{n:"Con đường Tơ lụa – Cao cấp 1",c:"#4c1d95",lv:6,bct:1,sub:"新丝路 高级速成商务汉语 I · 8 bài · dịch tiếng Việt",book:"<i>新丝路：高级速成商务汉语 I – New Silk Road Business Chinese, Advanced I</i> (bản tiếng Việt). Đăng ký doanh nghiệp, lãi suất – đầu tư, nhượng quyền, tuyển dụng, phúc lợi – lương thưởng, đào tạo, báo cáo công tác – thăng chức, thương hiệu."},
22:{n:"Con đường Tơ lụa – Cao cấp 2",c:"#3b0764",lv:6,bct:1,sub:"新丝路 高级速成商务汉语 II · 8 bài · dịch tiếng Việt",book:"<i>新丝路：高级速成商务汉语 II – New Silk Road Business Chinese, Advanced II</i> (bản tiếng Việt). Tiếp thị, tài chính – lợi nhuận, quảng cáo, hội chợ triển lãm, đàm phán, ký hợp đồng, dịch vụ khách hàng, đầu tư tài chính."},
23:{n:"Nghe – Nói thương mại (Thượng)",c:"#0e7490",lv:3,bct:1,sub:"新商务汉语听力与口语教程 上册 · 8 đơn vị · dịch tiếng Việt",book:"<i>新商务汉语听力与口语教程（上册）– New Business Chinese Listening & Speaking I</i> (bản tiếng Việt). Thuê nhà, ngày lễ, du lịch, thương mại điện tử, tiêu dùng, đầu tư, lễ nghi thương mại, phỏng vấn xin việc."},
24:{n:"Nghe – Nói thương mại (Hạ)",c:"#155e75",lv:4,bct:1,sub:"新商务汉语听力与口语教程 下册 · 8 đơn vị · dịch tiếng Việt",book:"<i>新商务汉语听力与口语教程（下册）– New Business Chinese Listening & Speaking II</i> (bản tiếng Việt). Cơ hội từ thể thao, ngành văn hoá, khởi nghiệp, đàm phán, kiểm soát rủi ro, sản phẩm tài chính, kinh tế Trung Quốc, kinh tế thế giới."}};
const nhLv=b=>(NHB[b]&&NHB[b].lv)||Math.min(b,7);
const nhIsBct=b=>!!(NHB[b]&&NHB[b].bct);
const nhBookTxt=b=>nhIsBct(b)?(NHB[b].book||`<i>BCT标准教程 ${b-10} – Giáo trình tiếng Trung thương mại BCT ${b-10}</i> (bản tiếng Việt). Hội thoại công sở: chào hỏi, gọi điện, hẹn gặp, đi công tác, nhà hàng, khách sạn…`):`<i>新HSK教程 ${b} – Giáo trình New HSK ${b}</i> (bản tiếng Việt)`;
const NHBOOKS=()=>Object.keys(typeof NHC!=="undefined"?NHC:{}).map(Number).sort((a,b)=>a-b);
const NHBK=()=>NHBOOKS().filter(b=>!nhIsBct(b));
const BCTBK=()=>NHBOOKS().filter(nhIsBct);
/* từ vựng của sách → gắn bài & bổ sung từ còn thiếu vào kho từ */
const NHWL={};
(function(){if(typeof NHC==="undefined")return;const all=new Set();Object.keys(VOCAB).forEach(l=>VOCAB[l].forEach(v=>all.add(v[0])));
  NHBOOKS().forEach(b=>NHC[b].forEach(L=>L.w.forEach(w=>{const lv=nhLv(b);if(NHWL[lv+"_"+w[0]]==null)NHWL[lv+"_"+w[0]]=L.n;
    if(!nhIsBct(b)&&w[2]!=="riêng"&&!all.has(w[0])&&VOCAB[lv]){all.add(w[0]);VOCAB[lv].push([w[0],w[1],w[2],w[3],0,"","",""])}})))})();
const nhL=(b,n)=>(NHC[b]||[]).find(x=>x.n===n);
let NH={py:true,vi:true};
(function(){const st=document.createElement("style");st.textContent=`
.nhgoal{list-style:none;padding:0;margin:10px 0 0}.nhgoal li{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px dashed var(--bd)}
.nhgoal li:last-child{border:0}.nhgoal input{margin-top:4px;width:18px;height:18px;accent-color:var(--red2);flex:none}.nhgoal .z{font-weight:600}.nhgoal .v{color:var(--mut);font-size:14px}
.nhchips{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 0;position:sticky;top:var(--hdh,108px);z-index:5;background:var(--bg);padding:8px 0}
.nhchips a{padding:7px 14px;border-radius:999px;background:var(--card);border:1px solid var(--bd);cursor:pointer;font-weight:600;font-size:14px;text-decoration:none;color:var(--tx)}
.nhchips a:hover{border-color:var(--red2);color:var(--red2)}
.nhtip{display:flex;gap:10px;background:rgba(240,80,110,.07);border:1px solid rgba(240,80,110,.25);border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px}
.nhtip b{color:var(--red2);white-space:nowrap}.nhtip .z{font-family:var(--hzf,inherit)}
.nhw{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin-top:10px}
.nhw .w2{background:var(--card2);border:1px solid var(--bd);border-radius:12px;padding:10px 12px;cursor:pointer;position:relative}
.nhw .w2:hover{border-color:var(--red2)}.nhw .w2 .hz{font-size:22px;color:var(--red2)}.nhw .w2 .p{color:var(--cyan);font-size:14px}.nhw .w2 .m{font-size:14px}.nhw .w2 .ps{font-size:12px;color:var(--mut)}
.nhw .w2 .sp{position:absolute;right:8px;top:8px}
.nhg{border:1px solid var(--bd);border-radius:14px;padding:14px;margin:12px 0;background:var(--card2)}
.nhg h4{margin:0 0 6px;font-size:17px}.nhg h4 .n{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:7px;background:var(--red2);color:#fff;font-size:13px;margin-right:6px}
.nhg .ex2{display:flex;gap:10px;align-items:center;padding:6px 0;border-top:1px dashed var(--bd)}.nhg .ex2 .z{font-size:18px}.nhg .ex2 .y{color:var(--cyan);font-size:13px}
.nhself{display:flex;gap:8px;margin-top:8px}.nhself label{font-size:13px;display:flex;gap:5px;align-items:center;cursor:pointer}
.nhq{border:1px solid var(--bd);border-radius:12px;padding:12px;margin:10px 0}.nhq .st{font-size:18px;margin-bottom:8px}
.nhq .op{display:flex;gap:8px;flex-wrap:wrap}.nhq .op button{border:1px solid rgba(127,127,160,.4)!important;background:rgba(127,127,160,.12)!important;border-radius:10px;padding:8px 14px;font-size:17px;cursor:pointer;color:var(--tx)}
.nhq .op button.ok{background:#16a34a!important;color:#fff;border-color:#16a34a!important}.nhq .op button.no{background:#dc2626!important;color:#fff;border-color:#dc2626!important}
.nhq .bl{display:inline-block;min-width:64px;border-bottom:2px solid var(--red2);text-align:center;color:var(--red2);font-weight:700;margin:0 3px}
.nhprog{height:8px;border-radius:9px;background:var(--bd);overflow:hidden;margin-top:8px}.nhprog i{display:block;height:100%;background:linear-gradient(90deg,#f0506e,#f5b83d)}
.nhrz{font-size:22px;line-height:1.8}.nhbook{display:flex;gap:8px;flex-wrap:wrap}
.nhdone{position:absolute;right:12px;top:12px;background:#16a34a;color:#fff;border-radius:999px;font-size:12px;padding:2px 9px}
`;document.head.appendChild(st)})();

function nhDone(){return store.get("nhcdone",{})}
function renderNhcHub(b){
  const bs=NHBOOKS();b=+(b||bs[0]||1);if(!NHC[b]){go("nhc-"+bs[0]);return}
  const Ls=NHC[b],D=nhDone(),nd=Ls.filter(L=>D[b+"-"+L.n]).length,info=NHB[b]||{n:"New HSK "+b,c:"#e8505b",sub:""};
  const stat=k=>Ls.reduce((a,L)=>a+(k==="s"?L.s.length:k==="l"?L.s.reduce((x,s)=>x+s.l.length,0):L[k].length),0);
  $("#app").innerHTML=`<div class="hhead"><div><span class="lvpill" style="background:${info.c}">${info.n}</span><h1>${nhIsBct(b)?"💼":"📕"} Giáo trình ${info.n}${nhIsBct(b)?" – tiếng Trung thương mại":" (HSK 3.0)"}</h1>
   <p>${Ls.length} bài · ${stat("s")} bài khoá (${stat("l")} câu thoại) · ${stat("w")} từ mới · ${stat("g")} điểm ngữ pháp · ${stat("q")+stat("e")} câu bài tập</p>
   <p class="muted">Theo sách ${nhBookTxt(b)}. Mỗi bài: mục tiêu · bài khoá có pinyin & nghĩa · từ mới · ngữ pháp · bài tập · luyện 4 kỹ năng.</p>
   <div class="nhprog" style="max-width:420px"><i style="width:${Math.round(nd/Ls.length*100)}%"></i></div><small class="muted">Đã học ${nd}/${Ls.length} bài</small></div>
   <div class="hfil nhbook">${bs.filter(x=>nhIsBct(x)===nhIsBct(b)).map(x=>`<button class="pill ${x==b?"blue":""}" onclick="go('nhc-${x}')">${(NHB[x]||{n:"Quyển "+x}).n}</button>`).join("")}${nhIsBct(b)?"":`<button class="pill" onclick="go('lop-${b}')">📘 Bài theo chủ đề</button>`}</div></div>
  <div class="lgrid">${Ls.map(L=>`<div class="card lc" style="position:relative" onclick="go('nhc-${b}-${L.n}')">${D[b+"-"+L.n]?`<span class="nhdone">✓ Đã học</span>`:""}<span class="ln" style="background:${info.c}">Bài ${L.n}</span><div class="hz lt">${esc(L.t[0])}</div><div class="m">${esc(L.t[1])}</div>
   <div class="scn"><span>💬 ${L.s.length} bài khoá</span><span>📗 ${L.w.length} từ</span><span>📐 ${L.g.length} ngữ pháp</span></div></div>`).join("")}</div><div style="height:24px"></div>`;
  document.title=`Giáo trình ${info.n}${nhIsBct(b)?" (thương mại)":" (HSK 3.0)"} – Hán Tự Việt`;
}
function nhLine(L,l,k,j){const py=window.pinyinPro?autoPy(l[1]):"";return lineHtml(L,[l[0],l[1],py,l[2]],k,j)}
function renderNhc(b,n){b=+b;const L=nhL(b,n);if(!L){go("nhc-"+b);return}
  const Ls=NHC[b],i=Ls.indexOf(L),info=NHB[b]||{c:"#e8505b",n:"New HSK "+b},D=nhDone(),key=b+"-"+n,G=store.get("nhcgoal",{});
  const LL={s:L.s.map(s=>({l:s.l}))};const sp=(t)=>`<button class="bsp" onclick="event.stopPropagation();speak('${esc(t)}')">${ICO_SP}</button>`;
  const py=t=>window.pinyinPro?esc(autoPy(t)):"";
  const W=k=>L.w.filter(w=>w[4]===k);
  const wcard=w=>`<div class="w2" onclick="goWord('${esc(w[0])}')"><span class="sp">${sp(w[0])}</span><div class="hz">${esc(w[0])}</div><div class="p">${esc(w[1])}</div><div class="m">${esc(w[3])}</div><div class="ps">${w[2]==="riêng"?"Danh từ riêng":esc(posName(w[2])||"")}</div></div>`;
  $("#app").innerHTML=`<div class="crumb"><button class="pill" onclick="go('nhc-${b}')">← Danh sách bài</button><div class="path"><a onclick="go('home')">🏠 Trang chủ</a>›<a onclick="go('nhc-${b}')">Giáo trình ${info.n}</a>›<b>Bài ${n}</b></div>
   <button class="pill" ${i>0?"":"disabled"} onclick="go('nhc-${b}-${i>0?Ls[i-1].n:n}')">‹ Bài trước</button><button class="pill" ${i<Ls.length-1?"":"disabled"} onclick="go('nhc-${b}-${i<Ls.length-1?Ls[i+1].n:n}')">Bài sau ›</button></div>
  <section class="card sec"><div class="lhead"><span class="lnum" style="background:${info.c}">${n}</span><div><small class="muted">${info.n} · ${nhIsBct(b)?"tiếng Trung thương mại":"chuẩn HSK 3.0"}</small><div class="hz" style="font-size:30px;color:var(--red2)">${esc(L.t[0])}</div><div class="p" style="color:var(--cyan)">${py(L.t[0])}</div><b>${esc(L.t[1])}</b></div></div>
   ${L.go.length?`<h4 style="margin:14px 0 0">🎯 Mục tiêu bài học <small class="muted">(tích khi bạn đã đạt)</small></h4><ul class="nhgoal">${L.go.map((g,k)=>`<li><input type="checkbox" ${G[key+"-"+k]?"checked":""} onchange="nhGoal('${key}-${k}',this.checked)"><div><div class="z hz">${esc(g[0])}</div><div class="v">${esc(g[1])}</div></div></li>`).join("")}</ul>`:""}
   <div class="ctl" style="margin-top:12px"><button class="tg ${NH.py?"on":""}" onclick="NH.py=!NH.py;HT.py=NH.py;renderNhc(${b},${n})">👁 Pinyin</button><button class="tg ${NH.vi?"on":""}" onclick="NH.vi=!NH.vi;HT.vi=NH.vi;renderNhc(${b},${n})">👁 Nghĩa Việt</button>
    <button class="tg" onclick="nhPlay(${b},${n})">▶ Nghe cả bài</button><button class="tg" onclick="nhRole(${b},${n})">🎭 Nhập vai</button><button class="tg" onclick="nhQuiz(${b},${n})">🎯 Kiểm tra từ mới</button>
    <button class="tg ${D[key]?"on":""}" onclick="nhMark('${key}')">${D[key]?"✓ Đã học xong":"☐ Đánh dấu đã học"}</button></div>
   <div class="nhchips"><a onclick="nhJump('nh-s0')">📖 Bài khoá</a><a onclick="nhJump('nh-w')">📗 Từ mới (${L.w.length})</a>${L.g.length?`<a onclick="nhJump('nh-g')">📐 Ngữ pháp (${L.g.length})</a>`:""}${L.q.length+L.e.length?`<a onclick="nhJump('nh-x')">✍️ Bài tập (${L.q.length+L.e.length})</a>`:""}${L.r.length?`<a onclick="nhJump('nh-r')">👅 Ngữ âm</a>`:""}<a onclick="nhJump('nh-v')">✏️ Luyện viết</a></div></section>
  ${L.s.map((s,k)=>`<section class="card sec dlg" id="nh-s${k}"><h3><span class="dn">${k+1}</span>课文${k+1} · Bài khoá ${k+1}<span class="r"><button class="tg" onclick="nhPlay(${b},${n},${k})">▶ Nghe</button><button class="tg" onclick="go('vd-nh${b}-${n}-${k}')">🎧 Luyện nghe · nói · chép</button></span></h3>
   <p class="muted" style="margin:0 0 6px">📍 <span class="hz">${esc(s.p[0])}</span><br>${esc(s.p[1])}</p>
   ${(s.tp||[]).map(t=>`<div class="nhtip"><b>💡 Tiểu Ngữ giúp sức</b><div><div class="z hz">${esc(t[0])}</div><div>${esc(t[1])}</div></div></div>`).join("")}
   ${s.l.map((l,j)=>nhLine(LL,l,k,j)).join("")}
   ${W(k).length?`<h4 style="margin:16px 0 0">📗 Từ mới bài khoá ${k+1}</h4><div class="nhw">${W(k).map(wcard).join("")}</div>`:""}</section>`).join("")}
  <section class="card sec" id="nh-w"><h3>📗 Toàn bộ từ mới bài ${n} (${L.w.length})<span class="r"><button class="tg" onclick="nhSpeakAll(${b},${n})">▶ Nghe tất cả</button><button class="tg" onclick="nhSaveAll(${b},${n})">📒 Lưu vào sổ tay</button></span></h3>
   <div class="nhw">${L.w.map(wcard).join("")}</div></section>
  ${L.g.length?`<section class="card sec" id="nh-g"><h3>📐 Lớp học của Tiểu Ngữ – Ngữ pháp</h3>${L.g.map((g,k)=>{const sv=store.get("nhcself",{})[key+"-"+k]||[0,0];return `<div class="nhg"><h4><span class="n">${k+1}</span><span class="hz">${esc(g[0])}</span> · ${esc(g[1])}</h4><p style="margin:6px 0">${esc(g[2])}</p>
    ${g[3].map(e=>{const z=e.replace(/^[0-9.元 ]+(?=[一-鿿])/,"");return `<div class="ex2"><div style="flex:1"><div class="z hz">${esc(e)}</div>${NH.py?`<div class="y">${py(z)}</div>`:""}</div>${sp(z)}</div>`}).join("")}
    <div class="nhself"><label><input type="checkbox" ${sv[0]?"checked":""} onchange="nhSelf('${key}-${k}',0,this.checked)"> Đã hiểu</label><label><input type="checkbox" ${sv[1]?"checked":""} onchange="nhSelf('${key}-${k}',1,this.checked)"> Đã biết dùng</label></div></div>`}).join("")}</section>`:""}
  ${L.q.length+L.e.length?`<section class="card sec" id="nh-x"><h3>✍️ Bài tập<span class="r"><button class="tg" onclick="nhPlay(${b},${n})">▶ Nghe hội thoại</button></span></h3>
   ${L.q.length?`<p class="muted">Nghe hội thoại hai lượt và chọn đáp án đúng.</p>${L.q.map((q,k)=>`<div class="nhq"><div class="st hz">(${k+1}) ${esc(q[0])}</div><div class="op">${q[1].map((o,j)=>`<button class="hz" onclick="nhAns(this,${j===q[2]})">${String.fromCharCode(65+j)}. ${esc(o)}</button>`).join("")}</div></div>`).join("")}`:""}
   ${L.e.length?`<p class="muted" style="margin-top:14px">Chọn từ thích hợp điền vào chỗ trống: <span class="hz">${esc(L.e[0][2].join("  ·  "))}</span></p>${L.e.map((e,k)=>nhFillHtml(e,k)).join("")}`:""}</section>`:""}
  ${L.r.length?`<section class="card sec" id="nh-r"><h3>👅 Luyện ngữ âm – câu nói vui (绕口令)</h3>${L.r.map(r=>`<div class="nhg"><div class="nhrz hz">${esc(r[0])}</div>${NH.py?`<div class="p" style="color:var(--cyan)">${py(r[0])}</div>`:""}<div>${esc(r[1])}</div><div class="ctl" style="margin-top:8px">${sp(r[0])}<button class="tg" onclick="speak('${esc(r[0])}',{slow:1})">🐢 Đọc chậm</button><button class="tg" onclick="nhSay('${esc(r[0])}')">🎙️ Đọc thử & chấm điểm</button></div></div>`).join("")}</section>`:""}
  <section class="card sec" id="nh-v" style="margin-bottom:24px"><h3>✏️ Luyện viết chữ Hán trong bài</h3><p class="muted">Bấm vào chữ để tập viết từng nét theo đúng thứ tự.</p>
   <div class="ctl">${[...new Set(L.w.filter(w=>w[2]!=="riêng").map(w=>w[0]).join("").split("").filter(c=>/[一-鿿]/.test(c)))].map(c=>`<button class="tb hz" style="font-size:24px;min-width:52px" onclick="needStrokes(['${c}'],()=>openWrite('${c}'))">${c}</button>`).join("")}</div></section>`;
  document.title=`${info.n} bài ${n}: ${L.t[0]} – Hán Tự Việt`;
  if(!window.pinyinPro)needPinyin().then(()=>{if(location.hash==="#nhc-"+b+"-"+n)renderNhc(b,n)});
}
function nhJump(id){const e=$("#"+id);if(e)e.scrollIntoView({behavior:"smooth",block:"start"})}
function nhGoal(k,v){const G=store.get("nhcgoal",{});G[k]=v?1:0;store.set("nhcgoal",G)}
function nhSelf(k,i,v){const S=store.get("nhcself",{});S[k]=S[k]||[0,0];S[k][i]=v?1:0;store.set("nhcself",S)}
function nhMark(key){const D=nhDone();D[key]=!D[key];store.set("nhcdone",D);if(D[key]){try{addPts&&addPts(5)}catch(e){}toast&&toast("🎉 Hoàn thành bài học! +5 điểm")}const [b,n]=key.split("-").map(Number);renderNhc(b,n)}
function nhPlay(b,n,k){const L=nhL(b,n),LL={s:L.s.map(s=>({l:s.l}))};const ss=k==null?L.s.map((s,i)=>[s,i]):[[L.s[k],k]];
  playLines(ss.flatMap(([s,kk])=>s.l.map((l,j)=>({t:l[1],m:!spkB(LL,l[0]),id:`ln-${kk}-${j}`}))))}
function nhSpeakAll(b,n){const L=nhL(b,n);playLines(L.w.map(w=>({t:w[0],m:0,id:"_"})))}
function nhSaveAll(b,n){const L=nhL(b,n);let c=0;L.w.forEach(w=>{if(w[2]!=="riêng"&&!notes.includes(w[0])){notes.push(w[0]);c++}});store.set("notes",notes);try{updBadge()}catch(e){}toast(`📒 Đã lưu ${c} từ vào sổ tay`)}
function nhAns(btn,ok){const p=btn.parentNode;if(p.dataset.done)return;btn.classList.add(ok?"ok":"no");if(ok){p.dataset.done=1;try{addPts&&addPts(1)}catch(e){}}else setTimeout(()=>btn.classList.remove("no"),700)}
function nhFillHtml(e,k){const parts=e[0].split("＿");let h="";parts.forEach((p,j)=>{h+=esc(p);if(j<parts.length-1)h+=`<span class="bl" data-j="${j}">　</span>`});
  return `<div class="nhq" id="nhf${k}" data-a="${esc(e[1])}"><div class="st hz">(${k+1}) ${h}</div><div class="op">${e[2].map(o=>`<button class="hz" onclick="nhFill(${k},this)">${esc(o)}</button>`).join("")}<button onclick="nhFillReset(${k})" title="Làm lại">↺</button></div><div class="fb muted" style="margin-top:6px"></div></div>`}
function nhFill(k,btn){const box=$("#nhf"+k),bl=[...box.querySelectorAll(".bl")],e=bl.find(x=>x.textContent.trim()==="");if(!e)return;e.textContent=btn.textContent;
  if(bl.every(x=>x.textContent.trim())){const ans=box.dataset.a.split("…"),ok=bl.every((x,j)=>x.textContent===ans[j]);const fb=box.querySelector(".fb");
   fb.innerHTML=ok?`<b style="color:#16a34a">✓ Chính xác!</b>`:`<b style="color:#dc2626">✗ Chưa đúng.</b> Đáp án: <span class="hz">${esc(ans.join(" … "))}</span>`;
   if(ok){try{addPts&&addPts(1)}catch(_){}const s=box.querySelector(".st").textContent.replace(/^\(\d+\)\s*/,"");speak(s.replace(/^[^：:]+[：:]/,""))}}}
function nhFillReset(k){const box=$("#nhf"+k);box.querySelectorAll(".bl").forEach(x=>x.textContent="　");box.querySelector(".fb").innerHTML=""}
function nhRole(b,n){const L=nhL(b,n);const sps=[...new Set(L.s.flatMap(s=>s.l.map(l=>l[0])))];
  openModal(`<h3>🎭 Nhập vai – Bài ${n}</h3><p class="muted">Chọn vai của bạn. Lời của bạn sẽ bị che – hãy tự nói rồi bấm để xem đáp án.</p>
  <div class="ctl" style="justify-content:center;margin:16px 0">${sps.map(sp=>`<button class="tb t2" onclick="nhRoleRun(${b},${n},'${esc(sp)}')"><span class="hz">${esc(sp)}</span></button>`).join("")}</div>`)}
function nhRoleRun(b,n,role){const L=nhL(b,n),LL={s:L.s.map(s=>({l:s.l}))};
  openModal(`<h3>🎭 Bạn là <span class="hz">${esc(role)}</span> – Bài ${n}</h3>${L.s.map((s,k)=>`<h5>Bài khoá ${k+1}: ${esc(s.p[1])}</h5>`+s.l.map(l=>{const B=spkB(LL,l[0]),py=window.pinyinPro?esc(autoPy(l[1])):"";
   return l[0]===role?`<div class="bub ${B?"r":""}"><span class="who ${B?"b":""}" style="width:auto;padding:0 8px;border-radius:12px;font-size:13px">${esc(l[0])}</span><div class="bt hidden" onclick="this.classList.remove('hidden');speak('${esc(l[1])}')"><div class="vi">🇻🇳 ${esc(l[2])}</div><div class="sent hz">${esc(l[1])}</div><div class="expy">${py}</div></div></div>`
   :`<div class="bub ${B?"r":""}"><span class="who ${B?"b":""}" style="width:auto;padding:0 8px;border-radius:12px;font-size:13px">${esc(l[0])}</span><div class="bt"><div class="sent hz">${esc(l[1])}</div><div class="expy">${py}</div></div><button class="bsp" onclick="speak('${esc(l[1])}')">${ICO_SP}</button></div>`}).join("")).join("")}`)}
/* kiểm tra từ mới: 10 câu, xen kẽ "nhìn chữ chọn nghĩa" và "nghe chọn chữ" */
let NHQ=null;
function nhQuiz(b,n){const L=nhL(b,n),ws=L.w.filter(w=>w[2]!=="riêng");if(ws.length<4){toast("Bài này ít từ quá");return}
  const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
  const pool=NHC[b].flatMap(x=>x.w).filter(w=>w[2]!=="riêng");
  NHQ={b,n,i:0,ok:0,qs:sh(ws).slice(0,10).map((w,k)=>{const ds=sh(pool.filter(x=>x[0]!==w[0]&&x[3]!==w[3])).slice(0,3);return{w,t:k%2,ops:sh([w,...ds])}})};nhQStep()}
function nhQStep(){const Q=NHQ;if(Q.i>=Q.qs.length){openModal(`<h3>🎯 Kết quả</h3><div style="text-align:center;font-size:48px;margin:14px">${Q.ok}/${Q.qs.length}</div><p style="text-align:center">${Q.ok>=8?"Tuyệt vời! 🎉":Q.ok>=5?"Khá lắm, ôn thêm chút nữa nhé!":"Hãy xem lại từ mới rồi làm lại nhé."}</p><div class="ctl" style="justify-content:center"><button class="gbtn" onclick="nhQuiz(${Q.b},${Q.n})">Làm lại</button><button class="pill" onclick="closeModal()">Đóng</button></div>`);try{addPts&&addPts(Q.ok)}catch(e){}return}
  const q=Q.qs[Q.i];
  openModal(`<h3>🎯 Kiểm tra từ mới – câu ${Q.i+1}/${Q.qs.length}</h3><div class="nhprog"><i style="width:${Q.i/Q.qs.length*100}%"></i></div>
   ${q.t?`<p class="muted" style="text-align:center;margin-top:14px">Nghe và chọn chữ đúng</p><div style="text-align:center"><button class="gbtn" onclick="speak('${esc(q.w[0])}')">🔊 Nghe lại</button></div>`:`<div style="text-align:center;margin:16px 0"><div class="hz" style="font-size:44px;color:var(--red2)">${esc(q.w[0])}</div><div class="p" style="color:var(--cyan)">${esc(q.w[1])}</div></div><p class="muted" style="text-align:center">Chọn nghĩa đúng</p>`}
   <div class="nhq" style="border:0"><div class="op" style="justify-content:center">${q.ops.map(o=>`<button class="${q.t?"hz":""}" style="${q.t?"font-size:26px":""}" onclick="nhQAns(this,${o[0]===q.w[0]})">${esc(q.t?o[0]:o[3])}</button>`).join("")}</div></div>`);
  if(q.t)setTimeout(()=>speak(q.w[0]),250)}
function nhQAns(btn,ok){const p=btn.parentNode;if(p.dataset.done)return;p.dataset.done=1;btn.classList.add(ok?"ok":"no");if(ok)NHQ.ok++;else{const q=NHQ.qs[NHQ.i];[...p.children].forEach(x=>{if(x.textContent===(q.t?q.w[0]:q.w[3]))x.classList.add("ok")})}
  if(!NHQ.qs[NHQ.i].t)speak(NHQ.qs[NHQ.i].w[0]);setTimeout(()=>{NHQ.i++;nhQStep()},ok?700:1500)}
/* đọc thử câu nói vui và chấm điểm bằng nhận dạng giọng nói (nếu trình duyệt hỗ trợ) */
function nhSay(t){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){toast("Trình duyệt chưa hỗ trợ nhận dạng giọng nói – hãy dùng Chrome");return}
  try{const r=new R();r.lang="zh-CN";r.interimResults=false;toast("🎙️ Hãy đọc to câu này…");r.onresult=e=>{const said=e.results[0][0].transcript,a=[...t.replace(/[^一-鿿]/g,"")],s=new Set([...said]);const sc=Math.round(a.filter(c=>s.has(c)).length/a.length*100);
   openModal(`<h3>🎙️ Kết quả đọc thử</h3><p>Máy nghe được: <span class="hz" style="font-size:20px">${esc(said)}</span></p><div style="text-align:center;font-size:44px;margin:12px;color:${sc>=80?"#16a34a":sc>=50?"#f59e0b":"#dc2626"}">${sc} điểm</div><div class="ctl" style="justify-content:center"><button class="pill" onclick="closeModal();nhSay('${esc(t)}')">Đọc lại</button></div>`)};r.onerror=()=>toast("Không nghe rõ, hãy thử lại");r.start()}catch(e){toast("Không bật được micro")}}
/* bổ sung bài khoá vào thư viện nghe – chép chính tả & trang luyện 4 kỹ năng */
function nhDLib(L){if(typeof NHC==="undefined")return;NHBOOKS().forEach(b=>NHC[b].forEach(B=>B.s.forEach((s,k)=>L.push({id:`nh${b}-${B.n}-${k}`,lv:nhLv(b),title:B.t[0],sub:`${(NHB[b]||{n:"New HSK "+b}).n} · Bài ${B.n} · Bài khoá ${k+1}: ${s.p[1]}`,src:`Giáo trình New HSK ${b} (HSK 3.0)`,emo:sceneEmoji(s.p[1]),sent:s.l.flatMap(l=>l[0]==="叙"&&typeof splitSent==="function"?splitSent(l[1]).map((x,j)=>({zh:x,py:"",vi:j===0?l[2]:""})):[{zh:l[1],py:"",vi:l[2]}])}))))}
