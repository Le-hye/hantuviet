/* ================= Tải dữ liệu theo nhu cầu =================
   Trang mở với số liệu trong d/meta.js (số từ, số bài…); nội dung thật nằm trong các gói d/*.js, chỉ tải khi cần.
   Gói do tools/build-data.js sinh ra từ vocab.js, newhsk.js, ext.js… – sửa dữ liệu ở các file gốc đó rồi chạy lại.
   v<cấp> từ vựng · e<cấp> nghĩa tiếng Anh · b<sách> giáo trình · conv hội thoại · gram ngữ pháp · h6 nghe HSK 6 · hk đề nói HSKK + đáp án · py pinyin · shi mục lục Shadowing · st nét 30 chữ chi tiết */
/* Chỗ giữ sẵn: mảng rỗng đúng độ dài, forEach/reduce tự bỏ qua ô trống nên trang chủ và menu vẫn đếm đúng */
const __hold=o=>Object.fromEntries(Object.keys(o).map(k=>[k,new Array(o[k])]));
const STROKES={},VOCAB=__hold(HTV_META.V),LESSONS=__hold(HTV_META.L),GRAMMAR=__hold(HTV_META.G),CONVS=__hold(HTV_META.C);
const NHC=Object.fromEntries(Object.keys(HTV_META.B).map(b=>[b,HTV_META.B[b].map(([n,s,t,w])=>({n,s:{length:s},t,w:{length:w}}))]));
let CONV=CONVS[1],HSKK=new Array(HTV_META.K),HKA={},LISTEN6=HTV_META.N6.map(n=>({p:{length:n}})),PYX={};

