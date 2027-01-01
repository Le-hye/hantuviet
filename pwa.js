/* Bản điện thoại: đăng ký service worker (mở được khi mất mạng) và hướng dẫn cài lên màn hình chính. */
(function () {
  const ua = navigator.userAgent;
  const IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const INAPP = /FBAN|FBAV|Instagram|Zalo|TikTok|musical_ly|BytedanceWebview|Line\//i.test(ua);
  const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let ask = null; // hộp cài đặt của Chrome/Edge, chỉ có khi trình duyệt cho phép

  addEventListener("beforeinstallprompt", e => { e.preventDefault(); ask = e });
  addEventListener("appinstalled", () => { ask = null; closeModal(); toast("Đã cài Hán Tự Việt lên máy") });
  addEventListener("offline", () => toast("Mất mạng: bạn vẫn học được phần đã tải"));

  const IPHONE = `<h5>iPhone, iPad</h5><p>Bấm nút <b>Chia sẻ</b> của trình duyệt → <b>Thêm vào MH chính</b> → <b>Thêm</b>.</p>
    <div class="note">Trên iPhone, app ngoài màn hình chính có bộ nhớ riêng. Hãy đăng nhập ở cả hai nơi để giữ tiến độ học.</div>`;
  const ANDROID = `<h5>Android</h5><p>Mở trang bằng Chrome → bấm <b>⋮</b> góc trên → <b>Thêm vào màn hình chính</b> → <b>Cài đặt</b>.</p>`;

  window.openInstall = function (os) {
    const head = `<h3>📱 Cài app lên điện thoại</h3>`;
    if (installed()) return openModal(head + `<p class="muted">Bạn đang dùng bản đã cài rồi.</p>`);
    if (INAPP) return openModal(head + `<p>Bạn đang mở trang bên trong một ứng dụng khác nên chưa cài được. Hãy bấm menu <b>⋯</b> → <b>Mở bằng trình duyệt</b>, rồi bấm lại <b>Tải app</b>.</p>`);
    openModal(head + `<p class="muted">Mở nhanh từ màn hình chính, chạy toàn màn hình, xem lại được bài đã tải khi mất mạng.</p>
      ${ask && os !== "ios" ? `<button class="hb h-blue" style="width:100%;justify-content:center;margin:14px 0 4px;height:46px" onclick="htvInstall()">📲 Cài ngay trên máy này</button>` : ""}
      ${(os ? os === "ios" : IOS) ? IPHONE : os ? ANDROID : ANDROID + IPHONE}`);
  };
  window.htvInstall = async function () {
    if (!ask) return;
    const a = ask; ask = null;
    a.prompt();
    if ((await a.userChoice).outcome === "accepted") closeModal();
  };

  /* thanh trạng thái điện thoại đổi màu theo giao diện sáng/tối */
  const meta = document.querySelector('meta[name="theme-color"]');
  const tint = () => { meta.content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() };
  new MutationObserver(tint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  tint();

  if (!("serviceWorker" in navigator)) return;
  const start = async () => {
    try {
      await navigator.serviceWorker.register("sw.js");
      const reg = await navigator.serviceWorker.ready;
      const urls = performance.getEntriesByType("resource").map(x => x.name).filter(u => u.startsWith(location.origin));
      reg.active.postMessage({ type: "keep", urls });
    } catch (e) { console.warn("sw", e) }
  };
  document.readyState === "complete" ? start() : addEventListener("load", start);
})();
