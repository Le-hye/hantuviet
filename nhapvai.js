/* ===== Nhập vai: máy đọc lời người kia, đến lượt mình thì micro tự mở để ghi âm, cuối đoạn nghe lại cả hai giọng =====
   openRole (Hội thoại HSK, v3.js) và nhRole (New HSK, sách thương mại, nhc.js) chỉ gom lời thoại rồi gọi rpOpen.
   Bản ghi được lưu trong trình duyệt của người học (IndexedDB "htv-rp", giữ KEEP lượt mới nhất), mở lại, tải về hoặc xóa được ở bảng chọn vai. Chấm điểm dùng bộ nhận dạng giọng nói của trình duyệt
   (Chrome, Edge, Safari): trình duyệt gửi giọng nói đến dịch vụ của hãng, trang không nhận và không lưu. */
(function(){
document.head.insertAdjacentHTML("beforeend",`<style>
#modal.rp{max-width:680px;padding:0;overflow:hidden;display:flex;flex-direction:column;height:min(760px,90vh);height:min(760px,90dvh);--rk:var(--k,var(--son))}
#modal.rp.pick{height:auto}#modal.rp .x{z-index:2;color:#fff8ec;border-color:rgba(255,255,255,.35)}
.rp-h{padding:18px 60px 16px 22px;color:#fff8ec;background:linear-gradient(120deg,var(--rk),color-mix(in srgb,var(--rk) 62%,#000))}.rp-h h3{margin:0;font-size:19px;line-height:1.35}.rp-h p{margin:3px 0 0;font-size:14px;opacity:.9}
.rp-pg{display:flex;gap:4px;margin-top:11px}.rp-pg i{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.28)}.rp-pg i.me{height:9px;margin-top:-2px}.rp-pg i.on{background:var(--vang)}
.rp-b{padding:20px 22px 24px;overflow:auto;flex:1;min-height:0}
.rp-b h4{margin:0 0 10px;font-size:15px}.rp-sc{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}.rp-sc button{min-height:40px;padding:6px 14px;border-radius:11px;border:1px solid var(--line2);font-weight:600;font-size:14px;line-height:1.4;text-align:left}.rp-sc button span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.rp-sc button.on{background:var(--vang);border-color:var(--vang);color:#4a1208}
.rp-fc{display:flex;flex-wrap:wrap;gap:14px}.rp-fc button{flex:1 1 130px;max-width:200px;border-radius:16px;overflow:hidden;border:2px solid var(--line2);background:color-mix(in srgb,var(--rk) 22%,var(--card2));padding:12px 8px 0;transition:transform .15s,border-color .15s}.rp-fc button:hover,.rp-fc button:focus-visible{transform:translateY(-3px);border-color:var(--vang)}
.rp-fc svg{display:block;width:104px;margin:0 auto}.rp-fc b{display:block;margin:0 -8px;padding:9px 6px;background:var(--card);font-size:17px}.rp-fc b small{display:block;font:500 13px "Be Vietnam Pro",sans-serif;color:var(--tx2)}
.rp-opt{display:flex;gap:10px;align-items:flex-start;margin-top:20px;font-size:14px;color:var(--tx2);cursor:pointer}.rp-opt input{width:18px;height:18px;margin-top:2px;accent-color:var(--rk);flex-shrink:0}
.rp-l{display:flex;gap:11px;align-items:flex-start;margin:0 0 16px;max-width:90%}.rp-l.me{margin-left:auto;flex-direction:row-reverse}.rp-l .f{flex:0 0 50px;text-align:center}.rp-l .f span{display:block;height:52px;overflow:hidden;border-radius:50% 50% 9px 9px;background:color-mix(in srgb,var(--rk) 38%,var(--card2))}.rp-l .f svg{display:block;width:50px}.rp-l .f b{display:block;font-size:13px;line-height:1.3;margin-top:3px;color:var(--tx2)}
.rp-t{border:1px solid var(--line2);background:var(--card2);border-radius:4px 15px 15px 15px;padding:10px 14px;min-width:0}.rp-l.me .rp-t{border-radius:15px 4px 15px 15px;background:color-mix(in srgb,var(--rk) 22%,var(--card));border-color:color-mix(in srgb,var(--rk) 50%,var(--line2))}
.rp-t .hz{font-size:23px;line-height:1.4}.rp-t .py{font-size:14px;color:var(--tx2)}.rp-t .vi{font-size:14.5px;margin-top:2px}.rp-l.cur .rp-t{border-color:var(--vang);box-shadow:0 0 0 2px color-mix(in srgb,var(--vang) 45%,transparent)}
.rp-l .ask{font-size:17px;font-weight:600}.rp-l .ask+small{display:block;color:var(--tx2);font-size:13px;margin-top:3px}
.rp-a{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.rp-a button{height:34px;padding:0 11px;border-radius:9px;border:1px solid var(--line2);background:var(--card);font-size:13px;font-weight:600}.rp-a button:disabled{opacity:.5}.rp-a .nr{font-size:13px;color:var(--tx2);align-self:center}
.rp-f{border-top:1px solid var(--line);padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:var(--card);display:grid;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);align-items:center;gap:10px;min-height:118px}.rp-f>:first-child{justify-self:start}.rp-f>:nth-child(3){justify-self:end}.rp-f .s{white-space:nowrap}.rp-f .s{height:42px;padding:0 14px;border-radius:11px;border:1px solid var(--line2);font-weight:600;font-size:14px}
.rp-c{text-align:center;font-size:13.5px;color:var(--tx2)}.rp-m{--v:0;display:grid;place-items:center;width:62px;height:62px;border-radius:50%;margin:0 auto 7px;background:#c4202f;color:#fff;box-shadow:0 0 0 calc(var(--v)*15px) rgba(196,32,47,.28);transition:box-shadow .09s linear}.rp-m .ui{width:26px;height:26px}
.rp-eq{display:flex;gap:5px;justify-content:center;align-items:center;height:62px;margin-bottom:7px}.rp-eq i{width:5px;height:34px;border-radius:3px;background:var(--vang);animation:rpq .8s ease-in-out infinite alternate}.rp-eq i:nth-child(2n){animation-delay:-.35s}.rp-eq i:nth-child(3n){animation-delay:-.6s}@keyframes rpq{from{transform:scaleY(.2)}}
[data-theme=light] .rp-eq i{background:var(--rk)}.rp-f.end{display:flex;flex-wrap:wrap;justify-content:center;min-height:0}.rp-f.end .g{flex:1 1 100%;height:50px;border-radius:13px;background:var(--vang);color:#4a1208;font-weight:700;font-size:16px}.rp-f.end .s{flex:1 1 auto}
@media (max-width:560px){#mask:has(.rp){padding:0}#modal.rp:not(.pick){height:100vh;height:100dvh;max-height:none;border-radius:0}.rp-h{padding:14px 56px 13px 16px}.rp-b{padding:16px 14px}.rp-l{max-width:96%}.rp-fc svg{width:88px}.rp-f{padding-left:12px;padding-right:12px}.rp-f .s{padding:0 11px}}
@media (prefers-reduced-motion:reduce){.rp-eq i{animation:none}.rp-fc button{transition:none}}
.rp-g{font-weight:700;font-size:13px;padding:3px 10px;border-radius:8px;color:#fff;background:#178a63;display:inline-block}.rp-g.b{background:#a16207}.rp-g.c{background:#b4232f}.rp-hd{font-size:13px;color:var(--tx2);margin-top:5px}.rp-hd .hz{font-size:16px!important}
.rp-t i.y,.rp-key i.y{font-style:normal;color:#38c793}.rp-t i.t,.rp-key i.t{font-style:normal;color:#f5b83d}.rp-t i.n,.rp-key i.n{font-style:normal;color:#ff7a90;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}[data-theme=light] :is(.rp-t,.rp-key) i.y{color:#0f7350}[data-theme=light] :is(.rp-t,.rp-key) i.t{color:#8a5300}[data-theme=light] :is(.rp-t,.rp-key) i.n{color:#b4232f}
.rp-key{flex:1 1 100%;text-align:center;font-size:13px;color:var(--tx2)}.rp-big{font-size:40px;font-weight:800;line-height:1.1;color:var(--tx)}.rp-big small{font-size:15px;font-weight:600;color:var(--tx2)}
.rp-tot{display:flex;align-items:center;gap:14px}.rp-tot>b{font-size:42px;line-height:1;color:var(--vang)}.rp-l .hr{height:30px;width:30px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line2);color:var(--tx2);align-self:center;flex-shrink:0}.rp-l .hr .ui{width:16px;height:16px}
.rp-sv{margin-top:22px}.rp-sv>div{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:10px 0;border-top:1px solid var(--line)}.rp-sv p{flex:1 1 200px;margin:0;font-size:14px;line-height:1.4}.rp-sv small{display:block;color:var(--tx2);font-size:13px}.rp-sv button{height:36px;padding:0 12px;border-radius:10px;border:1px solid var(--line2);font-size:13.5px;font-weight:600}.rp-sv button.g{background:var(--vang);border-color:var(--vang);color:#4a1208}
.rp-mc{display:block;margin-top:18px;font-size:14px;color:var(--tx2)}.rp-mc select{display:block;width:100%;height:40px;margin-top:6px;padding:0 10px;border-radius:10px;border:1px solid var(--line2);background:var(--card2);color:var(--tx);font:inherit}.rp-f>.rp-mc{grid-column:1/-1;justify-self:stretch;margin-top:4px}
</style>`);

let R=null;/* lượt nhập vai đang mở */
const box=()=>$("#modal"),man=(w,s)=>stMan(bcName(w),s),male=w=>!stF(bcName(w));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const SIL=2000,MAX=30000,KEEP=30;/* im lặng 2 giây sau khi đã nói thì coi là nói xong; mỗi câu tối đa 30 giây */

/* ---------- chọn đoạn và vai ---------- */
/* o: {t: tên bài, s:[{t: tên đoạn, l:[{who,zh,py,vi}]}]} */
window.rpOpen=function(o,k){kill();/* bài ngắn mà các đoạn cùng người nói thì diễn luôn cả bài */
  const who=s=>[...new Set(s.l.map(l=>l.who))].sort().join(),all=o.s.length>1&&o.s.every(s=>who(s)===who(o.s[0]))&&o.s.reduce((a,s)=>a+s.l.length,0)<=12;
  R={o,k:k!=null?k:all?-1:0,run:0,rec:{},bl:{},id:0,sc:{},i:0,st:"pick"};pick()};
const lines=()=>R.k<0?R.o.s.flatMap(s=>s.l):R.o.s[R.k].l;
/* người kể chuyện (叙) do máy đọc, trừ khi cả đoạn chỉ có lời kể */
const roles=()=>{const a=[...new Set(lines().map(l=>l.who))],b=a.filter(x=>x!=="叙");return b.length?b:a};
function frame(pk){const m=box();openModal("");m.classList.add("rp");m.classList.toggle("pick",!!pk);m.classList.remove("wide")}
function pick(){needPinyin();halt();R.st="pick";R.rec={};R.bl={};R.id=0;R.sc={};frame(1);const hint=store.get("rphint",false),rs=roles();
  box().insertAdjacentHTML("beforeend",`<div class="rp-h"><h3>Nhập vai: ${esc(R.o.t)}</h3><p>Máy đọc lời người kia, đến lượt bạn thì micro tự mở và chấm điểm.</p></div><div class="rp-b">
  ${R.o.s.length>1?`<h4>Đoạn hội thoại</h4><div class="rp-sc">${[-1,...R.o.s.keys()].map(k=>`<button class="${k===R.k?"on":""}" onclick="rp.scene(${k})"><span>${k<0?"Cả bài":`${k+1}. ${esc(R.o.s[k].t)}`}</span></button>`).join("")}</div>`:""}
  <h4>Bạn muốn đóng vai ai?</h4><div class="rp-fc">${rs.map((w,i)=>`<button onclick="rp.start(${i})">${man(w,i%2)}<b class="hz">${esc(w==="叙"?"Người kể":w)}<small>${lines().filter(l=>l.who===w).length} câu</small></b></button>`).join("")}</div>
  <label class="rp-opt"><input type="checkbox" ${hint?"checked":""} onchange="store.set('rphint',this.checked)"><span>Hiện sẵn chữ Hán và pinyin câu của tôi. Nếu không chọn, bạn chỉ thấy nghĩa tiếng Việt và tự nhớ câu để nói.</span></label>${micSel()}<div class="rp-sv" id="rpsv"></div>${SR?`<p class="muted" style="font-size:13px;margin:14px 0 0">Để chấm điểm, trình duyệt gửi giọng của bạn đến dịch vụ nhận dạng giọng nói của hãng trình duyệt. Bản ghi chỉ được lưu trên máy này.</p>`:""}</div>`);savedList();devs()}

/* ---------- micro ---------- */
/* máy có nhiều micro thì cho chọn; tên micro chỉ biết sau khi đã được cho phép */
let MICS=[];
async function devs(){try{const a=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==="audioinput"&&d.label&&d.deviceId!=="communications");const was=MICS.length;MICS=a;
  if(!was&&a.length>1&&R&&R.st==="pick"){const v=$("#rpsv");if(v&&!box().querySelector(".rp-mc"))v.insertAdjacentHTML("beforebegin",micSel())}}catch(e){}}
function micSel(){if(MICS.length<2)return"";const c=store.get("rpmic","");return`<label class="rp-mc">Micro đang dùng<select onchange="rp.mic(this.value)">${MICS.map(d=>`<option value="${esc(d.deviceId)}" ${d.deviceId===c?"selected":""}>${esc(d.label)}</option>`).join("")}</select></label>`}
async function mic(){if(R.stream)return;const me=R,A=window.AudioContext||window.webkitAudioContext;
  try{if(A&&!me.ctx){me.ctx=new A();me.ctx.resume().catch(()=>{})}}catch(e){}
  if(!navigator.mediaDevices||!window.MediaRecorder){me.nomic="Trình duyệt này không ghi âm được";return}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:{...(MICS.some(d=>d.deviceId===store.get("rpmic",""))?{deviceId:{exact:store.get("rpmic","")}}:{}),echoCancellation:false,noiseSuppression:true,autoGainControl:true}});
    if(R!==me){s.getTracks().forEach(t=>t.stop());return}
    me.stream=s;me.hist=null;me.nomic="";devs();
    if(me.ctx){me.an=me.ctx.createAnalyser();me.an.fftSize=1024;me.ctx.createMediaStreamSource(s).connect(me.an);
      /* câu mẫu có khi chỉ dài 0,3 giây: giữ loa luôn mở bằng một âm rất nhỏ, và đợi tai nghe Bluetooth chuyển chế độ, để không mất tiếng */
      const o=me.hum=me.ctx.createOscillator(),g=me.ctx.createGain();o.frequency.value=30;g.gain.value=.0008;o.connect(g).connect(me.ctx.destination);o.start()}
    await wait(900)}
  catch(e){me.nomic=e&&e.name==="NotFoundError"?"Máy này không có micro":"Micro đang bị chặn"}}
