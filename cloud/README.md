# Tài khoản và đồng bộ

`../cloud.js` được tạo từ `src/` bằng `npm run build`, không sửa trực tiếp. Cấu hình nằm ở `../cloud-config.js`; để trống `apiKey` thì trang chạy như cũ.

- Dữ liệu học vẫn nằm trong localStorage, mỗi lần đồng bộ được gộp theo từng mục với bản trên Firestore (`src/merge.mjs`). Thêm khóa `store` mới cần đồng bộ thì khai báo trong `src/local.mjs`.
- Quyền truy cập: `firestore.rules`. Sửa file này xong phải dán lại vào Firebase Console > Firestore > Rules.
- Góp ý của người dùng: Firebase Console > Firestore > `feedback`.
- Gói VIP: bật, giá, phần bị khóa và tài khoản ngân hàng nằm trong `../cloud-config.js` (`HTV_PRO`). Người mua chuyển khoản theo mã QR, chủ app vào Tài khoản & đồng bộ > Đơn VIP chờ duyệt rồi bấm Duyệt.
- Cấp quyền duyệt đơn: Firebase Console > Firestore, tạo tài liệu `admins/{uid}` (uid lấy ở mục Authentication). Các khoản đã thu nằm ở `paid`.
- Khóa VIP chạy trong trình duyệt, người rành kỹ thuật vẫn lách được. Mã nạp thêm sau `cloud.js` thì gọi lại `htvGate()`.

Kiểm thử: `npm install`, `npm test`, `npm run test:e2e`, `npm run test:pro` (cần Java 21 và Chrome).
