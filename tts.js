/* ===== Giọng đọc cố định cho toàn trang: NAM = 云扬 (Yunyang), NỮ = 晓晓 (Xiaoxiao), tốc độ -8% =====
   - Câu/từ đã có file ghi sẵn (audio/<hash>.mp3, danh sách trong audx.js) → phát file, mọi máy nghe giống nhau.
   - Không có ở đó thì tìm trong kho Sổ tay (sotay-audio/, cùng hai giọng; audx.js do tools/build-audio.js sinh ra từ audm.js).
   - Câu chưa có file → dùng giọng của trình duyệt, ưu tiên đúng 云扬 / 晓晓 (Edge, Windows có sẵn), tránh 云希. */
(function(){
const fnv=s=>{let x=0x811c9dc5;for(const b of new TextEncoder().encode(s)){x^=b;x=Math.imul(x,0x01000193)>>>0}return("0000000"+x.toString(16)).slice(-8)};
const cyrb=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^a>>>16,2246822507);a^=Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507);b^=Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
/* kho Sổ tay đọc nhanh dần theo cấp HSK 1→7; chia lại để mọi file nghe ra cùng tốc độ -8% */
const LVR=[0,.95,.98,1.01,1.04,1.07,1.10,1.13];
const FILES={L:new Map(),M:new Map()};let ready=false;
function load(){if(ready||!window.AUDX)return;ready=true;
  for(const g in AUDX){const v=g[0],lv=+g[1],F=FILES[v],O=g[2]&&FILES[v==="L"?"M":"L"];
    for(let i=0,s=AUDX[g];i<s.length;i+=8){const k=s.slice(i,i+8);F.set(k,lv);if(O)O.set(k,-1)}}
  delete window.AUDX}
/* tìm ghi âm của đúng câu này; want: "M" / "L" / bỏ trống = giọng nào cũng được, ưu tiên file chính */
function recOf(t,want){load();t=(t||"").trim();const k=fnv(t);
  const a=(want?[want]:["L","M"]).map(v=>[v,FILES[v].get(k)]).filter(x=>x[1]!==undefined);
  if(!a.length)return null;
  const [v,lv]=a.find(x=>x[1]===0)||a.find(x=>x[1]>0)||a[0];
  if(lv<=0)return{src:"audio/"+(lv?fnv(v+"|"+t):k)+".mp3",v,r:1};
  const c=cyrb(v+"|"+t);return{src:`sotay-audio/${c.slice(0,2)}/${c}.mp3`,v,r:.92/LVR[lv]}}
/* câu dài ghép từ nhiều từ/câu đã ghi sẵn ("一，二，三", các ví dụ nối nhau) → danh sách đoạn để phát lần lượt; thiếu một đoạn là null */
function parts(text,want){
  const a=(text||"").match(/[^，。！？；、]+[，。！？；、”’）]*/g)||[];if(a.length<2)return null;
  const out=[];
  for(let i=0;i<a.length;){let hit=0;
    for(let j=Math.min(a.length,i+12);j>i&&!hit;j--){const s=a.slice(i,j).join("").trim();
      for(const x of[s,s.replace(/([。！？])。+$/,"$1"),s.replace(/[，。；、]+$/,"")])if(recOf(x,want)){out.push(x);hit=j;break}}
    if(!hit)return null;i=hit}
  return out}
let cur=null,run=0;/* run: tăng mỗi lần dừng, để hẹn giờ của lượt cũ không phát tiếp */
function stopAll(){run++;try{speechSynthesis.cancel()}catch(e){}try{if(cur){cur.onended=null;cur.pause()}}catch(e){}cur=null}
function pickVoice(male){
  const all=(()=>{try{return speechSynthesis.getVoices()}catch(e){return[]}})().filter(v=>/zh|cmn/i.test(v.lang));
  const cn=all.filter(v=>/CN|cmn|Hans/i.test(v.lang));const pool=cn.length?cn:all;if(!pool.length)return null;
  const find=re=>pool.find(v=>re.test(v.name));
  if(male)return find(/yunyang|云扬/i)||find(/kangkang|康康|yunjian|云健/i)||pool.find(v=>/male|男/i.test(v.name)&&!/female|yunxi|云希/i.test(v.name))||null;
  return find(/xiaoxiao|晓晓/i)||find(/xiaoyi|晓伊|huihui|慧慧|yaoyao|tingting|ting-ting|li-mu/i)||pool.find(v=>/female|女/i.test(v.name))||pool[0];
}
window.pickVoice=pickVoice;
function tts(text,male,slow,onend){
  try{const u=new SpeechSynthesisUtterance(text);u.lang="zh-CN";const v=pickVoice(male);
    if(v){u.voice=v;u.rate=slow?0.6:0.92;u.pitch=1}else{u.rate=slow?0.55:0.85;u.pitch=male?0.75:1.15}
    if(onend)u.onend=onend;speechSynthesis.speak(u)}catch(e){onend&&onend()}
}
function play(text,opt,onend){
  opt=opt||{};const want=opt.male?"M":opt.female?"L":"",r=recOf(text,want);
  if(!r){const ps=parts(text,want);if(!ps)return tts(text,!!opt.male,opt.slow,onend);
    const me=run;const nx=()=>{if(me!==run)return;ps.length?play(ps.shift(),opt,()=>setTimeout(nx,300)):onend&&onend()};return nx()}
  const a=new Audio(r.src);a.playbackRate=r.r*(opt.slow?0.72:1);try{a.preservesPitch=true}catch(e){}
  let done=false;const bad=()=>{if(done||cur!==a)return;done=true;tts(text,r.v==="M",opt.slow,onend)};
  a.onended=()=>{if(done)return;done=true;onend&&onend()};a.onerror=bad;
  a.txt=text;cur=a;a.play().catch(bad);
}
window.speakTo=play;
window.saying=()=>cur;
/* các file ghi âm sẽ phát cho câu này (để vẽ sóng âm giọng mẫu) */
window.recSrc=t=>{const r=recOf(t);if(r)return[r.src];const p=parts(t,"");return p?p.map(x=>recOf(x).src):[]};
/* chọn giọng nam/nữ cho một lời thoại; thiếu đúng giọng thì dùng ghi âm giọng kia */
window.voiceOpt=(t,m)=>({male:m&&!!(recOf(t,"M")||!recOf(t)),female:!m&&!!recOf(t,"L")});
window.hasRec=t=>!!recOf(t);
window.speak=function(text,opt){stopAll();play(text,opt||{})};
window.playLines=function(lines){stopAll();const me=run;playQ=lines.slice();step();
  function step(){if(me!==run)return;document.querySelectorAll(".play").forEach(b=>b.classList.remove("play"));const it=playQ.shift();if(!it)return;
    const el=document.getElementById(it.id);if(el){el.classList.add("play");el.scrollIntoView({block:"center",behavior:"smooth"})}
    play(it.t,voiceOpt(it.t,it.m),()=>setTimeout(step,350))}};
window.dPlayAll=function(){stopAll();const me=run;const ss=DX.x.sent.map(s=>s.zh);let i=0;const nx=()=>{if(me===run&&i<ss.length)play(ss[i++],{},()=>setTimeout(nx,500))};nx()};
window.addEventListener("hashchange",stopAll);
window.stopSpeak=stopAll;
})();