const micOff=()=>{if(!R)return;if(R.stream)R.stream.getTracks().forEach(t=>t.stop());if(R.hum){try{R.hum.stop()}catch(e){}R.hum=null}R.stream=R.an=null};
/* dừng mọi thứ của bước đang chạy; bước cũ thấy run đổi thì tự thôi */
function halt(){if(!R)return;R.run++;clearInterval(R.tm);stopSpeak();if(R.aud){R.aud.pause();R.aud=null}
  if(R.mr){const m=R.mr;R.mr=null;m.onstop=null;try{m.stop()}catch(e){}}if(R.ear){R.ear.off();R.ear=null}}
function kill(){if(!R)return;halt();micOff();const o=R;R=null;try{o.ctx&&o.ctx.close()}catch(e){}Object.values(o.rec).forEach(u=>URL.revokeObjectURL(u));box().classList.remove("rp","pick")}

/* ---------- chấm điểm ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* số viết bằng chữ số → chữ Hán, để "3点" khớp "三点" */
const num=n=>{n=+n;const D="零一二三四五六七八九";if(n<10)return D[n];if(n>9999)return[...String(n)].map(c=>D[c]).join("");let o="",z=false;
  [[1000,"千"],[100,"百"],[10,"十"],[1,""]].forEach(([u,c])=>{const d=Math.floor(n/u)%10;if(d){o+=(z?"零":"")+(d===1&&u===10&&!o?"":D[d])+c;z=false}else if(o)z=true});return o};
