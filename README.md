# Hán Tự Việt

Học tiếng Trung theo chuẩn HSK 3.0 – https://le-hye.github.io/hantuviet/

## Dữ liệu

Trang không tải thẳng các file dữ liệu lớn (`vocab.js`, `newhsk.js`, `lessons.js`, `grammar.js`, `ext.js`, `hskk.data.js`, `conv23.js`, `strokes_all.js`, `strokes_ext.js`).
Đó là các file **gốc để sửa**; `tools/build-data.js` tách chúng thành những gói nhỏ trong `d/`, và `load.js` chỉ tải gói mà trang đang mở cần.

Sau khi sửa file gốc, chạy `node tools/build-data.js` rồi commit cả thư mục `d/`. Nếu quên, GitHub Actions sẽ tự làm khi đẩy lên `main`. Đừng sửa tay trong `d/`.
