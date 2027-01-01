// Đọc / ghi dữ liệu học trong localStorage dưới dạng các phần (shard) gồm nhiều mục.
import { hash } from "./merge.mjs";
const P = "htv_";
const get = (k, d) => { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v) } catch (e) { return d } };
const put = (k, v) => {
  const s = JSON.stringify(v);
  if (localStorage.getItem(P + k) !== s) localStorage.setItem(P + k, s);
};
const MAPS = ["nhcdone", "nhcself", "nhcgoal"];
const LESSON_SHARDS = 12;
export const SHARDS = ["core", "custom", ...Array.from({ length: LESSON_SHARDS }, (_, i) => "p" + i)];
const shardOf = id => "p" + parseInt(hash(id).slice(-4), 36) % LESSON_SHARDS;
export const SYNCED = k => ["notes", "tests", "pts", "wk", "streak", "lastDay", "dprog", "dcustom", ...MAPS].includes(k) || k.startsWith("dekt_");

// Tuần tính theo giờ Việt Nam, bắt đầu từ thứ Hai; tên tuần là ngày thứ Hai đó.
export function weekId(t = Date.now()) {
  const d = new Date(t + 7 * 36e5);
  d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7);
  return d.toISOString().slice(0, 10);
}
const dektKeys = () => Object.keys(localStorage).filter(k => k.startsWith(P + "dekt_")).map(k => k.slice(P.length));

export function readLocal() {
  const S = Object.fromEntries(SHARDS.map(s => [s, {}])), c = S.core;
  get("notes", []).forEach(x => c["note:" + x] = 1);
  get("tests", []).forEach(x => c["test:" + x.d] = x);
  MAPS.forEach(m => Object.entries(get(m, {})).forEach(([k, v]) => c[m + ":" + k] = v));
  dektKeys().forEach(k => { const v = get(k, null); if (v) c["dekt:" + k.slice(5)] = v });
  c["n:pts"] = get("pts", 0);
  const w = weekId(); c["n:wk:" + w] = get("wk", {})[w] || 0;
  if (get("lastDay", null)) c["streak:"] = { d: get("lastDay"), s: get("streak", 1) };
  get("dcustom", []).forEach(x => S.custom["lesson:" + x.id] = x);
  Object.entries(get("dprog", {})).forEach(([k, v]) => S[shardOf(k)]["dprog:" + k] = v);
  return S;
}

// Chỉ giữ bộ đếm của tuần này trong phần dữ liệu chung
export function tidy(core) {
  const w = "n:wk:" + weekId();
  return Object.fromEntries(Object.entries(core).filter(([k]) => !k.startsWith("n:wk:") || k === w));
}

export function writeLocal(S) {
  const of = (e, p) => Object.entries(e).filter(([k]) => k.startsWith(p + ":")).map(([k, v]) => [k.slice(p.length + 1), v]);
  const c = S.core;
  put("notes", of(c, "note").map(x => x[0]));
  put("tests", of(c, "test").map(x => x[1]).sort((a, b) => a.d - b.d).slice(-50));
  MAPS.forEach(m => put(m, Object.fromEntries(of(c, m))));
  const de = of(c, "dekt"); de.forEach(([k, v]) => put("dekt_" + k, v));
  dektKeys().filter(k => !de.some(x => "dekt_" + x[0] === k)).forEach(k => localStorage.removeItem(P + k));
  put("pts", c["n:pts"] || 0);
  const w = weekId(); put("wk", { [w]: c["n:wk:" + w] || 0 });
  if (c["streak:"]) { put("lastDay", c["streak:"].d); put("streak", c["streak:"].s) }
  put("dcustom", of(S.custom, "lesson").map(x => x[1]));
  put("dprog", Object.fromEntries(SHARDS.filter(s => /^p\d/.test(s)).flatMap(s => of(S[s], "dprog"))));
}

export function clearLocal() {
  ["notes", "tests", "pts", "wk", "streak", "lastDay", "dprog", "dcustom", ...MAPS, ...dektKeys()].forEach(k => localStorage.removeItem(P + k));
}
