/* ================= Trang Shadowing (#shadowing) =================
   Ô tạo bài từ video (YouTube, TikTok, file trên máy, văn bản) · lọc theo trình độ, mục tiêu, chủ đề · thẻ bài xếp thành hàng.
   Mục lục bài có sẵn: gói d/shi.js (tools/build-data.js sinh ra, cùng mã bài với buildDLib). Trang học từng câu vẫn là renderL() trong lesson.js, tab "sh".
   Bài không có lời thoại (nosub): chia video thành từng đoạn vài giây để nghe và nhại. Tiến độ: dprog["sh:"+mã bài] nên tự đồng bộ theo tài khoản.
   File người dùng tải lên chỉ nằm trên máy họ (IndexedDB "htv-media"), không gửi đi đâu. */
document.head.insertAdjacentHTML("beforeend",`<style>
.sd-h{display:flex;align-items:center;gap:10px;margin:22px 0 14px;flex-wrap:wrap}.sd-h h1{font-size:26px;font-weight:800;letter-spacing:-.4px;margin-right:auto}
.sd-v{height:44px;padding:0 20px;border-radius:13px;background:var(--card);border:1px solid var(--line2);font-weight:700;display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.sd-v:hover{border-color:var(--tx3)}.sd-v.on{background:var(--son);border-color:var(--son);color:#fff}
.sd-i{width:18px;height:18px;flex-shrink:0}
.sd-hero{display:grid;grid-template-columns:1fr 250px;gap:28px;align-items:center;border-radius:20px;padding:22px 26px 24px;color:#fff;background:linear-gradient(120deg,var(--son),var(--son2))}
.sd-hero h2{font-size:23px;font-weight:800;letter-spacing:-.3px;margin-bottom:16px;text-wrap:balance}
.sd-tabs{display:flex;gap:2px}
.sd-tabs button{height:44px;padding:0 20px;border-radius:13px 13px 0 0;background:#e9d3cb;color:#6d4a43;font-weight:700;display:flex;align-items:center;gap:8px;white-space:nowrap}
.sd-tabs .on{background:var(--card);color:var(--son)}[data-theme=dark] .sd-tabs .on,:root:not([data-theme=light]) .sd-tabs .on{color:var(--red2)}
.sd-box{background:var(--card);color:var(--tx);border-radius:0 16px 16px 16px;padding:16px}
.sd-f{display:grid;grid-template-columns:minmax(0,1fr) 160px 190px auto;gap:12px;align-items:end}
.sd-f label>span,.sd-sub label>span{display:block;font-size:14px;font-weight:600;color:var(--tx2);margin-bottom:6px}
.sd-f input:not([type=file]),.sd-f select,.sd-box textarea,.sd-file{width:100%;height:48px;border-radius:12px;border:1px solid var(--line2);background:var(--card2);color:var(--tx);padding:0 14px;font:inherit;outline:none}
.sd-box textarea{height:auto;padding:12px 14px;resize:vertical;display:block}
.sd-f :focus-visible,.sd-box textarea:focus{border-color:var(--son)}
.sd-file{display:flex;align-items:center;gap:10px;cursor:pointer;overflow:hidden;white-space:nowrap;color:var(--tx2);border-style:dashed}.sd-file span{overflow:hidden;text-overflow:ellipsis}
.sd-go{height:48px;padding:0 22px;border-radius:12px;background:var(--vang);color:#5c0d14;font-weight:800;white-space:nowrap}.sd-go:disabled{opacity:.45;cursor:default}
.sd-go:not(:disabled):hover{background:#ffdc92}
.sd-msg{font-size:13.5px;color:var(--tx2);margin-top:10px}.sd-msg:empty{display:none}.sd-sub{margin-top:12px}
.sd-art{position:relative;height:168px;border-radius:18px;background:#fff8ec;color:var(--son);display:grid;place-items:center;transform:rotate(-3deg);overflow:hidden}
.sd-art b{font:600 62px/1 var(--hz)}.sd-art svg{position:absolute;left:0;right:0;bottom:16px;width:100%;height:30px}
.sd-art i{position:absolute;right:12px;top:12px;width:34px;height:26px;border-radius:8px;background:var(--son);display:grid;place-items:center}.sd-art i:after{content:"";border-left:10px solid #fff8ec;border-top:6px solid transparent;border-bottom:6px solid transparent;margin-left:2px}
.sd-bar{display:flex;gap:10px;margin:16px 0 12px;flex-wrap:wrap;align-items:center}
.sd-sel{height:42px;border-radius:99px;background:var(--card);border:1px solid var(--line2);display:inline-flex;align-items:center;padding:0 4px 0 16px;gap:2px;color:var(--tx2)}
.sd-sel select{height:38px;border:0;background:var(--card);color:var(--tx);font:inherit;font-weight:700;outline:none;border-radius:99px;padding:0 6px;cursor:pointer}
.sd-sel:focus-within{border-color:var(--tx3)}
.sd-plan{height:42px;padding:0 18px;border-radius:99px;background:var(--card);border:1px solid var(--son);color:var(--son);font-weight:700;display:inline-flex;align-items:center;gap:8px}
:root:not([data-theme=light]) .sd-plan{color:var(--red2)}.sd-plan.on,:root:not([data-theme=light]) .sd-plan.on{background:var(--son);color:#fff}
.sd-q{margin-left:auto;width:260px;height:42px;border-radius:99px;border:1px solid var(--line2);background:var(--card);padding:0 18px;outline:none}.sd-q:focus{border-color:var(--tx3)}
.sd-chips{display:flex;gap:9px;flex-wrap:wrap}
.sd-chips button{height:40px;padding:0 15px;border-radius:99px;display:inline-flex;align-items:center;gap:8px;font-weight:600;white-space:nowrap;color:var(--tx);border:1px solid color-mix(in srgb,var(--c) 35%,transparent);background:color-mix(in srgb,var(--c) 11%,var(--card))}
.sd-chips svg{color:var(--c)}:root:not([data-theme=light]) .sd-chips svg{color:color-mix(in srgb,var(--c) 55%,#fff)}.sd-chips button:hover{border-color:var(--c)}
.sd-chips .on{background:var(--c);border-color:var(--c);color:#fff}.sd-chips .on svg{color:#fff}
.sd-s{display:flex;align-items:center;gap:12px;margin:30px 0 14px}.sd-s h2{font-size:22px;font-weight:800;letter-spacing:-.3px}.sd-s .muted{flex:1}
.sd-s button{height:38px;padding:0 16px;border-radius:99px;background:var(--card);border:1px solid var(--line2);font-weight:700;font-size:14px;white-space:nowrap}.sd-s button:hover{border-color:var(--tx3)}
.sd-rw{position:relative}
.sd-row{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 72px)/5);gap:18px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:2px 0 6px}.sd-row::-webkit-scrollbar{display:none}
.sd-nx{position:absolute;top:50px;width:46px;height:46px;border-radius:50%;background:#fff;color:#14203a;font-size:24px;line-height:1;box-shadow:0 8px 22px -6px rgba(0,0,0,.45);z-index:2}.sd-nx.r{right:-10px}.sd-nx.l{left:-10px}.sd-nx[hidden]{display:none}
.sd-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px 18px;margin-top:4px}
.sd-c{scroll-snap-align:start;text-align:left;display:flex;flex-direction:column;min-width:0}
.sd-t{width:100%;aspect-ratio:16/9;border-radius:15px;position:relative;overflow:hidden;color:#fff;background:linear-gradient(140deg,var(--c),color-mix(in srgb,var(--c) 52%,#10131f));display:grid;place-items:center;padding:10px 16px 34px;transition:filter .15s}
.sd-c:hover .sd-t{filter:brightness(1.1)}
.sd-t:has(img)>.hz{opacity:0}.sd-t>svg{position:absolute;right:-12px;top:-12px;width:92px;height:92px;opacity:.16}
.sd-t .hz{font-size:21px;line-height:1.35;font-weight:600;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;position:relative}
.sd-t img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sd-b{position:absolute;bottom:8px;height:25px;padding:0 9px;border-radius:99px;background:rgba(0,0,0,.72);font-size:13px;font-weight:700;display:flex;align-items:center;gap:5px}.sd-b.l{left:8px}.sd-b.r{right:8px}.sd-b svg{width:14px;height:14px;color:var(--vang)}
.sd-p{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(255,255,255,.25)}.sd-p i{display:block;height:100%;background:var(--vang)}
.sd-n{font-size:17px;line-height:1.4;font-weight:600;margin-top:10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sd-m{font-size:14px;line-height:1.45;color:var(--tx2);margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sd-k{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:8px;font-size:13px;color:var(--tx2)}
.sd-k b{font-weight:600;color:var(--tx);padding:3px 9px;border-radius:7px;background:color-mix(in srgb,var(--c) 15%,var(--card))}
.sd-days{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.sd-days button{text-align:left;border-radius:14px;background:var(--card);border:1px solid var(--line);padding:12px 14px;min-width:0}.sd-days button:hover{border-color:var(--tx3)}
.sd-days small{display:flex;justify-content:space-between;color:var(--tx2);font-size:13px}.sd-days .hz{display:block;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.sd-days .ok{border-color:var(--grn)}.sd-days .ok small b{color:var(--grn)}.sd-days .now{border-color:var(--son);box-shadow:inset 0 0 0 1px var(--son)}
.sd-seg{font-size:34px;font-weight:800;font-variant-numeric:tabular-nums}
.vlay>*,.vlay .card{min-width:0}.vrow{flex-wrap:wrap}.vrow .tg,.vrow .muted{white-space:nowrap}@media (max-width:980px){.vlay>div{display:contents}.vlay .vpanel{order:1}.vlay>div>.card{order:2;margin-top:0!important}}@media (max-width:420px){.vrow .tg{padding:0 8px}}
.ytw video{position:absolute;inset:0;width:100%;height:100%;background:#000}
@media (max-width:1100px){.sd-row{grid-auto-columns:calc((100% - 36px)/3)}.sd-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.sd-hero{grid-template-columns:minmax(0,1fr)}.sd-art{display:none}.sd-days{grid-template-columns:repeat(4,1fr)}}
@media (max-width:720px){.sd-h{margin:14px 0 12px;gap:8px}.sd-h h1{flex:1 0 100%;font-size:23px}.sd-v{flex:1 0 40%;justify-content:center;padding:0 6px;height:42px;font-size:14px}.sd-h .sd-i{display:none}
 .sd-hero{margin:0 -16px;border-radius:0;padding:18px 16px 20px}.sd-hero h2{font-size:20px;margin-bottom:12px}.sd-tabs button{padding:0 11px;font-size:14px;gap:6px}.sd-tabs .sd-i{width:16px}.sd-f{grid-template-columns:1fr 1fr}.sd-f>:first-child,.sd-f .sd-go{grid-column:1/-1}.sd-box{padding:14px}
 .sd-bar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.sd-sel{padding-left:14px;min-width:0;font-size:14px;white-space:nowrap}.sd-sel select{flex:1;min-width:0;width:0}.sd-sel:nth-child(2){grid-column:1/-1;order:-1}.sd-plan{font-size:14px;justify-content:center;padding:0 8px}.sd-q{width:auto;min-width:0;margin:0}
 .sd-chips{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px;scrollbar-width:none}.sd-chips::-webkit-scrollbar{display:none}
 .sd-row{grid-auto-columns:62%;gap:12px;margin:0 -16px;padding:2px 16px 6px;scroll-padding:16px}.sd-nx{display:none}.sd-grid{grid-template-columns:1fr 1fr;gap:18px 12px}.sd-days{grid-template-columns:1fr 1fr}
 .sd-s{margin:24px 0 12px}.sd-s h2{font-size:19px}.sd-t{padding:8px 10px 32px}.sd-t .hz{font-size:18px}.sd-n{font-size:16px}.sd-b{font-size:12px;padding:0 7px}}
</style>`);

