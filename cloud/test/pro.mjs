import { chromium } from "playwright-core"; import http from "http"; import fs from "fs"; import a from "node:assert/strict";
const CONF = (on, exams) => `window.HTV_CLOUD={apiKey:"demo",projectId:"demo-htv",appId:"x",authDomain:"x",emulator:true,minGap:1500};window.HTV_PRO={on:${on},poll:700,lock:{levels:[4,5,6,7],exams:${exams}},plans:[{id:"m1",name:"PRO 1 tháng",months:1,price:59000},{id:"y1",name:"PRO 1 năm",months:12,price:399000}],bank:{bin:"970436",name:"Ngân hàng thử",acc:"0123456789",holder:"NGUYEN VAN THU"}};`;
const serve = (port, conf) => http.createServer((q, r) => {
  const f = q.url.split("?")[0].slice(1) || "index.html", p = "../" + f, js = "text/javascript; charset=utf-8";
  if (f === "cloud-config.js") { r.writeHead(200, { "content-type": js }); return r.end(conf) }
  if (!fs.existsSync(p)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { "content-type": p.endsWith("html") ? "text/html; charset=utf-8" : js }); r.end(fs.readFileSync(p));
}).listen(port);
const srv = [serve(8124, CONF(true, false)), serve(8125, CONF(false, false)), serve(8126, CONF(true, true))];
const br = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-proxy-server"] });
const errs = []; let n = 0; const ok = (c, m) => { a.ok(c, m); console.log("ok", ++n, m) };
async function dev(port = 8124, w = 1280) {
  const c = await br.newContext({ viewport: { width: w, height: 900 } }); await c.route(u => !/127\.0\.0\.1|localhost/.test(u.hostname), r => r.abort());
  const p = await c.newPage(); p.on("pageerror", e => errs.push(e.message)); p.setDefaultTimeout(15000);
  await p.goto(`http://localhost:${port}/`); await p.waitForFunction(() => window.__cloud && __cloud.ready); return p;
}
const reg = async (p, name, mail) => { await p.evaluate(() => openAuth("reg")); await p.fill("#aName", name); await p.fill("#aMail", mail); await p.fill("#aPass", "matkhau1"); await p.click("#modal form button"); await p.waitForFunction(() => store.get("user") && !document.querySelector("#mask").classList.contains("on")); return p.evaluate(() => store.get("user").uid) };
const LOCK = "Phần này dành cho PRO";
const at = async (p, h) => { await p.evaluate(h => { closeModal(); go(h) }, h); await p.waitForTimeout(80); return p.textContent("#app") };
const modal = p => p.textContent("#modal");
const D = "http://127.0.0.1:8080/v1/projects/demo-htv/databases/(default)/documents/", own = { authorization: "Bearer owner", "content-type": "application/json" };
try {
  const T = Date.now(), [A, B, off, ex] = await Promise.all([dev(), dev(8124, 390), dev(8125), dev(8126)]);
  ok(!(await at(off, "tv-5")).includes(LOCK), "tắt PRO thì mọi thứ vẫn mở");
  await off.evaluate(() => openUpgrade()); ok(/đang được chuẩn bị/.test(await modal(off)), "tắt PRO thì bảng nâng cấp không bán gì");
  for (const h of ["tv-5", "lop-4", "nhc-4", "nhc-4-1", "nhc-20", "nhc-24", "nguphap-4", "nghe6", "hskk"]) a.ok((await at(B, h)).includes(LOCK), h);
  ok(1, "khách bị khóa HSK 4 trở lên");
  for (const h of ["home", "tv-3", "lop-2", "nhc-1-1", "nhc-13", "nhc-23", "nguphap-3", "hoithoai-3", "luyenthi", "dekt-hsk1", "w-5-3"]) a.ok(!(await at(B, h)).includes(LOCK), h);
  ok(1, "HSK 1–3 và tra từ vẫn mở");
  await B.evaluate(() => startExam("5")); ok((await modal(B)).includes("Hán Tự Việt PRO"), "thi thử HSK 5 mở bảng PRO");
  await B.evaluate(() => { closeModal(); startExam("2") }); ok(!(await modal(B)).includes("Hán Tự Việt PRO"), "thi thử HSK 2 vẫn mở");
  await ex.evaluate(() => startExam("1")); ok((await modal(ex)).includes("Hán Tự Việt PRO") && (await at(ex, "dekt-hsk1")).includes(LOCK), "cấu hình khóa đề thi có tác dụng");
  await B.evaluate(() => openUpgrade()); await B.screenshot({ path: "/tmp/plans.png" }); await B.click('[data-plan="y1"]'); ok(/Tạo tài khoản/.test(await modal(B)), "chưa đăng nhập thì mời đăng ký");

  const uB = await reg(B, '<i>Mua</i>', `b${T}@t.vn`), uA = await reg(A, "Chủ", `a${T}@t.vn`);
  const tok = async m => (await (await fetch("http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: m, password: "matkhau1", returnSecureToken: true }) })).json()).idToken;
  const H = { authorization: "Bearer " + await tok(`b${T}@t.vn`), "content-type": "application/json" };
  const st = async (u, fields, mask = "") => (await fetch(D + u + mask, fields ? { headers: H, method: "PATCH", body: JSON.stringify({ fields }) } : { headers: H })).status;
  const far = { until: { timestampValue: "2099-01-01T00:00:00Z" } };
  ok(await st("pro/" + uB, far) === 403 && await st("admins/" + uB, far) === 403 && await st("paid/HTVAAAAAA", far) === 403, "người mua không tự cấp PRO hay quyền chủ app được");
  ok(await st("orders") === 403 && await st("pro/" + uA) === 403 && await st("orders/" + uA) === 403, "không xem được đơn và hạn PRO của người khác");

  await B.evaluate(() => openUpgrade()); await B.click('[data-plan="m1"]'); await B.waitForSelector("#payNext button");
  const code = (await modal(B)).match(/HTV[A-Z2-9]{6}/)[0]; await B.waitForTimeout(200); await B.screenshot({ path: "/tmp/qr.png", fullPage: true });
  await B.evaluate(() => openUpgrade()); await B.click('[data-plan="m1"]'); await B.waitForSelector("#payNext button"); ok((await modal(B)).includes(code), "mở lại vẫn giữ mã đơn");
  ok(await st("orders/" + uB, { st: { stringValue: "ok" } }, "?updateMask.fieldPaths=st") === 403, "người mua không tự duyệt đơn được");
  await B.click("#payNext button"); await B.waitForSelector("#payWait");

  await A.evaluate(() => openAccount()); await A.waitForSelector("#acPro .rk"); await A.waitForTimeout(400); ok(!(await modal(A)).includes("chờ duyệt"), "người thường không thấy nút duyệt đơn");
  await fetch(D + "admins/" + uA, { method: "PATCH", headers: own, body: JSON.stringify({ fields: {} }) });
  await A.evaluate(() => openAccount()); await A.click("text=Mở >> visible=true"); await A.waitForSelector("[data-ok]"); await A.screenshot({ path: "/tmp/orders.png" });
  const t = await A.textContent("#ords"); ok(t.includes(code) && t.includes("<i>Mua</i>") && t.includes("Báo đã chuyển"), "chủ app thấy đơn, tên được lọc HTML");
  await A.click("[data-ok]"); await A.waitForFunction(() => !document.querySelector("#ords .rk"));
  await B.waitForFunction(() => !document.querySelector("#mask").classList.contains("on")); ok(!(await at(B, "tv-5")).includes(LOCK), "duyệt xong, máy người mua tự mở PRO");
  const until = await B.evaluate(() => store.get("pro").until); ok(until > T + 27 * 864e5 && until < T + 32 * 864e5, "hạn một tháng");
  await B.reload(); await B.waitForFunction(() => window.__cloud && __cloud.ready && store.get("user")); ok(!(await at(B, "lop-4")).includes(LOCK), "tải lại vẫn là PRO");

  await B.evaluate(() => openUpgrade()); await B.click('[data-plan="y1"]'); await B.waitForSelector("#payNext button"); ok(!(await modal(B)).includes(code), "gia hạn có mã mới"); await B.click("#payNext button"); await B.waitForSelector("#payWait");
  await A.evaluate(() => openOrders()); await A.click("[data-ok]");
  await B.waitForFunction(u => store.get("pro").until > u + 360 * 864e5, until); ok(1, "gia hạn cộng nối tiếp");
  const led = await (await fetch(D + "paid", { headers: own })).json(); ok(led.documents.length === 2, "sổ thu tiền ghi đủ hai khoản");

  await B.evaluate(() => logout()); await B.waitForFunction(() => !store.get("user")); ok((await at(B, "tv-5")).includes(LOCK), "đăng xuất thì khóa lại");
  await B.evaluate(() => openAuth("login")); await B.fill("#aMail", `b${T}@t.vn`); await B.fill("#aPass", "matkhau1"); await B.click("#modal form button"); await B.waitForFunction(() => store.get("pro")); ok(1, "đăng nhập lại có PRO");
  await B.evaluate(() => openDelete()); await B.fill("#aPass", "matkhau1"); await B.click("#modal form button"); await B.waitForFunction(() => !store.get("user"));
  ok((await fetch(D + "orders/" + uB, { headers: own })).status === 404 && (await fetch(D + "pro/" + uB, { headers: own })).status === 404, "xóa tài khoản xóa cả đơn và PRO");
  a.deepEqual(errs, []); ok(1, "không có lỗi JavaScript");
} catch (e) { console.log("FAIL", e.message.slice(0, 1200), e.stack.split("\n").filter(x => /pro\.mjs/.test(x))[0], errs); process.exitCode = 1 } finally { await br.close(); srv.forEach(s => s.close()) }
