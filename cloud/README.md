# Tài khoản và đồng bộ

`../cloud.js` được tạo từ `src/` bằng `npm run build`, không sửa trực tiếp. Cấu hình nằm ở `../cloud-config.js`; để trống `apiKey` thì trang chạy như cũ.

- Dữ liệu học vẫn nằm trong localStorage, mỗi lần đồng bộ được gộp theo từng mục với bản trên Firestore (`src/merge.mjs`). Thêm khóa `store` mới cần đồng bộ thì khai báo trong `src/local.mjs`.
- Quyền truy cập: `firestore.rules`. Sửa file này xong phải dán lại vào Firebase Console > Firestore > Rules.
- Góp ý của người dùng: Firebase Console > Firestore > `feedback`.

Kiểm thử: `npm install`, `npm test`, `npm run test:e2e` (cần Java 21 và Chrome).