const SD_P={all:'<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
 new:'<path d="M12 21v-9M12 12c0-4-3-6-8-6 0 4 3 6 8 6zM12 14c0-4 3-7 8-7 0 4-3 7-8 7z"/>',
 ds:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',gd:'<circle cx="8.5" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 6.500-6s6.500 2 6.500 6M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.500.8 4 2.700 4 5.500"/>',
 an:'<path d="M3 11h18a9 9 0 0 1-6 8.500H9A9 9 0 0 1 3 11zM8 7V4M12 7V3M16 7V4"/>',ms:'<path d="M5 8h14l1 13H4zM8.500 8a3.500 3.500 0 0 1 7 0"/>',
 dl:'<path d="M21 3 3 10l7 3 3 7z"/><path d="M21 3 10 13"/>',sk:'<path d="M12 20S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11-8.500 11z"/>',
 ht:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3.500 3 8.500 3 12 0v-5"/>',cv:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
 kd:'<path d="M3 20h18M5 16l5-6 4 3 6-8M15 5h5v5"/>',vh:'<path d="M3 9l9-5 9 5zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>',
 yt:'<rect x="2.500" y="5" width="19" height="14" rx="4"/><path d="M10 9v6l5-3z" fill="currentColor"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',tx:'<path d="M5 5h14M5 10h14M5 15h9M5 20h6"/>',
 lib:'<path d="M5 4v16M10 4v16M14 5l4.500 15"/>',mine:'<rect x="3" y="5" width="12" height="14" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',short:'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18h2"/>',
 ear:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
 plan:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h7"/>'};
/* hình đi kèm chữ nên ẩn với trình đọc màn hình; nút chỉ có hình thì dùng UI() trong icons.js */
const sdI=n=>`<svg class="sd-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SD_P[n]}</svg>`;
const SD_T={ds:["Đời sống","#2563eb"],gd:["Gia đình, bạn bè","#be3a72"],an:["Ăn uống","#c2570c"],ms:["Mua sắm","#a1620a"],dl:["Du lịch, đi lại","#0b7a8f"],sk:["Sức khỏe, thể thao","#15803d"],ht:["Học tập","#6d3fd1"],cv:["Công việc","#3f5573"],kd:["Kinh doanh","#8a6116"],vh:["Văn hóa","#a91b26"],me:["Video của bạn","#9f1239"]};
const SD_GOAL={"":["Chưa chọn",[]],gt:["Giao tiếp hằng ngày",["ds","gd","an","ms","sk"]],dl:["Đi du lịch",["dl","an","ms"]],cv:["Đi làm",["cv","kd"]],hsk:["Học theo sách HSK",[]]};
/* Video YouTube dự phòng cho mục Khám phá, chỉ hiện khi chưa có yt-moi.json (danh sách tự cập nhật mỗi ngày, xem tools/yt-moi.js): phát bằng trình phát nhúng của YouTube, trang không lưu video hay phụ đề.
   [mã YouTube, trình độ, chủ đề, tên chữ Hán, nghĩa, kênh, số giây] */
const SD_YT=[
 ["KoWJ7YrCuf0", 1, "ds", "我爱星期日", "Tôi yêu Chủ nhật", "Mandarin Click", 161],
 ["iBxODc9EYOk", 1, "ms", "买苹果", "Mua táo", "Mandarin Click", 197],
 ["QsIZAfU4ysw", 1, "ds", "初级中文视频日志", "Vlog chậm, chỉ dùng từ HSK 1", "jiayouchinese", 637],
 ["rbLlUXT72C4", 1, "gd", "我的家", "Gia đình tôi", "Mandarin Click", 210],
 ["Ebme2W0yF18", 1, "an", "我爱吃披萨", "Tôi thích ăn pizza", "Mandarin Click", 152],
 ["GxSqTx9l1Oo", 1, "ht", "胡安学中文", "Juan học tiếng Trung", "Mandarin Click", 153],
 ["PcergOJuC1M", 1, "ds", "一周的生活", "Cuộc sống trong một tuần", "Mandarin Click", 327],
 ["OBIrTIVxOhU", 1, "ds", "猫和狗", "Mèo và chó", "Mandarin Click", 196],
 ["o51Dsn7YTjw", 1, "ds", "玛丽的生活", "Cuộc sống của Mary", "Mandarin Click", 209],
 ["l5eMUEGHv5Y", 1, "ds", "日常中文听力", "Nghe tiếng Trung đời thường", "Chilling Chinese", 268],
 ["GbDCWkTeOgA", 1, "ms", "忘带钱了", "Quên mang tiền", "Storytime in Chinese", 322],
 ["iamQclBCfoY", 2, "sk", "我感冒了", "Tôi bị cảm rồi", "Mandarin Click", 383],
 ["ive5H8hCBFs", 2, "ms", "在超市买东西", "Đi siêu thị mua đồ", "jiayouchinese", 440],
 ["TAvSslliSQw", 2, "ds", "早上", "Buổi sáng", "Mandarin Click", 142],
 ["oLHfnK9IVZs", 2, "an", "我的一日三餐", "Một ngày tôi ăn gì", "jiayouchinese", 960],
 ["ysSWaCguaQY", 2, "cv", "新工作", "Công việc mới", "Mandarin Click", 198],
 ["kvG7QF89Ddo", 2, "cv", "工作面试", "Phỏng vấn xin việc", "Easy Chinese Club", 664],
 ["_LSjOuxbAts", 2, "ht", "大学生活", "Cuộc sống đại học", "Mandarin Click", 458],
 ["5QsC5JUnt0o", 2, "gd", "看朋友", "Thăm bạn", "Mandarin Click", 199],
 ["R-FEgwP-yVs", 2, "cv", "工作和假期", "Công việc và kỳ nghỉ", "Mandarin Click", 167],
 ["AJWSQh6FKfU", 2, "dl", "小王在北京", "Tiểu Vương ở Bắc Kinh", "Mandarin Click", 177],
 ["wzNw1VVtGBo", 2, "sk", "王医生", "Bác sĩ Vương", "Mandarin Click", 196],
 ["V6SrjHDisDs", 2, "ds", "慢速中文视频日志", "Vlog tiếng Trung chậm", "ShuoshuoChinese", 482],
 ["ETiCICpcmmc", 3, "ds", "我的生活", "Cuộc sống của tôi", "Mandarin Click", 354],
 ["b1QIeHCcKK4", 3, "ms", "逛中国超市", "Dạo siêu thị Trung Quốc", "Chinese with Nicole", 1079],
 ["wZDej3Logc4", 3, "sk", "慢慢吃，对身体好", "Ăn chậm tốt cho sức khỏe", "Chinese Daily Podcast", 868],
 ["kVsxl4gbPrw", 3, "vh", "春节为什么这么重要？", "Vì sao Tết quan trọng đến vậy", "Chinese Daily Podcast", 947],
 ["FxRYdtmnhdc", 3, "dl", "和朋友一起逛顺德", "Cùng bạn khám phá Thuận Đức", "Chinese with Nicole", 1685],
 ["axmAzYilZKA", 3, "ds", "快节奏生活和慢生活", "Sống nhanh và sống chậm", "Chinese Daily Podcast", 1174],
 ["k9KCJsU0DKU", 3, "cv", "面试前要准备什么？", "Chuẩn bị gì trước khi phỏng vấn", "Chinese Daily Podcast", 1296],
 ["dXmVSbZLf-I", 4, "ds", "选择", "Lựa chọn", "Mandarin Click", 298],
 ["Ao4DU5yfCco", 4, "vh", "中国人了解世界吗？", "Người Trung Quốc hiểu thế giới đến đâu", "Mandarin Corner", 847],
 ["rEKiitMeHxk", 4, "sk", "多喝热水", "Uống nhiều nước nóng", "Chill Chinese", 1091],
 ["V1xjCi-1EKU", 4, "ds", "聊聊习惯", "Trò chuyện về thói quen", "Learn Chinese Through Podcast", 1623],
 ["ZoYg34o8rqI", 4, "ms", "逛菜市场", "Dạo chợ ở Trung Quốc", "Mandarin Corner", 2654],
 ["-ownBOodoXw", 4, "kd", "一小时商务中文", "Một giờ tiếng Trung thương mại", "每日中文课", 3573]];
let SHI=[]; /* load.js gán khi tải xong gói shi */
const SD={view:"lib",tab:"yt",lv:"",topic:"",st:"",q:"",lim:20,plan:false,sec:false};

/* ---------- thẻ bài ---------- */
/* mọi bài về cùng một dạng: {id,lv,tp,t,vi,sub,zh,n,sec,own,yt} */
const sdRow=r=>({id:r[0],lv:r[1],tp:r[2],t:/^n6-/.test(r[0])?r[6]:r[3],vi:r[4],sub:/^n6-/.test(r[0])?"Nghe hiểu HSK 6 · "+r[3]:r[5],zh:r[6],n:r[7],sec:Math.max(4,Math.round(r[8]/3.6+r[7]*.5)),key:r[0].replace(/-\d+$/,""),bk:/^nh[1-4]-/.test(r[0])});
const sdMine=()=>store.get("dcustom",[]).slice().reverse().map(c=>{const z=(c.sent[0]||{}).zh||"",l=c.sent[c.sent.length-1]||{};return{id:c.id,lv:c.lvl||0,tp:"me",t:c.title,vi:"",sub:c.nosub?"Nghe và nhại theo từng đoạn":c.sub,zh:z||(c.file?"我的视频":"视频跟读"),n:c.nosub?0:c.sent.length,sec:c.dur||l.e||0,own:1,yt:c.yt,key:c.id}});
let SD_NEW=[];
function sdYtLoad(){if(SD.yt)return;SD.yt=1;fetch("yt-moi.json").then(r=>r.ok?r.json():[]).then(a=>{SD_NEW=a.filter(r=>/^[\w-]{11}$/.test(r[0])&&SD_T[r[2]]);if(SD_NEW.length&&h0()==="shadowing")sdBody()}).catch(()=>{SD.yt=0})}
const sdYt=()=>(SD_NEW.length?SD_NEW:SD_YT).map(r=>({id:"yt_"+r[0],lv:r[1],tp:r[2],t:r[3],vi:r[4],sub:r[5],zh:r[3],n:0,sec:r[6],yt:r[0],key:r[0]}));
/* bài ảo cho video Khám phá, dùng trong getLesson() */
function sdYtLesson(id){const k=id.slice(3),r=[...SD_NEW,...SD_YT].find(r=>r[0]===k);if(!r)return/^[\w-]{11}$/.test(k)?{id,lv:0,title:"Video YouTube",auto:1,yt:k,nosub:1,sent:sdSegs(60)}:undefined;return{id,lv:r[1],title:r[3],sub:r[5],src:r[5],yt:r[0],nosub:1,sent:sdSegs(r[6])}}
const sdProg=id=>dProg()["sh:"+id];
const sdStat=id=>{const p=sdProg(id);return p?p.done?"done":"doing":"todo"};
function sdCard(x){const p=sdProg(x.id),T=SD_T[x.tp];
  return `<button class="sd-c" style="--c:${T[1]}" onclick="sdOpen('${x.id}',${x.own?1:0})"><span class="sd-t">${x.yt?`<span class="hz">${esc(x.zh)}</span><img src="https://i.ytimg.com/vi/${x.yt}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">`:sdI(x.own?"yt":x.tp)+`<span class="hz">${esc(x.zh)}</span>`}
   ${x.n?`<span class="sd-b l">${sdI("ear")}${x.n} câu</span>`:""}${x.sec?`<span class="sd-b r">${sdI("clock")}${fmtT(x.sec)}</span>`:""}${p&&!p.done?`<span class="sd-p"><i style="width:${p.score}%"></i></span>`:""}</span>
   <span class="sd-n ${/[\u4e00-\u9fff]/.test(x.t)?"hz":""}">${esc(x.t)}</span><span class="sd-m">${esc([x.vi,x.sub].filter(Boolean).join(" · "))}</span>
   <span class="sd-k"><b>${T[0]}</b><span>${p?p.done?"Đã xong":"Đang học "+p.score+"%":x.lv?LV_INFO[x.lv].n:""}</span></span></button>`}
function sdOpen(id,own){store.set("ltab","sh");go((own?"vd-":"ct-")+id)}
const sdHead=(t,n,all)=>`<div class="sd-s"><h2>${t}</h2><span class="muted">${n||""}</span>${all?`<button onclick="${all}">Xem tất cả</button>`:""}</div>`;
const sdCards=a=>`<div class="sd-rw"><button class="sd-nx l" hidden onclick="sdSlide(this,-1)" aria-label="Xem các bài trước">‹</button><div class="sd-row" onscroll="sdArr(this)">${a.map(sdCard).join("")}</div><button class="sd-nx r" ${a.length>5?"":"hidden"} onclick="sdSlide(this,1)" aria-label="Xem các bài tiếp theo">›</button></div>`;
function sdSlide(b,d){const r=b.parentElement.querySelector(".sd-row");r.scrollBy({left:d*r.clientWidth*.9,behavior:"smooth"})}
function sdArr(r){const w=r.parentElement;w.querySelector(".l").hidden=r.scrollLeft<20;w.querySelector(".r").hidden=r.scrollLeft+r.clientWidth>r.scrollWidth-20}

/* ---------- lọc ---------- */
function sdList(){const q=strip(SD.q.trim());
  let a=SD.view==="mine"?sdMine():SD.view==="yt"?sdYt():SHI.map(sdRow);
  if(SD.view==="short")a=a.filter(x=>x.n<=4);
  if(SD.view!=="mine"){if(SD.lv)a=a.filter(x=>x.lv===+SD.lv);if(SD.topic)a=a.filter(x=>x.tp===SD.topic)}
  if(SD.st)a=a.filter(x=>sdStat(x.id)===SD.st);
  if(q)a=a.filter(x=>strip([x.t,x.vi,x.sub,x.zh].join(" ")).includes(q));
  return a}
/* gợi ý: bài chưa xong, hợp mục tiêu, mỗi bài sách lấy một đoạn, xen kẽ chủ đề */
function sdPick(a,n){const g=store.get("shgoal",""),want=(SD_GOAL[g]||SD_GOAL[""])[1],seen=new Set(),by={};
  a.forEach(x=>{if(sdStat(x.id)!=="todo"||seen.has(x.key)||x.n<3||(want.length&&!want.includes(x.tp))||(g==="hsk"&&!x.bk))return;seen.add(x.key);(by[x.tp]=by[x.tp]||[]).push(x)});
  if(g==="hsk")return Object.values(by).flat().sort((x,y)=>x.id.localeCompare(y.id,"en",{numeric:true})).slice(0,n);
  const out=[],G=Object.values(by);for(let i=0;out.length<n&&G.some(l=>l[i]);i++)G.forEach(l=>{if(l[i]&&out.length<n)out.push(l[i])});return out}
/* xếp mỗi bài sách một đoạn lên trước để một hàng không lặp cùng tên */
function sdMix(a){const s=new Set(),x=[],y=[];a.forEach(r=>{if(r.n>=3&&!s.has(r.key)){s.add(r.key);x.push(r)}else y.push(r)});return x.concat(y)}
/* lộ trình: 30 bài trải đều trình độ đang chọn, mỗi ngày một bài, giữ nguyên thứ tự trong sách */
function sdPlan(){const lv=+SD.lv||1;let a=SHI.map(sdRow).filter(x=>x.lv===lv&&x.n>=3&&!x.id.startsWith("c"));const s=new Set();a=a.filter(x=>!s.has(x.key)&&s.add(x.key)).length>=30?(s.clear(),a.filter(x=>!s.has(x.key)&&s.add(x.key))):a;
  const n=Math.min(30,a.length);return Array.from({length:n},(_,i)=>a[Math.floor(i*a.length/n)])}

/* ---------- vẽ trang ---------- */
function renderShadow(){
  if(!SD.init){SD.init=1;SD.lv=store.get("shlv",String(Math.min(6,+HM.lv)))}
  const opt=(o,v)=>o.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?"selected":""}>${t}</option>`).join("");
  $("#app").innerHTML=`<div class="sd-h"><h1>Shadowing</h1>${[["lib","Thư viện"],["yt","Khám phá"],["mine","Video của tôi"],["short","Bài ngắn"]].map(([k,t])=>`<button class="sd-v" data-v="${k}" onclick="sdSet({view:'${k}',topic:'',st:'',plan:false})">${sdI(k)}${t}</button>`).join("")}</div>
  <section class="sd-hero"><div><h2>Biến video bạn thích thành bài luyện nói đuổi</h2>
    <div class="sd-tabs">${[["yt","YouTube, TikTok"],["up","Tải lên"],["tx","Văn bản"]].map(([k,t])=>`<button data-t="${k}" onclick="sdTab('${k}')">${sdI(k)}${t}</button>`).join("")}</div><form class="sd-box" id="sdForm" onsubmit="event.preventDefault();sdMake()"></form></div>
   <div class="sd-art" aria-hidden="true"><i></i><b>跟读</b><svg viewBox="0 0 250 30" preserveAspectRatio="none">${Array.from({length:42},(_,i)=>{const h=4+22*Math.abs(Math.sin(i*.9)*Math.cos(i*.33));return `<rect x="${i*6+1}" y="${(15-h/2).toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.500" fill="${i<18?"#a91b26":"#eebfae"}"/>`}).join("")}</svg></div></section>
  <div class="sd-bar"><label class="sd-sel">Trình độ: <select onchange="sdSet({lv:this.value})" id="sdLv">${opt([["","Tất cả"],...[1,2,3,4,5,6].map(l=>[l,LV_INFO[l].n])],SD.lv)}</select></label>
   <label class="sd-sel">Mục tiêu: <select onchange="store.set('shgoal',this.value);sdSet({view:'lib',topic:'',st:'',plan:false})">${opt(Object.entries(SD_GOAL).map(([k,v])=>[k,v[0]]),store.get("shgoal",""))}</select></label>
   <button class="sd-plan" onclick="sdSet({view:'lib',plan:!SD.plan,topic:'',st:''})">${sdI("plan")}Lộ trình 30 ngày</button>
   <label class="sd-sel">Tiến độ: <select id="sdSt" onchange="sdSet({st:this.value,plan:false})">${opt([["","Tất cả"],["todo","Chưa học"],["doing","Đang học"],["done","Đã xong"]],SD.st)}</select></label>
   <input class="sd-q" type="search" placeholder="Tìm bài" aria-label="Tìm bài Shadowing" value="${esc(SD.q)}" oninput="SD.q=this.value;SD.lim=20;SD.plan=false;sdBody()"></div>
  <div class="sd-chips" id="sdChips"></div><div id="sdBody"></div><div style="height:30px"></div>`;
  sdTab(SD.tab);sdBody();sdYtLoad();document.title="Shadowing – Hán Tự Việt"}
function sdSet(o){Object.assign(SD,o,{lim:20});if(o.lv!=null)store.set("shlv",o.lv);sdBody()}
function sdBody(){
  document.querySelectorAll(".sd-v").forEach(b=>{b.classList.toggle("on",b.dataset.v===SD.view);b.setAttribute("aria-pressed",b.dataset.v===SD.view)});
  $(".sd-plan").classList.toggle("on",SD.plan);$("#sdLv").value=SD.lv;$("#sdSt").value=SD.st;
  const ch=$("#sdChips");ch.hidden=SD.view==="mine";ch.style.display=SD.view==="mine"?"none":"";
  ch.innerHTML=[["","Toàn bộ","#55606f","all"],...Object.entries(SD_T).filter(([k])=>k!=="me").map(([k,v])=>[k,v[0],v[1],k])].map(([k,t,c,i])=>`<button style="--c:${c}" class="${SD.topic===k?"on":""}" aria-pressed="${SD.topic===k}" onclick="sdSet({topic:'${k}',plan:false})">${sdI(i)}${t}</button>`).join("");
  const a=sdList(),el=$("#sdBody"),lvT=SD.lv?LV_INFO[SD.lv].n:"mọi trình độ";
  if(SD.plan){const P=sdPlan(),now=P.findIndex(x=>sdStat(x.id)!=="done");
    el.innerHTML=sdHead("Lộ trình 30 ngày",`${LV_INFO[+SD.lv||1].n} · mỗi ngày một bài · đã xong ${P.filter(x=>sdStat(x.id)==="done").length}/${P.length}`)+`<div class="sd-days">${P.map((x,i)=>{const d=sdStat(x.id)==="done";return `<button class="${d?"ok":i===now?"now":""}" onclick="sdOpen('${x.id}')"><small><span>Ngày ${i+1}</span><b>${d?"Đã xong":i===now?"Học tiếp":fmtT(x.sec)}</b></small><span class="hz">${esc(x.t)}</span></button>`}).join("")}</div>`;return}
  if(SD.view==="lib"&&!SD.topic&&!SD.st&&!SD.q.trim()){
    const mine=sdMine(),yt=sdYt().filter(x=>!SD.lv||x.lv===+SD.lv),all=[...mine,...sdYt(),...SHI.map(sdRow)],P=dProg(),go1=all.filter(x=>sdStat(x.id)==="doing").sort((x,y)=>P["sh:"+y.id].t-P["sh:"+x.id].t).slice(0,10),rec=sdPick(a,15);
    el.innerHTML=(go1.length?sdHead("Học tiếp")+sdCards(go1):"")+(rec.length?sdHead("Dành cho bạn",lvT,"sdSet({view:'lib',st:'todo'})")+sdCards(rec):"")+(yt.length?sdHead("Khám phá video",lvT,"sdSet({view:'yt',topic:'',st:''})")+sdCards(yt.slice(0,12)):"")+(mine.length?sdHead("Video của bạn","","sdSet({view:'mine'})")+sdCards(mine.slice(0,10)):"")
     +Object.keys(SD_T).map(k=>{const g=a.filter(x=>x.tp===k);return g.length>=3?sdHead(SD_T[k][0],g.length+" bài",`sdSet({topic:'${k}'});document.querySelector('#sdChips').scrollIntoView({block:'center'})`)+sdCards(sdMix(g).slice(0,12)):""}).join("");return}
  el.innerHTML=a.length?sdHead(SD.view==="mine"?"Video của tôi":SD.topic?SD_T[SD.topic][0]:SD.view==="short"?"Bài ngắn":SD.view==="yt"?"Khám phá video":"Tất cả bài",a.length+(SD.view==="yt"?" video":" bài"))+`<div class="sd-grid">${a.slice(0,SD.lim).map(sdCard).join("")}</div>${a.length>SD.lim?`<div style="text-align:center;margin-top:24px"><button class="sd-v" onclick="SD.lim+=20;sdBody()">Xem thêm</button></div>`:""}`
    :`<div class="empty2" style="margin-top:20px"><b>${SD.view==="mine"&&!SD.q&&!SD.st?"Bạn chưa có video nào. Dán link ở ô phía trên để tạo bài đầu tiên.":"Không có bài nào hợp với bộ lọc này."}</b></div>`}

/* ---------- ô tạo bài ---------- */
const SD_HELP=`<details style="margin-top:8px"><summary class="lnk">Lấy lời thoại YouTube thế nào?</summary><div class="note">Trên máy tính, mở video, bấm <b>Thêm</b> dưới video rồi <b>Hiện bản chép lời</b>, bôi đen toàn bộ, sao chép và dán vào ô trên. Trang tự nhận mốc thời gian để phát đúng từng câu. Nếu phụ đề có cả tiếng Việt, dòng tiếng Việt được dùng làm nghĩa.</div></details>`;
const sdSubBox=`<label><span>Lời thoại tiếng Trung</span><textarea id="sdZ" rows="5" oninput="sdChk()" placeholder="0:03&#10;大家好，我是小明。&#10;0:07&#10;今天我们去买水果。"></textarea></label><div class="ctl" style="margin-top:8px"><label class="tg" style="cursor:pointer">Chọn file .srt hoặc .vtt<input type="file" accept=".srt,.vtt,.txt" hidden onchange="sdReadSub(this)"></label></div>`;
function sdTab(t){SD.tab=t;document.querySelectorAll(".sd-tabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
  const lv=`<label><span>Trình độ</span><select id="sdL"><option value="0">Chưa rõ</option>${[1,2,3,4,5,6,7].map(l=>`<option value="${l}">${LV_INFO[l].n}</option>`).join("")}</select></label>`,
   sub=`<label><span>Phụ đề</span><select id="sdS" onchange="sdChk()"><option value="0">Tự chia đoạn</option><option value="1">Dán lời thoại</option></select></label>`,btn=`<button class="sd-go" id="sdGo" disabled>Tạo bài</button>`;
  $("#sdForm").innerHTML=t==="tx"?`<div class="sd-f"><label><span>Tên bài</span><input id="sdN" maxlength="80" placeholder="Hội thoại đi chợ"></label>${lv}<span></span>${btn}</div><div class="sd-sub"><label><span>Nội dung tiếng Trung, trang đọc từng câu cho bạn nhại theo</span><textarea id="sdZ" rows="4" oninput="sdChk()" placeholder="你好！我叫小明。今天天气很好。"></textarea></label></div><div class="sd-msg" id="sdMsg"></div>`
   :`<div class="sd-f">${t==="yt"?`<label><span>Link video</span><input id="sdU" oninput="sdChk()" placeholder="Dán link hoặc gõ từ khóa để tìm"></label>`:`<label><span>Video hoặc file nghe trên máy</span><span class="sd-file">${sdI("up")}<span id="sdFn">Chọn file</span><input type="file" id="sdF" accept="video/*,audio/*" hidden onchange="sdChk()"></span></label>`}${lv}${sub}${btn}</div><div class="sd-sub" id="sdSub" hidden>${sdSubBox}${t==="yt"?SD_HELP:""}</div><div class="sd-msg" id="sdMsg"></div>`;
  sdChk()}
function sdReadSub(i){const f=i.files[0];if(f)f.text().then(t=>{$("#sdZ").value=t;i.value="";window.sdChk&&$("#sdForm")&&!$("#mask").classList.contains("on")&&sdChk()})}
/* kiểm tra ô nhập, đổi chữ trên nút; trả về dữ liệu hợp lệ hoặc null */
function sdChk(){const t=SD.tab,go1=$("#sdGo"),msg=$("#sdMsg"),z=$("#sdZ").value.trim(),paste=t==="tx"||$("#sdS").value==="1";let ok=false,m="",lab="Tạo bài",o={paste};
  if($("#sdSub"))$("#sdSub").hidden=!paste;const segs=paste&&z?parseTr(z):[];o.segs=segs;
  if(t==="yt"){const u=$("#sdU").value.trim();o.url=u;o.yt=ytId(u);o.tt=ttId(u);
    if(o.yt||o.tt)ok=true;else if(/(vm|vt)\.tiktok|tiktok\.com\/t\//.test(u))m="Đây là link TikTok rút gọn. Hãy mở link đó rồi sao chép địa chỉ đầy đủ có phần /video/.";
    else if(/^https?:|^www\./.test(u))m="Trang chỉ nhận link YouTube hoặc TikTok.";else if(u){ok=true;o.find=u;lab="Tìm video";m="Kết quả mở trên YouTube. Chọn video rồi sao chép link về đây."}}
  else if(t==="up"){o.file=$("#sdF").files[0];$("#sdFn").textContent=o.file?o.file.name:"Chọn file";ok=!!o.file;m="File chỉ lưu trên máy này, không gửi lên mạng."}
  else ok=segs.length>0;
  if(paste&&!o.find){if(!segs.length)ok=false;if(z)m=segs.length?segs.length+" câu"+(t!=="tx"&&!segs.some(s=>s.t!=null)?". Lời thoại chưa có mốc thời gian nên trang sẽ đọc từng câu bằng giọng máy.":""):"Chưa thấy câu tiếng Trung nào."}
  go1.disabled=!ok;go1.textContent=lab;msg.textContent=m;return ok?o:null}
async function sdMake(){const o=sdChk();if(!o)return;
  if(o.find){window.open("https://www.youtube.com/results?search_query="+encodeURIComponent(o.find),"_blank","noopener");return}
  const id="tc"+Date.now().toString(36),c={id,lvl:+$("#sdL").value,src:"Bài của bạn",url:o.url||"",yt:o.yt||"",tt:o.tt||"",sent:o.segs.map(s=>({zh:s.zh,py:"",vi:s.vi,t:s.t,e:s.e}))};
  if(o.file){$("#sdGo").disabled=true;try{await sdFile(id,o.file)}catch(e){toast("Máy không đủ chỗ lưu file này");$("#sdGo").disabled=false;return}c.file=1}
  c.title=o.file?o.file.name.replace(/\.\w+$/,"").slice(0,80):SD.tab==="tx"?$("#sdN").value.trim()||c.sent[0].zh.slice(0,20):o.yt?"Video YouTube":"Video TikTok";
  if(o.yt)c.auto=1;c.sub=o.yt?"Video YouTube":o.tt?"Video TikTok":o.file?"File trên máy":"Văn bản tự nhập";if(!o.paste)c.nosub=1;
  store.set("dcustom",[...store.get("dcustom",[]),c]);DLIB.list=null;sdOpen(id,1)}
const sdEdit=(id,f)=>{const a=store.get("dcustom",[]),c=a.find(x=>x.id===id);if(c){f(c);store.set("dcustom",a);DLIB.list=null}return c};
/* thêm lời thoại cho bài đang chia đoạn */
function sdSubDlg(){openModal(`<h3>Thêm lời thoại</h3><p class="muted">Có lời thoại thì học được theo từng câu, kèm pinyin, chép chính tả và bài tập.</p><div class="sd-box sd-sub" style="padding:0;margin-top:12px">${sdSubBox.replace(' oninput="sdChk()"',"")}${SD_HELP}</div><button class="gbtn" style="width:100%;margin-top:14px" onclick="sdSubSave()">Lưu</button>`)}
function sdSubSave(){const s=parseTr($("#sdZ").value);if(!s.length){toast("Chưa thấy câu tiếng Trung nào");return}let id=LX.id;
  if(!LX.x.custom){id="tc"+Date.now().toString(36);store.set("dcustom",[...store.get("dcustom",[]),{id,title:LX.x.title,lvl:LX.x.lv,sub:"Video YouTube",src:"Bài của bạn",yt:LX.x.yt,tt:"",url:"",nosub:1,sent:[]}])}
  const own=LX.x.custom;sdEdit(id,c=>{c.sent=s.map(x=>({zh:x.zh,py:"",vi:x.vi,t:x.t,e:x.e}));delete c.nosub});const P=dProg();delete P["sh:"+id];store.set("dprog",P);closeModal();if(own)render();else sdOpen(id,1)}

/* ---------- file trên máy ---------- */
function sdDB(f){return new Promise((ok,no)=>{const r=indexedDB.open("htv-media",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onerror=()=>no(r.error);
  r.onsuccess=()=>{const t=r.result.transaction("f","readwrite"),q=f(t.objectStore("f"));t.oncomplete=()=>{r.result.close();ok(q.result)};t.onabort=t.onerror=()=>{r.result.close();no(t.error)}}})}
const sdFile=(id,file)=>sdDB(s=>s.put(file,id));
function sdForget(id){sdDB(s=>s.delete(id)).catch(()=>{});const P=dProg();delete P["sh:"+id];store.set("dprog",P)}
function sdRefile(i){const f=i.files[0];if(f)sdFile(LX.id,f).then(render,()=>toast("Máy không đủ chỗ lưu file này"))}

/* ---------- trình phát trong trang học ----------
   Mọi loại video đều cho ra một đối tượng có getCurrentTime / seekTo / setPlaybackRate / playVideo / pauseVideo như trình phát YouTube. */
const sdMedia=x=>x.yt?`<div class="ytw"><div id="ytp"></div></div>`:x.tt?`<div class="ttw"><iframe id="ttp" src="https://www.tiktok.com/player/v1/${x.tt}?rel=0" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe></div><div class="note" id="ttn">Bấm phát trong video một lần để bắt đầu, sau đó dùng nút Nghe cho từng đoạn.</div>`:x.file?`<div class="ytw" id="vfw"><video id="ytp" playsinline controls preload="metadata"></video></div>`:"";
function sdPlayer(x){const me=LX,ready=d=>{if(me!==LX)return;me.ready=true;const nt=$("#ttn");if(nt)nt.remove();if(x.nosub&&d>0)sdSeg(d)};
  if(x.yt)ytAPI().then(()=>{if(me!==LX||!$("#ytp"))return;const P=me.yp=new YT.Player("ytp",{videoId:x.yt,playerVars:{rel:0,playsinline:1,modestbranding:1,cc_load_policy:x.nosub?1:0,cc_lang_pref:"zh",iv_load_policy:3},events:{
    onReady:()=>{ready(P.getDuration());const t=(P.getVideoData&&P.getVideoData()||{}).title;if(x.auto&&t){x.title=t.slice(0,80);sdEdit(x.id,c=>{c.title=x.title;delete c.auto});if(me===LX){$(".lht").textContent=x.title;document.title=x.title+" – Hán Tự Việt"}}},
    onStateChange:()=>{if(x.nosub&&me===LX&&!x.dur&&P.getDuration()>0)sdSeg(P.getDuration())},
    onError:()=>{if(me===LX)$("#vbox").innerHTML=`<div class="note">Video này không cho phát ngoài YouTube hoặc đã bị gỡ. <a class="lnk" href="https://www.youtube.com/watch?v=${x.yt}" target="_blank" rel="noopener">Mở trên YouTube</a></div>`;me.ready=false}}})});
  else if(x.tt){const f=$("#ttp"),say=(type,value)=>f.contentWindow&&f.contentWindow.postMessage({type,value,"x-tiktok-player":true},"*");let t=0,at=0,on=false;
    const hear=e=>{if(me!==LX||!f.isConnected){removeEventListener("message",hear);return}if(e.source!==f.contentWindow||!e.data||!e.data["x-tiktok-player"])return;const v=e.data.value;
      if(e.data.type==="onPlayerReady")ready(0);else if(e.data.type==="onStateChange"){on=v===1;at=Date.now()}else if(e.data.type==="onCurrentTime"){t=v.currentTime;at=Date.now();if(x.nosub&&!x.dur&&v.duration>0)sdSeg(v.duration)}};
    addEventListener("message",hear);
    me.yp={getCurrentTime:()=>t+(on?Math.min(1,(Date.now()-at)/1000):0),seekTo:s=>{t=s;at=Date.now();say("seekTo",s)},setPlaybackRate(){},playVideo:()=>say("play"),pauseVideo:()=>say("pause")}}
  else if(x.file)sdDB(s=>s.get(x.id)).catch(()=>null).then(b=>{const v=$("#ytp");if(me!==LX||!v)return;
    if(!b){$("#vfw").outerHTML=`<div class="note">File này nằm trên máy khác hoặc đã bị xóa khỏi trình duyệt. <label class="lnk" style="cursor:pointer">Chọn lại file<input type="file" accept="video/*,audio/*" hidden onchange="sdRefile(this)"></label></div>`;return}
    v.src=me.blob=URL.createObjectURL(b);v.onloadedmetadata=()=>{if(isFinite(v.duration))ready(v.duration)};v.onerror=()=>{if(me===LX)toast("Trình duyệt không đọc được định dạng file này")};
    me.yp={getCurrentTime:()=>v.currentTime,seekTo:s=>{v.currentTime=s},setPlaybackRate:r=>{v.playbackRate=r},playVideo:()=>v.play().catch(()=>{}),pauseVideo:()=>v.pause()}})}
/* chia video không lời thoại thành từng đoạn */
const sdLen=()=>store.get("shseg",6);
function sdSegs(d){const L=sdLen(),n=Math.max(1,Math.min(900,Math.round(d/L)));return Array.from({length:n},(_,i)=>({zh:"",vi:"",t:i*L,e:i===n-1&&n<900?d:(i+1)*L}))}
function sdSeg(d){const x=LX.x;if(x.dur!==d){x.dur=d;sdEdit(x.id,c=>{c.dur=Math.round(d)})}
  x.sent=sdSegs(d);const p=sdProg(x.id);LX.shr=p&&p.seg===sdLen()?p.res||[]:[];LX.rec={};const f=x.sent.findIndex((_,k)=>!LX.shr[k]);LX.i=f<0?0:f;lPanel();lSubs()}
function sdSetLen(n){clearInterval(LX.tm);store.set("shseg",n);sdSeg(LX.x.dur||60)}

/* ---------- khung luyện (tab Shadowing) ---------- */
/* câu được tính là đã luyện khi người học ghi âm xong, hoặc khi chế độ tự động đi qua */
function shMark(i){if(!LX.shr[i]){LX.shr[i]={score:100};addPts(2)}const n=LX.x.sent.length,k=LX.x.sent.filter((_,j)=>LX.shr[j]).length,P=dProg();
  P["sh:"+LX.id]={res:Array.from({length:n},(_,j)=>LX.shr[j]?{score:100}:null),done:k===n,score:Math.round(k/n*100),t:Date.now(),...(LX.x.nosub?{seg:sdLen()}:{})};store.set("dprog",P)}
function shPanel(){const s=curS(),R=LX.rec[LX.i],ns=LX.x.nosub,st=!sdMedia(LX.x);
  const big=(k,ic,t,sub,fn,c="")=>`<button class="sh-b ${c}" onclick="${fn}"><span>${UI(ic)}</span><b>${t}</b><small>${sub}</small></button>`;
  return lHead("Shadowing",st||ns?"":shPyBtn())+(ns?`<div class="vrow"><span class="muted">Mỗi đoạn</span>${[4,6,10].map(n=>`<button class="tg ${sdLen()===n?"on":""}" onclick="sdSetLen(${n})">${n} giây</button>`).join("")}<button class="tg" style="margin-left:auto" onclick="sdSubDlg()">Thêm lời thoại</button></div>`:"")+
  (st?"":`<div class="vin shb">${ns?`<div class="sd-seg">${fmtT(s.t)} – ${fmtT(s.e)}</div><div class="muted">Nghe đoạn này rồi nói theo</div>`:`<div class="hz" style="font-size:28px;line-height:1.5">${shZh(s,1)}</div><div class="vi">${esc(s.vi||"")}</div>`}</div>`)+
  `<div class="sh-3">${big(1,"play","Nghe","Giọng mẫu","lPlay()")}${big(2,LX.recOn?"stop":"mic",LX.recOn?"Dừng":"Nói theo",LX.recOn?"Đang ghi âm":"Ghi âm","shRec()","m"+(LX.recOn?" on":""))}${R?big(3,"headphones","Nghe lại","Giọng của bạn","shMine()"):big(3,"headphones","Nghe lại","Ghi âm trước","toast('Bấm Nói theo để ghi âm trước')","off")}</div>
  ${R?`<div class="sh-w"><div><small>Giọng mẫu</small><canvas id="shw1"></canvas></div><div><small>Giọng bạn</small><canvas id="shw2"></canvas></div></div>`:""}
  ${lDots()}<div class="vbot">${LX.x.tt?"":`<button class="pill" onclick="lPlay(1)">Nghe chậm</button>`}<button class="pill" onclick="shAuto()">${LX.auto?"Dừng tự động":"Tự động cả bài"}</button><button class="sh-n" onclick="lGo(1);setTimeout(()=>lPlay(),250)">${ns?"Đoạn":"Câu"} tiếp ›</button></div>`}
function shMine(){try{stopSpeak()}catch(e){}stStop();new Audio(LX.rec[LX.i]).play()}

/* ---------- sân khấu: bài không có video thì vẽ cảnh hội thoại, chữ sáng dần theo giọng đọc ---------- */
const ST={tm:0};
const stWho=()=>[...new Set(LX.x.sent.map(s=>s.who).filter(Boolean))];
const stSide=w=>Math.max(0,stWho().indexOf(w))%2;
const stF=n=>/女|妈|奶|姐|妹|婆|姨|月|丽|莉|红|芳|娜|婷|玲|燕|静|妮|美|雪|梅|兰|琳/.test(n);
/* nhân vật vẽ bằng SVG: tóc và áo đổi theo tên */
function stMan(n,side){const f=stF(n),old=/爷|奶|老/.test(n),h=old?"#b9b2aa":["#2a1a18","#3b2418"][side],c=["#a91b26","#1f6f6b"][side],c2=["#7c111b","#134e4b"][side],sk="#f3cfae";
  return `<svg viewBox="0 0 160 190" aria-hidden="true">${f?`<path d="M38 74c0-34 20-52 42-52s42 18 42 52v44c0 8-10 10-14 4H52c-4 6-14 4-14-4z" fill="${h}"/>`:""}
  <path d="M14 190c0-44 26-62 66-62s66 18 66 62z" fill="${c}"/><path d="M66 112h28v22l-14 14-14-14z" fill="#e5b892"/><path d="M58 130l22 24 22-24 10 4-32 40-32-40z" fill="#fff6e6"/><path d="M80 166v24" stroke="${c2}" stroke-width="3"/>
  <circle cx="45" cy="82" r="8" fill="${sk}"/><circle cx="115" cy="82" r="8" fill="${sk}"/><path d="M46 70c0-24 14-36 34-36s34 12 34 36v14c0 22-16 38-34 38S46 106 46 84z" fill="${sk}"/>
  ${f?`<path d="M44 76c2-30 16-44 38-44 20 0 32 14 34 44-12-4-20-12-24-22-8 12-26 20-48 22z" fill="${h}"/>`:`<path d="M42 78c-4-36 14-54 40-54 24 0 40 18 36 54-4-4-6-12-8-20-14 4-40 4-54-4-6 6-10 14-14 24z" fill="${h}"/>`}
  <circle class="st-e" cx="66" cy="84" r="3.6" fill="#2a1a18"/><circle class="st-e" cx="94" cy="84" r="3.6" fill="#2a1a18"/><circle cx="58" cy="96" r="5" fill="#ee9d8a" opacity=".6"/><circle cx="102" cy="96" r="5" fill="#ee9d8a" opacity=".6"/>
  <ellipse class="st-m" cx="80" cy="104" rx="6" ry="2" fill="#8f2b2b"/></svg>`}
/* phòng có cửa sổ tròn nhìn ra núi, màu tường theo chủ đề */
function stRoom(c){return `<svg class="st-bg" viewBox="0 0 900 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
  <linearGradient id="sw" x1="0" y1="0" x2="0" y2="1"><stop stop-color="color-mix(in srgb,${c} 34%,#5a2420)"/><stop offset="1" stop-color="color-mix(in srgb,${c} 22%,#2c1013)"/></linearGradient>
  <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f7b26a"/><stop offset="1" stop-color="#fde7c2"/></linearGradient><clipPath id="sc"><circle cx="450" cy="196" r="148"/></clipPath></defs>
  <rect width="900" height="420" fill="url(#sw)"/>
  <g clip-path="url(#sc)"><rect x="300" y="40" width="300" height="310" fill="url(#sk)"/><circle cx="520" cy="128" r="30" fill="#fff6e0"/><path d="M290 250l70-62 48 36 62-84 66 78 34-26 50 50v120H290z" fill="#d98a6a" opacity=".55"/><path d="M290 286l60-36 56 24 70-50 58 44 76-26v110H290z" fill="#8c4a4a" opacity=".75"/><path d="M290 318c60-26 110-10 160-4s110-14 160-2v60H290z" fill="#4f2a35"/><path d="M350 112q16-12 30 0q20-6 26 8h-66q0-8 10-8z" fill="#fff6e0" opacity=".8"/></g>
  <circle cx="450" cy="196" r="152" fill="none" stroke="#5b2018" stroke-width="12"/><circle cx="450" cy="196" r="143" fill="none" stroke="#ffcf70" stroke-width="2" opacity=".7"/>
  <rect y="356" width="900" height="64" fill="#3a1a1c"/><rect y="352" width="900" height="6" fill="#ffcf70" opacity=".55"/>
  ${[90,810].map(x=>`<g class="st-l" style="transform-origin:${x}px 0"><path d="M${x} 0v46M${x} 104v34" stroke="#ffcf70" stroke-width="3"/><ellipse cx="${x}" cy="76" rx="38" ry="30" fill="#d32f2f"/><path d="M${x-14} 48q-14 28 0 56M${x+14} 48q14 28 0 56M${x} 46v60" stroke="#8f1420" stroke-width="2" fill="none"/><rect x="${x-16}" y="42" width="32" height="7" rx="2" fill="#ffcf70"/><rect x="${x-16}" y="102" width="32" height="7" rx="2" fill="#ffcf70"/></g>`).join("")}</svg>`}
/* chữ Hán có pinyin trên đầu; nút Pinyin ẩn hiện (nhớ lựa chọn) */
const shPyOn=()=>store.get("shpy",true);
function shZh(s,links){const P=shPyOn()&&pyChars(s);return[...s.zh].map((c,i)=>{const t=links?hzLinks(c):esc(c),h=P&&P[i]?`<ruby>${t}<rt>${esc(P[i])}</rt></ruby>`:t;return links?h:`<i>${h}</i>`}).join("")}
const shPyBtn=()=>`<button class="sh-py ${shPyOn()?"on":""}" aria-pressed="${shPyOn()}" onclick="shPyTog()">${shPyOn()?"Ẩn pinyin":"Hiện pinyin"}</button>`;
function shPyTog(){store.set("shpy",!shPyOn());lPanel();lSubs()}
function stDraw(){const el=$("#stg");const V=$(".vlay");if(!el||!V||!LX)return;const x=LX.x,s=curS(),sh=LX.tab==="sh",hide=LX.tab==="ln"||LX.tab==="bt";
  V.className="vlay"+(sh?" st":"");const row=SHI.find(r=>r[0]===x.id),tp=SD_T[row&&row[2]]||SD_T.ds,ctx=row&&row[5]||"",n=[...s.zh].length,fs=n>60?1:n>36?2:n>18?3:4;
  const py=sh?shPyOn()+!!window.pinyinPro:"",key=[LX.i,LX.tab,LX.id,py].join();if(el.dataset.k===key)return;el.dataset.k=key;
  const txt=hide?`<div class="st-h">Câu ${LX.i+1}</div>`:`<div class="st-z hz f${fs}" id="stz">${sh?shZh(s):[...s.zh].map(c=>`<i>${esc(c)}</i>`).join("")}</div>${sh?`<div class="st-v">${esc(s.vi||"")}</div>`:""}`;
  const me=s.who?stSide(s.who):-1,who=k=>k===me?s.who:[...x.sent.slice(0,LX.i).reverse(),...x.sent.slice(LX.i)].map(q=>q.who).find(w=>w&&stSide(w)===k);
  const eq=`<div class="st-eq">${Array.from({length:40},(_,i)=>`<i style="--h:${22+Math.round(Math.abs(Math.sin(i*1.7)+Math.sin(i*.6))*38)}%;--d:${(i*137%700)/1000}s"></i>`).join("")}</div>`;
  el.className="stg"+(me<0?" n":" s"+me)+(sh?" big":"");el.innerHTML=stRoom(tp[1])+(sh?`<div class="st-top">${ctx?`<div class="st-c">${esc(ctx)}</div>`:""}${shPyBtn()}</div>`:"")+`<div class="st-b">${txt}</div>`+eq+(me<0?"":[0,1].map(k=>{const w=who(k);return w?`<div class="st-man k${k} ${k===me?"on":""}">${stMan(w,k)}<b class="hz">${esc(w)}</b></div>`:""}).join(""))}
/* chữ sáng dần: theo file ghi âm đang phát, video, hoặc ước lượng khi dùng giọng máy */
function stPlay(){clearInterval(ST.tm);const el=$("#stg");if(!el)return;el.classList.add("go");const z=()=>document.querySelectorAll("#stz i"),t0=Date.now(),zh=curS().zh,me=LX.i;let from=0,last=null;
  ST.tm=setInterval(()=>{if(!LX||LX.i!==me||!el.isConnected)return stStop();const I=z(),a=saying();let k;
    if(a&&a.duration){if(a!==last){last=a;const p=zh.indexOf(a.txt,from);from=p<0?0:p}k=from+a.currentTime/a.duration*a.txt.length}else k=a?0:(Date.now()-t0)/260;
    I.forEach((e,j)=>e.classList.toggle("lit",j<k))},60)}
function stStop(){clearInterval(ST.tm);const el=$("#stg");if(el)el.classList.remove("go");document.querySelectorAll("#stz i").forEach(e=>e.classList.remove("lit"))}
/* sóng âm để so nhịp ngắt giữa giọng mẫu và giọng người học */
let stAC=null;
async function stWave(id,urls,c){const cv=$("#"+id);if(!cv||!urls.length){if(cv)cv.parentElement.remove();return}
  try{stAC=stAC||new AudioContext();const B=await Promise.all(urls.map(u=>fetch(u).then(r=>r.arrayBuffer()).then(b=>stAC.decodeAudioData(b)))),d=B.flatMap(b=>{const D=b.getChannelData(0),o=[];const st=Math.round(b.sampleRate*.02);for(let i=0;i<D.length;i+=st){let m=0;for(let j=i;j<i+st&&j<D.length;j+=8)m=Math.max(m,Math.abs(D[j]));o.push(m)}return o});
    const mx=Math.max(...d),a=d.findIndex(v=>v>mx*.08),e=d.length-[...d].reverse().findIndex(v=>v>mx*.08),q=d.slice(Math.max(0,a),e),r=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight,N=Math.floor(w/5);cv.width=w*r;cv.height=h*r;const g=cv.getContext("2d");g.scale(r,r);g.fillStyle=c;
    for(let i=0;i<N;i++){const s=q.slice(Math.floor(i*q.length/N),Math.max(1+Math.floor(i*q.length/N),Math.floor((i+1)*q.length/N))),v=Math.max(3,Math.max(...s,0)/mx*h);g.beginPath();g.roundRect(i*5,(h-v)/2,3,v,2);g.fill()}}catch(e){if(cv.isConnected)cv.parentElement.remove()}}
function stWaves(){if(!$("#shw2"))return;const t=LX.x.sent[LX.i];stWave("shw1",t.t!=null&&sdMedia(LX.x)?[]:recSrc(t.zh),"#ffcf70");stWave("shw2",[LX.rec[LX.i]],"#f0506e")}
