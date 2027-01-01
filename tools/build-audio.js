#!/usr/bin/env node
/* Liệt kê các từ/câu trên trang có giọng 云扬 (M) / 晓晓 (L) → ghi audx.js cho tts.js dùng.
   - audio/<fnv>.mp3 (danh sách audm.js): ghi riêng cho trang này, tốc độ -8%.
   - sotay-audio/ (danh sách idx.txt): kho của Sổ tay, CÙNG hai giọng đó nhưng tốc độ tăng theo cấp HSK,
     nên audx.js (trang chỉ tải file này, không tải audm.js) chia nhóm theo cấp để tts.js phát chậm lại cho khớp -8%.
   Chạy lại sau khi sửa dữ liệu hoặc thêm ghi âm:  node tools/build-audio.js
   Thêm --thieu FILE để xuất danh sách từ/câu chưa có ghi âm (JSON: [[nhóm, câu]…]). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), read = f => fs.readFileSync(path.join(root, f), "utf8");

const ctx = { window: {}, document: { createElement: () => ({}), head: { appendChild() {} } } };
vm.createContext(ctx);
vm.runInContext("var STROKES={};\n" + ["data.js", "vocab.js", "grammar.js", "ext.js", "hskk.data.js", "conv23.js", "lessons.js", "newhsk.js", "nhc.js"].map(read).join("\n;\n")
  + "\n;this.o={DICT,VOCAB,GRAMMAR,HSKK,HKA,LISTEN6,CONVS,NHC,NHBOOKS}", ctx);
vm.runInContext(read("audm.js"), ctx);
const { DICT, VOCAB, GRAMMAR, HSKK, HKA, LISTEN6, CONVS, NHC, NHBOOKS } = ctx.o, AUDM = ctx.window.AUDM;
const IDX = new Set(read("sotay-audio/idx.txt").split(/\s+/));

const fnv = s => { let x = 0x811c9dc5; for (const b of new TextEncoder().encode(s)) { x ^= b; x = Math.imul(x, 0x01000193) >>> 0 } return ("0000000" + x.toString(16)).slice(-8) };
/* mã file của kho Sổ tay (giống sotay-audio/tools/h.py) */
const cyrb = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677) }
  a = Math.imul(a ^ a >>> 16, 2246822507); a ^= Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507); b ^= Math.imul(a ^ a >>> 13, 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36) };

/* mọi chữ trang có thể đọc: câu → [cấp, nhóm]; gặp cấp thấp trước thì giữ cấp thấp, giống cách kho Sổ tay chọn tốc độ */
const all = new Map();
const add = (lv, group, t) => { t = String(t || "").trim(); if (/[\u4e00-\u9fff]/.test(t) && !all.has(t)) all.set(t, [lv, group]) };
Object.keys(VOCAB).forEach(l => VOCAB[l].forEach(w => add(+l, "từ", w[0])));
NHBOOKS().forEach(b => NHC[b].forEach(L => L.w.forEach(w => add(4, "từ", w[0]))));
DICT.forEach(d => { add(1, "từ", d.c); d.words.forEach(w => add(1, "từ", w[0])); d.defs.forEach(f => f.ex.forEach(e => add(1, "ví dụ", e[0].map(x => x[0].replace("*", "")).join("")))) });
Object.keys(VOCAB).forEach(l => VOCAB[l].forEach(w => { if (typeof w[4] === "string") add(+l, "ví dụ", w[4]) }));
Object.keys(CONVS).forEach(l => CONVS[l].forEach(L => L.s.forEach(s => s.l.forEach(x => add(+l, "hội thoại", x[1])))));
NHBOOKS().forEach(b => NHC[b].forEach(L => L.s.forEach(s => s.l.forEach(x => add(4, "bài khoá", x[1])))));
Object.keys(GRAMMAR).forEach(l => GRAMMAR[l].forEach(g => g[3].forEach(e => add(+l, "ngữ pháp", e[0]))));
HSKK.forEach(d => d[1].forEach(q => add(4, "hskk", q[0])));
Object.values(HKA).forEach(a => a.p.forEach(p => add(6, "hskk", p[0])));
LISTEN6.forEach(L => L.p.forEach(p => add(6, "nghe hsk 6", p[0])));

/* nhóm = giọng + cấp (0: audio/, 1–7: kho Sổ tay theo cấp) + "+" nếu audio/ còn có giọng kia ở fnv("giọng|câu") */
const out = {}, miss = [], used = new Set(); let n = 0;
const put = (g, k) => { (out[g] = out[g] || []).push(k); n++ };
for (const [t, [lv, group]] of all) {
  const k = fnv(t), src = {};
  for (const v of ["L", "M"]) src[v] = AUDM[k] === v ? 0 : IDX.has(cyrb(v + "|" + t)) ? lv : null;
  const alt = {}; for (const v of ["L", "M"]) { const a = fnv(v + "|" + t); alt[v] = !!AUDM[a]; if (alt[v]) used.add(a) }
  used.add(k);
  if (src.L == null && src.M == null) { miss.push([group, t]); continue }
  for (const v of ["L", "M"]) { const o = v === "L" ? "M" : "L"; if (src[v] != null && !(alt[v] && src[o] != null)) put(v + src[v] + (alt[o] ? "+" : ""), k) }
}
Object.keys(AUDM).forEach(k => { if (!used.has(k)) put(AUDM[k] + "0", k) });
fs.writeFileSync(path.join(root, "audx.js"), "/* Tự sinh bởi tools/build-audio.js – đừng sửa tay. Nhóm (giọng, cấp) → mã câu 8 ký tự viết liền */\nwindow.AUDX="
  + JSON.stringify(Object.fromEntries(Object.keys(out).sort().map(g => [g, out[g].sort().join("")]))) + ";\n");
console.log(`audx.js: ${n} câu có ghi âm; còn thiếu ${miss.length}/${all.size} từ, câu`);
const i = process.argv.indexOf("--thieu");
if (i > 0) fs.writeFileSync(process.argv[i + 1], JSON.stringify(miss));
