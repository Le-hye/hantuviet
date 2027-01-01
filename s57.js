/* ================= Kho câu ví dụ (~40.000 câu, theo cấp chữ Hán HSK 1–9) ================= */
/* Nguồn: "Learn Chinese with 57000 Sentences (HSK 1 to HSK 9)" – đã lọc câu lỗi/trùng. Tải theo cấp khi cần: s57_<cấp>.js */
const S57={};const S57REQ={};
function needS57(lvs){return Promise.all(lvs.map(l=>{if(S57[l])return Promise.resolve();if(!S57REQ[l])S57REQ[l]=new Promise(r=>{const s=document.createElement("script");s.src=`s57_${l}.js`;s.onload=r;s.onerror=r;document.head.appendChild(s)});return S57REQ[l]}))}
const S57LV=[1,2,3,4,5,6,7],S57N={1:"HSK 1",2:"HSK 2",3:"HSK 3",4:"HSK 4",5:"HSK 5",6:"HSK 6",7:"HSK 7–9"};
function s57Find(w,max,lvs){const out=[];for(const l of (lvs||S57LV)){const a=S57[l]||[];for(const s of a){if(s.includes(w)){out.push([l,s]);if(out.length>=max)return out}}}return out}
function s57Row(l,s,hl){const py=window.pinyinPro?esc(autoPy(s)):"";const z=hl?esc(s).split(esc(hl)).join(`<b style="color:var(--red2)">${esc(hl)}</b>`):esc(s);
  return `<div class="exw" style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px dashed var(--bd)"><span class="pill" style="font-size:11px;padding:2px 8px">${S57N[l]}</span><div style="flex:1"><div class="hz" style="font-size:18px">${z}</div><div style="color:var(--cyan);font-size:13px">${py}</div></div>
   <button class="bsp" onclick="speak('${esc(s)}')">${ICO_SP}</button><button class="bsp" title="Dịch sang tiếng Việt" onclick="window.open('https://translate.google.com/?sl=zh-CN&tl=vi&text='+encodeURIComponent('${esc(s)}'),'_blank')">${UI("globe")}</button></div>`}
let KC={q:"",lv:0,page:0};
function renderKhoCau(q){if(q!=null)KC.q=decodeURIComponent(q);
  $("#app").innerHTML=`<div class="hhead"><div><h1>Kho câu ví dụ</h1><p>Khoảng 40.000 câu tiếng Trung xếp theo cấp chữ Hán HSK 1–9 · gõ một từ để xem nó được dùng trong câu thế nào, nghe đọc, xem pinyin</p>
   <p class="muted" style="font-size:12px">Nguồn: “Learn Chinese with 57000 Sentences (HSK 1–9)” – đã lọc bỏ câu lỗi, câu trùng. Câu không kèm bản dịch; bấm nút quả địa cầu để xem nghĩa.</p></div></div>
  <section class="card sec"><div class="ctl"><input id="kcq" class="dkin hz" style="flex:1;min-width:200px;font-size:18px;padding:9px 12px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--tx)" placeholder="Nhập từ tiếng Trung, ví dụ: 已经、因为、把…" value="${esc(KC.q)}" onkeydown="if(event.key==='Enter')kcGo()">
   <button class="gbtn" onclick="kcGo()">Tìm câu</button><button class="pill" onclick="kcRandom()">Câu ngẫu nhiên</button></div>
   <div class="ctl" style="margin-top:8px">${[0,...S57LV].map(l=>`<button class="pill ${KC.lv===l?"blue":""}" onclick="KC.lv=${l};kcGo()">${l?S57N[l]:"Tất cả cấp"}</button>`).join("")}</div>
   <div id="kcRes" style="margin-top:10px"><p class="muted">Nhập một từ rồi bấm “Tìm câu”, hoặc bấm “Câu ngẫu nhiên” để luyện đọc.</p></div></section><div style="height:24px"></div>`;
  document.title="Kho câu ví dụ – Hán Tự Việt";if(KC.q)kcGo()}
function kcGo(){const q=($("#kcq").value||"").trim();KC.q=q;const box=$("#kcRes");if(!q){kcRandom();return}
  box.innerHTML=`<p class="muted">Đang tải kho câu…</p>`;const lvs=KC.lv?[KC.lv]:S57LV;
  Promise.all([needS57(lvs),needPinyin()]).then(()=>{const r=s57Find(q,60,lvs);
   box.innerHTML=r.length?`<p class="muted">Tìm thấy ${r.length>=60?"hơn 60":r.length} câu có “<b class="hz">${esc(q)}</b>”${r.length>=60?" (hiện 60 câu đầu, chọn cấp để lọc)":""}.</p>${r.map(x=>s57Row(x[0],x[1],q)).join("")}`:`<p>Không tìm thấy câu nào có “${esc(q)}”. Hãy thử từ ngắn hơn hoặc chọn “Tất cả cấp”.</p>`})}
function kcRandom(){const lvs=KC.lv?[KC.lv]:[1,2,3];const box=$("#kcRes");box.innerHTML=`<p class="muted">Đang tải…</p>`;
  Promise.all([needS57(lvs),needPinyin()]).then(()=>{const all=lvs.flatMap(l=>(S57[l]||[]).map(s=>[l,s]));const pick=[];for(let i=0;i<10&&all.length;i++)pick.push(all[Math.floor(Math.random()*all.length)]);
   box.innerHTML=`<p class="muted">10 câu ngẫu nhiên ${KC.lv?S57N[KC.lv]:"HSK 1–3"} – đọc to theo máy rồi bấm “Câu ngẫu nhiên” để đổi câu.</p>${pick.map(x=>s57Row(x[0],x[1])).join("")}`})}
/* gắn "Thêm câu ví dụ" vào trang từ vựng */
(function(){if(typeof renderWord!=="function")return;const _rw=renderWord;
  renderWord=function(lv,i){_rw.apply(this,arguments);try{const w=VOCAB[lv][i][0];const app=$("#app");if(!app||!w)return;
   const sec=document.createElement("section");sec.className="card sec";sec.style.marginBottom="24px";
   sec.innerHTML=`<h3>Thêm câu ví dụ từ kho 40.000 câu<span class="r"><button class="tg" onclick="go('khocau-'+encodeURIComponent('${esc(w)}'))">Xem tất cả →</button></span></h3><div id="s57w"><p class="muted">Đang tìm câu có “${esc(w)}”…</p></div>`;
   app.appendChild(sec);const lvs=S57LV.filter(l=>l<=Math.min(7,(+lv)+1));
   Promise.all([needS57(lvs),needPinyin()]).then(()=>{const b=$("#s57w");if(!b)return;const r=s57Find(w,60,lvs).sort((p,q)=>Math.abs(p[1].length-14)-Math.abs(q[1].length-14)).slice(0,8);b.innerHTML=r.length?r.map(x=>s57Row(x[0],x[1],w)).join(""):`<p class="muted">Chưa có câu ví dụ cho từ này.</p>`})}catch(e){}}})();
