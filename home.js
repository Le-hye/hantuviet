/* ================= Trang chủ =================
   Dải đỏ có chữ của ngày tự viết từng nét · chọn một trình độ rồi chỉ hiện các phần của trình độ đó ·
   sách thương mại gộp theo bộ · chữ Hán chi tiết thu gọn. Thẻ mới: thêm vào hmItems hoặc HM_SKILL, không thêm khối lớn. */
document.head.insertAdjacentHTML("beforeend",`<style>
.hm-hero{display:grid;grid-template-columns:1fr 400px;gap:48px;align-items:center;padding:44px 0 52px;color:#fff;border-image:linear-gradient(var(--son),var(--son2)) fill 0//0 100vmax}
.hm-hero h1{font-size:46px;line-height:1.15;font-weight:800;letter-spacing:-1.2px;text-wrap:balance}
.hm-hero h1 em{font-style:normal;color:var(--vang)}
.hm-hero p{font-size:17px;line-height:1.6;color:#ffe3dd;margin:16px 0 26px;max-width:32em;text-wrap:balance}
.hm-go{display:flex;gap:10px;flex-wrap:wrap}
.hm-go button{height:50px;padding:0 24px;border-radius:12px;font-weight:700;font-size:16px;border:1px solid rgba(255,255,255,.45)}
.hm-go button:hover{background:rgba(255,255,255,.12)}
.hm-go .g{background:var(--vang);border-color:var(--vang);color:#5c0d14}.hm-go .g:hover{background:#ffdc92}
.hm-day{background:#fff8ec;color:#33201c;border-radius:18px;padding:20px;display:grid;grid-template-columns:168px 1fr;gap:20px;align-items:center;box-shadow:0 24px 50px -24px rgba(40,0,5,.8)}
.hm-sq{position:relative;width:168px;height:168px;border:2px solid var(--son);display:grid;place-items:center;font:500 130px/1 var(--hz);color:var(--son);background:linear-gradient(45deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),linear-gradient(-45deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),linear-gradient(90deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),linear-gradient(transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0)}
.hm-sq svg{position:absolute;inset:0;width:100%;height:100%}
.hm-sq .m{fill:none;stroke:var(--son);stroke-width:200;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;opacity:0;animation:hmw .5s ease-in-out forwards}
@keyframes hmw{from{opacity:1;stroke-dashoffset:1}to{opacity:1;stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.hm-sq .m{animation-duration:.01s;animation-delay:0s!important}}
.hm-day small{font-size:13px;color:#8a5a4f}
.hm-day b{display:block;font-size:24px;line-height:1.3;color:var(--son)}
.hm-day span{display:block;font-size:15px;line-height:1.45;margin-top:2px}
.hm-day .a{display:flex;gap:14px;margin-top:12px}.hm-day .a button{font-weight:700;font-size:14px;color:var(--son);text-decoration:underline;text-underline-offset:3px;padding:6px 0}
.hm-h{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:36px 0 14px}.hm-h h2{font-size:22px;font-weight:800;letter-spacing:-.3px;margin-right:auto}
.hm-lv{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;padding:6px;border-radius:14px;background:var(--card);border:1px solid var(--line)}
.hm-lv button{height:44px;border-radius:10px;font-weight:700;font-size:15px;color:var(--tx2);white-space:nowrap}
.hm-lv button:hover{background:var(--card2);color:var(--tx)}
.hm-lv .on,.hm-lv .on:hover{background:var(--son);color:#fff}
.hm-it{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
.hm-it.c4{grid-template-columns:repeat(4,1fr)}.hm-it.odd button:first-child{grid-column:span 2}
.hm-it button{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 20px;height:72px;border-radius:14px;background:var(--card);border:1px solid var(--line);font-weight:700;font-size:16px;text-align:left}
.hm-it button:hover,.hm-c button:hover{border-color:var(--tx3);background:var(--card2)}
.hm-it span{font-weight:500;font-size:14px;color:var(--tx2);white-space:nowrap}
.hm-it button{position:relative;overflow:hidden;height:92px;flex-direction:column;align-items:flex-start;justify-content:center;gap:0;font-size:18px;color:#fff8ec;border:0;background:linear-gradient(110deg,var(--a),var(--b))}.hm-it button:before{content:attr(data-z);position:absolute;right:-6px;top:50%;transform:translateY(-50%) rotate(-8deg);font:500 112px/1 var(--hz);color:rgba(255,255,255,.13);transition:.25s}
.hm-it button:hover{background:linear-gradient(110deg,var(--a),var(--b));filter:brightness(1.14)}.hm-it button:hover:before{transform:translateY(-50%) rotate(0) scale(1.1)}.hm-it span{position:relative;color:#f6e3cf}
.hm-it button{--a:#8e1a2a;--b:#4f1020}.hm-it [data-z="词"]{--a:#1c6b65;--b:#0e3f40}.hm-it [data-z="书"]{--a:#8a5a17;--b:#50330a}.hm-it [data-z="语"]{--a:#5a4386;--b:#2f2350}.hm-it [data-z="话"]{--a:#8a4a22;--b:#4c2413}.hm-it [data-z="听"]{--a:#27589a;--b:#142f58}.hm-it [data-z="说"]{--a:#8a3568;--b:#48193a}.hm-it [data-z="练"]{--a:#3c6b2f;--b:#1e3d1c}.hm-it [data-z="考"]{--a:#2c6080;--b:#14344c}
.hm-2{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.hm-l{border-radius:14px;background:var(--card);border:1px solid var(--line);overflow:hidden}
.hm-l>*{display:flex;width:100%;align-items:center;gap:12px;min-height:58px;padding:9px 18px;text-align:left}
.hm-l>*+*{border-top:1px solid var(--line)}
.hm-l>button:hover{background:var(--card2)}
.hm-l b{flex:1;font-size:15px;font-weight:600}.hm-l small{font-size:14px;color:var(--tx2)}
.hm-set b{flex:none}.hm-set .hm-k{flex:1}
.hm-k{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.hm-k button{min-width:38px;height:38px;padding:0 11px;border-radius:9px;background:var(--card2);border:1px solid var(--line2);font-weight:600;font-size:14px;white-space:nowrap}
.hm-k button:hover{border-color:var(--tx3)}
.hm-c{display:grid;grid-template-columns:repeat(10,1fr);gap:10px}
.hm-c button{padding:10px 4px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-size:13px;line-height:1.4;color:var(--tx2)}
.hm-c .hz{display:block;font-size:34px;line-height:1.25;color:var(--tx)}
@media (max-width:1100px){.hm-hero{grid-template-columns:1fr 350px;gap:28px;padding:36px 0 40px}.hm-hero h1{font-size:36px}.hm-day{grid-template-columns:140px 1fr;gap:16px}.hm-sq{width:140px;height:140px;font-size:108px}.hm-day .a{flex-wrap:wrap;gap:0 14px}}
@media (max-width:860px){.hm-hero{grid-template-columns:1fr}.hm-day{max-width:440px}.hm-2{grid-template-columns:1fr;gap:0}.hm-it,.hm-it.c4{grid-template-columns:1fr 1fr}}
@media (max-width:720px){.hm-hero{padding:26px 0 28px;gap:22px}.hm-hero h1{font-size:31px;letter-spacing:-.6px}.hm-hero p{font-size:15.5px;margin:10px 0 18px}.hm-go button{flex:1;padding:0 12px}
 .hm-day{grid-template-columns:112px 1fr;gap:14px;padding:14px;max-width:none}.hm-sq{width:112px;height:112px;font-size:88px}.hm-day b{font-size:20px}.hm-day .a{margin-top:4px}
 .hm-h{margin:26px 0 12px}.hm-h h2{font-size:19px}.hm-h{gap:8px}.hm-lv{grid-template-columns:repeat(4,1fr)}.hm-lv button:last-child{grid-column:span 2}
 .hm-it{gap:8px}.hm-it button{height:76px;padding:0 14px;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;font-size:15px}.hm-it span{font-size:13px}
 .hm-l>*{padding:9px 14px}.hm-set{flex-wrap:wrap}.hm-set b{flex:1 0 100%}.hm-k{justify-content:flex-start}.hm-c{grid-template-columns:repeat(5,1fr);gap:8px}}
</style>`);

