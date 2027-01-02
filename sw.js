/* Service worker của Hán Tự Việt: cho phép mở app khi mất mạng.
   - Trang và mã (cùng nguồn): lấy từ mạng trước, mất mạng mới dùng bản đã lưu → sửa trang là người học thấy ngay.
   - Dữ liệu có mã phiên bản (d/…?v=…): dùng bản đã lưu trước, mã đổi thì tải bản mới và xóa bản cũ.
   - Âm thanh .mp3: nghe lần nào lưu lần đó (tối đa AUDIO_MAX file), lần sau phát từ máy.
   - Không có danh sách file cứng: pwa.js gửi danh sách các file trang đã tải để lưu.
   Cache dùng chung nguồn le-hye.github.io nên luôn đặt tên bắt đầu bằng "htv-". */
const PAGE = "htv-page-v1", AUDIO = "htv-audio-v1", FONT = "htv-font-v1", DATA = "htv-data-v1";
const AUDIO_MAX = 600;
const ROOT = new URL("./", self.location).href;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys())
    if (k.startsWith("htv-") && ![PAGE, AUDIO, FONT, DATA].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));

const save = async (name, key, res) => { try { await (await caches.open(name)).put(key, res) } catch (e) { /* hết dung lượng: bỏ qua */ } };

const kai = u => u.startsWith(ROOT + "font/") && u.endsWith(".woff2"); // tên file có mã, đổi font là đổi tên
const versioned = u => u.startsWith(ROOT + "d/") && new URL(u).searchParams.has("v");
async function saveData(url, res) {
  const c = await caches.open(DATA);
  for (const k of await c.keys(url, { ignoreSearch: true })) if (k.url !== url) await c.delete(k);
  await save(DATA, url, res);
}
async function data(e) {
  const url = e.request.url, hit = await (await caches.open(DATA)).match(url);
  if (hit) return hit;
  const res = await fetch(e.request);
  if (res.status === 200) e.waitUntil(saveData(url, res.clone()));
  return res;
}

async function networkFirst(e, name, key) {
  try {
    // file của trang: luôn hỏi lại máy chủ, để không trộn file mới với file cũ còn trong bộ nhớ trình duyệt
    const res = await (name === PAGE ? fetch(e.request, { cache: "no-cache" }) : fetch(e.request));
    if (res.status === 200 || res.type === "opaque") e.waitUntil(save(name, key, res.clone()));
    return res;
  } catch (err) {
    const hit = await (await caches.open(name)).match(key);
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(e, name) {
  const hit = await (await caches.open(name)).match(e.request);
  if (hit) return hit;
  const res = await fetch(e.request);
  if (res.status === 200) e.waitUntil(save(name, e.request, res.clone()));
  return res;
}

/* Safari luôn xin âm thanh theo từng đoạn (Range) nên phải tự cắt đoạn từ bản đã lưu. */
async function audio(e) {
  const url = e.request.url, range = e.request.headers.get("range");
  let res = await (await caches.open(AUDIO)).match(url);
  if (!res) {
    res = await fetch(url);
    if (res.status !== 200) return res;
    const copy = res.clone();
    e.waitUntil((async () => {
      await save(AUDIO, url, copy);
      const c = await caches.open(AUDIO), keys = await c.keys();
      for (const k of keys.slice(0, Math.max(0, keys.length - AUDIO_MAX))) await c.delete(k);
    })());
  }
  const m = range && range.match(/^bytes=(\d+)-(\d*)$/);
  if (!m) return res;
  const buf = await res.arrayBuffer(), from = +m[1], to = Math.min(m[2] ? +m[2] : Infinity, buf.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${buf.byteLength}` } });
  return new Response(buf.slice(from, to + 1), { status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "audio/mpeg", "Accept-Ranges": "bytes",
    "Content-Length": String(to - from + 1), "Content-Range": `bytes ${from}-${to}/${buf.byteLength}` } });
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.hostname === "fonts.gstatic.com") return e.respondWith(cacheFirst(e, FONT));
  if (u.hostname === "fonts.googleapis.com") return e.respondWith(networkFirst(e, FONT, r));
  if (!r.url.startsWith(ROOT)) return; // Firebase, YouTube, ntfy…: để trình duyệt tự xử lý
  if (u.pathname.endsWith(".mp3")) return e.respondWith(audio(e));
  if (kai(r.url)) return e.respondWith(cacheFirst(e, FONT));
  if (versioned(r.url)) return e.respondWith(data(e));
  const home = r.mode === "navigate" && (u.origin + u.pathname === ROOT || u.pathname.endsWith("/index.html"));
  e.respondWith(networkFirst(e, PAGE, home ? ROOT : r));
});

/* Lần mở đầu tiên service worker chưa kịp chặn yêu cầu nào, nên pwa.js gửi danh sách file trang vừa tải. */
self.addEventListener("message", e => {
  if (!e.data || e.data.type !== "keep") return;
  e.waitUntil((async () => {
    for (const u of [ROOT, ...e.data.urls]) {
      if (!u.startsWith(ROOT) || u.endsWith(".mp3")) continue;
      const v = versioned(u), name = v ? DATA : kai(u) ? FONT : PAGE;
      if (await (await caches.open(name)).match(u)) continue;
      try { const res = await fetch(u); if (res.status === 200) await (v ? saveData(u, res) : save(name, u, res)) } catch (err) { /* thử lại lần mở sau */ }
    }
  })());
});
