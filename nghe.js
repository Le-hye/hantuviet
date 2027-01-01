/* ================= Luyện nghe: 1) Nghe từ · 2) Nghe câu · 3) Nghe đoạn =================
   Nguồn: kho từ vựng; bài khoá New HSK và Giáo trình chuẩn HSK (cấp 1–4), sách thương mại (cấp 5), phần nghe sách bài tập (cấp 6, chỉ có chữ Hán).
   Nạp sau tts.js vì dùng speakTo / stopSpeak / hasRec. */
(function(){
const MODES={
  tu:{ic:"🔤",t:"Nghe từ",d:"Nghe một từ, chọn đúng chữ và nghĩa. Mỗi lượt 10 từ.",lvs:[1,2,3,4,5,6,7]},
  cau:{ic:"💬",t:"Nghe câu",d:"Nghe một câu, chọn đúng nghĩa của câu. Mỗi lượt 10 câu.",lvs:[1,2,3,4,5,6]},
  doan:{ic:"📖",t:"Nghe đoạn",d:"Nghe cả đoạn hội thoại hoặc bài đọc, trả lời câu hỏi rồi xem lời thoại.",lvs:[1,2,3,4,5,6]}};
const BOOKS={1:[1],2:[2],3:[3],4:[4],5:[20]};
const PACKS={tu:l=>["v"+l],cau:l=>l==6?["h6"]:[...(l<4?["conv"]:[]),...BOOKS[l].map(b=>"b"+b)]};
PACKS.doan=PACKS.cau;
const han=s=>(s.match(/[\u3400-\u9fff]/g)||[]).length;
const uniq=(a,f)=>{const S=new Set();return a.filter(x=>{const k=f(x);return !S.has(k)&&S.add(k)})};
const near=(pool,v,n)=>shuffle(pool.slice().sort((a,b)=>Math.abs(a.length-v)-Math.abs(b.length-v)).slice(0,Math.max(14,n*4))).slice(0,n);
let N=null,hist={};/* hist: câu/đoạn đã gặp, để lượt sau ra bài mới trước */

/* ---------- dữ liệu ---------- */
function passages(lv){
  const P=[];
  if(lv==6)LISTEN6.forEach(o=>o.p.forEach((p,k)=>P.push({t:`Bài ${o.n}, đoạn ${k+1}`,lines:[{zh:p[0],vi:"",who:"叙",m:k%2===1}]})));
  else{
    const add=(s,t)=>P.push({t,lines:s.l.map(l=>({who:l[0],zh:l[1],vi:l[3]!==undefined?l[3]:l[2],py:l[3]!==undefined?l[2]:"",m:!spkB({s:[s]},l[0])}))});
    BOOKS[lv].forEach(b=>NHC[b].forEach(B=>B.s.forEach(s=>add(s,(NHB[b]||{n:"New HSK "+b}).n+" · Bài "+B.n))));
    if(lv<4)CONVS[lv].forEach(B=>B.s.forEach(s=>add(s,`Giáo trình chuẩn HSK ${lv} · Bài ${B.n}`)));
  }
  return P}
function sentences(lv){
  const max=lv<3?28:45,ok=s=>han(s)>=4&&han(s)<=max&&!/[（(]/.test(s);
  return uniq(passages(lv).flatMap(p=>p.lines).flatMap(l=>lv==6?cut(l.zh).map(z=>({zh:z,vi:"",m:l.m})):l.vi?[l]:[]).filter(l=>ok(l.zh)),l=>l.zh)}
/* các ý có thể hỏi trong một đoạn: theo nghĩa tiếng Việt, cấp 6 thì theo chữ Hán */
function facts(p){
  return uniq(p.lines.flatMap(l=>l.vi?(l.vi.length<=90?[l.vi]:l.vi.replace(/([.!?…])\s+/g,"$1\n").split("\n")):cut(l.zh))
    .map(s=>s.trim()).filter(s=>/[\u4e00-\u9fff]/.test(s)?han(s)>=6&&han(s)<=45:s.length>=16&&s.length<=140&&!/^\(/.test(s)),s=>s)}
/* lấy n mục chưa gặp; hết thì quay vòng */
function fresh(pool,key,n,id){const h=hist[key]=hist[key]||new Set();let a=pool.filter(x=>!h.has(id(x)));if(a.length<n){h.clear();a=pool}
  a=shuffle(a).slice(0,n);a.forEach(x=>h.add(id(x)));return a}

function makeQs(mode,lv){
  if(mode==="tu"){const V=uniq(VOCAB[lv].filter(w=>w[3]),w=>w[0]);
    return fresh(V,"tu"+lv,10,w=>w[0]).map(w=>{const p=plain(w[1]);
      const o=shuffle(uniq(shuffle(V.filter(x=>x[0]!==w[0]&&plain(x[1])!==p&&x[3]!==w[3]&&Math.abs(x[0].length-w[0].length)<2)),x=>plain(x[1])))
        .sort((a,b)=>(a[0].length!==w[0].length)-(b[0].length!==w[0].length)).slice(0,3);
      return{zh:w[0],py:w[1],vi:w[3],a:w[0],opts:shuffle([w,...o]).map(x=>({v:x[0],h:`<span class="hz" style="font-size:24px">${esc(x[0])}</span> &nbsp;${esc(short(x[3]))}`}))}})}
  if(mode==="cau"){const S=sentences(lv);
    return fresh(S,"cau"+lv,10,s=>s.zh).map(s=>{const f=s.vi?"vi":"zh";
      const o=near(uniq(S.filter(x=>x[f]!==s[f]&&x.zh!==s.zh),x=>x[f]).map(x=>x[f]),s[f].length,3);
      return{...s,a:s[f],opts:shuffle([s[f],...o]).map(txt)}})}
  const P=passages(lv).map(p=>({...p,f:facts(p)})).filter(p=>p.f.length>1&&p.lines.reduce((a,l)=>a+han(l.zh),0)>=30);
  const p=fresh(P,"doan"+lv,1,x=>x.lines[0].zh+x.lines.length)[0],mine=new Set(p.f),others=P.filter(x=>x!==p).flatMap(x=>x.f).filter(s=>!mine.has(s));
  N.p=p;
  return shuffle(p.f).slice(0,3).map(a=>({a,opts:shuffle([a,...near(others,a.length,3)]).map(txt)}))}
/* tách câu có thể để sót dấu ngoặc đóng của câu trước */
const cut=s=>splitSent(s).map(x=>x.replace(/^[”’」』）)\s]+/,""));
const txt=s=>({v:s,h:/[\u4e00-\u9fff]/.test(s)?`<span class="hz">${esc(s)}</span>`:esc(s)});
const short=s=>{const x=s.split(/[;；]/)[0].trim();return x.length>46?x.slice(0,45)+"…":x};

/* ---------- phát âm thanh ---------- */
function playSeq(ls,slow){const me=N;stopSpeak();const id=me.seq=(me.seq||0)+1;
  /* đoạn chưa ghi sẵn: đọc từng câu, vì giọng trình duyệt hay ngắt giữa chừng khi bài dài */
  const q=ls.flatMap(l=>hasRec(l.zh)?[l]:splitSent(l.zh).map(z=>({zh:z,m:l.m})));
  const nx=()=>{if(N!==me||me.seq!==id)return;const l=q.shift();if(!l)return;speakTo(l.zh,{slow,male:!hasRec(l.zh)&&l.m},()=>setTimeout(nx,350))};nx()}
window.lsPlay=slow=>N&&playSeq(N.mode==="doan"?N.p.lines:[N.qs[N.k]],slow);
window.lsLine=i=>N&&playSeq([(N.mode==="doan"?N.p.lines:N.bad)[i]]);
window.lsStop=()=>{if(N)N.seq=(N.seq||0)+1;stopSpeak()};
const close0=closeModal;window.closeModal=function(){if(N){N=null;stopSpeak()}close0()};

/* ---------- giao diện ---------- */
const setting=m=>{const l=+store.get("lsLv",1)||1;return MODES[m].lvs.includes(l)?l:MODES[m].lvs[MODES[m].lvs.length-1]};
window.openListen=function(){if(N){N=null;stopSpeak()}
  openModal(`<h3>🎧 Luyện nghe</h3><p class="muted">Bạn muốn luyện nghe gì?</p><div class="spk2">${Object.keys(MODES).map(k=>{const M=MODES[k];
    return `<button class="spkc lsm" onclick="lsStart('${k}')"><span class="ic">${M.ic}</span><span><b>${M.t}</b><p>${M.d}</p></span></button>`}).join("")}</div>`)};
window.lsStart=function(mode,lv){
  lv=lv||setting(mode);stopSpeak();const me=N={mode,lv,k:0,score:0,qs:null,pick:null,bad:[]};
  openModal(head()+`<p class="muted" style="text-align:center;padding:36px 0">⏳ Đang tải bài nghe…</p>`);
  HTV.need(PACKS[mode](lv)).then(()=>{if(N!==me)return;me.qs=makeQs(mode,lv);draw();lsPlay()},
    ()=>{if(N===me)openModal(head()+`<p class="muted" style="text-align:center;padding:24px 0">Chưa tải được, hãy kiểm tra mạng rồi thử lại.</p><button class="gbtn" style="width:100%" onclick="lsStart('${mode}',${lv})">Thử lại</button>`)})};
window.lsLv=l=>{store.set("lsLv",l);lsStart(N.mode,l)};
function head(){const M=MODES[N.mode];
  return `<h3>${M.ic} ${M.t}</h3><div class="ctl lsh"><button class="tg" onclick="openListen()">← Chọn kiểu nghe</button><select class="lssel" aria-label="Trình độ" onchange="lsLv(+this.value)">${M.lvs.map(l=>`<option value="${l}" ${l===N.lv?"selected":""}>${LV_INFO[l].n}</option>`).join("")}</select></div>`}
function draw(){
  const {mode,qs,k,pick}=N,n=qs.length;if(k>=n)return finish();
  const q=qs[k],zhOpt=/[\u4e00-\u9fff]/.test(q.a);
  const ask=mode==="tu"?"Bạn vừa nghe từ nào?":mode==="doan"?"Ý nào có trong đoạn vừa nghe?":zhOpt?"Bạn vừa nghe câu nào?":"Câu vừa nghe có nghĩa là gì?";
  openModal(head()+`<div class="qbar"><i style="width:${k/n*100}%"></i></div>
   <div class="lsp"><button class="gbtn" onclick="lsPlay()">▶ ${mode==="doan"?"Nghe cả đoạn":"Nghe lại"}</button><button class="pill" onclick="lsPlay(1)">🐢 Chậm</button>${mode==="doan"?`<button class="pill" onclick="lsStop()">⏹ Dừng</button>`:""}</div>
   <p class="muted" style="text-align:center">Câu ${k+1}/${n} · ${ask}</p>
   ${q.opts.map((o,i)=>`<button class="qopt ${pick===null?"":o.v===q.a?"ok":i===pick?"no":""}" ${pick===null?"":"disabled"} onclick="lsAns(${i})">${o.h}</button>`).join("")}
   ${pick===null?"":`${mode==="doan"?"":`<div class="note lsa"><div class="hz">${esc(q.zh)}</div><div class="expy">${esc(q.py||pyOf(q))}</div>${q.vi?`<div>${esc(q.vi)}</div>`:""}</div>`}<button class="gbtn" id="lsNext" style="width:100%;margin-top:12px" onclick="lsNext()">${k+1<n?"Câu tiếp ›":"Xem kết quả ›"}</button>`}`);
  const b=$("#lsNext");if(b)b.focus()}
window.lsAns=function(i){const q=N.qs[N.k];if(N.pick!==null)return;N.pick=i;
  if(q.opts[i].v===q.a){N.score++;addPts(10)}else N.bad.push(q);
  const me=N;draw();if(!window.pinyinPro&&!q.py&&N.mode==="cau")needPinyin().then(()=>{if(N===me&&me.qs[me.k]===q&&me.pick!==null)draw()})};
window.lsNext=function(){N.k++;N.pick=null;draw();if(N.k<N.qs.length&&N.mode!=="doan")lsPlay()};
function finish(){const {mode,lv,score,qs,bad,p}=N,n=qs.length;
  const row=(l,i)=>`<div class="lsl"><button class="bsp" aria-label="Nghe" onclick="lsLine(${i})">${ICO_SP}</button><div>${l.who&&l.who!=="叙"?`<small class="muted hz">${esc(l.who)}</small>`:""}<div class="hz">${esc(l.zh)}</div>${mode!=="doan"?`<div class="expy">${esc(l.py||pyOf(l))}</div>`:""}${l.vi?`<div class="muted">${esc(l.vi)}</div>`:""}</div></div>`;
  openModal(head()+`<div class="qq" style="font-family:inherit;font-size:48px;font-weight:800">${score}/${n}</div>
   <p style="text-align:center" class="muted">${score===n?"Xuất sắc! Bạn nghe đúng hết.":score>=n/2?"Khá tốt, nghe lại những chỗ sai nhé.":"Cố lên, hãy nghe chậm và thử lại."}</p>
   <div class="ctl" style="justify-content:center"><button class="gbtn" onclick="lsStart('${mode}',${lv})">${mode==="doan"?"Đoạn khác ›":"Lượt mới ›"}</button>${mode==="doan"?`<button class="pill" style="height:44px" onclick="lsPlay()">▶ Nghe lại cả đoạn</button>`:""}<button class="pill" style="height:44px" onclick="closeModal()">Đóng</button></div>
   ${mode==="doan"?`<h5 class="lst">Lời thoại · ${esc(p.t)}</h5>${p.lines.map(row).join("")}`:bad.length?`<h5 class="lst">Nghe lại các câu sai</h5>${bad.map(row).join("")}`:""}`)}
})();
