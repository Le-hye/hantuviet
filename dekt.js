/* ================= Đề kiểm tra ôn tập (dạng đề giấy 7 phần, làm online) ================= */
const dkAll=s=>[...document.querySelectorAll(s)];
/* Dữ liệu: dekt.data.js (DEKT). Trang: #dekt-<id> */
let DK=null;
(function(){const st=document.createElement("style");st.textContent=`
.dkp{border:1px solid var(--bd);border-radius:14px;padding:14px;margin:12px 0;background:var(--card2)}
.dkp h3{margin:0 0 6px}.dkq{padding:10px 0;border-top:1px dashed var(--bd)}.dkq:first-of-type{border-top:0}
.dkq .z{font-size:19px}.dkq .y{color:var(--cyan);font-size:13px}
.dkop{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.dkop label{display:flex;gap:6px;align-items:center;border:1px solid rgba(127,127,160,.4);border-radius:10px;padding:6px 12px;cursor:pointer;background:rgba(127,127,160,.08)}
.dkop label.ok{background:#16a34a22;border-color:#16a34a}.dkop label.no{background:#dc262622;border-color:#dc2626}
.dkex{display:none;margin-top:6px;font-size:14px;background:rgba(43,159,217,.08);border-left:3px solid var(--cyan);padding:6px 10px;border-radius:6px}
.dkshow .dkex{display:block}
.dktiles{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.dktiles button{font-size:18px;padding:6px 12px;border-radius:9px;border:1px solid var(--bd);background:var(--card);color:var(--tx);cursor:pointer}
.dktiles button.used{opacity:.25;pointer-events:none}.dkans{min-height:40px;border:2px dashed var(--bd);border-radius:10px;padding:6px 10px;font-size:19px;display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.dkans span{background:var(--red2);color:#fff;border-radius:7px;padding:2px 8px;cursor:pointer}
.dkin{width:100%;font-size:18px;padding:8px 10px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--tx);box-sizing:border-box}
textarea.dkin{min-height:90px;font-family:inherit}
.dkbar{position:sticky;top:var(--hdh,108px);z-index:6;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--bg);padding:8px 0}
.dktm{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}
.dkres{font-size:15px}.dkres b{font-size:22px}
@media print{.dkbar,.crumb,header,#row2,.noprint{display:none!important}.dkex{display:block}}
`;document.head.appendChild(st)})();
function dkHubCards(){if(typeof DEKT==="undefined")return "";return Object.entries(DEKT).map(([k,d])=>{const b=store.get("dekt_"+k,null);
  return `<div class="card lc"><span class="ln" style="background:#e8505b">Đề giấy</span><h3 style="margin:8px 0">${esc(d.title)}</h3><small class="muted">${d.time} phút · 7 phần · 100 điểm</small>
  <div class="m">Trắc nghiệm · Đọc hiểu · Sắp xếp câu · Sửa câu sai · Tự luận · Dịch Trung→Việt · Dịch Việt→Trung — có đáp án & giải thích từng câu</div>
  ${b?`<div class="muted">Lần gần nhất: <b>${b.s}/${b.n}</b> điểm phần tự chấm</div>`:""}<div class="ctl"><button class="pill blue" onclick="go('dekt-${k}')">▶ Làm đề</button></div></div>`}).join("")}