const HM={all:false,saved:false,get lv(){const l=store.get("homeLv","1");return VOCAB[l]?String(l):"1"}};
/* các phần của một trình độ: [tên, ghi chú, việc làm]; phần nào trình độ đó chưa có thì tự ẩn */
const hmItems=l=>[
  ["Bài học",LESSONS[l].length+" bài",()=>go("lop-"+l)],
  ["Từ vựng",VOCAB[l].length.toLocaleString("vi-VN")+" từ",()=>tvGo(l)],
  NHC[l]&&["Sách New HSK "+l,NHC[l].length+" bài",()=>go("nhc-"+l)],
  GRAMMAR[l]&&["Ngữ pháp",GRAMMAR[l].length+" điểm",()=>go("nguphap-"+l)],
  CONVS[l]&&["Hội thoại",CONVS[l].length+" bài",()=>go("hoithoai-"+l)],
  l==="6"&&["Nghe hiểu",LISTEN6.length+" bài",()=>go("nghe6")],
  l==="7"&&["Luyện nói HSKK",HSKK.length+" đề",()=>go("hskk")],
  ["Ôn nhanh","10 câu",()=>openQuizLv(l)],
  ["Thi thử","20 câu",()=>startExam(l)]].filter(Boolean);
/* chữ chìm trên từng ô, theo tiếng đầu của tên */
const HM_Z={"Bài":"课","Từ":"词","Sách":"书","Ngữ":"语","Hội":"话","Nghe":"听","Luyện":"说","Ôn":"练","Thi":"考"};
const HM_SKILL=[
  ["Luyện nghe","từ, câu, đoạn",()=>openListen()],
  ["Luyện nói","một mình hoặc cùng bạn",()=>openSpeak()],
  ["Shadowing","nghe và nói đuổi",()=>go("shadowing")],
  ["Chép chính tả","nghe và chép câu",()=>go("chinhta")],
  ["Luyện đọc","bài đọc HSK 3",()=>go("dochieu")]];
