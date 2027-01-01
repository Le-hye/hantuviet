// Gói VIP: khóa nội dung, trang mua bằng mã QR chuyển khoản, trang duyệt đơn cho chủ app.
// Khóa này chạy trong trình duyệt nên chỉ nhắc người học mua, không chống được người cố tình lách.
// Quyền cấp VIP thì do firestore.rules giữ: chỉ tài khoản có trong `admins` mới ghi được `pro/{uid}`.
import { doc, collection, getDoc, getDocs, setDoc, updateDoc, query, where, limit, runTransaction, serverTimestamp, Timestamp } from "firebase/firestore/lite";
import qrcode from "qrcode-generator";
import { vietQR, extend, newCode, FOREVER } from "./pay.mjs";

/* global store, openModal, closeModal, closeDrawer, toast, esc, render, VOCAB, LWI, CONVS, CONV, NHC, LISTEN6, DH, HTV */
const P = window.HTV_PRO || {};
const PLANS = P.plans || [], BANK = P.bank || {};
// Chưa đủ thông tin nhận tiền thì không khóa gì cả
export const ON = !!(P.on && PLANS.length && BANK.bin && BANK.acc && BANK.holder);

export function initPro({ db, user, rawSet, button: BTN }) {
  const $ = s => document.querySelector(s);
  const vnd = n => n.toLocaleString("vi-VN") + "đ";
  const day = t => t >= FOREVER ? "trọn đời" : new Date(t).toLocaleDateString("vi-VN");
  const plan = id => PLANS.find(p => p.id === id);
  const lock = { free: 5, exams: true, ...P.lock }, FREE = lock.free;
  const isPro = () => { const u = user(), c = store.get("pro", null); return !!(u && c && c.uid === u.uid && c.until > Date.now()) };
  let poll = null;

  /* ---------- khóa nội dung ---------- */
  // Mỗi trình độ (mỗi quyển) mở miễn phí FREE bài đầu. Tra từ, bộ thủ, kho câu và phòng luyện nói luôn mở.
  const shut = () => ON && !isPro();
  const pitch = () => `<p class="muted">Bạn được học miễn phí ${FREE} bài đầu của mỗi trình độ. Gói VIP mở toàn bộ các bài còn lại${lock.exams ? ", cùng đề thi thử HSK và HSKK" : ""}.</p>`;
  const BOX = (title, home) => `<div class="card vipbox" style="max-width:520px;margin:32px auto;padding:28px;text-align:center"><div style="font-size:48px">👑</div><h2 style="font-size:22px;margin:8px 0">${title}</h2>${pitch()}<button ${BTN} onclick="openUpgrade()">Xem gói VIP</button>${home ? `<button class="pill" style="margin-top:12px" onclick="history.length>1?history.back():go('home')">← Quay lại</button>` : ""}</div>`;
  const lockedPage = () => { $("#app").innerHTML = BOX("Phần này dành cho VIP", true) };
  // Cắt danh sách dài trên trang vừa vẽ, chỉ để lại các mục đầu
  const cut = (sel, title) => { const L = [...document.querySelectorAll("#app " + sel)].slice(FREE); if (!L.length) return; L[0].insertAdjacentHTML("beforebegin", BOX(title)); L.forEach(e => e.remove()) };
  const tag = (el) => { const b = el.querySelector(".ln, b"); if (b && !el.querySelector(".viptag")) b.insertAdjacentHTML("afterend", ` <span class="viptag bdg red" style="font-style:normal">👑 VIP</span>`) };
  const tagCards = () => document.querySelectorAll("#app .lgrid").forEach(g => [...g.children].slice(FREE).forEach(tag));
  // Bài thứ mấy trong thư viện chép chính tả: mã có dạng "c1-6-0", "n6-3-1", "v4-7"
  const dictNo = id => +(String(id).match(/^(?:c\d|n6|v4|g5)-(\d+)/) || String(id).match(/^nh\w*?-?\d+-(\d+)/) || [])[1] || 0;
  // Chạy fn khi danh sách từ của cấp chỉ còn từ thuộc các bài miễn phí
  function fewWords(lv, keepIndex, fn) {
    const all = VOCAB[lv], few = []; // few có lỗ trống để số thứ tự của từ không đổi
    all.forEach((w, i) => { if (LWI[lv + "_" + i] <= FREE) few[i] = w });
    few.length = all.length;
    VOCAB[lv] = keepIndex ? few : few.filter(() => true);
    try { return fn() } finally { VOCAB[lv] = all }
  }
  const late = (list, at) => list ? list.findIndex(at) >= FREE : false;
  const LESSON = { // trả về true nếu bài nằm ngoài phần miễn phí
    renderLesson3: (lv, n) => n > FREE,
    renderConv: (lv, n) => late(CONVS[lv], x => x.n === n),
    renderNhc: (b, n) => late(NHC[b], x => x.n === n),
    renderLesson: n => late(CONV, x => x.n === n),
    renderListen: n => late(LISTEN6, x => x.n === n),
    renderL: id => dictNo(id) > FREE,
  };
  const EXAMS = ["startExam", "hskkRandom", "renderDekt"];
  const AFTER = {
    renderCourse3: tagCards, renderConvList: tagCards, renderNhcHub: tagCards, renderCourse: tagCards, renderListenList: tagCards,
    renderDLib: () => document.querySelectorAll("#app .dcard").forEach(c => { const m = (c.getAttribute("onclick") || "").match(/'ct-([^']+)'/); if (m && dictNo(m[1]) > FREE) tag(c) }),
    renderGrammar: () => { cut(".gp", "Các điểm ngữ pháp còn lại dành cho VIP"); [...document.querySelectorAll("#app .gtoc a")].slice(FREE).forEach(a => a.remove()) },
    renderHSKK: () => cut(".gp", "Các đề còn lại dành cho VIP"),
    renderReading: () => cut("details.rd", "Các bài đọc còn lại dành cho VIP"),
  };
  function guard(name, raw, self, a) {
    if (!shut()) return raw.apply(self, a);
    if (EXAMS.includes(name) ? lock.exams : LESSON[name] && LESSON[name](...a)) return name.startsWith("render") ? lockedPage() : window.openUpgrade();
    if (name === "openFlash" || (name === "openQuizLv" && !a[1])) {
      const few = () => fewWords(a[0], false, () => raw.apply(self, a)), pack = ["v" + a[0]];
      // Từ vựng tải theo nhu cầu (load.js): phải có đủ rồi mới lọc được
      return HTV.has(pack) ? few() : HTV.need(pack).then(few, () => toast("Chưa tải được, hãy kiểm tra mạng rồi thử lại"));
    }
    if (name === "renderVocabList") {
      const r = fewWords(a[0], true, () => raw.apply(self, a));
      $("#app").insertAdjacentHTML("beforeend", BOX("Các từ còn lại dành cho VIP"));
      return r;
    }
    if (name === "renderReading" && DH.p >= FREE) { DH.p = FREE - 1; raw.apply(self, a); AFTER[name](); return window.openUpgrade() }
    const r = raw.apply(self, a);
    if (AFTER[name]) AFTER[name]();
    return r;
  }
  // Gọi lại được nhiều lần: trang nạp thêm mã sau đó thì hàm mới cũng được khóa
  window.htvGate = () => {
    if (!ON) return;
    for (const name of [...Object.keys(LESSON), ...EXAMS, ...Object.keys(AFTER), "openFlash", "openQuizLv", "renderVocabList"]) {
      const raw = window[name];
      if (typeof raw !== "function" || raw.gated) continue;
      window[name] = function (...a) { return guard(name, raw, this, a) };
      window[name].gated = true;
    }
  };

  /* ---------- trạng thái ---------- */
  async function load() {
    const u = user(); if (!ON || !u) return;
    const was = isPro(), s = await getDoc(doc(db, "pro", u.uid));
    if (!user() || user().uid !== u.uid) return;
    rawSet("pro", s.exists() ? { uid: u.uid, until: s.data().until.toMillis() } : null);
    if (isPro() !== was) { if (isPro()) rawSet("proWait", null); if (!$("#mask").classList.contains("on")) render() }
  }
  const quiet = () => load().catch(e => console.warn("pro", e));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && store.get("proWait", null)) quiet() });

  /* ---------- mua ---------- */
  window.openUpgrade = () => {
    clearInterval(poll);
    if (!ON) return openModal(`<h3>👑 Gói VIP</h3><p>Gói VIP đang được chuẩn bị. Hiện tại bạn dùng miễn phí toàn bộ nội dung của Hán Tự Việt.</p>`);
    const c = store.get("pro", null), act = isPro();
    // Bản app trên App Store không được bán bằng chuyển khoản: đặt sell: false để ẩn phần mua, quyền VIP vẫn theo tài khoản
    if (P.sell === false) return openModal(`<h3>👑 Hán Tự Việt VIP</h3><p>${act ? `Bạn đang dùng VIP, hạn: <b>${day(c.until)}</b>.` : "Phần này dành cho tài khoản VIP."}</p>`);
    openModal(`<h3>👑 Hán Tự Việt VIP</h3>${act ? `<p>Bạn đang dùng VIP, hạn: <b>${day(c.until)}</b>.</p>` : pitch()}
    ${act && c.until >= FOREVER ? "" : PLANS.map(p => `<div class="plan" style="display:flex;align-items:center;gap:12px"><div style="flex:1"><b>${esc(p.name)}</b><div class="muted">${vnd(p.price)}</div></div><button class="pill blue" data-plan="${esc(p.id)}">${act ? "Gia hạn" : "Mua"}</button></div>`).join("")}
    <div class="note">${user() ? "Chuyển khoản một lần, không tự động trừ tiền các kỳ sau." : "Bạn cần đăng nhập để VIP dùng được trên mọi thiết bị."}</div>`);
    document.querySelectorAll("#modal [data-plan]").forEach(b => b.onclick = () => user() ? buy(plan(b.dataset.plan), b) : window.openAuth("reg"));
  };
  async function buy(p, b) {
    const u = user(); b.disabled = true;
    try {
      const ref = doc(db, "orders", u.uid), s = await getDoc(ref), o = s.exists() ? s.data() : null;
      // Đơn đang chờ thì giữ nguyên mã, để khoản tiền đã chuyển vẫn khớp
      if (o && o.st === "wait" && o.paid && o.plan !== p.id && plan(o.plan)) { toast("Bạn đang có một đơn chờ xác nhận"); return pay(plan(o.plan), o.code, true) }
      const open = o && o.st === "wait", code = open ? o.code : newCode(), paid = !!(open && o.paid);
      if (!open || o.plan !== p.id) await setDoc(ref, { code, plan: p.id, name: (u.displayName || "").slice(0, 60), mail: (u.email || "").slice(0, 120), paid, st: "wait", t: serverTimestamp() });
      pay(p, code, paid);
    } catch (e) { console.warn(e); toast("Chưa tạo được đơn, bạn thử lại nhé") } finally { b.disabled = false }
  }
  function pay(p, code, paid) {
    const q = qrcode(0, "M"); q.addData(vietQR(BANK, p.price, code)); q.make();
    const row = (t, v, copy) => `<div class="rk" style="padding:8px 12px"><div style="flex:1"><small class="muted">${t}</small><div><b>${esc(v)}</b></div></div>${copy ? `<button class="pill" data-copy="${esc(copy)}">Chép</button>` : ""}</div>`;
    openModal(`<h3>Chuyển khoản ${vnd(p.price)}</h3><p class="muted">Quét mã bằng app ngân hàng, hoặc nhập tay thông tin bên dưới.</p>
    <div style="background:white;border-radius:14px;padding:6px;width:220px;margin:12px auto">${q.createSvgTag({ scalable: true, margin: 8 })}</div>
    ${row("Ngân hàng", BANK.name)}${row("Số tài khoản", BANK.acc, BANK.acc)}${row("Chủ tài khoản", BANK.holder)}${row("Nội dung chuyển khoản (ghi đúng)", code, code)}
    <div id="payNext"></div>`);
    document.querySelectorAll("#modal [data-copy]").forEach(b => b.onclick = () => navigator.clipboard.writeText(b.dataset.copy).then(() => toast("Đã chép"), () => toast("Bạn hãy chép tay nhé")));
    if (paid) waiting();
    else {
      $("#payNext").innerHTML = `<button ${BTN}>Tôi đã chuyển khoản</button>`;
      $("#payNext button").onclick = async ev => {
        ev.target.disabled = true;
        try { await updateDoc(doc(db, "orders", user().uid), { paid: true, t: serverTimestamp() }); waiting() }
        catch (e) { console.warn(e); ev.target.disabled = false; toast("Chưa gửi được, bạn thử lại nhé") }
      };
    }
  }
  function waiting() {
    rawSet("proWait", 1); clearInterval(poll);
    $("#payNext").innerHTML = `<div class="note" id="payWait">Đã ghi nhận. VIP sẽ mở sau khi chúng tôi kiểm tra khoản tiền. Bạn có thể đóng cửa sổ này và học tiếp.</div>`;
    const before = (store.get("pro", null) || {}).until || 0;
    poll = setInterval(async () => {
      if (!$("#payWait") || !$("#mask").classList.contains("on") || !user()) return clearInterval(poll);
      await quiet();
      const c = store.get("pro", null);
      if (c && c.until > before) { clearInterval(poll); rawSet("proWait", null); closeModal(); render(); toast("VIP đã mở, hạn: " + day(c.until)) }
    }, P.poll || 20000);
  }

  /* ---------- chủ app duyệt đơn ---------- */
  const isAdmin = async () => !!user() && (await getDoc(doc(db, "admins", user().uid))).exists();
  async function approve(uid, code) {
    await runTransaction(db, async tx => {
      const or = doc(db, "orders", uid), pr = doc(db, "pro", uid), o = (await tx.get(or)).data(), cur = await tx.get(pr);
      if (!o || o.st !== "wait" || o.code !== code) throw new Error("order changed");
      const p = plan(o.plan); if (!p) throw new Error("unknown plan");
      const until = extend(cur.exists() ? cur.data().until.toMillis() : 0, p.months);
      tx.set(pr, { until: Timestamp.fromMillis(until), plan: p.id, t: serverTimestamp() });
      tx.update(or, { st: "ok" });
      tx.set(doc(db, "paid", code), { uid, plan: p.id, amount: p.price, t: serverTimestamp() });
    });
  }
  window.openOrders = async () => {
    openModal(`<h3>👑 Duyệt đơn VIP</h3><p class="muted">Chỉ bấm Duyệt khi tài khoản ngân hàng đã nhận đúng số tiền và nội dung.</p><div id="ords"><p class="muted">Đang tải…</p></div>`);
    try {
      const s = await getDocs(query(collection(db, "orders"), where("st", "==", "wait"), limit(200)));
      if (!$("#ords")) return;
      const L = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.paid - a.paid || b.t.toMillis() - a.t.toMillis());
      $("#ords").innerHTML = L.map((o, i) => { const p = plan(o.plan); return `<div class="rk" style="flex-wrap:wrap"><div style="flex:1;min-width:180px"><b>${esc(o.code)}</b> · ${p ? vnd(p.price) + " · " + esc(p.name) : "gói không còn bán"}<div class="muted" style="overflow-wrap:anywhere">${esc(o.name)} · ${esc(o.mail)}<br>${o.paid ? "Báo đã chuyển" : "Chưa báo chuyển"} · ${o.t.toDate().toLocaleString("vi-VN")}</div></div>${p ? `<button class="pill blue" data-ok="${i}">Duyệt</button>` : ""}<button class="pill" data-no="${i}">Bỏ</button></div>` }).join("") || `<p class="muted">Không có đơn nào đang chờ.</p>`;
      const act = (sel, fn, done) => document.querySelectorAll(sel).forEach(b => b.onclick = async () => {
        const o = L[+(b.dataset.ok || b.dataset.no)], box = b.closest(".rk"); box.querySelectorAll("button").forEach(x => x.disabled = true);
        try { await fn(o); box.remove(); toast(done) } catch (e) { console.warn(e); toast("Đơn đã thay đổi hoặc mất mạng, hãy mở lại danh sách") }
      });
      act("[data-ok]", o => approve(o.id, o.code), "Đã mở VIP");
      act("[data-no]", o => updateDoc(doc(db, "orders", o.id), { st: "no" }), "Đã bỏ đơn");
    } catch (e) { console.warn(e); if ($("#ords")) $("#ords").innerHTML = `<p class="muted">Chưa tải được danh sách đơn.</p>` }
  };
  // Dòng VIP trong cửa sổ tài khoản
  async function accountRow(box) {
    if (!ON) return;
    const c = store.get("pro", null);
    box.innerHTML = `<div class="rk"><div style="flex:1"><b>👑 VIP</b><div class="muted">${isPro() ? "Hạn: " + day(c.until) : "Chưa có"}</div></div><button class="pill" onclick="openUpgrade()">${isPro() ? "Gia hạn" : "Xem gói"}</button></div>`;
    if (await isAdmin().catch(() => false)) box.insertAdjacentHTML("beforeend", `<div class="rk"><b style="flex:1">Đơn VIP chờ duyệt</b><button class="pill blue" onclick="openOrders()">Mở</button></div>`);
  }

  window.htvGate();
  return { load: quiet, accountRow, clear() { clearInterval(poll); rawSet("pro", null); rawSet("proWait", null) }, refs: uid => ON ? [doc(db, "orders", uid), doc(db, "pro", uid)] : [] };
}