function renderDekt(id){const d=(typeof DEKT!=="undefined")&&DEKT[id];if(!d){go("luyenthi");return}
  clearInterval(DK&&DK.tm);DK={id,d,t0:0,tm:null,done:false,iii:d.IIIw.map(()=>[])};
  const py=t=>window.pinyinPro?esc(autoPy(t)):"";const sp=t=>`<button class="bsp" onclick="speak('${esc(t)}')">${ICO_SP}</button>`;
  $("#app").innerHTML=`<div class="crumb"><button class="pill" onclick="go('luyenthi')">← Luyện thi</button><div class="path"><a onclick="go('home')">🏠 Trang chủ</a>›<a onclick="go('luyenthi')">Luyện thi</a>›<b>${esc(d.title)}</b></div></div>
  <section class="card sec"><h1 style="margin:0">📄 ${esc(d.title)}</h1><p class="muted">Thời gian làm bài: ${d.time} phút · Tổng điểm: 100. Phần I–IV máy chấm tự động (62 điểm); phần V–VII có đáp án mẫu để bạn tự đối chiếu.</p>
   <table class="tbl" style="width:100%;border-collapse:collapse;font-size:14px"><tr><th align=left>Phần</th><th align=left>Nội dung</th><th>Số lượng</th><th>Điểm</th></tr>
   ${[["I","Trắc nghiệm từ vựng – ngữ pháp","20 câu",20],["II","Đọc hiểu","12 câu",18],["III","Sắp xếp câu","8 câu",12],["IV","Sửa câu sai","8 câu",12],["V","Tự luận","6 câu + 1 đoạn",16],["VI","Dịch Trung → Việt","2 đoạn",10],["VII","Dịch Việt → Trung","2 đoạn",12]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td align=center>${r[2]}</td><td align=center>${r[3]}</td></tr>`).join("")}</table>
   <p class="muted" style="font-size:12px">Nguồn: ${esc(d.src||"")}</p></section>
  <div class="dkbar"><button class="gbtn" id="dkStart" onclick="dkStart()">⏱ Bắt đầu tính giờ</button><span class="dktm" id="dkTm">${d.time}:00</span>
   <button class="pill blue" onclick="dkSubmit()">✅ Nộp bài & chấm</button><button class="pill" onclick="dkReveal()">👁 Xem đáp án</button><button class="pill" onclick="renderDekt('${id}')">↺ Làm lại</button><button class="pill" onclick="window.print()">🖨 In đề</button><span class="dkres" id="dkRes"></span></div>
  <section class="dkp" id="dkI"><h3>PHẦN I. TRẮC NGHIỆM – 选择正确答案 <small class="muted">(20 điểm · 1 điểm/câu)</small></h3><p class="muted">Chọn đáp án đúng điền vào chỗ trống.</p>
   ${d.I.map((q,i)=>`<div class="dkq" id="dkI${i}"><div class="z hz">${i+1}. ${esc(q.q)}</div><div class="y">${esc(q.py)}</div>
    <div class="dkop">${q.o.map((o,j)=>`<label><input type="radio" name="dkI${i}" value="${j}"> ${"ABCD"[j]}. <span class="hz">${esc(o)}</span> <small class="muted">(${esc(q.op[j])})</small></label>`).join("")}</div><div class="dkex">✔ ${esc(q.e)}</div></div>`).join("")}</section>
  <section class="dkp" id="dkII"><h3>PHẦN II. ĐỌC HIỂU – 阅读理解 <small class="muted">(18 điểm · 1,5 điểm/câu)</small></h3>
   ${d.II.map((p,k)=>`<h4>Đoạn ${k+1} ${sp(p.zh)}</h4><div class="hz" style="font-size:19px;line-height:1.9">${esc(p.zh)}</div><div class="y" style="color:var(--cyan);font-size:13px">${py(p.zh)}</div><div class="dkex">🇻🇳 ${esc(p.vi)}</div>
    ${p.q.map((q,j)=>{const n=k*6+j;return `<div class="dkq" id="dkII${n}"><div class="z hz">${n+1}. ${esc(q[0])}</div><div class="dkop">${q[1].map((o,m)=>`<label><input type="radio" name="dkII${n}" value="${m}"> <span class="hz">${esc(o)}</span></label>`).join("")}</div><div class="dkex">✔ Căn cứ: <span class="hz">${esc(q[3])}</span></div></div>`}).join("")}`).join("")}</section>
  <section class="dkp" id="dkIII"><h3>PHẦN III. SẮP XẾP CÂU – 连词成句 <small class="muted">(12 điểm · 1,5 điểm/câu)</small></h3><p class="muted">Bấm lần lượt các từ để ghép thành câu hoàn chỉnh (bấm vào từ đã chọn để bỏ).</p>
   ${d.IIIw.map((w,i)=>`<div class="dkq" id="dkIII${i}"><b>${i+1}.</b><div class="dktiles">${w.map((x,j)=>`<button class="hz" data-j="${j}" onclick="dkTile(${i},${j})">${"ABCDEF"[j]}. ${esc(x)}</button>`).join("")}</div><div class="dkans hz" id="dkA${i}"></div>
    <div class="dkex">✔ <span class="hz">${esc(d.III[i][0])}</span> – ${esc(d.III[i][1])}<br>💡 ${esc(d.III[i][2])}</div></div>`).join("")}</section>
  <section class="dkp" id="dkIV"><h3>PHẦN IV. SỬA CÂU SAI – 改错句 <small class="muted">(12 điểm · 1,5 điểm/câu)</small></h3><p class="muted">Mỗi câu có một lỗi sai. Hãy gõ lại câu đúng (gõ chữ Hán).</p>
   ${d.IV.map((q,i)=>`<div class="dkq" id="dkIV${i}"><div class="z hz">${i+1}. ${esc(q[0])}</div><input class="dkin hz" placeholder="Viết lại câu đúng…"><div class="dkex">✔ <span class="hz">${esc(q[1])}</span> – ${esc(q[2])}</div></div>`).join("")}</section>
  <section class="dkp" id="dkV"><h3>PHẦN V. TỰ LUẬN – 写 <small class="muted">(16 điểm)</small></h3><p class="muted">A. Trả lời câu hỏi bằng tiếng Trung theo thực tế của bạn.</p>
   ${d.V.map((q,i)=>`<div class="dkq"><div class="z hz">${i+1}. ${esc(q[0])} ${sp(q[0])}</div><input class="dkin hz" placeholder="Câu trả lời của bạn…"><div class="dkex">Trả lời mẫu: <span class="hz">${esc(q[1])}</span></div></div>`).join("")}
   <p style="margin-top:12px"><b>B. Viết đoạn văn (10 điểm).</b> ${esc(d.Vb.task)}</p><textarea class="dkin hz" id="dkVb" oninput="dkCount()" placeholder="Viết đoạn văn…"></textarea><div class="muted" id="dkVbc">0 chữ Hán</div>
   <div class="dkex">Đoạn văn mẫu: <span class="hz">${esc(d.Vb.mau)}</span> ${sp(d.Vb.mau)}<br>Tiêu chí chấm: đúng chủ đề & đủ độ dài (3đ) · đúng ngữ pháp, trật tự câu (4đ) · dùng được từ gợi ý, chữ Hán đúng (3đ).</div></section>
  <section class="dkp" id="dkVI"><h3>PHẦN VI. DỊCH TRUNG → VIỆT – 汉译越 <small class="muted">(10 điểm · 5 điểm/đoạn)</small></h3>
   ${d.VI.map((q,i)=>`<div class="dkq"><b>Đoạn ${i+1}</b> ${sp(q[0])}<div class="z hz" style="line-height:1.9">${esc(q[0])}</div><div class="y">${py(q[0])}</div><textarea class="dkin" placeholder="Bản dịch tiếng Việt của bạn…"></textarea><div class="dkex">Bản dịch tham khảo: ${esc(q[1])}<br>💡 <span class="hz">${esc(q[2])}</span></div></div>`).join("")}</section>
  <section class="dkp" id="dkVII" style="margin-bottom:24px"><h3>PHẦN VII. DỊCH VIỆT → TRUNG – 越译汉 <small class="muted">(12 điểm · 6 điểm/đoạn)</small></h3>
   ${d.VII.map((q,i)=>`<div class="dkq" id="dkVII${i}"><b>Đoạn ${i+1}</b><div>${esc(q[0])}</div><textarea class="dkin hz" placeholder="Viết chữ Hán…"></textarea><div class="muted dksim"></div><div class="dkex">Bản dịch tham khảo: <span class="hz">${esc(q[1])}</span> ${sp(q[1])}<br>💡 <span class="hz">${esc(q[2])}</span></div></div>`).join("")}</section>`;
  document.title=d.title+" – Hán Tự Việt";
  if(!window.pinyinPro)needPinyin().then(()=>{if(location.hash==="#dekt-"+id&&!DK.t0)renderDekt(id)});
}
function dkStart(){if(DK.t0)return;DK.t0=Date.now();$("#dkStart").textContent="⏱ Đang làm bài";const T=DK.d.time*60;
  DK.tm=setInterval(()=>{const e=$("#dkTm");if(!e){clearInterval(DK.tm);return}const r=Math.max(0,T-Math.floor((Date.now()-DK.t0)/1000));e.textContent=`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`;if(!r){clearInterval(DK.tm);toast("⏰ Hết giờ! Bài được nộp tự động.");dkSubmit()}},1000)}
function dkTile(i,j){const box=$("#dkA"+i),b=$(`#dkIII${i} .dktiles button[data-j="${j}"]`);DK.iii[i].push(j);b.classList.add("used");
  const s=document.createElement("span");s.textContent=DK.d.IIIw[i][j];s.onclick=()=>{DK.iii[i]=DK.iii[i].filter(x=>x!==j);s.remove();b.classList.remove("used")};box.appendChild(s)}
