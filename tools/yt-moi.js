#!/usr/bin/env node
/* Lấy video mới của các kênh đã duyệt (tools/yt-kenh.json) qua YouTube Data API rồi ghi yt-moi.json cho trang Shadowing.
   Chạy tự động mỗi ngày bằng .github/workflows/yt-moi.yml; mã truy cập nằm ở secret YT_KEY, không bao giờ ghi vào kho mã.
   Chỉ lưu mã video, tên, thời lượng, ngày đăng; không lưu video hay phụ đề. Video bị gỡ hoặc cấm nhúng sẽ tự biến mất ở lần chạy sau. */
const fs = require("fs"), path = require("path"), TOPICS = require("./topics.js");
const OUT = process.env.YT_OUT || path.join(__dirname, "..", "yt-moi.json"), API = process.env.YT_API || "https://www.googleapis.com/youtube/v3/";
const KEY = process.env.YT_KEY, PER = 30, MIN = 60, MAX = 1800;
if (!KEY) { console.log("Chưa có YT_KEY, bỏ qua."); process.exit(0) }

async function api(name, q) {
  const r = await fetch(API + name + "?" + new URLSearchParams(q), { headers: { "x-goog-api-key": KEY } });
  if (!r.ok) throw new Error(`${name}: ${r.status} ${((await r.json().catch(() => ({}))).error || {}).message || ""}`);
  return r.json();
}
const secs = d => { const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(d || ""); return m ? (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0) : 0 };
const levelOf = (t, def) => { const m = /HSK\s*-?\s*([1-9])/i.exec(t); return Math.min(6, m ? +m[1] : def) };
/* tên video thường có nhiều phần ngăn bởi | : ưu tiên phần có chữ Hán */
const han = s => (s.match(/[\u3400-\u9fff]/g) || []).length;
function titleOf(t) {
  const p = t.replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u{1F1E6}-\u{1F1FF}]/gu, "").split(/[|｜]/).map(s => s.trim()).filter(Boolean);
  const best = p.filter(s => han(s) >= 2 && !/^(学中文|中文播客|慢速中文|每天中文|中文听力|中文学习|学习中文)$/.test(s)).sort((a, b) => han(b) - han(a))[0];
  return (best || p.find(s => !/^HSK[\s\d–-]*$/i.test(s)) || t).slice(0, 90);
}
function topicOf(t) {
  const r = Object.entries(TOPICS).map(([k, re]) => [k, (t.match(re) || []).length]).sort((a, b) => b[1] - a[1])[0];
  return r[1] ? r[0] : "ds";
}

(async () => {
  const CH = JSON.parse(fs.readFileSync(process.env.YT_CH || path.join(__dirname, "yt-kenh.json"), "utf8"));
  let bad = 0; const ids = new Map();
  for (const c of CH) try {
    const ch = (await api("channels", { part: "contentDetails", forHandle: c.kenh })).items;
    if (!ch || !ch.length) throw new Error("không tìm thấy kênh");
    const pl = await api("playlistItems", { part: "contentDetails", maxResults: 50, playlistId: ch[0].contentDetails.relatedPlaylists.uploads });
    pl.items.forEach(x => ids.set(x.contentDetails.videoId, c));
  } catch (e) { bad++; console.log(`${c.ten}: ${e.message}`) }
  // hỏng quá nửa số kênh thì coi như lỗi chung: giữ nguyên danh sách cũ, báo đỏ để biết
  if (bad * 2 > CH.length) { console.error("Quá nhiều kênh lỗi, giữ danh sách cũ."); process.exit(1) }
  const all = [...ids.keys()], rows = [], n = {};
  for (let i = 0; i < all.length; i += 50)
    for (const v of (await api("videos", { part: "snippet,contentDetails,status", id: all.slice(i, i + 50).join(",") })).items) {
      const c = ids.get(v.id), s = secs(v.contentDetails.duration), t = v.snippet.title;
      if (!v.status.embeddable || v.status.privacyStatus !== "public" || v.snippet.liveBroadcastContent !== "none" || (v.contentDetails.contentRating || {}).ytRating || s < MIN || s > MAX) continue;
      const a = (v.contentDetails.regionRestriction || {}); if ((a.blocked || []).includes("VN") || (a.allowed && !a.allowed.includes("VN"))) continue;
      rows.push([v.id, levelOf(t, c.cap), topicOf(t + " " + (v.snippet.tags || []).join(" ")), titleOf(t), "", c.ten, s, v.snippet.publishedAt.slice(0, 10)]);
    }
  rows.sort((a, b) => b[7].localeCompare(a[7]) || a[0].localeCompare(b[0]));
  const keep = rows.filter(r => (n[r[5]] = (n[r[5]] || 0) + 1) <= PER);
  if (!keep.length) { console.error("Không có video nào, giữ danh sách cũ."); process.exit(1) }
  fs.writeFileSync(OUT, "[\n" + keep.map(r => JSON.stringify(r)).join(",\n") + "\n]\n");
  console.log(`${keep.length} video từ ${Object.keys(n).length} kênh, mới nhất ${keep[0][7]}`);
})().catch(e => { console.error(e.message); process.exit(1) });
