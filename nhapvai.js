/* ===== Nhập vai: máy đọc lời người kia, đến lượt mình thì micro tự mở để ghi âm, cuối đoạn nghe lại cả hai giọng =====
   openRole (Hội thoại HSK, v3.js) và nhRole (New HSK, sách thương mại, nhc.js) chỉ gom lời thoại rồi gọi rpOpen.
   Ghi âm chỉ nằm trong bộ nhớ của trang, đóng bảng là xóa; không gửi đi đâu. */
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
.rp-f{border-top:1px solid var(--line);padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:var(--card);display:grid;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);align-items:center;gap:10px;min-height:118px}.rp-f>:first-child{justify-self:start}.rp-f>:last-child{justify-self:end}.rp-f .s{white-space:nowrap}.rp-f .s{height:42px;padding:0 14px;border-radius:11px;border:1px solid var(--line2);font-weight:600;font-size:14px}
.rp-c{text-align:center;font-size:13.5px;color:var(--tx2)}.rp-m{--v:0;display:grid;place-items:center;width:62px;height:62px;border-radius:50%;margin:0 auto 7px;background:#c4202f;color:#fff;box-shadow:0 0 0 calc(var(--v)*15px) rgba(196,32,47,.28);transition:box-shadow .09s linear}.rp-m .ui{width:26px;height:26px}
.rp-eq{display:flex;gap:5px;justify-content:center;align-items:center;height:62px;margin-bottom:7px}.rp-eq i{width:5px;height:34px;border-radius:3px;background:var(--vang);animation:rpq .8s ease-in-out infinite alternate}.rp-eq i:nth-child(2n){animation-delay:-.35s}.rp-eq i:nth-child(3n){animation-delay:-.6s}@keyframes rpq{from{transform:scaleY(.2)}}
[data-theme=light] .rp-eq i{background:var(--rk)}.rp-f.end{display:flex;flex-wrap:wrap;justify-content:center;min-height:0}.rp-f.end .g{flex:1 1 100%;height:50px;border-radius:13px;background:var(--vang);color:#4a1208;font-weight:700;font-size:16px}.rp-f.end .s{flex:1 1 auto}
@media (max-width:560px){#mask:has(.rp){padding:0}#modal.rp:not(.pick){height:100vh;height:100dvh;max-height:none;border-radius:0}.rp-h{padding:14px 56px 13px 16px}.rp-b{padding:16px 14px}.rp-l{max-width:96%}.rp-fc svg{width:88px}.rp-f{padding-left:12px;padding-right:12px}.rp-f .s{padding:0 11px}}
@media (prefers-reduced-motion:reduce){.rp-eq i{animation:none}.rp-fc button{transition:none}}
</style>`);

let R=null;/* lượt nhập vai đang mở */
const box=()=>$("#modal"),man=(w,s)=>stMan(bcName(w),s),male=w=>!stF(bcName(w));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const SIL=2000,MAX=30000;/* im lặng 2 giây sau khi đã nói thì coi là nói xong; mỗi câu tối đa 30 giây */

/* ---------- chọn đoạn và vai ---------- */
/* o: {t: tên bài, s:[{t: tên đoạn, l:[{who,zh,py,vi}]}]} */
window.rpOpen=function(o,k){kill();/* bài ngắn mà các đoạn cùng người nói thì diễn luôn cả bài */
  const who=s=>[...new Set(s.l.map(l=>l.who))].sort().join(),all=o.s.length>1&&o.s.every(s=>who(s)===who(o.s[0]))&&o.s.reduce((a,s)=>a+s.l.length,0)<=12;
  R={o,k:k!=null?k:all?-1:0,run:0,rec:{},i:0,st:"pick"};pick()};
const lines=()=>R.k<0?R.o.s.flatMap(s=>s.l):R.o.s[R.k].l;
/* người kể chuyện (叙) do máy đọc, trừ khi cả đoạn chỉ có lời kể */
const roles=()=>{const a=[...new Set(lines().map(l=>l.who))],b=a.filter(x=>x!=="叙");return b.length?b:a};
function frame(pk){const m=box();openModal("");m.classList.add("rp");m.classList.toggle("pick",!!pk);m.classList.remove("wide")}
function pick(){halt();R.st="pick";R.rec={};frame(1);const hint=store.get("rphint",false),rs=roles();
  box().insertAdjacentHTML("beforeend",`<div class="rp-h"><h3>Nhập vai: ${esc(R.o.t)}</h3><p>Máy đọc lời người kia, đến lượt bạn thì micro tự mở.</p></div><div class="rp-b">
  ${R.o.s.length>1?`<h4>Đoạn hội thoại</h4><div class="rp-sc">${[-1,...R.o.s.keys()].map(k=>`<button class="${k===R.k?"on":""}" onclick="rp.scene(${k})"><span>${k<0?"Cả bài":`${k+1}. ${esc(R.o.s[k].t)}`}</span></button>`).join("")}</div>`:""}
  <h4>Bạn muốn đóng vai ai?</h4><div class="rp-fc">${rs.map((w,i)=>`<button onclick="rp.start(${i})">${man(w,i%2)}<b class="hz">${esc(w==="叙"?"Người kể":w)}<small>${lines().filter(l=>l.who===w).length} câu</small></b></button>`).join("")}</div>
  <label class="rp-opt"><input type="checkbox" ${hint?"checked":""} onchange="store.set('rphint',this.checked)"><span>Hiện sẵn chữ Hán và pinyin câu của tôi. Nếu không chọn, bạn chỉ thấy nghĩa tiếng Việt và tự nhớ câu để nói.</span></label></div>`)}

/* ---------- micro ---------- */
async function mic(){if(R.stream)return;const me=R,A=window.AudioContext||window.webkitAudioContext;
  try{if(A&&!me.ctx){me.ctx=new A();me.ctx.resume().catch(()=>{})}}catch(e){}
  if(!navigator.mediaDevices||!window.MediaRecorder){me.nomic="Trình duyệt này không ghi âm được";return}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    if(R!==me){s.getTracks().forEach(t=>t.stop());return}
    me.stream=s;me.nomic="";
    if(me.ctx){me.an=me.ctx.createAnalyser();me.an.fftSize=1024;me.ctx.createMediaStreamSource(s).connect(me.an)}}
  catch(e){me.nomic=e&&e.name==="NotFoundError"?"Máy này không có micro":"Micro đang bị chặn"}}
const micOff=()=>{if(!R)return;if(R.stream)R.stream.getTracks().forEach(t=>t.stop());R.stream=R.an=null};
/* dừng mọi thứ của bước đang chạy; bước cũ thấy run đổi thì tự thôi */
function halt(){if(!R)return;R.run++;clearInterval(R.tm);stopSpeak();if(R.aud){R.aud.pause();R.aud=null}
  if(R.mr){const m=R.mr;R.mr=null;m.onstop=null;try{m.stop()}catch(e){}}}
function kill(){if(!R)return;halt();micOff();const o=R;R=null;try{o.ctx&&o.ctx.close()}catch(e){}Object.values(o.rec).forEach(u=>URL.revokeObjectURL(u));box().classList.remove("rp","pick")}

/* ---------- phát giọng ---------- */
/* giọng mẫu; onend của giọng trình duyệt có khi không báo, nên im 3 giây thì tự đi tiếp */
function sayIt(l){const me=R,run=R.run;return new Promise(res=>{let idle=0,end=false;const fin=()=>{if(end)return;end=true;clearInterval(t);res()};
  const t=setInterval(()=>{if(R!==me||me.run!==run)return fin();const a=saying();idle=a&&!a.paused&&!a.ended&&!a.error||window.speechSynthesis&&speechSynthesis.speaking?0:idle+1;if(idle>=6)fin()},500);
  stopSpeak();speakTo(l.zh,voiceOpt(l.zh,male(l.who)),fin)})}
function myIt(i){const me=R,run=R.run;return new Promise(res=>{const a=new Audio(R.rec[i]);R.aud=a;const t=setInterval(()=>{if(R!==me||me.run!==run)fin()},200),fin=()=>{clearInterval(t);res()};a.onended=a.onerror=fin;a.play().catch(fin)})}

/* ---------- diễn ---------- */
async function start(i){const me=R;me.role=roles()[i];me.rec={};me.i=0;me.paid=me.seen=me.one=false;await mic();if(R!==me)return;if(me.nomic)toast(me.nomic+". Bạn vẫn tập nói được, nhưng không nghe lại được.");step()}
function draw(){const L=lines(),end=R.st==="end"||R.st==="play",b=box().querySelector(".rp-b"),top=b&&b.scrollTop,cur=R.i,hint=store.get("rphint",false)||R.peek,rs=roles(),n=L.filter(l=>l.who===R.role).length;
  frame();const side=w=>Math.max(0,rs.indexOf(w))%2;
  const line=(l,i)=>{const me=l.who===R.role,now=i===cur&&R.st!=="end",ask=me&&i===cur&&R.st==="rec";
    return `<div class="rp-l ${me?"me":""} ${now?"cur":""}" id="rp-${i}"><div class="f"><span>${man(l.who,side(l.who))}</span><b class="hz">${esc(l.who==="叙"?"Kể":me?"Bạn":l.who)}</b></div><div class="rp-t">${ask&&!hint?`<div class="ask">${esc(l.vi)||"Đến lượt bạn nói"}</div><small>Hãy nói câu này bằng tiếng Trung</small>`:`<div class="hz">${esc(l.zh)}</div>${l.py?`<div class="py">${esc(l.py)}</div>`:""}<div class="vi">${esc(l.vi)}</div>`}
    ${me&&R.st==="end"?`<div class="rp-a">${R.rec[i]?`<button onclick="rp.mine(${i})">Giọng của bạn</button>`:""}<button onclick="rp.model(${i})">Giọng mẫu</button>${R.nomic?"":`<button onclick="rp.again(${i})">${R.rec[i]?"Ghi lại":"Ghi âm"}</button>`}${!R.rec[i]&&!R.nomic?`<span class="nr">Chưa có giọng bạn</span>`:""}</div>`:""}</div></div>`};
  const who=L[cur],eq='<div class="rp-eq">'+"<i></i>".repeat(7)+"</div>",got=Object.keys(R.rec).length;
  const foot=R.st==="say"?`<div class="rp-f"><button class="s" onclick="rp.pick()">Đổi vai</button><div class="rp-c">${eq}${who.who==="叙"?"Lời kể":`<span class="hz">${esc(who.who)}</span> đang nói`}</div><button class="s" onclick="rp.skip()">Bỏ qua</button></div>`
   :R.st==="rec"?`<div class="rp-f"><button class="s" onclick="rp.redo()">Nói lại</button><div class="rp-c"><button class="rp-m" id="rpm" onclick="rp.ok()" aria-label="Nói xong">${UI(R.nomic?"play":"stop")}</button><span id="rps">${R.nomic?"Nói xong thì bấm nút":"Đang ghi âm, nói xong thì bấm"}</span></div>${hint?"<span></span>":`<button class="s" onclick="rp.peek()">Xem câu</button>`}</div>`
   :R.st==="save"?`<div class="rp-f"><span></span><div class="rp-c">Đang lưu giọng của bạn</div><span></span></div>`
   :R.st==="play"?`<div class="rp-f"><span></span><div class="rp-c">${eq}Đang phát lại</div><button class="s" onclick="rp.stop()">Dừng</button></div>`
   :`<div class="rp-f end">${got?`<button class="g" onclick="rp.all()">Nghe lại cả đoạn</button>`:""}<button class="s" onclick="rp.retry()">Diễn lại</button><button class="s" onclick="rp.pick()">Đổi vai</button>${R.k>=0&&R.k<R.o.s.length-1?`<button class="s" onclick="rp.next()">Đoạn tiếp</button>`:""}</div>`;
  box().insertAdjacentHTML("beforeend",`<div class="rp-h"><h3>${R.st==="end"?"Xong rồi, nghe lại nhé":`Bạn đóng vai <span class="hz">${esc(R.role==="叙"?"người kể":R.role)}</span>`}</h3><p>${R.st==="end"?(R.nomic?`${esc(R.nomic)} nên không có bản ghi để nghe lại.`:`Đã ghi âm ${got} trên ${n} câu của bạn. Đóng bảng này là bản ghi sẽ bị xóa.`):esc(R.o.t)}</p><div class="rp-pg">${L.map((l,i)=>`<i class="${l.who===R.role?"me":""} ${i<cur||R.st==="end"?"on":""}"></i>`).join("")}</div></div><div class="rp-b" aria-live="polite">${L.slice(0,end||R.one?L.length:cur+1).map(line).join("")}</div>${foot}`);
  const nb=box().querySelector(".rp-b");if(R.st==="end"&&!R.seen){R.seen=true;const m=nb.querySelector(".me");if(m)nb.scrollTop=m.offsetTop-nb.offsetTop-90}else if(top!=null)nb.scrollTop=top;
  const el=R.st!=="end"&&$("#rp-"+cur);if(el)nb.scrollTo({top:el.offsetTop-nb.offsetTop-nb.clientHeight/2+el.offsetHeight/2,behavior:"smooth"})}
async function step(){halt();const me=R,run=me.run,L=lines(),l=L[me.i];me.peek=false;
  if(!l)return finish();
  if(l.who===me.role)return turn();
  me.st="say";draw();await sayIt(l);if(R!==me||me.run!==run)return;await wait(350);if(R!==me||me.run!==run)return;me.i++;step()}
/* lượt của người học */
function turn(){halt();const me=R,run=me.run;me.st="rec";draw();if(me.nomic)return;
  const ch=[];let mr;try{mr=new MediaRecorder(me.stream);mr.start()}catch(e){me.nomic="Không ghi âm được";draw();return}
  me.mr=mr;mr.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
  mr.onstop=async()=>{if(R!==me||me.run!==run)return;me.st="save";draw();const u=await trim(new Blob(ch,{type:mr.mimeType}));if(R!==me||me.run!==run){if(u)URL.revokeObjectURL(u);return}
    if(!u){toast("Chưa nghe thấy giọng bạn, hãy nói lại nhé");me.mute=(me.mute||0)+1;if(me.mute<2)return turn();me.mute=0}
    else{me.mute=0;if(me.rec[me.i])URL.revokeObjectURL(me.rec[me.i]);me.rec[me.i]=u}
    after()};
  /* vòng đỏ quanh micro theo độ to; nói xong mà im 2 giây thì tự dừng */
  const t0=Date.now(),buf=new Float32Array(1024);let floor=.01,loud=0,last=0;
  me.tm=setInterval(()=>{const now=Date.now();if(now-t0>MAX)return stopRec();if(!me.an||me.ctx.state!=="running")return;
    me.an.getFloatTimeDomainData(buf);let s=0;for(const x of buf)s+=x*x;const v=Math.sqrt(s/buf.length),on=v>Math.max(.015,floor*3);
    if(!on)floor=floor*.95+v*.05;const m=$("#rpm");if(m)m.style.setProperty("--v",Math.min(1,v*7).toFixed(2));
    if(on){loud++;last=now}if(loud>=4&&now-last>SIL)stopRec()},60)}
function stopRec(){clearInterval(R.tm);const m=R.mr;R.mr=null;if(m&&m.state!=="inactive")m.stop()}
async function after(){const me=R,run=me.run;if(me.one){me.one=false;me.st="end";return draw()}
  me.i++;me.peek=false;step()}
function finish(){micOff();R.st="end";if(!R.paid){R.paid=true;const n=Object.keys(R.rec).length;if(n)addPts(n*2)}draw()}
/* cắt khoảng lặng đầu cuối, chỉnh độ to cho đều với giọng máy, trả về địa chỉ file WAV; không có tiếng thì null */
async function trim(b){if(!b.size)return null;let d;try{d=await R.ctx.decodeAudioData(await b.arrayBuffer())}catch(e){return URL.createObjectURL(b)}
  const x=d.getChannelData(0),sr=d.sampleRate,w=Math.round(sr*.03),e=[];let pk=0;
  for(let i=0;i+w<=x.length;i+=w){let s=0;for(let j=i;j<i+w;j++){s+=x[j]*x[j];pk=Math.max(pk,Math.abs(x[j]))}e.push(Math.sqrt(s/w))}
  const low=[...e].sort((p,q)=>p-q)[Math.floor(e.length*.1)]||0,th=Math.max(.008,Math.min(low*2.5,pk*.25)),on=e.map(v=>v>th);
  if(on.filter(Boolean).length<5)return null;
  const a=Math.max(0,(on.indexOf(true)-8)*w),z=Math.min(x.length,(on.lastIndexOf(true)+12)*w),n=z-a,g=Math.min(6,.85/pk),v=new DataView(new ArrayBuffer(44+n*2));
  const S=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));S(0,"RIFF");v.setUint32(4,36+n*2,true);S(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);S(36,"data");v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,x[a+i]*g))*32767,true);
  return URL.createObjectURL(new Blob([v],{type:"audio/wav"}))}

/* ---------- nút bấm ---------- */
const one=async f=>{halt();const me=R,run=me.run;await f();if(R===me&&me.run===run)stopSpeak()};
window.rp={start,pick,scene:k=>{R.k=k;pick()},
  next(){R.k++;pick()},
  skip(){halt();R.i++;step()},
  peek(){R.peek=true;const l=lines()[R.i],t=$("#rp-"+R.i+" .rp-t");t.innerHTML=`<div class="hz">${esc(l.zh)}</div><div class="py">${esc(l.py||"")}</div><div class="vi">${esc(l.vi)}</div>`;const b=box().querySelector(".rp-f>:last-child");if(b)b.style.visibility="hidden"},
  redo(){turn()},
  ok(){R.nomic?after():stopRec()},
  mine:i=>one(()=>myIt(i)),model:i=>one(()=>sayIt(lines()[i])),
  async again(i){halt();const me=R;await mic();if(R!==me)return;if(me.nomic){toast(me.nomic);return}me.i=i;me.one=true;me.peek=false;turn()},
  async retry(){halt();R.seen=false;R.rec={};R.i=0;R.one=false;const me=R;await mic();if(R===me)step()},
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
