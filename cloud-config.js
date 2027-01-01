// Cấu hình Firebase của Hán Tự Việt. Các giá trị này được phép công khai;
// quyền đọc/ghi do firestore.rules quyết định. Để trống thì trang chạy như cũ (chỉ lưu trên máy).
window.HTV_CLOUD = {
  apiKey: "AIzaSyCL7qX0SQItUHrJd8CmDwWwudPekOCYCDE",
  authDomain: "hantuviet-21cf5.firebaseapp.com",
  projectId: "hantuviet-21cf5",
  appId: "1:275387712157:web:3414f3993a04b28e350a74"
};

// Gói PRO. on: false hoặc thiếu thông tin ngân hàng thì mọi nội dung vẫn mở miễn phí.
// lock.levels: các cấp HSK cần PRO (7 là HSK 7–9); lock.exams: khóa đề thi thử.
// sell: false thì ẩn phần mua (dành cho bản app trên App Store).
// months: số tháng của gói, 0 là trọn đời. bank.bin: mã 6 số của ngân hàng theo VietQR.
window.HTV_PRO = {
  on: false,
  sell: true,
  lock: { levels: [4, 5, 6, 7], exams: false },
  plans: [
    { id: "m1", name: "PRO 1 tháng", months: 1, price: 59000 },
    { id: "y1", name: "PRO 1 năm", months: 12, price: 399000 }
  ],
  bank: { bin: "", name: "", acc: "", holder: "" }
};
