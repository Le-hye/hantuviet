/* ===== Giọng đọc cố định cho toàn trang: NAM = 云扬 (Yunyang), NỮ = 晓晓 (Xiaoxiao), tốc độ -8% =====
   - Câu/từ đã có file ghi sẵn (audio/<hash>.mp3, danh sách trong audm.js) → phát file, mọi máy nghe giống nhau.
   - Câu chưa có file → dùng giọng của trình duyệt, ưu tiên đúng 云扬 / 晓晓 (Edge, Windows có sẵn), tránh 云希. */
(function(){
const AUDM=window.AUDM||{};
const fnv=s=>{let x=0x811c9dc5;for(const b of new TextEncoder().encode(s)){x^=b;x=Math.imul(x,0x01000193)>>>0}return("0000000"+x.toString(16)).slice(-8)};
const recOf=t=>{t=(t||"").trim();const k=fnv(t);return AUDM[k]?{k,v:AUDM[k]}:null};
let cur=null;
function stopAll(){try{speechSynthesis.cancel()}catch(e){}try{if(cur){cur.onended=null;cur.pause()}}catch(e){}cur=null}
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
  opt=opt||{};const r=recOf(text);
  if(r&&!(opt.male&&r.v==="L")&&!(opt.female&&r.v==="M")){
    const a=new Audio("audio/"+r.k+".mp3");a.playbackRate=opt.slow?0.72:1;try{a.preservesPitch=true}catch(e){}
    let done=false;const fin=()=>{if(done)return;done=true;onend&&onend()};
    a.onended=fin;a.onerror=()=>{if(!done){done=true;tts(text,r.v==="M",opt.slow,onend)}};
    cur=a;a.play().catch(()=>{if(!done){done=true;tts(text,r.v==="M",opt.slow,onend)}});return}
  tts(text,!!opt.male,opt.slow,onend);
}
window.speakTo=play;
window.hasRec=t=>!!recOf(t);
window.speak=function(text,opt){stopAll();play(text,opt||{})};
window.playLines=function(lines){stopAll();playQ=lines.slice();step();
  function step(){document.querySelectorAll(".play").forEach(b=>b.classList.remove("play"));const it=playQ.shift();if(!it)return;
    const el=document.getElementById(it.id);if(el){el.classList.add("play");el.scrollIntoView({block:"center",behavior:"smooth"})}
    play(it.t,{male:!recOf(it.t)&&it.m},()=>setTimeout(step,350))}};
window.dPlayAll=function(){stopAll();const ss=DX.x.sent.map(s=>s.zh);let i=0;const nx=()=>{if(i<ss.length)play(ss[i++],{},()=>setTimeout(nx,500))};nx()};
window.addEventListener("hashchange",stopAll);
window.stopSpeak=stopAll;
})();