const norm=t=>[...t.normalize("NFKC").toLowerCase().replace(/\d{1,8}/g,num).replace(/[^\p{L}\p{N}]/gu,"")];
const pin=a=>{try{const p=pinyinPro.pinyin(a.join(""),{type:"array",toneType:"num",nonZh:"spaced"});return p.length===a.length?p:null}catch(e){return null}};
/* so câu nghe được với câu gốc: cùng chữ hoặc cùng âm là đúng, cùng âm khác thanh được nửa điểm */
function grade(said,ref){const a=norm(said),b=norm(ref),pa=pin(a),pb=pin(b),n=a.length,m=b.length,base=s=>s.replace(/\d/g,"");
  const eq=(i,j)=>a[i]===b[j]||/[两二]/.test(a[i])&&/[两二]/.test(b[j])?1:pa&&pb&&isCJK(a[i])&&isCJK(b[j])?(pa[i]===pb[j]?1:base(pa[i])===base(pb[j])?.5:0):0;
  const T=Array.from({length:n+1},()=>new Float32Array(m+1));
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)T[i][j]=Math.max(T[i-1][j],T[i][j-1],T[i-1][j-1]+eq(i-1,j-1));
  const v=Array(m).fill(0);for(let i=n,j=m;i&&j;){const e=eq(i-1,j-1);if(e&&Math.abs(T[i][j]-T[i-1][j-1]-e)<1e-4){v[j-1]=e;i--;j--}else if(T[i-1][j]>=T[i][j-1])i--;else j--}
  return{s:m?Math.round(100*T[n][m]/(m+Math.max(0,n-m)*.5)):0,v,said}}
