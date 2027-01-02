/* ================= Luyện nói HSKK cao cấp =================
   Dữ liệu: hskk.data.js (HSKK đề thi, HKA đáp án tham khảo), tải theo gói d/hk.js. Trang #hskk.
   Nạp sau v3.js, trước cloud.js (phần VIP bọc renderHSKK, hskkRandom theo tên và đếm thẻ .gp). */
document.head.insertAdjacentHTML("beforeend",`<style>
.hk-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:16px}
.hk-bar .sp{flex:1}
.hk-b{height:36px;padding:0 14px;border-radius:10px;border:1px solid var(--line2);background:var(--card);color:var(--tx2);font-weight:600;font-size:14px;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.hk-b:hover{border-color:var(--pri2);color:var(--tx)}
.hk-b.on{border-color:var(--pri2);color:var(--pri2);background:rgba(111,149,255,.1)}
.hk-b.pri{background:var(--pri);border-color:var(--pri);color:#fff}
.hk-d{margin-bottom:14px;padding:0;overflow:hidden}
.hk-d>h3{margin:0;padding:12px 20px;font-size:15px;font-weight:700;color:var(--tx2);background:var(--card2);border-bottom:1px solid var(--line)}
.hk-q{padding:16px 20px}.hk-q+.hk-q{border-top:1px solid var(--line)}
.hk-r{display:flex;gap:20px;align-items:flex-start}
.hk-t{flex:1;min-width:0}
.hk-t .hz,.hk-m .hz{font-size:20px;line-height:1.5}
.hk-py{font-size:14px;line-height:1.5;color:var(--cyan);margin-top:2px}
.hk-vi{font-size:15px;line-height:1.55;color:var(--tx2);margin-top:2px}
.hk-ac{display:flex;gap:8px;flex-shrink:0}
.hk-ac .ic{width:36px;padding:0}
.hk-a{margin-top:14px;padding:16px;border-radius:12px;background:var(--card2);text-align:left}
.hk-ah{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}.hk-ah b{flex:1}
.hk-w{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px 18px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--line);font-size:14px;color:var(--tx2)}
.hk-w .hz{font-size:16px;color:var(--tx);margin-right:6px}
.hk-p{max-width:860px;padding:6px 10px;margin:0 -10px;border-radius:10px}.hk-p+.hk-p{margin-top:8px}
.hk-p .hz{font-size:18px;line-height:1.75}
.hk-p.play{background:rgba(111,149,255,.12)}
.hk-n{font-size:13px;color:var(--tx3);margin-top:12px}
.hk-c{font-size:46px;font-weight:800;text-align:center;margin:14px 0 4px;font-variant-numeric:tabular-nums}
@media (max-width:720px){.hk-ah b{flex:1 0 100%}.hk-r{display:block}.hk-ac{margin-top:12px}.hk-ac .hk-b:not(.ic){flex:1}.hk-q,.hk-d>h3{padding-left:16px;padding-right:16px}.hk-a{padding:14px}.hk-bar .sp{display:none}}
</style>`);
const HK={y:"",n:10,open:new Set(),play:0,get py(){return store.get("hkpy",false)},get vi(){return store.get("hkvi",true)}};

function hkAnswer(k,j){const a=HKA[HSKK[k][1][j][3]];
  return `<div class="hk-a" data-a="${k}-${j}"><div class="hk-ah"><b>Đáp án tham khảo</b><button class="hk-b" onclick="hkPlay(${k},${j},this)">Nghe cả bài</button><button class="hk-b" onclick="hkStop()">Dừng</button></div>
   <div class="hk-w">${a.w.map(w=>`<div><span class="hz">${esc(w[0])}</span>${HK.py?`<span style="color:var(--cyan)">${esc(w[1])}</span> `:""}${esc(w[2])}</div>`).join("")}</div>
   ${a.p.map(p=>`<div class="hk-p"><div class="hz">${hzLinks(p[0])}</div>${HK.py?`<div class="hk-py">${esc(p[1])}</div>`:""}${HK.vi?`<div class="hk-vi">${esc(p[2])}</div>`:""}</div>`).join("")}
   <p class="hk-n">Bài mẫu do Hán Tự Việt biên soạn, không phải đáp án chính thức. Hãy thay ví dụ bằng chuyện của bạn.</p></div>`}
function hkRow(k,j){const q=HSKK[k][1][j],id=k+"-"+j,on=HK.open.has(id);
  return `<div class="hk-q" id="hk-${id}"><div class="hk-r"><div class="hk-t"><div class="hz">${j+1}. ${hzLinks(q[0])}</div>${HK.py?`<div class="hk-py">${esc(q[1])}</div>`:""}${HK.vi?`<div class="hk-vi">${esc(q[2])}</div>`:""}</div>
   <div class="hk-ac"><button class="hk-b ic" title="Nghe câu hỏi" aria-label="Nghe câu hỏi" onclick="hkSay(${k},${j})">${ICO_SP}</button><button class="hk-b ${on?"on":""}" aria-expanded="${on}" onclick="hkToggle(${k},${j})">${on?"Ẩn đáp án":"Đáp án"}</button><button class="hk-b pri" onclick="speakTimer(${k},${j})">Luyện nói</button></div></div>${on?hkAnswer(k,j):""}</div>`}
