// Tài khoản, đồng bộ, bảng xếp hạng và góp ý cho Hán Tự Việt (Firebase).
// Nạp sau index.html; khi cloud-config.js chưa có cấu hình thì trang chạy như cũ.
import { initializeApp } from "firebase/app";
import {
  initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, connectAuthEmulator, onAuthStateChanged,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification,
  updateProfile, signOut, deleteUser, reauthenticateWithCredential, EmailAuthProvider,
} from "firebase/auth";
import {
  getFirestore, connectFirestoreEmulator, doc, collection, runTransaction, serverTimestamp, setDoc, deleteDoc,
  addDoc, getDoc, getDocs, query, orderBy, limit, where, getCount, writeBatch,
} from "firebase/firestore/lite";
import { merge3, baseOf, same } from "./merge.mjs";
import { initPro } from "./pro.mjs";
import { SHARDS, SYNCED, readLocal, writeLocal, clearLocal, tidy, weekId } from "./local.mjs";

/* global store, notes, toast, esc, openModal, closeModal, closeDrawer, updBadge, calcStreak, render, DLIB */
const CFG = window.HTV_CLOUD;
if (CFG && CFG.apiKey) start();

function start() {
  const app = initializeApp(CFG);
  const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
  const db = getFirestore(app);
  auth.languageCode = "vi";
  if (CFG.emulator) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  const $ = s => document.querySelector(s);
  const MIN_GAP = CFG.minGap || 180000, MAX_DOC = 900000;
  let me = null, ready = false, timer = null, lastSync = 0, status = "", running = null, signingUp = false;

  /* ---------- đồng bộ ---------- */
  const BASE = "htvsync_base";
  const empty = () => ({ uid: null, rev: {}, h: {} });
  const loadBase = () => { try { return JSON.parse(localStorage.getItem(BASE)) || empty() } catch (e) { return empty() } };
  const saveBase = b => localStorage.setItem(BASE, JSON.stringify(b));
  const meRef = () => doc(db, "users", me.uid), shRef = s => doc(db, "users", me.uid, "s", s);

  async function syncOnce() {
    const uid = me.uid;
    let base = loadBase();
    if (base.uid && base.uid !== uid) { clearLocal(); base = empty() } // dữ liệu còn lại của tài khoản khác
    base.uid = uid;
    const L0 = readLocal();
    const dirty = s => !same(baseOf(L0[s]), base.h[s] || {});
    let M, rev, tooBig;
    await runTransaction(db, async tx => {
      M = {}; tooBig = false;
      const snap = await tx.get(meRef()), m = snap.exists() ? snap.data() : {};
      rev = { ...(m.rev || {}) };
      const pull = SHARDS.filter(s => (rev[s] || 0) !== (base.rev[s] || 0));
      const R = {};
      await Promise.all(pull.map(async s => {
        if (s === "core") R[s] = JSON.parse(m.core || "{}");
        else { const d = await tx.get(shRef(s)); R[s] = d.exists() ? JSON.parse(d.data().v) : {} }
      }));
      let core = m.core || "{}", wrote = false;
      for (const s of SHARDS) {
        const changed = dirty(s);
        if (!R[s]) {
          M[s] = L0[s]; if (!changed) continue;
        } else {
          M[s] = merge3(base.h[s] || {}, L0[s], R[s]);
          if (same(M[s], R[s])) continue;
        }
        if (s === "core") M[s] = tidy(M[s]);
        const v = JSON.stringify(M[s]);
        if (new Blob([v]).size > MAX_DOC) { tooBig = true; rev[s] = base.rev[s] || 0; M[s] = L0[s]; continue }
        rev[s] = (rev[s] || 0) + 1; wrote = true;
        if (s === "core") core = v; else tx.set(shRef(s), { v });
      }
      if (wrote) tx.set(meRef(), { core, rev, t: serverTimestamp() });
    });
    if (!me || me.uid !== uid) return;
    // Người học có thể vừa làm thêm bài trong lúc chờ mạng: gộp phần đó vào kết quả trước khi ghi
    const now = readLocal(), F = {};
    for (const s of SHARDS) F[s] = merge3(baseOf(L0[s]), now[s], M[s]);
    const changed = SHARDS.some(s => !same(F[s], now[s]));
    if (changed) writeLocal(F);
    for (const s of SHARDS) {
      if (tooBig && (rev[s] || 0) === (base.rev[s] || 0) && dirty(s)) continue;
      base.h[s] = baseOf(M[s]); base.rev[s] = rev[s] || 0;
    }
    saveBase(base);
    if (changed) refresh();
    await postScore(M.core);
    if (tooBig) throw Object.assign(new Error("too big"), { code: "htv/too-big" });
  }

  let posted = "";
  async function postScore(core) {
    const w = weekId(), pts = core["n:wk:" + w] || 0, name = (me.displayName || "").slice(0, 40), hide = store.get("hideRank", false);
    const key = [me.uid, w, pts, name, hide].join("|");
    if (key === posted) return;
    const ref = doc(db, "board", w, "p", me.uid);
    if (hide) await deleteDoc(ref);
    else if (pts > 0 && name) await setDoc(ref, { name, pts, streak: store.get("streak", 1), t: serverTimestamp() });
    posted = key;
  }

  function sync() {
    if (!me) return Promise.resolve(false);
    if (running) return running;
    clearTimeout(timer); timer = null;
    setStatus("Đang đồng bộ…");
    const job = () => syncOnce();
    running = (navigator.locks ? navigator.locks.request("htv-sync", job) : job())
      .then(() => { lastSync = Date.now(); setStatus("Đã đồng bộ lúc " + new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })); return true })
      .catch(e => {
        console.warn("sync", e);
        lastSync = Date.now();
        setStatus(e.code === "htv/too-big" ? "Một phần dữ liệu quá lớn nên chưa đồng bộ được" : "Chưa đồng bộ được, sẽ tự thử lại");
        if (e.code !== "htv/too-big") later();
        return false;
      })
      .finally(() => { running = null });
    return running;
  }
  function later() {
    if (!me || timer) return;
    timer = setTimeout(() => { timer = null; sync() }, Math.max(5000 / (180000 / MIN_GAP), lastSync + MIN_GAP - Date.now()));
  }
  const unsaved = () => { const L = readLocal(), b = loadBase(); return SHARDS.some(s => !same(baseOf(L[s]), b.h[s] || {})) };

  function refresh() {
    notes = store.get("notes", []);
    try { DLIB.list = null } catch (e) { }
    calcStreak(); updBadge(); renderAuth();
    const h = location.hash.replace("#", "") || "home";
    // Chỉ vẽ lại các trang danh sách, không làm gián đoạn bài đang học
    if (/^(home|chinhta|luyenthi|nhc-\d+)$/.test(h) && !$("#mask").classList.contains("on")) render();
  }
  function setStatus(t) { status = t; document.querySelectorAll(".cloudst").forEach(e => e.textContent = t) }

  const rawSet = store.set;
  store.set = (k, v) => { rawSet(k, v); if (SYNCED(k)) later() };
  const rawAdd = window.addPts;
  window.addPts = n => { const w = weekId(); rawSet("wk", { [w]: (store.get("wk", {})[w] || 0) + n }); rawAdd(n) };
  addEventListener("storage", e => { if (e.key === "htv_notes") { notes = store.get("notes", []); updBadge() } });
  addEventListener("online", () => me && sync());
  document.addEventListener("visibilitychange", () => {
    if (!me) return;
    if (document.visibilityState === "hidden") { if (unsaved()) sync() }
    else if (Date.now() - lastSync > 60000) sync();
  });

  /* ---------- tài khoản ---------- */
  const old = store.get("user", null);
  if (old && !old.uid) { rawSet("oldMail", old.mail); rawSet("user", null) } // tài khoản thử nghiệm trước đây chỉ nằm trên máy

  onAuthStateChanged(auth, u => {
    me = u;
    rawSet("user", u ? { uid: u.uid, mail: u.email, name: u.displayName || u.email.split("@")[0] } : null);
    renderAuth(); ready = true;
    if (u) pro.load();
    if (u && !signingUp) sync();
  });

  const ERR = {
    "auth/email-already-in-use": "Email này đã có tài khoản. Bạn hãy đăng nhập.",
    "auth/invalid-credential": "Email hoặc mật khẩu chưa đúng.",
    "auth/wrong-password": "Mật khẩu chưa đúng.",
    "auth/user-not-found": "Email hoặc mật khẩu chưa đúng.",
    "auth/invalid-email": "Email chưa đúng định dạng.",
    "auth/weak-password": "Mật khẩu cần ít nhất 6 ký tự.",
    "auth/too-many-requests": "Bạn thử quá nhiều lần. Hãy đợi vài phút rồi thử lại.",
    "auth/network-request-failed": "Không có mạng. Hãy kiểm tra kết nối rồi thử lại.",
    "auth/user-disabled": "Tài khoản này đã bị khóa.",
  };
  const fail = e => { console.warn(e); const el = $("#aErr"); const t = ERR[e.code] || "Có lỗi xảy ra, bạn thử lại sau nhé."; if (el) { el.textContent = t; el.style.display = "block" } else toast(t) };
  const ERRBOX = `<div id="aErr" role="alert" class="note" style="display:none;color:var(--red2)"></div>`;
  const BTN = `class="hb h-blue" style="width:100%;justify-content:center;margin-top:16px;height:46px"`;
  const LINK = `style="color:var(--pri2);cursor:pointer"`;
  const pro = initPro({ db, user: () => me, rawSet, button: BTN });
  async function busy(form, fn) {
    const b = form.querySelector("button"); if (b.disabled) return; b.disabled = true;
    try { await fn() } catch (e) { fail(e) } finally { b.disabled = false }
  }
  function onForm(fn) { const f = $("#modal form"); f.addEventListener("submit", e => { e.preventDefault(); busy(f, fn) }) }

  window.openAuth = m => {
    const reg = m === "reg", mail = ($("#aMail") && $("#aMail").value) || store.get("oldMail", "");
    openModal(`<h3>${reg ? "Tạo tài khoản" : "Đăng nhập"}</h3><p class="muted">${reg ? "Tiến độ, sổ tay và điểm của bạn sẽ theo bạn trên mọi thiết bị." : "Chào mừng bạn quay lại!"}</p>
    <form>
     ${reg ? `<label class="field"><span>Tên hiển thị (có trên bảng xếp hạng)</span><input id="aName" required maxlength="40" autocomplete="nickname"></label>` : ""}
     <label class="field"><span>Email</span><input id="aMail" type="email" required autocomplete="email" value="${esc(mail || "")}"></label>
     <label class="field"><span>Mật khẩu</span><input id="aPass" type="password" required minlength="6" autocomplete="${reg ? "new-password" : "current-password"}" placeholder="Tối thiểu 6 ký tự"></label>
     ${ERRBOX}<button ${BTN}>${reg ? "Đăng ký" : "Đăng nhập"}</button></form>
    ${reg ? "" : `<p style="text-align:center;margin-top:12px"><a ${LINK} onclick="openReset()">Quên mật khẩu?</a></p>`}
    <p style="text-align:center;margin-top:12px" class="muted">${reg ? `Đã có tài khoản? <a ${LINK} onclick="openAuth('login')">Đăng nhập</a>` : `Chưa có tài khoản? <a ${LINK} onclick="openAuth('reg')">Đăng ký</a>`}</p>
    <div class="note">Phần bạn đã học trên máy này sẽ được gộp vào tài khoản.</div>`);
    onForm(async () => {
      const em = $("#aMail").value.trim(), pw = $("#aPass").value;
      if (reg) {
        const name = $("#aName").value.trim(); if (!name) return;
        signingUp = true;
        try {
          const c = await createUserWithEmailAndPassword(auth, em, pw);
          await updateProfile(c.user, { displayName: name });
          rawSet("user", { uid: c.user.uid, mail: em, name });
          sendEmailVerification(c.user).catch(e => console.warn(e));
        } finally { signingUp = false }
      } else await signInWithEmailAndPassword(auth, em, pw);
      localStorage.removeItem("htv_oldMail");
      closeModal(); renderAuth(); toast("Xin chào, " + store.get("user").name + "!");
      if (!(await sync())) toast("Đã đăng nhập, nhưng chưa đồng bộ được");
    });
  };
  window.openReset = () => {
    const mail = ($("#aMail") && $("#aMail").value) || "";
    openModal(`<h3>Quên mật khẩu</h3><p class="muted">Nhập email đã đăng ký, chúng tôi sẽ gửi liên kết để bạn đặt mật khẩu mới.</p>
    <form><label class="field"><span>Email</span><input id="aMail" type="email" required autocomplete="email" value="${esc(mail)}"></label>${ERRBOX}<button ${BTN}>Gửi liên kết</button></form>
    <p style="text-align:center;margin-top:12px"><a ${LINK} onclick="openAuth('login')">‹ Quay lại đăng nhập</a></p>`);
    onForm(async () => {
      const em = $("#aMail").value.trim();
      try { await sendPasswordResetEmail(auth, em) } catch (e) { if (e.code !== "auth/user-not-found") throw e }
      openModal(`<h3>Kiểm tra hộp thư</h3><p>Nếu <b>${esc(em)}</b> đã có tài khoản, bạn sẽ nhận được email đặt lại mật khẩu trong ít phút. Nhớ xem cả mục thư rác.</p>
      <button ${BTN} onclick="openAuth('login')">Đăng nhập</button>`);
    });
  };
  async function doLogout() { await signOut(auth); clearLocal(); pro.clear(); localStorage.removeItem(BASE); localStorage.removeItem("htv_hideRank"); posted = ""; setStatus(""); refresh() }
  window.logout = async () => {
    closeDrawer(); closeModal();
    if (running) await running;
    if (unsaved()) { toast("Đang lưu lên tài khoản…"); await sync() }
    if (unsaved()) {
      openModal(`<h3>Chưa lưu được lên tài khoản</h3><p>Phần bạn vừa học chưa được đồng bộ. Nếu đăng xuất bây giờ, phần đó sẽ mất.</p>
      <div class="ctl" style="justify-content:center;margin-top:16px"><button class="pill blue" onclick="closeModal()">Ở lại</button><button class="pill" id="lgForce">Vẫn đăng xuất</button></div>`);
      $("#lgForce").onclick = async () => { closeModal(); await doLogout(); toast("Đã đăng xuất") };
      return;
    }
    await doLogout(); toast("Đã đăng xuất");
  };

  window.openAccount = () => {
    if (!me) return openAuth("login");
    openModal(`<h3>☁️ Tài khoản & đồng bộ</h3><p class="muted">${esc(me.email)}</p>
    <div class="rk"><div style="flex:1"><b>Đồng bộ</b><div class="muted cloudst">${esc(status)}</div></div><button class="pill" id="acSync">Đồng bộ ngay</button></div><div id="acPro"></div>
    <form><label class="field"><span>Tên hiển thị</span><input id="aName" required maxlength="40" value="${esc(me.displayName || "")}"></label>
    <label style="display:flex;gap:8px;align-items:center;margin-top:12px"><input type="checkbox" id="acShow" ${store.get("hideRank", false) ? "" : "checked"}> Hiện tên tôi trên bảng xếp hạng</label>
    ${ERRBOX}<button ${BTN}>Lưu</button></form>
    <p style="text-align:center;margin-top:16px"><a style="color:var(--red2);cursor:pointer" onclick="openDelete()">Xóa tài khoản</a></p>`);
    $("#acSync").onclick = () => sync();
    pro.accountRow($("#acPro"));
    onForm(async () => {
      const name = $("#aName").value.trim(); if (!name) return;
      await updateProfile(me, { displayName: name });
      rawSet("user", { uid: me.uid, mail: me.email, name }); rawSet("hideRank", !$("#acShow").checked);
      renderAuth(); closeModal(); toast(await sync() ? "Đã lưu" : "Đã lưu trên máy, chưa cập nhật được bảng xếp hạng");
    });
  };
  window.openDelete = () => {
    openModal(`<h3>Xóa tài khoản</h3><p>Toàn bộ tiến độ, sổ tay và điểm trong tài khoản sẽ bị xóa và không lấy lại được.</p>
    <form><label class="field"><span>Nhập mật khẩu để xác nhận</span><input id="aPass" type="password" required autocomplete="current-password"></label>${ERRBOX}<button ${BTN}>Xóa vĩnh viễn</button></form>
    <p style="text-align:center;margin-top:12px"><a ${LINK} onclick="openAccount()">‹ Giữ tài khoản</a></p>`);
    onForm(async () => {
      if (running) await running;
      const u = me;
      await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, $("#aPass").value));
      const b = writeBatch(db);
      SHARDS.filter(s => s !== "core").forEach(s => b.delete(shRef(s)));
      b.delete(meRef()); b.delete(doc(db, "board", weekId(), "p", u.uid)); pro.refs(u.uid).forEach(x => b.delete(x));
      await b.commit();
      me = null; clearTimeout(timer); timer = null;
      await deleteUser(u); await doLogout(); closeModal(); toast("Đã xóa tài khoản");
    });
  };

  /* ---------- menu ---------- */
  const ITEM = cls => `<button ${cls} onclick="closeDrawer();openAccount()">☁️ Tài khoản & đồng bộ</button>`;
  const rawRender = window.renderAuth;
  window.renderAuth = () => { rawRender(); const b = $('#authArea [onclick="logout()"]'); if (b) b.insertAdjacentHTML("beforebegin", ITEM("")) };
  const rawDrawer = window.openDrawer;
  window.openDrawer = () => { rawDrawer(); const b = $('#drawerPn [onclick="logout()"]'); if (b) b.insertAdjacentHTML("beforebegin", ITEM('class="hb ghost"')) };

  /* ---------- bảng xếp hạng ---------- */
  let top = null;
  async function loadTop() {
    const w = weekId();
    if (top && top.w === w && Date.now() - top.at < 120000) return top;
    const col = collection(db, "board", w, "p");
    const s = await getDocs(query(col, orderBy("pts", "desc"), limit(20)));
    const list = s.docs.map(d => ({ id: d.id, ...d.data() }));
    let mine = null;
    if (me && !list.some(x => x.id === me.uid)) {
      const d = await getDoc(doc(col, me.uid));
      if (d.exists()) mine = { id: me.uid, ...d.data(), rank: 1 + (await getCount(query(col, where("pts", ">", d.data().pts), limit(1000)))).data().count };
    }
    return top = { w, at: Date.now(), list, mine };
  }
  window.openRank = async () => {
    const box = (v, t) => `<div class="rk" style="flex-direction:column;gap:2px"><b class="big">${v}</b><small class="muted">${t}</small></div>`;
    const wk = store.get("wk", {})[weekId()] || 0;
    openModal(`<h3>🏆 Bảng xếp hạng & Chuỗi ngày học</h3>
     <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:12px">${box("🔥 " + store.get("streak", 1), "ngày liên tiếp")}${box("⭐ " + store.get("pts", 0), "tổng điểm")}${box("📒 " + notes.length, "chữ đã lưu")}</div>
     <h5>Xếp hạng tuần này</h5><div id="rkList"><p class="muted">Đang tải…</p></div>
     <div class="note">Điểm tuần của bạn: ${wk}. Bảng tính lại từ đầu vào mỗi thứ Hai.</div>
     ${me ? "" : `<button ${BTN} onclick="openAuth('reg')">Đăng ký để vào bảng xếp hạng</button>`}`);
    const el = $("#rkList");
    try {
      if (me && unsaved()) { await sync(); top = null }
      const t = await loadTop();
      const row = (x, r) => `<div class="rk" ${me && x.id === me.uid ? 'style="outline:2px solid var(--pri)"' : ""}><b class="big">#${r}</b><span class="ava">${esc([...x.name][0].toUpperCase())}</span><div><b>${esc(x.name)}</b><div class="muted">${+x.pts} điểm · 🔥 ${+x.streak} ngày</div></div></div>`;
      el.innerHTML = t.list.map((x, i) => row(x, i + 1)).join("") + (t.mine ? row(t.mine, t.mine.rank) : "") || `<p class="muted">Tuần này chưa có ai ghi điểm. Hãy là người đầu tiên!</p>`;
    } catch (e) { console.warn(e); el.innerHTML = `<p class="muted">Chưa tải được bảng xếp hạng. Bạn kiểm tra mạng rồi mở lại nhé.</p>` }
  };

  /* ---------- góp ý ---------- */
  window.openContact = () => {
    openModal(`<h3>✉️ Liên hệ</h3><p class="muted">Góp ý, báo lỗi hoặc hợp tác.</p>
    <form><label class="field"><span>Họ tên</span><input id="cName" maxlength="60" value="${esc(me ? me.displayName || "" : "")}"></label>
    <label class="field"><span>Email để nhận trả lời (không bắt buộc)</span><input id="cMail" type="email" maxlength="120" value="${esc(me ? me.email : "")}"></label>
    <label class="field"><span>Nội dung</span><textarea id="cMsg" rows="4" required maxlength="2000"></textarea></label>${ERRBOX}<button ${BTN}>Gửi</button></form>`);
    onForm(async () => {
      const m = $("#cMsg").value.trim(); if (!m) return;
      await addDoc(collection(db, "feedback"), { m, name: $("#cName").value.trim(), mail: $("#cMail").value.trim(), uid: me ? me.uid : null, page: location.hash.slice(0, 100), t: serverTimestamp() });
      closeModal(); toast("Đã gửi góp ý, cảm ơn bạn!");
    });
  };
  renderAuth();
  window.__cloud = { sync, unsaved, get ready() { return ready } };
}
