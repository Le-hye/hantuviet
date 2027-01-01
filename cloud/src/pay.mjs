// Phần tính toán của gói VIP, không đụng tới trang hay mạng để dễ kiểm thử.
const tlv = (id, v) => id + String(v.length).padStart(2, "0") + v;

export function crc16(s) {
  let c = 0xffff;
  for (let i = 0; i < s.length; i++) {
    c ^= s.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) c = (c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1) & 0xffff;
  }
  return c.toString(16).toUpperCase().padStart(4, "0");
}

// Nội dung mã VietQR chuyển khoản tới số tài khoản, kèm số tiền và nội dung chuyển khoản
export function vietQR({ bin, acc }, amount, memo) {
  const s = tlv("00", "01") + tlv("01", "12")
    + tlv("38", tlv("00", "A000000727") + tlv("01", tlv("00", bin) + tlv("01", acc)) + tlv("02", "QRIBFTTA"))
    + tlv("53", "704") + tlv("54", String(amount)) + tlv("58", "VN") + tlv("62", tlv("08", memo)) + "6304";
  return s + crc16(s);
}

// Gia hạn cộng nối tiếp vào hạn cũ nếu còn; gói không có months là trọn đời
export const FOREVER = Date.UTC(2099, 11, 31);
export function extend(until, months, now = Date.now()) {
  if (!months) return FOREVER;
  const from = new Date(Math.max(until || 0, now)), d = new Date(from);
  d.setUTCMonth(d.getUTCMonth() + months);
  if (d.getUTCDate() !== from.getUTCDate()) d.setUTCDate(0); // 31/1 + 1 tháng = ngày cuối tháng 2
  return Math.min(d.getTime(), FOREVER);
}

export function newCode(rnd = n => crypto.getRandomValues(new Uint8Array(n))) {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // bỏ các ký tự dễ nhầm
  return "HTV" + [...rnd(6)].map(x => A[x % 32]).join("");
}
