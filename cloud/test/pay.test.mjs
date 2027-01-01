import { test } from "node:test"; import a from "node:assert/strict";
import { crc16, vietQR, extend, newCode, FOREVER } from "../src/pay.mjs";
test("CRC theo chuẩn CCITT-FALSE", () => a.equal(crc16("123456789"), "29B1"));
test("mã VietQR đúng cấu trúc", () => {
  const q = vietQR({ bin: "970436", acc: "0123456789" }, 59000, "HTVABC234");
  a.ok(q.startsWith("00020101021238540010A00000072701240006970436011001234567890208QRIBFTTA5303704540559000" + "5802VN62130809HTVABC2346304"), q);
  a.equal(crc16(q.slice(0, -4)), q.slice(-4));
});
test("gia hạn", () => {
  const now = Date.UTC(2027, 0, 31, 5), d = x => new Date(x).toISOString().slice(0, 10);
  a.equal(d(extend(0, 1, now)), "2027-02-28");
  a.equal(d(extend(Date.UTC(2027, 5, 10), 12, now)), "2028-06-10");
  a.equal(extend(0, 0, now), FOREVER); a.equal(extend(FOREVER, 12, now), FOREVER);
});
test("mã đơn", () => a.match(newCode(), /^HTV[A-Z2-9]{6}$/));
