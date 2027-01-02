# Hán Tự Việt

Học tiếng Trung theo chuẩn HSK 3.0 – https://le-hye.github.io/hantuviet/

## Dữ liệu

Trang không tải thẳng các file dữ liệu lớn (`vocab.js`, `newhsk.js`, `lessons.js`, `grammar.js`, `ext.js`, `hskk.data.js`, `conv23.js`, `strokes_all.js`, `strokes_ext.js`).
Đó là các file **gốc để sửa**; `tools/build-data.js` tách chúng thành những gói nhỏ trong `d/`, và `load.js` chỉ tải gói mà trang đang mở cần.

Sau khi sửa file gốc, chạy `node tools/build-data.js` rồi commit cả thư mục `d/`. Nếu quên, GitHub Actions sẽ tự làm khi đẩy lên `main`. Đừng sửa tay trong `d/`.

Trang Shadowing (`shadow.js`) dùng mục lục `d/shi.js`, sinh từ `buildDLib()` trong `dict.js`: sửa hàm đó thì cũng phải chạy lại lệnh trên.

## Bố cục các trang

`nhapvai.js` là phần Nhập vai: máy đọc lời người kia, đến lượt người học thì ghi âm, cuối đoạn phát lại cả hai giọng. Bản ghi lưu trong trình duyệt của người học (IndexedDB `htv-rp`, 30 lượt mới nhất). Điểm lấy từ bộ nhận dạng giọng nói của trình duyệt (`ear`, `grade`): đúng chữ hoặc đúng âm được trọn điểm, sai thanh điệu được nửa điểm.

`bocuc.js` giữ màu, tranh đầu trang và kiểu bày của từng nhóm trang (giáo trình, hội thoại, từ vựng…). Trang danh sách mới thì gọi `bcHead({...})` và thêm địa chỉ trang vào `BC_PG`. Trang chủ (`home.js`) và Shadowing (`shadow.js`) có giao diện riêng, không dùng file này.

## Giọng đọc

Toàn trang dùng hai giọng: nam 云扬 (Yunyang), nữ 晓晓 (Xiaoxiao), tốc độ -8%. File ghi âm ở `audio/` (danh sách `audm.js`) và `sotay-audio/` (danh sách `idx.txt`); trang chỉ tải `audx.js`, gộp từ hai danh sách đó.

Thêm nội dung mới thì: `node tools/build-audio.js --thieu thieu.json` để biết câu nào chưa có ghi âm, `python3 tools/gen-audio.py DANH_SACH.json` để thu, rồi chạy lại `node tools/build-audio.js`.

## Video mới cho trang Shadowing

`.github/workflows/yt-moi.yml` chạy mỗi ngày, lấy video mới của các kênh trong `tools/yt-kenh.json` và ghi `yt-moi.json`. Cần secret `YT_KEY` (mã YouTube Data API v3) trong Settings → Secrets → Actions. Thêm hoặc bớt kênh thì sửa `tools/yt-kenh.json`; `cap` là trình độ HSK dùng khi tên video không ghi cấp.