/* bộ sách thương mại: tên đầy đủ trong NHB bắt đầu bằng tên bộ, phần còn lại thành nút chọn quyển */
const HM_SETS=["BCT","Winning in China","Con đường Tơ lụa","Nghe – Nói thương mại"];
function hmBooks(){
  const sets=HM_SETS.map(n=>[n,BCTBK().filter(b=>NHB[b].n.startsWith(n))]),rest=BCTBK().filter(b=>!sets.some(s=>s[1].includes(b)));
  if(rest.length)sets.push(["",rest]);
  return sets.filter(s=>s[1].length).map(([n,bs])=>`<div class="hm-set"><b>${n||"Sách khác"}</b><div class="hm-k">${bs.map(b=>`<button onclick="go('nhc-${b}')" aria-label="${esc(NHB[b].n)}">${esc(NHB[b].n.slice(n.length).replace(/^[ –]+|[()]/g,""))}</button>`).join("")}</div></div>`).join("")}

const hmDay=()=>DICT[new Date().getDate()%DICT.length];
/* viết từng nét: mỗi nét là một đường giữa (median) to bản, cắt theo hình nét thật */
function hmWrite(){const e=$("#hmSq"),c=hmDay().c,d=STROKES[c];if(!e||!d)return;
  e.innerHTML=`<svg viewBox="0 0 1024 1024" role="img" aria-label="${c}"><g transform="translate(0,900) scale(1,-1)">${d.strokes.map((s,i)=>`<clipPath id="hmc${i}"><path d="${s}"/></clipPath><path d="${s}" fill="#f3d9cd"/>`).join("")}${d.medians.map((m,i)=>`<path class="m" clip-path="url(#hmc${i})" pathLength="1" style="animation-delay:${(.3+i*.55).toFixed(2)}s" d="M${m.map(p=>p.join(" ")).join("L")}"/>`).join("")}</g></svg>`}

