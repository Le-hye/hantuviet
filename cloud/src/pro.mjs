// Gói PRO: khóa nội dung, trang mua bằng mã QR chuyển khoản, trang duyệt đơn cho chủ app.
// Khóa này chạy trong trình duyệt nên chỉ nhắc người học mua, không chống được người cố tình lách.
// Quyền cấp PRO thì do firestore.rules giữ: chỉ tài khoản có trong `admins` mới ghi được `pro/{uid}`.
import { doc, collection, getDoc, getDocs, setDoc, updateDoc, query, where, limit, runTransaction, serverTimestamp, Timestamp } from "firebase/firestore/lite";
import qrcode from "qrcode-generator";
import { vietQR, extend, newCode, FOREVER } from "./pay.mjs";

/* global store, openModal, closeModal, closeDrawer, toast, esc, render, NHB */
const P = window.HTV_PRO || {};
const PLANS = P.plans || [], BANK = P.bank || {};
// Chưa đủ thông tin nhận tiền thì không khóa gì cả
export const ON = !!(P.on && PLANS.length && BANK.bin && BANK.acc && BANK.holder);

export function initPro({ db, user, rawSet, button: BTN }) {
  const $ = s => document.querySelector(s);
  const vnd = n => n.toLocaleString("vi-VN") + "đ";
  const day = t => t >= FOREVER ? "trọn đời" : new Date(t).toLocaleDateString("vi-VN");
  const plan = id => PLANS.find(p => p.id === id);
  const lock = { levels: [], exams: false, ...P.lock };
  const isPro = () => { const u = user(), c = store.get("pro", null); return !!(u && c && c.uid === u.uid && c.until > Date.now()) };
  const perks = [lock.levels.length && `Toàn bộ bài học và từ vựng HSK ${Math.min(...lock.levels)}–9`, lock.exams && "Đề thi thử HSK và HSKK"].filter(Boolean);
  let poll = null;

  /* ---------- khóa nội dung ---------- */
  const shut = (lv, exam) => ON && !isPro() && (lock.levels.includes(+lv) || (exam && lock.exams));
  const bookLv = b => { const n = typeof NHB !== "undefined" && NHB[b]; return n && n.lv || +b || 1 };
  const same = lv => +lv || 1, six = () => 6, book = b => bookLv(b);
  const GATES = {
    renderVocabList: same, renderConvList: same, renderConv: same, renderCourse3: same, renderLesson3: same, renderGrammar: same,
    renderNhcHub: book, renderNhc: book, renderListenList: six, renderListen: six, renderHSKK: six,
    openQuizLv: same, openFlash: same, startExam: same, hskkRandom: six, renderDekt: () => 1,
  };
  const EXAMS = ["startExam", "hskkRandom", "renderHSKK", "renderDekt"];
  const pitch = () => `<p class="muted">Gói PRO mở: ${perks.join("; ")}.</p>`;
  function lockedPage() {
    $("#app").innerHTML = `<div class="card" style="max-width:520px;margin:40px auto;padding:28px;text-align:center"><div style="font-size:48px">👑</div><h1 style="font-size:22px;margin:8px 0">Phần này dành cho PRO</h1>${pitch()}<button ${BTN} onclick="openUpgrade()">Xem gói PRO</button><button class="pill" style="margin-top:12px" onclick="go('home')">Về trang chủ</button></div>`;
  }
  // Gọi lại được nhiều lần: trang nạp thêm mã sau đó thì hàm mới cũng được khóa
  window.htvGate = () => {
    if (!ON) return;
    for (const [name, level] of Object.entries(GATES)) {
      const raw = window[name];
      if (typeof raw !== "function" || raw.gated) continue;
      const exam = EXAMS.includes(name);
      window[name] = function (...a) {
        if (!shut(level(...a), exam)) return raw.apply(this, a);
        if (name.startsWith("render")) lockedPage(); else window.openUpgrade();
      };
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
    if (!ON) return openModal(`<h3>👑 Gói PRO</h3><p>Gói PRO đang được chuẩn bị. Hiện tại bạn dùng miễn phí toàn bộ nội dung của Hán Tự Việt.</p>`);
    const c = store.get("pro", null), act = isPro();
    // Bản app trên App Store không được bán bằng chuyển khoản: đặt sell: false để ẩn phần mua, quyền PRO vẫn theo tài khoản
    if (P.sell === false) return openModal(`<h3>👑 Hán Tự Việt PRO</h3><p>${act ? `Bạn đang dùng PRO, hạn: <b>${day(c.until)}</b>.` : "Phần này dành cho tài khoản PRO."}</p>`);
    openModal(`<h3>👑 Hán Tự Việt PRO</h3>${act ? `<p>Bạn đang dùng PRO, hạn: <b>${day(c.until)}</b>.</p>` : pitch()}
    ${act && c.until >= FOREVER ? "" : PLANS.map(p => `<div class="plan" style="display:flex;align-items:center;gap:12px"><div style="flex:1"><b>${esc(p.name)}</b><div class="muted">${vnd(p.price)}</div></div><button class="pill blue" data-plan="${esc(p.id)}">${act ? "Gia hạn" : "Mua"}</button></div>`).join("")}
    <div class="note">${user() ? "Chuyển khoản một lần, không tự động trừ tiền các kỳ sau." : "Bạn cần đăng nhập để PRO dùng được trên mọi thiết bị."}</div>`);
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
    $("#payNext").innerHTML = `<div class="note" id="payWait">Đã ghi nhận. PRO sẽ mở sau khi chúng tôi kiểm tra khoản tiền. Bạn có thể đóng cửa sổ này và học tiếp.</div>`;
    const before = (store.get("pro", null) || {}).until || 0;
    poll = setInterval(async () => {
      if (!$("#payWait") || !$("#mask").classList.contains("on") || !user()) return clearInterval(poll);
      await quiet();
      const c = store.get("pro", null);
      if (c && c.until > before) { clearInterval(poll); rawSet("proWait", null); closeModal(); render(); toast("PRO đã mở, hạn: " + day(c.until)) }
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
    openModal(`<h3>👑 Duyệt đơn PRO</h3><p class="muted">Chỉ bấm Duyệt khi tài khoản ngân hàng đã nhận đúng số tiền và nội dung.</p><div id="ords"><p class="muted">Đang tải…</p></div>`);
    try {
      const s = await getDocs(query(collection(db, "orders"), where("st", "==", "wait"), limit(200)));
      if (!$("#ords")) return;
      const L = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.paid - a.paid || b.t.toMillis() - a.t.toMillis());
      $("#ords").innerHTML = L.map((o, i) => { const p = plan(o.plan); return `<div class="rk" style="flex-wrap:wrap"><div style="flex:1;min-width:180px"><b>${esc(o.code)}</b> · ${p ? vnd(p.price) + " · " + esc(p.name) : "gói không còn bán"}<div class="muted" style="overflow-wrap:anywhere">${esc(o.name)} · ${esc(o.mail)}<br>${o.paid ? "Báo đã chuyển" : "Chưa báo chuyển"} · ${o.t.toDate().toLocaleString("vi-VN")}</div></div>${p ? `<button class="pill blue" data-ok="${i}">Duyệt</button>` : ""}<button class="pill" data-no="${i}">Bỏ</button></div>` }).join("") || `<p class="muted">Không có đơn nào đang chờ.</p>`;
      const act = (sel, fn, done) => document.querySelectorAll(sel).forEach(b => b.onclick = async () => {
        const o = L[+(b.dataset.ok || b.dataset.no)], box = b.closest(".rk"); box.querySelectorAll("button").forEach(x => x.disabled = true);
        try { await fn(o); box.remove(); toast(done) } catch (e) { console.warn(e); toast("Đơn đã thay đổi hoặc mất mạng, hãy mở lại danh sách") }
      });
      act("[data-ok]", o => approve(o.id, o.code), "Đã mở PRO");
      act("[data-no]", o => updateDoc(doc(db, "orders", o.id), { st: "no" }), "Đã bỏ đơn");
    } catch (e) { console.warn(e); if ($("#ords")) $("#ords").innerHTML = `<p class="muted">Chưa tải được danh sách đơn.</p>` }
  };
  // Dòng PRO trong cửa sổ tài khoản
  async function accountRow(box) {
    if (!ON) return;
    const c = store.get("pro", null);
    box.innerHTML = `<div class="rk"><div style="flex:1"><b>👑 PRO</b><div class="muted">${isPro() ? "Hạn: " + day(c.until) : "Chưa có"}</div></div><button class="pill" onclick="openUpgrade()">${isPro() ? "Gia hạn" : "Xem gói"}</button></div>`;
    if (await isAdmin().catch(() => false)) box.insertAdjacentHTML("beforeend", `<div class="rk"><b style="flex:1">Đơn PRO chờ duyệt</b><button class="pill blue" onclick="openOrders()">Mở</button></div>`);
  }

  window.htvGate();
  return { load: quiet, accountRow, clear() { clearInterval(poll); rawSet("pro", null); rawSet("proWait", null) }, refs: uid => ON ? [doc(db, "orders", uid), doc(db, "pro", uid)] : [] };
}