const HTV=(()=>{
  const done={},req={};
  const ALLV=Object.keys(HTV_META.V).map(l=>"v"+l),ALLB=Object.keys(HTV_META.B).map(b=>"b"+b);
  const addEn=l=>VOCAB[l].forEach((w,i)=>{w[7]=done["e"+l][i]});
  function got(n,d){
    const k=n.slice(1);
    if(n==="conv"){Object.assign(CONVS,d);CONV=CONVS[1]}
    else if(n==="gram")Object.assign(GRAMMAR,d);
    else if(n==="h6")LISTEN6=d;
    else if(n==="hk"){HSKK=d.HSKK;HKA=d.HKA}
    else if(n==="py")PYX=d;
    else if(n==="shi")SHI=d;
    else if(n==="st")Object.assign(STROKES,d);
    else if(n[0]==="b")NHC[k]=d;
    else if(n[0]==="v"){VOCAB[k]=d.V;LESSONS[k]=d.L;
      d.V.forEach((w,i)=>{const x=WIDX[w[0]];if(!x||x[0]>+k)WIDX[w[0]]=[+k,i]});
      d.L.forEach((L,j)=>L.w.forEach(i=>{LWI[k+"_"+i]=j+1}));
      Object.keys(d.N).forEach(w=>{NHWL[k+"_"+w]=d.N[w]});
      if(done["e"+k])addEn(k)}
    done[n]=n[0]==="e"?d:true;
    if(n[0]==="e"&&done["v"+k])addEn(k);
  }
  function script(src,key){
    if(!req[key])req[key]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;
      s.onload=ok;s.onerror=()=>{delete req[key];s.remove();no(new Error("load "+src))};document.head.appendChild(s)});
    return req[key]}
  const has=ns=>ns.every(n=>done[n]);
  const need=ns=>Promise.all(ns.filter(n=>!done[n]).map(n=>script(`d/${n}.js?v=${HTV_META.ver[n]}`,n)));
  const strokes=chars=>Promise.all([...new Set(chars.filter(c=>!STROKES[c]).map(c=>(c.codePointAt(0)&255).toString(16).padStart(2,"0")))].map(b=>script(`d/s/${b}.js?v=${HTV_META.sv}`,"s/"+b)));

  /* gói cần cho từng trang (theo phần sau dấu #) */
  function forPage(h){let m;
    if(/^c-\d+$/.test(h))return["st"];
    if(m=h.match(/^tv-(\d)$/))return VOCAB[m[1]]?["v"+m[1]]:[];
    if(m=h.match(/^w-(\d)-\d+$/))return VOCAB[m[1]]?[...ALLV,"e"+m[1],"conv","gram"]:[];
    if(m=h.match(/^lop-(\d)(-\d+)?$/))return VOCAB[m[1]]?[...new Set(m[2]?["v"+m[1],"v3","v4","conv","gram"]:["v"+m[1]])]:[];
    if(/^(hoithoai(-\d)?|ht-[2-9]-\d+)$/.test(h))return["conv"];
    if(/^(giaotrinh|bai-\d+|ht-1-\d+|ht-\d+)$/.test(h))return["v1","conv"];
    if(h==="dochieu")return["v3","conv"];
    if(/^nguphap-\d$/.test(h))return["gram"];
    if(h==="hskk")return["hk"];
    if(/^nghe6(-\d+)?$/.test(h))return["h6"];
    if(m=h.match(/^nhc(?:-(\d+))?(-\d+)?$/)){const b=m[1]?+m[1]:1;return NHC[b]?["b"+b]:[]}
    if(h==="chinhta")return["v4","conv","gram","h6",...ALLB];
    if(h==="shadowing")return["shi"];
    if(/^vd-/.test(h)){const c=store.get("dcustom",[]).find(x=>"vd-"+x.id===h);return c&&c.nosub?[]:ALLV}
    if(/^ct-yt_/.test(h))return[];
    if(/^ct-/.test(h))return[...ALLV,"conv","gram","h6",...ALLB];
    return[]}

  const loading='<div class="card sec" style="margin:24px 0;text-align:center;padding:48px 20px"><p class="muted" style="margin-top:8px">Đang tải nội dung…</p></div>';
  const failed='<div class="card sec" style="margin:24px 0;text-align:center;padding:48px 20px"><p style="margin:8px 0 16px">Chưa tải được nội dung. Hãy kiểm tra mạng rồi thử lại.</p><button class="pill blue" onclick="render()">Thử lại</button></div>';
  /* gọi trong render(): trả về true nếu đủ dữ liệu, ngược lại tải rồi tự vẽ lại */
  function page(h){
    const ns=forPage(h);if(has(ns))return true;
    const here=()=>location.hash.slice(1)===h;
    $("#app").innerHTML=loading;
    need(ns).then(()=>{if(here())render()},()=>{if(here())$("#app").innerHTML=failed});
    return false}

  /* bọc các nút mở nhanh (không qua địa chỉ trang): đợi đủ dữ liệu rồi mới chạy */
  function wrap(name,needs){const f=window[name];
    window[name]=function(...a){const ns=needs(...a);if(has(ns))return f.apply(this,a);
      const t=setTimeout(()=>toast("Đang tải dữ liệu…"),250);
      need(ns).then(()=>{clearTimeout(t);f.apply(this,a)},()=>{clearTimeout(t);toast("Chưa tải được, hãy kiểm tra mạng rồi thử lại")})}}
  function init(){
    wrap("openQuizLv",l=>["v"+l]);wrap("openFlash",l=>["v"+l]);wrap("openQuizWords",()=>["v1","v2"]);
    wrap("startExam",l=>["v"+l,"conv","gram"]);wrap("hskkRandom",()=>["hk"]);wrap("drawSug",()=>["conv","hk"]);
    wrap("openTranslate",()=>ALLV);wrap("openNotes",()=>notes.length?ALLV:[]);wrap("goWord",w=>IDX[w]!=null?[]:ALLV);
    wrap("focusSearch",()=>{if(!has(ALLV))need(ALLV).then(()=>{if($("#pal").classList.contains("on"))showDrop()},()=>{});return[]});
    /* sau khi trang đã hiện: tải dần phần hay dùng, từng gói một, để bấm vào là có ngay */
    const c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||"")))return;
    const idle=window.requestIdleCallback||(f=>setTimeout(f,300));
    const q=["st",...ALLV,"conv","gram"],next=()=>{const n=q.shift();if(n)need([n]).then(()=>idle(next),()=>{})};
    const go1=()=>setTimeout(()=>idle(next),1200);
    if(document.readyState==="complete")go1();else addEventListener("load",go1)}
  return{got,gotS:d=>Object.keys(d).forEach(c=>{if(!STROKES[c])STROKES[c]=d[c]}),has,need,strokes,page,init,forPage,ALLV,ALLB,
    get vocab(){return has(ALLV)}}
})();