/* chữ Hán của câu, tô màu theo kết quả; dấu câu giữ nguyên */
function paint(zh,g){let j=0;return[...zh].map(c=>{const n=norm(c);if(!n.length)return esc(c);const x=g.v.slice(j,j+n.length);j+=n.length;const k=Math.min(...x);return`<i class="${k===1?"y":k?"t":"n"}">${esc(c)}</i>`}).join("")}
/* nghe trong lúc ghi âm; Chrome mới nhận thẳng luồng micro đang mở, trình duyệt khác tự mở micro riêng */
function ear(ref){const me=R;let r,off=false,done=null,old=[],now=[],at=0,plain=me.plain;
  const all=()=>{const c=[...old,...now],k=Math.max(0,...c.map(x=>x.length));return Array.from({length:Math.min(3,k)},(_,i)=>c.map(x=>x[i]||x[0]||"").join("")).filter(Boolean)};
  const best=()=>all().map(t=>grade(t,ref)).sort((p,q)=>q.s-p.s)[0]||null;
  const go=()=>{r=new SR();r.lang="zh-CN";r.continuous=true;r.interimResults=true;r.maxAlternatives=3;
    r.onresult=e=>{at=Date.now();now=[...e.results].map(x=>[...x].map(a=>a.transcript))};
    r.onerror=e=>{if(off)return;if(e.error==="no-speech"||e.error==="aborted")return;
      if(!plain&&e.error!=="network"&&e.error!=="not-allowed"){plain=me.plain=true;return}
      me.nosr=e.error==="network"?"Không kết nối được dịch vụ chấm điểm":"Trình duyệt không cho dùng dịch vụ chấm điểm"};
    r.onend=()=>{old.push(...now);now=[];if(done)return done();if(!off&&!me.nosr)setTimeout(()=>{if(!off&&!done)try{go()}catch(e){}},250)};
    const t=me.stream&&me.stream.getAudioTracks()[0];if(t&&!plain)r.start(t);else r.start()};
  try{go()}catch(e){if(!plain){plain=me.plain=true;try{go()}catch(_){me.nosr="Trình duyệt không chấm điểm được"}}}
  return{best,quiet:()=>at?Date.now()-at:0,off(){off=true;try{r.abort()}catch(e){}},
    end:()=>new Promise(res=>{let t;const f=()=>{clearTimeout(t);off=true;res(best())};done=f;t=setTimeout(f,2500);if(me.nosr)return f();try{r.stop()}catch(e){f()}})}}
const micName=()=>{const t=R&&R.stream&&R.stream.getAudioTracks()[0];return t&&t.label?"Đang dùng: "+t.label:"Hãy kiểm tra micro của máy"};
const word=s=>s>=85?"Rất tốt":s>=60?"Khá tốt":"Chưa đúng lắm",cls=s=>s>=85?"":s>=60?"b":"c";
const total=()=>{const v=Object.values(R.sc).filter(Boolean);return v.length?Math.round(v.reduce((a,g)=>a+g.s,0)/v.length):null};