function dkCount(){const v=$("#dkVb").value,n=(v.match(/[\u4e00-\u9fff]/g)||[]).length,miss=DK.d.Vb.need.filter(w=>!v.includes(w));$("#dkVbc").textContent=`${n} chữ Hán${n<60?" (cần 60–80)":n>80?" (hơi dài)":" ✓"} · ${miss.length?"còn thiếu từ gợi ý: "+miss.join("、"):"đã dùng đủ từ gợi ý ✓"}`}
const dkNorm=s=>s.replace(/[\s，。！？、,.!?“”"]/g,"");
function dkSubmit(){const d=DK.d;let s=0;const n=62;
  d.I.forEach((q,i)=>{const c=$(`input[name="dkI${i}"]:checked`),labs=dkAll(`#dkI${i} label`);labs[q.a].classList.add("ok");if(c&&+c.value===q.a)s+=1;else if(c)labs[+c.value].classList.add("no")});
  d.II.forEach((p,k)=>p.q.forEach((q,j)=>{const m=k*6+j,c=$(`input[name="dkII${m}"]:checked`),labs=dkAll(`#dkII${m} label`);labs[q[2]].classList.add("ok");if(c&&+c.value===q[2])s+=1.5;else if(c)labs[+c.value].classList.add("no")}));
  d.III.forEach((a,i)=>{const got=DK.iii[i].map(j=>d.IIIw[i][j]).join(""),ok=dkNorm(got)===dkNorm(a[0]);if(ok)s+=1.5;$("#dkA"+i).style.borderColor=ok?"#16a34a":"#dc2626"});
  d.IV.forEach((a,i)=>{const inp=$(`#dkIV${i} input`),ok=dkNorm(inp.value)===dkNorm(a[1]);if(ok)s+=1.5;inp.style.borderColor=ok?"#16a34a":"#dc2626"});
  d.VII.forEach((a,i)=>{const v=dkNorm($(`#dkVII${i} textarea`).value);if(!v)return;const ref=[...dkNorm(a[1])],set={};ref.forEach(c=>set[c]=(set[c]||0)+1);let hit=0;[...v].forEach(c=>{if(set[c]){hit++;set[c]--}});
   const pc=Math.round(hit/Math.max(ref.length,v.length)*100);$(`#dkVII${i} .dksim`).textContent=`Mức giống bản dịch tham khảo: ${pc}% (chỉ để tham khảo – câu dịch khác nhưng đúng vẫn được điểm)`});
  clearInterval(DK.tm);DK.done=true;s=Math.round(s*10)/10;
  $("#dkRes").innerHTML=`Phần I–IV: <b>${s}</b>/${n} điểm`;dkReveal();
  store.set("dekt_"+DK.id,{s,n,d:Date.now()});const h=store.get("tests",[]);h.push({t:d.title+" (phần I–IV)",s,n,d:Date.now()});store.set("tests",h.slice(-50));
  try{addPts&&addPts(Math.round(s/4))}catch(e){}
  toast(`📊 Bạn được ${s}/${n} điểm phần tự chấm. Xem đáp án & giải thích bên dưới.`)}
function dkReveal(){dkAll("#app .dkp").forEach(p=>p.classList.add("dkshow"))}