const hmLvHtml=()=>{const l=HM.lv,I=hmItems(l);return `<div class="hm-lv" role="group" aria-label="Chọn trình độ">${LVS.map(x=>`<button class="${String(x)===l?"on":""}" aria-pressed="${String(x)===l}" onclick="hmLv('${x}')">${LV_INFO[x].n}</button>`).join("")}</div>
  <div class="hm-it ${I.length===7?"c4":""} ${I.length%2?"odd":""}">${I.map((x,i)=>`<button data-z="${HM_Z[x[0].split(" ")[0]]||"学"}" onclick="hmItems('${l}')[${i}][2]()">${x[0]}<span>${x[1]}</span></button>`).join("")}</div>`};
function hmLv(l){store.set("homeLv",l);$("#hmLv").innerHTML=hmLvHtml();$("#hmGo").textContent="Học "+LV_INFO[l].n;const b=$("#hmLv .on");b&&b.focus({preventScroll:true})}
function hmChars(){
  const own=DICT.map((d,i)=>[d,i]).filter(([d])=>notes.includes(d.c));if(!own.length)HM.saved=false;
  const L=HM.saved?own:DICT.map((d,i)=>[d,i]),n=HM.all||HM.saved?L.length:10;
  return `<div class="hm-h"><h2>Chữ Hán phân tích chi tiết</h2>${own.length?`<button class="pill" onclick="HM.saved=!HM.saved;hmC()">${HM.saved?"Xem tất cả":"Đã lưu ("+own.length+")"}</button>`:""}${HM.saved?"":`<button class="pill" onclick="HM.all=!HM.all;hmC()">${HM.all?"Thu gọn":"Cả "+L.length+" chữ"}</button>`}</div>
  <div class="hm-c">${L.slice(0,n).map(([d,i])=>`<button onclick="go('c-${i}')"><span class="hz">${d.c}</span>${esc(d.defs[0].vi.split(/[,(;]/)[0])}</button>`).join("")}</div>`}
function hmC(){$("#hmC").innerHTML=hmChars()}

function renderHome(){
  const t=hmDay(),nV=LVS.reduce((a,l)=>a+VOCAB[l].length,0);
  $("#app").innerHTML=`<section class="hm-hero"><div><h1>Học tiếng Trung từ chữ đầu tiên đến <em>HSK 9</em></h1>
    <p>${nV.toLocaleString("vi-VN")} từ vựng có nghĩa tiếng Việt, ${NHBOOKS().length} giáo trình, luyện nghe nói và thi thử.</p>
    <div class="hm-go"><button class="g" id="hmGo" onclick="go('lop-'+HM.lv)">Học ${LV_INFO[HM.lv].n}</button><button onclick="focusSearch()">Tra từ</button></div></div>
   <div class="hm-day"><div class="hm-sq" id="hmSq">${t.c}</div><div><small>Chữ của ngày</small><b>${t.py} · ${t.hv}</b><span>${esc(t.defs[0].vi.split(/[(;]/)[0])}</span><div class="a"><button onclick="go('c-${IDX[t.c]}')">Học chữ này</button><button onclick="hmWrite()">Viết lại</button></div></div></div></section>
  <div class="hm-h"><h2>Bạn đang học trình độ nào?</h2></div><div id="hmLv">${hmLvHtml()}</div>
  <div class="hm-2"><div><div class="hm-h"><h2>Tiếng Trung thương mại</h2></div><div class="hm-l">${hmBooks()}</div></div>
   <div><div class="hm-h"><h2>Luyện kỹ năng</h2></div><div class="hm-l">${HM_SKILL.map((x,i)=>`<button onclick="HM_SKILL[${i}][2]()"><b>${x[0]}</b><small>${x[1]}</small></button>`).join("")}</div></div></div>
  <div id="hmC">${hmChars()}</div><div style="height:30px"></div>`;
  document.title="Hán Tự Việt – Tra chữ Hán HSK";
  HTV.need(["st"]).then(hmWrite,()=>{});
}