/* ---------- phát giọng ---------- */
/* giọng mẫu; onend của giọng trình duyệt có khi không báo, nên im 3 giây thì tự đi tiếp */
function sayIt(l){const me=R,run=R.run;return new Promise(res=>{let idle=0,end=false;const fin=()=>{if(end)return;end=true;clearInterval(t);res()};
  const t=setInterval(()=>{if(R!==me||me.run!==run)return fin();const a=saying();idle=a&&!a.paused&&!a.ended&&!a.error||window.speechSynthesis&&speechSynthesis.speaking?0:idle+1;if(idle>=6)fin()},500);
  stopSpeak();speakTo(l.zh,window.voiceOpt?voiceOpt(l.zh,male(l.who)):male(l.who)?{male:hasRec(l.zh)?0:1}:{},fin)})}
function myIt(i){const me=R,run=R.run;return new Promise(res=>{const a=new Audio(R.rec[i]);R.aud=a;const t=setInterval(()=>{if(R!==me||me.run!==run)fin()},200),fin=()=>{clearInterval(t);res()};a.onended=a.onerror=fin;a.play().catch(fin)})}

/* ---------- diễn ---------- */
async function start(i){const me=R;me.role=roles()[i];me.rec={};me.bl={};me.id=0;me.sc={};me.i=0;me.paid=me.seen=me.one=false;await mic();if(R!==me)return;if(me.nomic)toast(me.nomic+". Bạn vẫn tập nói được, nhưng không nghe lại được.");step()}
function draw(){const L=lines(),end=R.st==="end"||R.st==="play",b=box().querySelector(".rp-b"),top=b&&b.scrollTop,cur=R.i,hint=store.get("rphint",false)||R.peek,rs=roles(),n=L.filter(l=>l.who===R.role).length;
  frame();const side=w=>Math.max(0,rs.indexOf(w))%2;
  const line=(l,i)=>{const me=l.who===R.role,now=i===cur&&R.st!=="end",ask=me&&i===cur&&R.st==="rec",g=me&&!ask&&R.sc[i];
    return `<div class="rp-l ${me?"me":""} ${now?"cur":""}" id="rp-${i}"><div class="f"><span>${man(l.who,side(l.who))}</span><b class="hz">${esc(l.who==="叙"?"Kể":me?"Bạn":l.who)}</b></div><div class="rp-t">${ask&&!hint?`<div class="ask">${esc(l.vi)||"Đến lượt bạn nói"}</div><small>Hãy nói câu này bằng tiếng Trung</small>`:`<div class="hz">${g?paint(l.zh,g):esc(l.zh)}</div>${l.py?`<div class="py">${esc(l.py)}</div>`:""}<div class="vi">${esc(l.vi)}</div>${g?`<div class="rp-hd"><span class="rp-g ${cls(g.s)}">${g.s} điểm</span>${g.s<85?` Máy nghe được: <span class="hz">${esc(g.said)}</span>`:""}</div>`:""}`}
    ${me&&R.st==="end"?`<div class="rp-a">${R.rec[i]?`<button onclick="rp.mine(${i})">Giọng của bạn</button>`:""}<button onclick="rp.model(${i})">Giọng mẫu</button>${R.nomic?"":`<button onclick="rp.again(${i})">${R.rec[i]?"Ghi lại":"Ghi âm"}</button>`}${!R.rec[i]&&!R.nomic?`<span class="nr">Chưa có giọng bạn</span>`:""}</div>`:""}</div>${!me&&R.st==="rec"&&!R.one?`<button class="hr" onclick="rp.hear(${i})" aria-label="Nghe lại câu này">${UI("speaker")}</button>`:""}</div>`};
  const tot=total(),who=L[cur],eq='<div class="rp-eq">'+"<i></i>".repeat(7)+"</div>",got=Object.keys(R.rec).length;
  const foot=R.st==="say"?`<div class="rp-f"><button class="s" onclick="rp.pick()">Đổi vai</button><div class="rp-c">${eq}${who.who==="叙"?"Lời kể":`<span class="hz">${esc(who.who)}</span> đang nói`}</div><button class="s" onclick="rp.skip()">Bỏ qua</button></div>`
   :R.st==="rec"?`<div class="rp-f"><button class="s" onclick="rp.redo()">Nói lại</button><div class="rp-c"><button class="rp-m" id="rpm" onclick="rp.ok()" aria-label="Nói xong">${UI(R.nomic?"play":"stop")}</button><span id="rps">${R.nomic?"Nói xong thì bấm nút":"Đang ghi âm, nói xong thì bấm"}</span></div>${hint?"<span></span>":`<button class="s" onclick="rp.peek()">Xem câu</button>`}</div>`
   :R.st==="save"?`<div class="rp-f"><span></span><div class="rp-c">${SR&&!R.nosr?"Đang chấm điểm":"Đang lưu giọng của bạn"}</div><span></span></div>`
   :R.st==="hear"?`<div class="rp-f"><span></span><div class="rp-c">${eq}Đang đọc lại</div><span></span></div>`
   :R.st==="mark"&&R.dead?`<div class="rp-f"><button class="s" onclick="rp.redo()">Nói lại</button><div class="rp-c"><b style="color:var(--tx)">Micro không có tiếng</b><br>${esc(micName())}</div><button class="s" onclick="rp.on()">Bỏ qua</button>${micSel()}</div>`
   :R.st==="mark"?`<div class="rp-f"><button class="s" onclick="rp.redo()">Nói lại</button><div class="rp-c">${R.sc[cur]?`<div class="rp-big">${R.sc[cur].s}<small> điểm</small></div>${word(R.sc[cur].s)}`:"Máy chưa nhận ra câu bạn nói"}</div><button class="s" onclick="rp.on()">Tiếp</button></div>`
   :R.st==="play"?`<div class="rp-f"><span></span><div class="rp-c">${eq}Đang phát lại</div><button class="s" onclick="rp.stop()">Dừng</button></div>`
   :`<div class="rp-f end">${tot!=null?`<div class="rp-key"><i class="y">Đúng</i> · <i class="t">Sai thanh điệu</i> · <i class="n">Chưa đúng hoặc thiếu</i></div>`:""}${got?`<button class="g" onclick="rp.all()">Nghe lại cả đoạn</button>`:""}${got?`<button class="s" onclick="rp.file()">Tải về</button>`:""}<button class="s" onclick="rp.retry()">Diễn lại</button><button class="s" onclick="rp.pick()">Đổi vai</button>${R.k>=0&&R.k<R.o.s.length-1?`<button class="s" onclick="rp.next()">Đoạn tiếp</button>`:""}</div>`;
  box().insertAdjacentHTML("beforeend",`<div class="rp-h">${R.st==="end"&&tot!=null?`<div class="rp-tot"><b>${tot}</b><div>`:""}<h3>${R.st==="end"?tot!=null?`${word(tot)}, điểm trung bình cả đoạn`:"Xong rồi, nghe lại nhé":`Bạn đóng vai <span class="hz">${esc(R.role==="叙"?"người kể":R.role)}</span>`}</h3><p>${R.st==="end"?(R.nomic?`${esc(R.nomic)} nên không có bản ghi để nghe lại.`:`Đã ghi âm ${got} trên ${n} câu của bạn. ${got?"Bản ghi được lưu trên máy này.":""}${tot==null?" "+(R.nosr?R.nosr+" nên chưa có điểm.":SR?"":"Trình duyệt này không chấm điểm được, hãy dùng Chrome hoặc Edge."):""}`):esc(R.o.t)}</p>${R.st==="end"&&tot!=null?"</div></div>":""}<div class="rp-pg">${L.map((l,i)=>`<i class="${l.who===R.role?"me":""} ${i<cur||R.st==="end"?"on":""}"></i>`).join("")}</div></div><div class="rp-b" aria-live="polite">${L.slice(0,end||R.one?L.length:cur+1).map(line).join("")}</div>${foot}`);
  const nb=box().querySelector(".rp-b");if(R.st==="end"&&!R.seen){R.seen=true;const m=nb.querySelector(".me");if(m)nb.scrollTop=m.offsetTop-nb.offsetTop-90}else if(top!=null)nb.scrollTop=top;
  const el=R.st!=="end"&&$("#rp-"+cur);if(el)nb.scrollTo({top:el.offsetTop-nb.offsetTop-nb.clientHeight/2+el.offsetHeight/2,behavior:"smooth"})}