/* ngày thi vẽ thành tờ lịch */
const hkCal=d=>{const m=d.match(/(\d+)\/(\d+)\/(\d{4})(.*)/);return m?`<span class="cal"><i>Tháng ${+m[2]}</i><b>${m[1]}</b><u>${m[3]}${esc(m[4])}</u></span>`:"Đề ngày "+esc(d)};
function renderHSKK(){
  const L=HSKK.map((d,k)=>k).reverse().filter(k=>!HK.y||HSKK[k][0].includes("/"+HK.y)),years=[...new Set(HSKK.map(d=>d[0].match(/\d{4}/)[0]))].reverse();
  $("#app").innerHTML=`${bcHead({t:"Luyện nói HSKK cao cấp",p:`${HSKK.length} đề thi thật, ${HSKK.reduce((a,d)=>a+d[1].length,0)} câu hỏi có đáp án tham khảo. Mỗi câu nói trong 2,5 phút.`,art:"no",acts:`<button class="bh-b g" onclick="hskkRandom()">Bốc đề ngẫu nhiên</button>`})}
  <div class="hk-bar">${["",...years].map(y=>`<button class="hk-b ${HK.y===y?"on":""}" onclick="hkSet('y','${y}')">${y||"Tất cả"}</button>`).join("")}<span class="sp"></span>
   <button class="hk-b ${HK.py?"on":""}" aria-pressed="${HK.py}" onclick="hkSet('py',!HK.py)">Pinyin</button><button class="hk-b ${HK.vi?"on":""}" aria-pressed="${HK.vi}" onclick="hkSet('vi',!HK.vi)">Nghĩa Việt</button></div>
  ${L.slice(0,HK.n).map(k=>`<section class="card gp hk-d"><h3>${hkCal(HSKK[k][0])}</h3>${HSKK[k][1].map((_,j)=>hkRow(k,j)).join("")}</section>`).join("")}
  ${L.length>HK.n?`<div style="text-align:center;margin:18px 0"><button class="hk-b" onclick="hkSet('n',99)">Xem thêm ${L.length-HK.n} đề</button></div>`:""}<div style="height:24px"></div>`;
  document.title="Luyện nói HSKK – Hán Tự Việt";
}
/* đổi bộ lọc hoặc cách hiện: vẽ lại cả trang qua window để phần VIP vẫn khóa đúng */
function hkSet(f,v){hkStop();if(f==="py"||f==="vi")store.set("hk"+f,v);else HK[f]=v;if(f==="y")HK.n=10;const y=scrollY;window.renderHSKK();scrollTo(0,f==="y"?0:y)}
function hkToggle(k,j){const id=k+"-"+j;hkStop();HK.open.has(id)?HK.open.delete(id):HK.open.add(id);$("#hk-"+id).outerHTML=hkRow(k,j)}

function hkStop(){HK.play++;stopSpeak();document.querySelectorAll(".hk-p.play").forEach(e=>e.classList.remove("play"))}
function hkSay(k,j){hkStop();speak(HSKK[k][1][j][0])}
/* đọc từng câu, tô sáng đoạn đang đọc; đóng đáp án hoặc rời trang thì dừng */
function hkPlay(k,j,btn){hkStop();const me=HK.play,box=btn.closest(".hk-a"),ps=box.querySelectorAll(".hk-p");
  const q=HKA[HSKK[k][1][j][3]].p.flatMap((p,i)=>hasRec(p[0])?[[p[0],i]]:splitSent(p[0]).map(s=>[s,i]));
  const nx=()=>{if(HK.play!==me)return;ps.forEach(e=>e.classList.remove("play"));const it=q.shift();if(!it||!box.isConnected||!box.offsetParent)return;ps[it[1]].classList.add("play");speakTo(it[0],{},()=>setTimeout(nx,250))};nx()}

/* ---------- bấm giờ ---------- */
function hskkRandom(){const k=Math.random()*HSKK.length|0;speakTimer(k,Math.random()*HSKK[k][1].length|0)}
let SPT=null;
function speakTimer(k,j){const q=HSKK[k][1][j];clearInterval(SPT);hkStop();let t=150;
  openModal(`<h3 style="padding-right:44px">Đề ${esc(HSKK[k][0])}, câu ${j+1}</h3><div class="hk-m" style="margin-top:12px"><div class="hz">${esc(q[0])}</div><div class="hk-vi">${esc(q[2])}</div></div>
   <div class="hk-c" id="spt">2:30</div><p class="muted" style="text-align:center">Mở bài, 2 đến 3 ý chính, ví dụ, kết luận.</p>
   <div class="ctl" style="justify-content:center"><button class="hk-b" onclick="hkSay(${k},${j})">${ICO_SP} Nghe đề</button><button class="hk-b" id="hkma" onclick="hkModalAns(${k},${j})">Xem đáp án</button><button class="hk-b pri" onclick="hskkRandom()">Câu khác</button></div><div id="hkm"></div>`);
  SPT=setInterval(()=>{t--;const el=$("#spt");if(!el||!$("#mask").classList.contains("on")){clearInterval(SPT);hkStop();return}el.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");if(t<=0){clearInterval(SPT);el.textContent="Hết giờ";toast("Hết giờ")}},1000)}
function hkModalAns(k,j){const b=$("#hkm"),on=!b.innerHTML;hkStop();b.innerHTML=on?hkAnswer(k,j):"";$("#hkma").textContent=on?"Ẩn đáp án":"Xem đáp án"}
