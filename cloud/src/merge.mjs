// Gộp dữ liệu học theo từng mục: so bản trên máy và bản trên máy chủ với lần đồng bộ trước.
export function hash(v) {
  const s = JSON.stringify(v);
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

// Mục trong một phần dữ liệu có khóa dạng "loại:tên". Loại "n" là bộ đếm (điểm), cộng dồn phần chênh lệch.
const isCounter = k => k.startsWith("n:");
export const baseOf = e => Object.fromEntries(Object.entries(e).map(([k, v]) => [k, isCounter(k) ? v : hash(v)]));

const dayNo = d => Math.round(Date.parse(new Date(d).toDateString() + " UTC") / 864e5);
export function mergeStreak(a, b) {
  let [x, y] = dayNo(a.d) >= dayNo(b.d) ? [a, b] : [b, a];
  const gap = dayNo(x.d) - dayNo(y.d);
  // y nằm trong (hoặc ngay trước) chuỗi của x thì nối hai chuỗi lại
  return { d: x.d, s: gap <= x.s ? Math.max(x.s, y.s + gap) : x.s };
}

function mergeLesson(l, r) {
  if (typeof l === "number" || typeof r === "number") return Math.max(+l || 0, +r || 0);
  const n = (l.t || 0) >= (r.t || 0) ? l : r, o = n === l ? r : l;
  const res = [], A = n.res || [], B = o.res || [];
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    const a = A[i] || null, b = B[i] || null;
    res.push(a && b ? ((b.score || 0) > (a.score || 0) ? b : a) : a || b);
  }
  return { ...n, res, done: n.done || o.done, score: Math.max(n.score || 0, o.score || 0) };
}

function both(k, l, r) {
  const kind = k.split(":")[0];
  if (kind === "streak") return mergeStreak(l, r);
  if (kind === "dprog") return mergeLesson(l, r);
  if (kind === "dekt") return (l.d || 0) >= (r.d || 0) ? l : r;
  if (kind === "nhcself") return [0, 1].map(i => Math.max(l[i] || 0, r[i] || 0));
  if (kind === "nhcdone" || kind === "nhcgoal") return l || r;
  return l;
}

export function merge3(base, local, remote) {
  const out = {};
  for (const k of new Set([...Object.keys(remote), ...Object.keys(local)])) {
    const l = local[k], r = remote[k], b = base[k];
    if (isCounter(k)) { out[k] = Math.max(0, (r || 0) + (l || 0) - (b || 0)); continue; }
    const hl = l === undefined ? undefined : hash(l), hr = r === undefined ? undefined : hash(r);
    let v;
    if (hl === hr || hr === b) v = l;
    else if (hl === b) v = r;
    else v = l === undefined ? r : r === undefined ? l : both(k, l, r);
    if (v !== undefined) out[k] = v;
  }
  return out;
}

export const same = (a, b) => {
  const x = Object.keys(a), y = Object.keys(b);
  return x.length === y.length && x.every(k => k in b && JSON.stringify(a[k]) === JSON.stringify(b[k]));
};