async function step(){halt();const me=R,run=me.run,L=lines(),l=L[me.i];me.peek=false;
  if(!l)return finish();
  if(l.who===me.role)return turn();
  me.st="say";draw();await sayIt(l);if(R!==me||me.run!==run)return;await wait(350);if(R!==me||me.run!==run)return;me.i++;step()}
/* lượt của người học */
function turn(){halt();const me=R,run=me.run;me.st="rec";draw();if(me.nomic)return;
  const ch=[];let mr;try{mr=new MediaRecorder(me.stream);mr.start()}catch(e){me.nomic="Không ghi âm được";draw();return}
  me.mr=mr;const E=SR&&!me.nosr?me.ear=ear(lines()[me.i].zh):null;mr.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
  mr.onstop=async()=>{if(R!==me||me.run!==run)return;me.st="save";draw();const[u,g]=await Promise.all([trim(new Blob(ch,{type:mr.mimeType})),E?E.end():null]);if(R!==me||me.run!==run)return;
    me.ear=null;me.dead=!u&&!g;
    if(u)put(me.i,u);if(u||g)me.sc[me.i]=g;
    if(me.dead){me.st="mark";draw();return}
    /* đạt thì tự đi tiếp; chưa đạt thì chờ người học chọn nói lại hay đi tiếp */
    if(E&&!me.nosr){me.st="mark";draw();if(!g||g.s<60)return;await wait(1600);if(R!==me||me.run!==run)return}
    after()};
  /* vòng đỏ quanh micro theo độ to; nói xong mà im 2 giây thì tự dừng */
  const t0=Date.now(),buf=new Float32Array(1024),h=me.hist=me.hist||[];let loud=0,last=0,top=.02;
  me.tm=setInterval(()=>{const now=Date.now();if(now-t0>MAX)return stopRec();
    if(me.ear&&me.ear.quiet()>2200)return stopRec();/* đã nhận ra chữ và hơn 2 giây không có thêm gì */
    if(!me.an||me.ctx.state!=="running")return;
    me.an.getFloatTimeDomainData(buf);let s=0;for(const x of buf)s+=x*x;const v=Math.sqrt(s/buf.length);h.push(v);if(h.length>100)h.shift();
    /* tiếng ồn nền là mức nhỏ nhất trong khoảng 6 giây gần nhất, tính cả lượt trước, nên micro thu nhỏ vẫn nhận ra lúc nói và lúc ngừng */
    const low=[...h].sort((p,q)=>p-q)[Math.floor(h.length*.06)],on=h.length>7&&v>Math.max(.0015,h.length<60?Math.min(low*3,.03):low*3);top=Math.max(.004,top*.995,v);
    const m=$("#rpm");if(m)m.style.setProperty("--v",Math.min(1,v/top).toFixed(2));
    if(on){loud++;last=now}const g=me.ear&&now-last>900&&me.ear.best();if(loud>=4&&now-last>(g&&g.s>=85?900:SIL))stopRec()},60)}
