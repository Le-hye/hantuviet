#!/usr/bin/env node
/* Tách dữ liệu lớn thành các gói nhỏ trong d/ để trang chỉ tải phần đang cần.
   Nguồn (sửa ở đây): vocab.js, newhsk.js, lessons.js, grammar.js, ext.js, hskk.data.js, conv23.js, strokes_all.js, strokes_ext.js, data.js
   Chạy lại sau mỗi lần sửa nguồn:  node tools/build-data.js */
const TOPICS = require("./topics.js");
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const root = path.join(__dirname, ".."), out = path.join(root, "d");

const ctx = { store: { get: (k, d) => d }, window: {}, document: { createElement: () => ({}), head: { appendChild() {} } } };
vm.createContext(ctx);
const src = ["data.js", "strokes_all.js", "strokes_ext.js", "vocab.js", "grammar.js", "ext.js", "hskk.data.js", "conv23.js", "lessons.js", "newhsk.js", "nhc.js", "dict.js"];
// strokes_ext.js gộp thẳng vào STROKES; chữ đã có trong strokes_all.js được ưu tiên như khi chạy trên trang
const code = src.map(f => {
  const s = fs.readFileSync(path.join(root, f), "utf8");
  return f === "strokes_ext.js" ? "{const first={...STROKES};" + s + ";Object.assign(STROKES,first)}" : s;
}).join("\n;\n");
vm.runInContext(code + "\n;this.o={DICT,STROKES,VOCAB,GRAMMAR,HSKK,HKA,LISTEN6,CONVS,LESSONS,NHC,nhLv,nhIsBct,NHBOOKS,buildDLib}", ctx);
const { DICT, STROKES, VOCAB, GRAMMAR, HSKK, HKA, LISTEN6, CONVS, LESSONS, NHC, nhLv, nhIsBct, NHBOOKS, buildDLib } = ctx.o;

/* từ của sách New HSK: gắn số bài, bổ sung từ còn thiếu vào kho từ (thứ tự phải giữ nguyên vì địa chỉ #w-<cấp>-<số> dựa vào nó) */
const LVS = Object.keys(VOCAB), NHWL = {}, all = new Set();
LVS.forEach(l => VOCAB[l].forEach(v => all.add(v[0])));
NHBOOKS().forEach(b => NHC[b].forEach(L => L.w.forEach(w => {
  const lv = nhLv(b);
  NHWL[lv] = NHWL[lv] || {};
  if (NHWL[lv][w[0]] == null) NHWL[lv][w[0]] = L.n;
  if (!nhIsBct(b) && w[2] !== "riêng" && !all.has(w[0]) && VOCAB[lv]) { all.add(w[0]); VOCAB[lv].push([w[0], w[1], w[2], w[3], 0, "", "", ""]) }
})));

/* từ điển pinyin: phần sách New HSK bổ sung hoặc mâu thuẫn so với kho từ (null = bỏ). Quy tắc giống pyDict() trong lesson.js */
function pyAdd(D, w, py) {
  if (!w || !py || [...w].length < 2 || /[^\u4e00-\u9fff]/.test(w)) return;
  py = String(py).split(/[\/;,，]/)[0].trim(); if (!py || /\s{2,}/.test(py)) return;
  if (D[w] === undefined) D[w] = py; else if (D[w] !== py) D[w] = null;
}
const base = {}, full = {}, PYX = {};
LVS.forEach(l => VOCAB[l].forEach(v => { pyAdd(base, v[0], v[1]); pyAdd(full, v[0], v[1]) }));
Object.values(NHC).forEach(b => b.forEach(L => L.w.forEach(x => pyAdd(full, x[0], x[2] === "riêng" ? x[1] : x[1].toLowerCase()))));
Object.keys(full).forEach(k => { if (full[k] !== base[k]) PYX[k] = full[k] });

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "s"), { recursive: true });
const hash = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 8);
const ver = {};
const pack = (n, data) => { const s = `HTV.got(${JSON.stringify(n)},${JSON.stringify(data)})`; ver[n] = hash(s); fs.writeFileSync(path.join(out, n + ".js"), s) };