function stopRec(){clearInterval(R.tm);const m=R.mr;R.mr=null;if(m&&m.state!=="inactive")m.stop()}
async function after(){const me=R,run=me.run;if(me.one){me.one=false;me.st="end";keep();return draw()}
  me.i++;me.peek=false;step()}
function finish(){micOff();R.st="end";keep();if(!R.paid){R.paid=true;const n=Object.keys(R.rec).length;if(n)addPts(Object.keys(R.rec).reduce((a,i)=>a+(R.sc[i]?Math.ceil(R.sc[i].s/25):2),0))}draw()}
/* cắt khoảng lặng đầu cuối, chỉnh độ to cho đều với giọng máy, trả về địa chỉ file WAV; không có tiếng thì null */
async function trim(b){if(!b.size)return null;let d;try{d=await R.ctx.decodeAudioData(await b.arrayBuffer())}catch(e){return b}
  const x=d.getChannelData(0),sr=d.sampleRate,w=Math.round(sr*.03),e=[];let pk=0;
  for(let i=0;i+w<=x.length;i+=w){let s=0;for(let j=i;j<i+w;j++){s+=x[j]*x[j];pk=Math.max(pk,Math.abs(x[j]))}e.push(Math.sqrt(s/w))}
  const low=[...e].sort((p,q)=>p-q)[Math.floor(e.length*.1)]||0,top=Math.max(...e),th=Math.max(.0006,Math.min(low*2.5,top*.25)),on=e.map(v=>v>th);
  if(pk<.002||!on.includes(true))return null;/* micro không có tiếng nào */
  const a=Math.max(0,(on.indexOf(true)-8)*w),z=Math.min(x.length,(on.lastIndexOf(true)+12)*w),n=z-a,g=Math.min(20,.6/pk),k=sr>=44100?2:1,y=new Float32Array(Math.floor(n/k));
  for(let i=0;i<y.length;i++){let t=0;for(let j=0;j<k;j++)t+=x[a+i*k+j];y[i]=t/k*g}
  return wav(y,Math.round(sr/k))}

/* ---------- lưu bản ghi ---------- */
function put(i,b){if(R.rec[i])URL.revokeObjectURL(R.rec[i]);R.bl[i]=b;R.rec[i]=URL.createObjectURL(b)}
const db=(m,f)=>new Promise((ok,no)=>{const q=indexedDB.open("htv-rp",1);q.onupgradeneeded=()=>q.result.createObjectStore("r",{keyPath:"id"});q.onerror=()=>no(q.error);
  q.onsuccess=()=>{const d=q.result,t=d.transaction("r",m),x=f(t.objectStore("r"));t.oncomplete=()=>{d.close();ok(x&&x.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}}});
async function keep(){const me=R;if(!Object.keys(me.bl).length)return;me.id=me.id||Date.now();
  const o={id:me.id,t:me.o.t,k:me.k,role:me.role,sc:{...me.sc},bl:{...me.bl},tot:total()};
  try{await db("readwrite",s=>s.put(o));const a=await db("readonly",s=>s.getAllKeys());if(a.length>KEEP)await db("readwrite",s=>{a.slice(0,a.length-KEEP).forEach(k=>s.delete(k))})}
  catch(e){toast("Không lưu được bản ghi, hãy bấm Tải về để giữ lại")}}
async function savedList(){const me=R;let a=[];try{a=await db("readonly",s=>s.getAll())}catch(e){}const el=$("#rpsv");if(R!==me||me.st!=="pick"||!el)return;
  me.saved=a.filter(x=>x.t===me.o.t&&(x.k<0||me.o.s[x.k])).reverse();const two=n=>String(n).padStart(2,"0");
  el.innerHTML=me.saved.length?`<h4>Bản ghi của bạn</h4>`+me.saved.map((x,i)=>{const d=new Date(x.id);return`<div><p>Vai <span class="hz">${esc(x.role==="叙"?"người kể":x.role)}</span>, ${x.k<0?"cả bài":"đoạn "+(x.k+1)}${x.tot!=null?`, ${x.tot} điểm`:""}<small>${two(d.getHours())}:${two(d.getMinutes())} ngày ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}</small></p><button class="g" onclick="rp.open(${i})">Nghe lại</button><button onclick="rp.del(${i},this)">Xóa</button></div>`}).join(""):""}
/* gói mẫu âm thanh thành file WAV một kênh */
function wav(x,sr){const n=x.length,v=new DataView(new ArrayBuffer(44+n*2)),S=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));S(0,"RIFF");v.setUint32(4,36+n*2,true);S(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);S(36,"data");v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,x[i]))*32767,true);return new Blob([v],{type:"audio/wav"})}
/* ghép cả đoạn, giọng bạn xen giọng mẫu, thành một file */
async function mix(){const L=lines(),sr=24000,C=new OfflineAudioContext(1,1,sr),gap=new Float32Array(sr*.4),out=[];
  const dec=async b=>(await C.decodeAudioData(await b.arrayBuffer())).getChannelData(0);
  for(let i=0;i<L.length;i++){const us=R.bl[i]?[R.bl[i]]:await Promise.all(recSrc(L[i].zh).map(async u=>{const q=await fetch(u);return q.ok?q.blob():null}));
    for(const b of us)if(b)try{out.push(await dec(b))}catch(e){}out.push(gap)}
  const all=new Float32Array(out.reduce((a,x)=>a+x.length,0));let p=0;for(const x of out){all.set(x,p);p+=x.length}return wav(all,sr)}