LVS.forEach(l => {
  pack("v" + l, { V: VOCAB[l].map(w => w.slice(0, 7)), L: LESSONS[l], N: NHWL[l] || {} });
  pack("e" + l, VOCAB[l].map(w => w[7] || ""));
});
NHBOOKS().forEach(b => pack("b" + b, NHC[b]));
pack("conv", CONVS); pack("gram", GRAMMAR); pack("h6", LISTEN6); pack("hk", { HSKK, HKA }); pack("py", PYX);
/* mục lục trang Shadowing (shadow.js): cùng mã bài với buildDLib() trong dict.js, chỉ giữ phần cần để vẽ thẻ và lọc.
   Mỗi bài: [mã, trình độ, chủ đề, tên chữ Hán, nghĩa, dòng phụ, câu đầu, số câu, số chữ] */
const topicOf = x => {
  const t = x.title.repeat(2) + x.sent.map(s => s.zh).join(""), n = [...t].length;
  const r = Object.entries(TOPICS).map(([k, re]) => [k, (t.match(re) || []).length]).sort((a, b) => b[1] - a[1])[0];
  return r[1] >= 2 || (r[1] && n < 90) ? r[0] : "ds";
};
const vi1 = s => String(s || "").split(" — ")[0];
const shi = buildDLib().filter(x => !/^[vg]/.test(x.id)).map(x => {
  const m = x.id.match(/^(nh|c)(\d+)-(\d+)-(\d+)$/), nh = m && m[1] === "nh", B = m && (nh ? NHC : CONVS)[m[2]].find(b => b.n === +m[3]), p = m && B.s[m[4]].p;
  return [x.id, +x.lv || 7, topicOf(x), x.title, m ? vi1(nh ? B.t[1] : B.t[2]) : "", m ? String(p[1] || p[0]) : x.sub, x.sent[0].zh.slice(0, 24), x.sent.length, x.sent.reduce((a, s) => a + (s.zh.match(/[\u3400-\u9fff]/g) || []).length, 0)];
});
pack("shi", shi);
const core = {}; DICT.forEach(d => { core[d.c] = STROKES[d.c] }); pack("st", core);

/* nét chữ: 256 nhóm theo mã chữ */
const bk = Array.from({ length: 256 }, () => ({}));
Object.keys(STROKES).forEach(c => { bk[c.codePointAt(0) & 255][c] = STROKES[c] });
const files = bk.map(o => `HTV.gotS(${JSON.stringify(o)})`);
files.forEach((s, i) => fs.writeFileSync(path.join(out, "s", i.toString(16).padStart(2, "0") + ".js"), s));

const len = o => Object.fromEntries(Object.keys(o).map(k => [k, o[k].length]));
const meta = {
  ver, sv: hash(files.join("")),
  V: len(VOCAB), L: len(LESSONS), G: len(GRAMMAR), C: len(CONVS), K: HSKK.length, N6: LISTEN6.map(o => o.p.length),
  // mỗi bài sách: [số bài, số bài khoá, tên bài] (tên chỉ cần cho sách New HSK, dùng trong bộ lọc từ vựng)
  B: Object.fromEntries(NHBOOKS().map(b => [b, NHC[b].map(L => nhIsBct(b) ? [L.n, L.s.length] : [L.n, L.s.length, L.t, L.w.length])])),
};
fs.writeFileSync(path.join(out, "meta.js"), "/* Tự sinh bởi tools/build-data.js – đừng sửa tay */\nconst HTV_META=" + JSON.stringify(meta) + ";\n");
console.log(`d/: ${Object.keys(ver).length} gói dữ liệu, 256 nhóm nét chữ`);