/* ---------- nút bấm ---------- */
const one=async f=>{halt();const me=R,run=me.run;await f();if(R===me&&me.run===run)stopSpeak()};
window.rp={start,pick,scene:k=>{R.k=k;pick()},
  next(){R.k++;pick()},
  open(i){const x=R.saved[i];halt();Object.assign(R,{k:x.k,role:x.role,rec:{},bl:{},sc:x.sc,id:x.id,st:"end",seen:false,one:false,paid:true,dead:false});R.i=lines().length;for(const j in x.bl)put(j,x.bl[j]);draw()},
  async del(i,b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Xóa hẳn?";return}const x=R.saved[i];await db("readwrite",s=>{s.delete(x.id)}).catch(()=>{});if(R&&R.st==="pick")savedList()},
  async mic(v){store.set("rpmic",v);if(!R||R.st==="pick")return;const me=R;halt();micOff();await mic();if(R!==me)return;me.nomic?toast(me.nomic):turn()},
  async file(){const me=R;toast("Đang ghép file âm thanh");try{const b=await mix();if(R!==me)return;const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="nhap-vai-"+me.o.t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[đĐ]/g,"d").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".wav";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch(e){toast("Không ghép được file, hãy thử lại")}},
  skip(){halt();R.i++;step()},
  peek(){R.peek=true;const l=lines()[R.i],t=$("#rp-"+R.i+" .rp-t");t.innerHTML=`<div class="hz">${esc(l.zh)}</div><div class="py">${esc(l.py||"")}</div><div class="vi">${esc(l.vi)}</div>`;const b=box().querySelector(".rp-f>:last-child");if(b)b.style.visibility="hidden"},
  redo(){turn()},on(){halt();after()},
  async hear(i){halt();const me=R,run=me.run;me.st="hear";draw();await sayIt(lines()[i]);if(R===me&&me.run===run){await wait(250);if(R===me&&me.run===run)turn()}},
  ok(){R.nomic?after():stopRec()},
  mine:i=>one(()=>myIt(i)),model:i=>one(()=>sayIt(lines()[i])),
  async again(i){halt();const me=R;await mic();if(R!==me)return;if(me.nomic){toast(me.nomic);return}me.i=i;me.one=true;me.peek=false;turn()},
  async retry(){halt();R.seen=false;R.rec={};R.bl={};R.id=0;R.sc={};R.i=0;R.one=false;const me=R;await mic();if(R===me)step()},
  stop(){halt();R.st="end";draw()},
  async all(){halt();micOff();const me=R,run=me.run,L=lines();me.st="play";
    for(let i=0;i<L.length;i++){me.i=i;draw();await(me.rec[i]?myIt(i):sayIt(L[i]));if(R!==me||me.run!==run)return;await wait(300);if(R!==me||me.run!==run)return}
    me.i=L.length;me.st="end";draw()}};

/* đóng bảng, đổi trang: tắt micro ngay. Bấm nhầm ra ngoài khi đang diễn thì không đóng, để khỏi mất bản ghi */
const close0=window.closeModal;window.closeModal=function(){kill();close0()};
const open0=window.openModal;window.openModal=function(h){if(h!=="")kill();open0(h)};
addEventListener("hashchange",()=>{if(R)closeModal()});
$("#mask").addEventListener("click",e=>{if(R&&R.st!=="pick"&&e.target===e.currentTarget)e.stopImmediatePropagation()},true);

/* ---------- lấy lời thoại ---------- */
window.openRole=(lv,n)=>{const L=getL(lv,n);rpOpen({t:`HSK ${lv}, bài ${n}`,s:L.s.map((s,k)=>({t:s.p[1]||"Hội thoại "+(k+1),l:s.l.map(l=>({who:l[0],zh:l[1],py:l[2],vi:l[3]}))}))})};
window.nhRole=(b,n)=>{const L=nhL(b,n);rpOpen({t:`${(NHB[b]||{n:"New HSK "+b}).n}, bài ${n}`,s:L.s.map((s,k)=>({t:s.p[1]||"Bài khóa "+(k+1),l:s.l.map(l=>({who:l[0],zh:l[1],py:window.pinyinPro?autoPy(l[1]):"",vi:l[2]}))}))})};
})();
