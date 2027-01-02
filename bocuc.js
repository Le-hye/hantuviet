/* ================= Bố cục các trang =================
   Mỗi nhóm trang có màu, tranh đầu trang và cách bày riêng; trang chủ (home.js) và Shadowing (#shadowing, #ct-, #vd-) KHÔNG dùng file này.
   - BC_PG: trang nào thuộc nhóm nào → body[data-pg]; màu nhóm là --k (đậm) --k2 (rất đậm) --k3 (sáng, cho chữ và viền).
   - bcHead({t,p,tabs,acts,art}): dải đầu của trang danh sách. Trang chi tiết giữ .crumb + section, CSS tự biến thành dải, tranh do bcDeco gắn.
   - bcWords(ws): bảng từ mới có thẻ chữ lớn tự viết nét. bcLantern, bcBook…: các kiểu danh sách.
   Nạp sau load.js, trước các file vẽ trang. */
const BC_PG=[[/^(lop|nhc|giaotrinh|bai)/,"gt"],[/^(hoithoai|ht-)/,"ht"],[/^(tv|w|c)-/,"tv"],[/^radicals/,"bt"],[/^khocau/,"kc"],[/^nguphap/,"np"],[/^(nghe6|chinhta)/,"ng"],[/^(hskk|phong)/,"no"],[/^dochieu/,"dc"],[/^(luyenthi|dekt)/,"th"]];
function bcPage(h){const m=BC_PG.find(x=>x[0].test(h)),b=document.body;b.classList.toggle("bc",!!m);if(m)b.dataset.pg=m[1];else delete b.dataset.pg}

document.head.insertAdjacentHTML("beforeend",`<style>
.bc{--k:#8e1a2a;--k2:#4f1020;--k3:#f08a86}
.bc[data-pg=ht]{--k:#8a4a22;--k2:#4c2413;--k3:#f0a877}
.bc[data-pg=tv]{--k:#1c6b65;--k2:#0e3f40;--k3:#6fcdbf}
.bc[data-pg=bt]{--k:#3c6b2f;--k2:#1e3d1c;--k3:#a3cf86}
.bc[data-pg=kc]{--k:#2c6080;--k2:#14344c;--k3:#86c3e6}
.bc[data-pg=np]{--k:#5a4386;--k2:#2f2350;--k3:#bda6ee}
.bc[data-pg=ng]{--k:#27589a;--k2:#142f58;--k3:#8db7f2}
.bc[data-pg=no]{--k:#8a3568;--k2:#48193a;--k3:#eb9bcb}
.bc[data-pg=dc]{--k:#56702a;--k2:#2d3d17;--k3:#bcd488}
.bc[data-pg=th]{--k:#946013;--k2:#50330a;--k3:#f1c46a}
body.bc{--pri:var(--k);--pri2:var(--k3);--bd:var(--line);--mut:var(--tx2);--cyan:var(--k3);--bg:color-mix(in srgb,#080b13 90%,var(--k));--card:color-mix(in srgb,#111622 84%,var(--k));--card2:color-mix(in srgb,#181e2c 80%,var(--k));--line:color-mix(in srgb,#232a3b 72%,var(--k));--line2:color-mix(in srgb,#303950 66%,var(--k));background-image:none}
[data-theme=light] body.bc{--k3:var(--k);--bg:color-mix(in srgb,#fbfaf7 95%,var(--k));--card:#fff;--card2:color-mix(in srgb,#fff 95%,var(--k));--line:color-mix(in srgb,#fff 86%,var(--k));--line2:color-mix(in srgb,#fff 74%,var(--k))}
.bc .bsp,.bc .ex .acts button,.bc .ex .acts button.slow,.bc .ex .no{background:color-mix(in srgb,var(--k) 42%,transparent);color:var(--k3)}[data-theme=light] .bc .bsp,[data-theme=light] .bc .ex .acts button{background:color-mix(in srgb,var(--k) 12%,#fff)!important}
.bc .gbtn,.bc .tab.on,.bc .dtabs button.on{background:var(--k);box-shadow:none}.bc .qbar i,.bc .nhprog i{background:var(--vang)}
.bc .pill.blue{background:var(--k);border-color:var(--k)}

/* dải đầu trang: nền tràn hai bên bằng border-image nên không sinh thanh cuộn ngang */
.bh,.bc .crumb,.bc .crumb+section.card,.bc .crumb+.hero{--tx:#fff8ec;--tx2:#f4dfd0;--tx3:#e3c6b6;--red2:#ffcf70;--cyan:#ffe3c4;--yel:#ffcf70;--grn:#bfe8c8;--pri2:#ffcf70;--card:rgba(0,0,0,.2);--card2:rgba(0,0,0,.2);--line:rgba(255,255,255,.16);--line2:rgba(255,255,255,.26);color:var(--tx);border:0;border-radius:0;box-shadow:none;background:none;border-image:linear-gradient(var(--k),var(--k)) fill 0//0 100vmax}
.bh{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:226px;margin-bottom:26px;border-image-source:linear-gradient(100deg,var(--k2),var(--k) 62%,var(--k2))}
.bh.btm{min-height:266px}
.bh-t{position:relative;z-index:1;max-width:620px;padding:34px 0 26px;margin-top:auto}
.bh h1{font-size:40px;line-height:1.14;font-weight:800;letter-spacing:-1px;text-wrap:balance}
.bh p{font-size:16px;line-height:1.55;color:var(--tx2);margin-top:10px;max-width:34em}
.bh .ctl{margin-top:16px}
.bh-b{height:42px;padding:0 18px;border-radius:11px;font-weight:700;border:1px solid rgba(255,255,255,.4)}.bh-b:hover{background:rgba(255,255,255,.12)}
.bh-b.g{background:var(--vang);border-color:var(--vang);color:#4a1208}.bh-b.g:hover{background:#ffdc92}
.bh-tabs{position:relative;z-index:1;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
.bh-tabs button{height:46px;padding:0 20px;border-radius:13px 13px 0 0;font-weight:700;white-space:nowrap;color:#fff8ec;background:rgba(0,0,0,.2)}
.bh-tabs button:hover{background:rgba(0,0,0,.34)}
.bh-tabs button.on{background:var(--bg);color:var(--k3)}
.bh-art{position:absolute;right:0;bottom:0;width:430px;height:210px;pointer-events:none}.bh.btm .bh-art{bottom:46px}
.bh-art svg{display:block;width:100%;height:100%;overflow:visible}
.bh-art .fl{animation:bcf 5s infinite ease-in-out}.bh-art .fl2{animation:bcf 6s -2s infinite ease-in-out}@keyframes bcf{50%{transform:translateY(-6px)}}
.bh-art .eq{transform-box:fill-box;transform-origin:50% 50%;animation:bce .9s infinite alternate ease-in-out}@keyframes bce{to{transform:scaleY(.3)}}
@media (prefers-reduced-motion:reduce){.bh-art *{animation:none!important}}
.bsrc{font-size:13px;color:var(--tx3);margin:18px 0 30px}

/* trang chi tiết: thanh quay lại + phần đầu bài thành một dải liền */
.bc .crumb{margin:0;padding:14px 0 0;border-image-source:linear-gradient(100deg,var(--k2),var(--k) 62%,var(--k2))}
.bc .crumb .pill{background:rgba(0,0,0,.2);border-color:transparent}.bc .crumb .pill:hover{background:rgba(0,0,0,.34)}.bc .crumb .pill.blue{background:var(--vang)!important;color:#4a1208}
.bc .crumb+section.card,.bc .crumb+.hero{position:relative;padding:22px 0 28px;margin-bottom:24px;border-image-source:linear-gradient(100deg,var(--k2),var(--k) 62%,var(--k2))}
.bc .crumb+section .lhead{position:relative;z-index:1;gap:22px}
.bc .crumb+section>.ctl,.bc .crumb+section>ul{position:relative;z-index:1}
.bc .crumb+section>ul{max-width:740px}.bc .crumb+section .nhchips{position:static;background:none;padding:14px 0 0}.bc .crumb+section .nhchips a{background:none;border:0;border-radius:0;padding:4px 0;margin-right:14px;text-decoration:underline;text-underline-offset:5px;color:var(--vang)}
.bc .lnum{width:84px;height:100px;border-radius:46% 46% 46% 46%/42%;background:radial-gradient(circle at 50% 45%,#ffe7ad,#f5a33d 55%,#c8331f)!important;color:#5c0d14;font-size:38px;position:relative;box-shadow:0 0 50px rgba(255,190,90,.4)}
.bc .lnum:before,.bc .lnum:after{content:"";position:absolute;left:50%;width:36px;height:8px;margin-left:-18px;border-radius:3px;background:var(--vang)}.bc .lnum:before{top:-5px}.bc .lnum:after{bottom:-5px}
.bc .lhead .hz[style*="30px"]{font-size:40px!important;line-height:1.25}
.bc .crumb+section .tb,.bc .crumb+section .tg{height:40px;border-color:rgba(255,255,255,.3);background:rgba(0,0,0,.18);color:#fff8ec;font-size:14px;border-radius:11px;padding:0 15px}
.bc .crumb+section .tb:hover,.bc .crumb+section .tg:hover{background:rgba(0,0,0,.34)}
.bc .crumb+section .tb.on,.bc .crumb+section .tg.on{background:var(--vang);border-color:var(--vang);color:#4a1208}
.bc .crumb+section:has(table) .bh-art{display:none}

/* chữ trên nền giấy có ô mễ */
.mz{display:inline-grid;place-items:center;position:relative;width:var(--s,120px);height:var(--s,120px);font:500 calc(var(--s,120px)*.78)/1 var(--hz);color:var(--son);border:2px solid var(--son);border-radius:6px;background:linear-gradient(45deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),linear-gradient(-45deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),linear-gradient(90deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),linear-gradient(#fff8ec,#fff8ec);background-blend-mode:normal}
.mz svg{position:absolute;inset:0;width:100%;height:100%}.mz .m{fill:none;stroke:var(--son);stroke-width:200;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;opacity:0;animation:hmw .45s ease-in-out forwards}

[data-theme=light] .bc .bw-r.on{background:color-mix(in srgb,var(--k) 13%,#fff)}[data-theme=light] .bc .bw-r.on .p{color:var(--k)}[data-theme=light] .bc .dlg .bub.r .bt,[data-theme=light] .bc .tlk>div:nth-child(even) .bb{background:color-mix(in srgb,var(--k) 12%,#fff)}[data-theme=light] .bc .tlk .fc,[data-theme=light] .bc .wf span{background:color-mix(in srgb,var(--k) 24%,#fff)}
[data-theme=light] .bc .lan{--vang:#dba03a}
/* ----- lộ trình đèn lồng (lop-) ----- */
.lan{display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:232px;grid-auto-flow:dense;padding-top:26px}
.lan>div{position:relative;cursor:pointer;text-align:center;padding:0 10px}
.lan>div:before{content:"";position:absolute;top:0;left:50%;width:100%;height:16px;border-bottom:3px solid color-mix(in srgb,var(--vang) 60%,transparent);border-radius:0 0 50% 50%/0 0 100% 100%}
.lan>div:nth-child(10n+6){grid-column:5}.lan>div:nth-child(10n+7){grid-column:4}.lan>div:nth-child(10n+8){grid-column:3}.lan>div:nth-child(10n+9){grid-column:2}.lan>div:nth-child(10n+10){grid-column:1}
.lan>div:nth-child(10n+6):before,.lan>div:nth-child(10n+7):before,.lan>div:nth-child(10n+8):before,.lan>div:nth-child(10n+9):before{left:-50%}
.lan>div:nth-child(5n):before{width:50%;height:232px;top:13px;border:3px solid color-mix(in srgb,var(--vang) 60%,transparent);border-left:0;border-radius:0 90px 90px 0}
.lan>div:nth-child(10n):before{left:0;border:3px solid color-mix(in srgb,var(--vang) 60%,transparent);border-right:0;border-radius:90px 0 0 90px}
.lan>div:last-child:before{display:none}
.lt1{position:relative;display:grid;place-items:center;width:78px;height:86px;margin:30px auto 20px;border-radius:44%;font-size:28px;font-weight:800;color:#ffe9c4;background:radial-gradient(circle at 50% 40%,#c9303a,#8a1421 75%);transform-origin:50% -24px;transition:.25s}
.lt1:before{content:"";position:absolute;left:50%;top:-20px;height:19px;border-left:2px solid var(--vang);box-shadow:0 19px 0 0 var(--vang)}
.lt1 i{position:absolute;left:50%;width:34px;height:7px;margin-left:-17px;border-radius:3px;background:var(--vang)}.lt1 i:first-of-type{top:-5px}.lt1 i:last-of-type{bottom:-5px}.lt1 i:last-of-type:after{content:"";position:absolute;left:15px;top:7px;width:4px;height:13px;background:var(--vang);border-radius:0 0 3px 3px}
.lan>div:hover .lt1{transform:rotate(-5deg)}
.lan .lit .lt1{color:#5c0d14;background:radial-gradient(circle at 50% 45%,#fff0c4,#f7ab45 55%,#cf3d22);box-shadow:0 0 34px rgba(255,180,80,.5)}
.lan b{display:block;font-size:15px;line-height:1.35;position:relative;text-wrap:balance}.lan .hz{color:var(--k3);font-size:16px;line-height:1.4}.lan small{color:var(--tx3);font-size:13px}
.lan .ln{display:none}.lan .nx b:after{content:attr(data-n);display:table;margin:3px auto 0;padding:1px 10px;border-radius:99px;background:var(--vang);color:#4a1208;font-size:12px}
@media (max-width:860px){.lan{display:block;padding:6px 0 0;border-left:3px solid color-mix(in srgb,var(--vang) 55%,transparent);margin-left:36px}
 .lan>div{display:grid;grid-template-columns:54px 1fr;column-gap:16px;text-align:left;padding:0 0 22px;margin-left:-28px}.lan>div:before{display:none!important}
 .lt1{grid-row:1/4;width:54px;height:60px;font-size:20px;margin:6px 0 0}.lt1:before{display:none}.lt1 i{width:24px;margin-left:-12px;height:5px}.lt1 i:last-of-type:after{left:10px;top:5px;height:8px}.lt1 i:first-of-type{top:-3px}.lt1 i:last-of-type{bottom:-3px}.lan .nx b:after{display:inline-block;margin:0 0 0 8px;vertical-align:1px}}

/* ----- sách: kệ gáy sách + bìa + mục lục (nhc, giaotrinh) ----- */
.shelf{display:flex;align-items:flex-end;gap:5px;overflow-x:auto;scrollbar-width:none;padding:14px 4px 0;position:relative;z-index:1;border-bottom:10px solid #6b3a1e;box-shadow:inset 0 -2px 0 rgba(0,0,0,.35)}
.shelf button{flex:0 0 46px;height:var(--h,150px);border-radius:5px 5px 0 0;writing-mode:vertical-rl;font-weight:700;font-size:13.5px;color:#fff8ec;background:linear-gradient(90deg,rgba(0,0,0,.28),transparent 22% 78%,rgba(0,0,0,.22)),color-mix(in srgb,var(--c) 66%,#4a1d1d);border-block:0;display:flex;align-items:center;justify-content:center;white-space:nowrap;position:relative;transition:.18s;box-shadow:inset 0 9px 0 -4px rgba(255,207,112,.8)}
.shelf button:hover{transform:translateY(-8px)}.shelf button.on{transform:translateY(-14px);box-shadow:inset 0 0 0 2px var(--vang)}
.shelf .tx{flex:none;height:auto;writing-mode:horizontal-tb;background:none;box-shadow:none;margin-left:10px;padding:0 6px 14px;color:var(--vang);text-decoration:underline;text-underline-offset:4px;border:0;transform:none!important}
.bk{display:grid;grid-template-columns:300px 1fr;gap:44px;align-items:start;margin-bottom:30px}
.bk-l{position:sticky;top:140px}
.cov{position:relative;height:390px;border-radius:5px 14px 14px 5px;padding:30px 26px 26px 42px;color:#fff8ec;background:linear-gradient(90deg,rgba(0,0,0,.34) 0 3px,transparent 3px 16px,rgba(0,0,0,.28) 16px 18px,transparent 18px),linear-gradient(150deg,rgba(255,255,255,.12),transparent 50%),color-mix(in srgb,var(--c) 66%,#4a1d1d);box-shadow:7px 7px 0 -2px #efe2cd,9px 9px 0 -2px #b9a88d,0 26px 46px -18px rgba(0,0,0,.7);display:flex;flex-direction:column;overflow:hidden}
.cov .hz{font-size:44px;line-height:1.2}.cov b{font-size:21px;line-height:1.3;margin-top:8px}.cov u{position:absolute;right:-8px;bottom:-54px;font:800 210px/1 "Be Vietnam Pro",sans-serif;text-decoration:none;color:rgba(255,255,255,.13);letter-spacing:-12px}
.cov small{margin-top:auto;font-size:14px;line-height:1.6;position:relative}
.bk-p{margin:24px 0 12px;font-size:14px;color:var(--tx2)}.bk-p .nhprog{background:var(--line2)}
.toc.lgrid{display:block;margin:0}
.toc>div{display:grid;grid-template-columns:64px 1fr auto;gap:4px 18px;align-items:center;padding:15px 12px;border-bottom:1px solid var(--line);cursor:pointer;position:relative;transition:.15s}
.toc>div:hover{background:var(--card);padding-left:20px}
.toc .ln{grid-row:1/3;background:none;color:var(--k3);font-size:36px;font-weight:800;padding:0;letter-spacing:-1.5px;line-height:1;border-radius:0;font-variant-numeric:tabular-nums}
.toc .hz{font-size:24px;line-height:1.35}.toc .m{grid-column:2;color:var(--tx2);font-size:15px}
.toc .scn{grid-column:3;grid-row:1/3;margin:0;flex-direction:column;gap:0;text-align:right}.toc .scn span{background:none;padding:0;font-size:13px;line-height:1.5}
.toc .done .ln{color:var(--vang)}.toc .nhdone{position:static;display:inline-block;margin-left:10px;font:600 12px "Be Vietnam Pro",sans-serif;vertical-align:4px;background:none;color:var(--grn);padding:0}
@media (max-width:860px){.bk{grid-template-columns:1fr;gap:8px}.bk-l{position:static;display:grid;grid-template-columns:128px 1fr;gap:22px;align-items:center}.cov{height:172px;padding:16px 10px 12px 28px}.cov .hz{font-size:21px}.cov b{font-size:13.5px;margin-top:4px}.cov small{display:none}.cov u{font-size:110px;letter-spacing:-6px;bottom:-26px}
 .toc>div{grid-template-columns:44px 1fr;gap:2px 12px;padding:13px 2px}.toc>div:hover{padding-left:2px}.toc .ln{font-size:27px}.toc .hz{font-size:21px}.toc .scn{grid-column:2;grid-row:auto;flex-direction:row;gap:12px;text-align:left}.shelf button{--h:128px}}

/* ----- hội thoại: hai người nói qua lại ----- */
.tlk{display:grid;grid-template-columns:1fr 1fr;gap:20px 40px;margin-bottom:80px}
.tlk>div{display:flex;align-items:flex-end;gap:16px;cursor:pointer}
.tlk>div:nth-child(even){flex-direction:row-reverse;transform:translateY(54px)}
.tlk .fc{flex:0 0 92px;height:106px;overflow:hidden;border-radius:50% 50% 14px 14px;background:color-mix(in srgb,var(--k) 55%,var(--card))}.tlk .fc svg{width:92px;margin-top:4px;display:block}
.tlk .bb{flex:1;position:relative;background:var(--card);border:1px solid var(--line2);border-radius:20px;padding:15px 20px;transition:.18s;min-width:0}
.tlk>div:nth-child(odd) .bb{border-bottom-left-radius:3px}.tlk>div:nth-child(even) .bb{border-bottom-right-radius:3px;background:color-mix(in srgb,var(--k) 30%,var(--card))}
.tlk>div:hover .bb{border-color:var(--k3);transform:translateY(-3px)}
.tlk .ln{background:none;color:var(--k3);padding:0;font-size:13px}.tlk .hz{font-size:25px;line-height:1.35}.tlk .m{font-size:15px;color:var(--tx2)}.tlk .p{font-size:14px;color:var(--k3)}
@media (max-width:860px){.tlk{grid-template-columns:1fr;gap:16px;margin-bottom:24px}.tlk>div:nth-child(even){transform:none}.tlk .fc{flex-basis:66px;height:76px}.tlk .fc svg{width:66px}.tlk .bb{padding:12px 15px}.tlk .hz{font-size:21px}}
/* lời thoại trong bài: có mặt người nói */
.bc .dlg .bub{margin:16px 0;gap:12px;align-items:flex-end}
.bc .wf{flex:0 0 62px;text-align:center}.bc .wf span{display:block;height:64px;overflow:hidden;border-radius:50% 50% 10px 10px;background:color-mix(in srgb,var(--k) 50%,var(--card2))}.bc .wf svg{width:62px;display:block;margin-top:2px}.bc .wf b{display:block;font:600 14px/1.3 var(--hz);margin-top:3px;color:var(--tx2)}
.bc .dlg .bt{border-radius:18px 18px 18px 3px;padding:12px 18px;background:var(--card2)}.bc .dlg .bub.r .bt{border-radius:18px 18px 3px 18px;background:color-mix(in srgb,var(--k) 34%,var(--card));border-color:var(--line2)}
.bc .dlg .bt .sent{font-size:25px}.bc .dlg .expy{color:var(--k3);font-size:14.5px}
.bc .dlg .bsp{align-self:center;margin:0}
.bc .dlg.card{background:none;border:0;box-shadow:none;border-top:1px solid var(--line2);border-radius:0;padding:24px 0 8px;max-width:980px;margin-inline:auto}
.bc .dn{background:var(--k)}

/* ----- từ vựng: con chữ in rời ----- */
.tys{display:flex;flex-wrap:wrap;gap:22px 16px;margin:20px 0 6px}
.tys:after{content:"";flex:999 0 0}
.ty{position:relative;flex:1 0 auto;max-width:330px;cursor:pointer;text-align:center;padding:0 4px}
.ty .bl{display:inline-flex;gap:3px;transition:.15s}
.ty .bl i{width:74px;height:78px;display:grid;place-items:center;font:500 52px/1 var(--hz);color:var(--son);background:linear-gradient(#fffaf0,#f6e7cf);border-radius:7px;box-shadow:0 7px 0 #cdb08a,0 15px 18px -8px rgba(0,0,0,.6)}
.ty.n3 .bl i{width:62px;height:66px;font-size:43px}.ty.n4 .bl i{width:50px;height:56px;font-size:35px}
.ty:nth-child(7n+3) .bl i,.ty:nth-child(11n+5) .bl i{color:#fff3da;background:linear-gradient(#b8222e,#8d1822);box-shadow:0 7px 0 #570b14,0 15px 18px -8px rgba(0,0,0,.6)}
.ty:hover .bl{transform:translateY(4px)}
.ty .p{margin-top:17px;font-weight:600;color:var(--k3)}.ty .m{font-size:14px;line-height:1.4;color:var(--tx2);max-width:190px;margin:0 auto;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ty.n1 .m,.ty.n2 .m{max-width:154px}
.ty .vs{width:32px;height:32px;display:inline-grid;place-items:center;color:var(--k3);border-radius:50%;vertical-align:-10px}.ty .vs:hover{background:var(--card2)}
.ty .s{position:absolute;top:-10px;right:0;color:var(--vang)}
@media (max-width:720px){.tys{gap:20px 10px;justify-content:space-between}.ty .bl i{width:60px;height:64px;font-size:42px}.ty.n3 .bl i{width:52px;height:56px;font-size:36px}.ty.n4 .bl i{width:42px;height:48px;font-size:29px}.ty{padding:0}.ty.n1 .m,.ty.n2 .m{max-width:128px}}
.bc .tvbar{background:none;border:0;box-shadow:none;padding:0}.bc .tvbar select{flex:1 1 220px;min-width:0;max-width:100%;height:42px}
/* từ và chữ: chữ lớn trên giấy */
.bc .hero{grid-template-columns:1.25fr 1fr}
.bc .hero .bigc{width:190px;height:190px;font-size:148px;border:2px solid #fff8ec;border-radius:8px;color:var(--son);outline:2px solid var(--son);outline-offset:-8px;font-weight:500;background:linear-gradient(45deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),linear-gradient(-45deg,transparent calc(50% - .5px),#eebfae 0 calc(50% + .5px),transparent 0),#fff8ec;box-shadow:0 22px 40px -18px rgba(0,0,0,.7)}
.bc .hero .bigc.long{width:auto;min-width:190px;padding:0 24px;font-size:96px}
.bc .hero .hl-top{gap:30px;align-items:center;flex-wrap:wrap}.bc .hero .hl-top>div:last-child{flex:1;min-width:210px}
.bc .hero .py{font-size:44px;font-weight:700;letter-spacing:-.5px;color:var(--vang)}.bc .hero .mean{font-size:24px;margin-top:8px}
.bc .hero .chip{border-color:rgba(255,255,255,.28);background:rgba(0,0,0,.16);color:#fff8ec}.bc .hero .chips{border-top-style:solid}
.bc .hero .box{background:rgba(0,0,0,.18);border:0;border-radius:14px}.bc .hero .tools .lbl{display:none}.bc .hero .tools{gap:8px}
.bc .hero .wbox{background:#fff8ec}.bc .hero .lv{background:var(--vang)!important;color:#4a1208}
.bc .wgrid .w{background:var(--card2)}.bc .troot{background:linear-gradient(160deg,var(--k),var(--k2));box-shadow:none}
.bc .hit,.bc .w .hz em{color:var(--k3)}
@media (max-width:980px){.bc .hero{grid-template-columns:1fr}}
@media (max-width:720px){.bc .hero .bigc{width:128px;height:128px;font-size:100px}.bc .hero .bigc.long{min-width:0;font-size:66px;padding:0 16px}.bc .hero .hl-top{gap:18px}.bc .hero .py{font-size:32px}.bc .hero .mean{font-size:19px}.bc .hero .hl-top>div:last-child{min-width:150px}}

/* ----- từ mới trong bài: thẻ chữ lớn + danh sách ----- */
.bw{display:grid;grid-template-columns:380px 1fr;gap:36px;align-items:start;margin:4px 0 30px}
.bw-f{position:sticky;top:140px;background:#fff8ec;color:#33201c;border-radius:20px;padding:24px;text-align:center;box-shadow:0 24px 44px -24px rgba(0,0,0,.7)}
.bw-f .gz{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}.bw-f .py1{display:block;font-size:30px;font-weight:700;color:var(--son);line-height:1.3;margin-top:14px}.bw-f .me{font-size:18px;font-weight:600;line-height:1.45}.bw-f small{font-size:14px;color:#8a5a4f}
.bw-a{display:flex;gap:8px;margin-top:16px}.bw-a button{flex:1;height:42px;border-radius:11px;font-weight:700;font-size:14px;border:1px solid #e2c4ae}.bw-a button:hover{background:#f8e6d2}.bw-a .g,.bw-a .g:hover{background:var(--son);border-color:var(--son);color:#fff}
.bw-r{display:grid;grid-template-columns:30px minmax(92px,auto) minmax(90px,.5fr) 1fr;gap:16px;align-items:center;width:100%;text-align:left;padding:10px 14px;border-radius:12px;border-bottom:1px solid var(--line)}
.bw-r:hover{background:var(--card)}.bw-r.on{background:color-mix(in srgb,var(--k) 45%,var(--card));border-color:transparent}
.bw-r i{font-style:normal;color:var(--tx3);font-size:14px}.bw-r .hz{font-size:28px;line-height:1.3}.bw-r .p{color:var(--k3);font-weight:600}.bw-r.on .p{color:var(--tx)}.bw-r .m{color:var(--tx2)}
@media (max-width:1000px){.bw{grid-template-columns:300px 1fr;gap:22px}}
@media (max-width:860px){.bw{grid-template-columns:1fr;gap:12px}.bw-f{top:112px;z-index:5;padding:12px 14px;display:grid;grid-template-columns:auto 1fr;gap:2px 14px;text-align:left;align-items:center;border-radius:16px}.bw-f .gz{grid-row:1/4;--s:58px!important;flex-wrap:nowrap}.bw-f .py1{font-size:19px;margin:0}.bw-f .me{font-size:14.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.bw-f small{display:none}.bw-a{margin-top:6px}.bw-a button{height:36px;font-size:13px}.bw-r{grid-template-columns:22px minmax(64px,auto) 1fr;gap:2px 12px;padding:9px 8px}.bw-r i,.bw-r .hz{grid-row:1/3}.bw-r .hz{font-size:25px}.bw-r .m{font-size:14px;grid-column:3}}

/* ----- ngữ pháp: mục lục bên trái, công thức xếp khối ----- */
.gr{display:grid;grid-template-columns:272px 1fr;gap:44px;align-items:start}
.bc .gtoc{position:sticky;top:140px;max-height:calc(100vh - 170px);overflow:auto;display:block;padding:0;background:none;border:0;box-shadow:none;border-radius:0;scrollbar-width:thin;border-left:3px solid var(--line2)}
.bc .gtoc a{display:block;padding:8px 14px;margin-left:-3px;border-left:3px solid transparent;color:var(--tx2);font-size:14.5px;line-height:1.4}.bc .gtoc a:hover{color:var(--tx)}.bc .gtoc a.on{border-color:var(--k3);color:var(--k3);font-weight:700}
.gr .gp{background:none;border:0;box-shadow:none;border-radius:0;padding:0 0 30px;margin:0 0 30px;border-bottom:1px solid var(--line2);scroll-margin-top:140px}
.gr .gp>h3{font-size:25px;letter-spacing:-.4px;gap:14px;margin-bottom:12px}.gr .dn{width:auto;height:auto;background:none;color:var(--k3);font-size:25px;font-weight:800;border-radius:0}
.pz{display:flex;flex-wrap:wrap;gap:12px 26px;margin:4px 0 14px}.pz>div{display:flex}
.pz>div>span{position:relative;min-height:52px;padding:8px 18px 8px 28px;display:flex;align-items:center;font-size:16px;font-weight:600;background:var(--c,#3d3165);color:#fff8ec}
.pz>div>span:first-child{border-radius:12px 0 0 12px;padding-left:18px}.pz>div>span:last-child{border-radius:0 12px 12px 0}.pz>div>span:only-child{border-radius:12px}
.pz>div>span:not(:last-child):after{content:"";position:absolute;z-index:1;right:-11px;top:50%;width:22px;height:22px;margin-top:-11px;border-radius:50%;background:inherit}
.pz>div>span:nth-child(2){--c:#a82a36}.pz>div>span:nth-child(3){--c:#1f6f6b}.pz>div>span:nth-child(4){--c:#8d5a17}.pz>div>span:nth-child(5){--c:#3d3165}.pz>div>span:nth-child(6){--c:#a82a36}.pz>div>span:nth-child(n+7){--c:#1f6f6b}
.pz>div:nth-child(even)>span:only-child{--c:#a82a36}.pz>div:nth-child(3n)>span:only-child{--c:#1f6f6b}
.pz .hzl{font-family:var(--hz);font-size:23px;font-weight:500}
.gr .gex{font-size:16px}.gr .exs{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}.gr .ex{border-radius:14px;background:var(--card);border:0}.gr .exzh{font-size:23px}.gr .expy{color:var(--k3)}
@media (max-width:860px){.gr{grid-template-columns:1fr;gap:18px}.bc .gtoc{position:static;display:flex;flex-wrap:nowrap;gap:8px;border:0;overflow-x:auto;scrollbar-width:none;max-height:none}.bc .gtoc a{flex:none;white-space:nowrap;border:1px solid var(--line2);border-radius:99px;margin:0;padding:7px 14px;font-size:13.5px}.gr .gp>h3,.gr .dn{font-size:20px}.gr .gp>h3{flex-wrap:nowrap}.gr .exs{grid-template-columns:1fr}.pz{gap:10px 14px}.pz>div>span{min-height:44px;font-size:14px;padding:6px 12px 6px 20px}.pz>div>span:first-child{padding-left:12px}.pz>div{flex-wrap:wrap;row-gap:4px}}

/* ----- HSKK: tờ lịch + câu hỏi ----- */
.bc .hk-d{display:grid;grid-template-columns:128px 1fr;gap:0 30px;background:none;border:0;border-radius:0;box-shadow:none;overflow:visible;margin-bottom:30px}
.bc .hk-d>h3{padding:0;background:none;border:0;grid-row:1/9}
.cal{display:block;position:sticky;top:140px;width:116px;text-align:center;background:#fff8ec;color:#33201c;border-radius:12px;overflow:hidden;box-shadow:0 5px 0 -1px #d9c3a3,0 18px 26px -14px rgba(0,0,0,.7)}
.cal i{display:block;font-style:normal;background:var(--son);color:#fff;font-size:13.5px;font-weight:700;padding:6px}.cal b{display:block;font-size:50px;line-height:1.16;letter-spacing:-2px;font-weight:800;color:var(--son)}.cal u{display:block;text-decoration:none;font-size:13px;padding-bottom:8px;font-weight:600}
.bc .hk-q{background:var(--card);border:0;border-radius:18px;padding:18px 22px;grid-column:2}.bc .hk-q+.hk-q{border:0;margin-top:10px}
.bc .hk-t .hz{font-size:22px}
@media (max-width:720px){.bc .hk-d{display:block}.cal{position:static;width:auto;display:flex;align-items:center;gap:12px;margin-bottom:10px;box-shadow:none;padding-right:14px}.cal i{align-self:stretch;padding:8px 14px;display:flex;align-items:center}.cal b{font-size:26px;letter-spacing:-1px}.cal u{padding:0;margin-left:auto}.bc .hk-q{padding:15px 16px}}

/* ----- nghe HSK 6: danh sách phát ----- */
.trk.lgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 44px;margin:0 0 26px}
.trk>div{display:grid;grid-template-columns:52px 1fr 130px;gap:0 18px;align-items:center;padding:13px 10px;border-bottom:1px solid var(--line);cursor:pointer;border-radius:12px}
.trk>div:hover{background:var(--card)}
.trk .pb1{position:relative;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:17px;color:#fff8ec;background:radial-gradient(circle,var(--k) 0 36%,transparent 37%),repeating-radial-gradient(circle,#15181f 0 2px,#2b303b 3px 4px)}
.trk>div:hover .pb1{animation:bcs 3s linear infinite}@keyframes bcs{to{transform:rotate(1turn)}}
.trk .hz{font-size:19px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.trk .ln{display:none}.trk>div>div{min-width:0}.trk small{color:var(--tx3);font-size:13.5px}
.wv{display:flex;align-items:center;gap:3px;height:34px}.wv i{flex:1;max-width:4px;height:var(--h);border-radius:3px;background:var(--k3);opacity:.5}.trk>div:hover .wv i{opacity:1}
.bsec{font-size:22px;font-weight:800;letter-spacing:-.3px;margin:30px 0 12px}
@media (max-width:860px){.trk.lgrid{grid-template-columns:1fr}.trk>div{grid-template-columns:48px 1fr 70px;gap:0 14px;padding:11px 2px}.trk .pb1{width:48px;height:48px}}

/* ----- luyện thi: bậc thang 7 cấp ----- */
.stp{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;margin:8px 0 34px}
.stp>div{height:calc(178px + var(--i)*34px);border-radius:14px 14px 0 0;padding:18px 14px 16px;display:flex;flex-direction:column;color:#fff8ec;background:linear-gradient(var(--c1),var(--c2));position:relative}
.stp>div>b{font-size:21px;line-height:1.2;letter-spacing:-.4px}.stp small{font-size:13.5px;color:#f6e3cf}
.stp button{height:42px;border-radius:10px;font-weight:700;font-size:14px;color:#fff8ec;border:1px solid rgba(255,255,255,.4);margin-top:8px;white-space:nowrap}.stp button:hover{background:rgba(0,0,0,.18)}.stp .g,.stp .g:hover{background:#fff8ec;border-color:#fff8ec;color:#5b2b0a;margin-top:auto}
.flg{position:absolute;right:22px;bottom:100%;width:54px;height:70px}
.ppr{display:grid;grid-template-columns:1fr auto;gap:10px 40px;align-items:center;background:#fff8ec;color:#33201c;border-radius:4px;padding:30px 36px;margin-bottom:12px;position:relative;box-shadow:0 22px 40px -22px rgba(0,0,0,.7);background-image:linear-gradient(90deg,transparent 15px,#eebfae 15px 16px,transparent 16px)}
.ppr h3{font-size:26px;letter-spacing:-.4px;line-height:1.25}.ppr .m{font-size:15px;line-height:1.6;color:#6d4b41;max-width:44em}.ppr button{height:50px;padding:0 28px;border-radius:12px;background:var(--son);color:#fff;font-weight:700;font-size:16px}.ppr .muted,.ppr .ln{color:#8a5a4f;background:none!important;padding:0}
@media (max-width:860px){.stp{grid-template-columns:1fr;gap:7px;--w:1}.stp>div{height:auto;width:calc(64% + var(--i)*6%);border-radius:0 14px 14px 0;padding:12px 14px;display:grid;grid-template-columns:1fr auto auto;gap:0 7px;align-items:center;margin-left:-16px}.stp>div>b{font-size:16.5px;white-space:nowrap}.stp small{grid-row:2;grid-column:1;font-size:12.5px;white-space:nowrap}.stp button,.stp .g{grid-row:1/3;margin:0;height:38px;padding:0 9px;font-size:13px}.stp>div{min-width:min(100%,318px)}.flg{display:none}.ppr{grid-template-columns:1fr;padding:22px 20px 22px 30px}.ppr h3{font-size:21px}}
/* đề giấy */
.bc .dkp{--card:#fff;--card2:#fff8ec;--tx:#33201c;--tx2:#6d4b41;--tx3:#8a5a4f;--line:#ead5c0;--line2:#d9bda4;--bd:#d9bda4;--cyan:#a0461c;--red2:var(--son);--pri2:var(--son);--yel:#8a5a12;--grn:#1d7a52;color:var(--tx);background:#fff8ec linear-gradient(90deg,transparent 19px,#eebfae 19px 20px,transparent 20px);border:0;border-radius:3px;padding:30px 36px 30px 46px;margin:0 0 16px;box-shadow:0 20px 36px -24px rgba(0,0,0,.7)}
.bc .dkp h3{font-size:20px;color:var(--son)}.bc .dkbar{top:122px;border-radius:0 0 14px 14px}
@media (max-width:720px){.bc .dkp{padding:20px 14px 20px 30px}.bc .dkbar{top:106px}}

/* ----- luyện đọc: cuốn sách mở ----- */
.opn{display:grid;grid-template-columns:1fr 1fr;color:#33201c;--tx:#33201c;--tx2:#6d4b41;--tx3:#8a5a4f;--cyan:#a0461c;position:relative;border-radius:6px;background:linear-gradient(90deg,#fff8ec 0 38%,#ecdcc3 49.8%,#c9b18d 50%,#ecdcc3 50.2%,#fff8ec 62%);box-shadow:0 7px 0 -2px #dccbaf,0 12px 0 -4px #b9a382,0 34px 50px -24px rgba(0,0,0,.8);min-height:380px}
.opn>div{padding:38px 46px}.opn .rz{font-size:26px;line-height:1.95}.opn h3{font-size:15px;color:#8a5a4f;margin-bottom:12px;font-weight:700}
.opn .expy{font-size:16px;line-height:1.8}.opn .vi{font-size:16.5px;line-height:1.75;margin-top:18px}
.opn .tg{color:#6d4b41;border-color:#d9bda4;height:38px;font-size:14px}.opn .tg.g{background:var(--son);border-color:var(--son);color:#fff}
.mrk{display:flex;gap:6px;padding:0 30px;overflow-x:auto;scrollbar-width:none}.mrk button{flex:none;height:42px;min-width:58px;padding:0 14px;border-radius:9px 9px 0 0;background:var(--card2);font-weight:700;color:var(--tx2);margin-top:8px}.mrk button.on{background:var(--son);color:#fff;height:50px;margin-top:0}
.bc .rline .no{background:none;color:var(--k3);font-size:20px;width:36px;justify-content:start}
@media (max-width:860px){.opn{grid-template-columns:1fr;background:#fff8ec}.opn>div{padding:22px 20px}.opn>div+div{border-top:1px dashed #d9bda4}.opn .rz{font-size:23px;line-height:1.8}.mrk{padding:0 12px}}

/* ----- kho câu: mảnh giấy ----- */
.kcs{display:flex;gap:10px;background:#fff8ec;border-radius:18px;padding:10px;margin-top:-54px;position:relative;z-index:2;box-shadow:0 22px 40px -20px rgba(0,0,0,.7)}
.kcs input{flex:1;min-width:0;height:56px;border:0;outline:0;background:none;padding:0 16px;font:500 24px var(--hz);color:#33201c}.kcs input::placeholder{color:#8a6a5f;font:400 16px "Be Vietnam Pro",sans-serif}.kcs button{height:56px;padding:0 26px;border-radius:12px;font-weight:700;font-size:16px;color:#33201c}.kcs button:hover{background:#f6e7cf}.kcs .g,.kcs .g:hover{background:var(--son);color:#fff}
.kcw{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin:20px 0 6px}.kcw .hz{font-size:23px;padding:3px 14px;border-radius:10px;background:var(--card2)}.kcw .hz:hover{color:var(--k3)}
#kcRes{columns:2;column-gap:18px}#kcRes>p{column-span:all;margin:14px 2px}
#kcRes .exw{break-inside:avoid;background:var(--card);border:0!important;border-radius:16px;padding:16px 18px!important;margin-bottom:14px;flex-wrap:wrap}
#kcRes .exw .hz{font-size:23px!important;line-height:1.5}#kcRes .exw .pill{order:2;height:26px;border:0}#kcRes .exw>div{flex:1 0 100%!important}#kcRes .exw .bsp{order:3;margin:0}#kcRes .exw .bsp:nth-of-type(1){margin-left:auto}
.bc .exw [style*=cyan]{color:var(--k3)!important}.bc .exw b{color:var(--vang)!important}[data-theme=light] .bc .exw b{color:var(--son)!important}
@media (max-width:860px){#kcRes{columns:1}.kcs{flex-wrap:wrap;margin-top:-30px}.kcs input{flex:1 0 100%;height:50px}.kcs button{flex:1;height:48px;padding:0 10px;font-size:15px;background:#f6e7cf}}

/* ----- bộ thủ: gốc và cành ----- */
.rts{display:grid;grid-template-columns:repeat(3,1fr);gap:30px 36px;margin-bottom:34px}
.rts>div{display:flex;align-items:center;min-width:0}
.rts .r0{flex:0 0 104px;height:112px;display:grid;place-items:center;font:500 72px/1 var(--hz);color:#fff3da;background:linear-gradient(#3f7a34,#28521f);border-radius:10px;box-shadow:0 7px 0 #16330f,0 16px 20px -8px rgba(0,0,0,.6)}
.rts .rr{position:relative;flex:1;min-width:0;padding-left:44px}.rts .rr:before{content:"";position:absolute;left:0;top:50%;width:22px;border-top:3px solid var(--k3);opacity:.55}.rts .rr:after{content:"";position:absolute;left:22px;top:14px;bottom:22px;border-left:3px solid var(--k3);opacity:.55}
.rts b{font-size:18px;display:block;line-height:1.3}.rts .muted{line-height:1.4;margin-bottom:8px}
.rts .cs{display:flex;flex-wrap:wrap;gap:8px}.rts .cs button{width:56px;height:58px;font:500 38px/1 var(--hz);color:var(--son);background:linear-gradient(#fffaf0,#f6e7cf);border-radius:7px;box-shadow:0 5px 0 #cdb08a;transition:.12s}.rts .cs button:hover{transform:translateY(3px);box-shadow:0 2px 0 #cdb08a}
@media (max-width:1000px){.rts{grid-template-columns:1fr 1fr}}@media (max-width:720px){.rts{grid-template-columns:1fr;gap:24px}.rts .r0{flex-basis:84px;height:92px;font-size:58px}}

/* ----- phòng nói ----- */
.lbx{display:grid;grid-template-columns:360px 1fr;gap:36px;align-items:start;margin-bottom:30px}
.tkt{background:#fff8ec;color:#33201c;border-radius:18px;padding:24px;position:relative;box-shadow:0 22px 40px -22px rgba(0,0,0,.7)}
.tkt b{font-size:19px;display:block}.tkt p{color:#6d4b41;margin:4px 0 14px;line-height:1.5}.tkt button{width:100%;height:50px;border-radius:12px;background:var(--son);color:#fff;font-weight:700;font-size:16px}
.tkt hr{border:0;border-top:2px dashed #d9bda4;margin:24px -24px 20px;position:relative}.tkt hr:before,.tkt hr:after{content:"";position:absolute;top:-13px;width:24px;height:24px;border-radius:50%;background:var(--bg)}.tkt hr:before{left:-12px}.tkt hr:after{right:-12px}
.tkt .cd{display:flex;gap:8px;margin-top:12px}.tkt .cd input{flex:1;min-width:0;height:48px;border:1px solid #d9bda4;border-radius:12px;background:#fff;padding:0 14px;font-weight:700;letter-spacing:1px;color:#33201c;outline:0}.tkt .cd button{width:auto;height:48px;padding:0 18px;background:#33201c;font-size:15px}
.tbl2{display:block;width:250px;margin:0 auto 4px}
@media (max-width:860px){.lbx{grid-template-columns:1fr;gap:22px}}

/* ----- chép chính tả ----- */
.bc .dtabs{background:none;border:0;box-shadow:none;padding:0}.bc .dthumb{height:150px;overflow:hidden;background-blend-mode:normal}.bc .dbub{border-radius:16px 16px 16px 3px;max-width:62%;position:absolute;left:112px;top:54px;font-size:19px;background:#fff8ec}
.dman{position:absolute;left:12px;bottom:-16px;width:92px}.dman svg{display:block}
.bc .dfree{display:none}.bc .dst{left:auto;right:12px}.bc .dlay,.bc .vlay{margin-top:24px}.bc .lvp{background:none!important;color:var(--tx);font-size:22px;padding:0}.bc .dgh{border:0;padding:0;align-items:baseline}

@media (max-width:860px){.bh,.bh.btm{min-height:0;margin-bottom:18px}.bh-t{padding:24px 0 20px}.bh h1{font-size:29px;letter-spacing:-.5px}.bh.ar h1{max-width:calc(100% - 140px);min-height:70px;font-size:27px}.bh p{font-size:15px;margin-top:8px}
 .bh-art,.bh.btm .bh-art{width:164px;height:80px;top:16px;bottom:auto;right:-14px;z-index:0}.bc .crumb+section .bh-art{display:none}
 .bh-tabs{margin:0 -16px;padding:0 16px}.bh-tabs button{height:42px;padding:0 15px;font-size:14px}
 .bc .lnum{width:60px;height:70px;font-size:26px}.bc .crumb+section .lhead{gap:16px}.bc .lhead .hz[style*="30px"]{font-size:28px!important}}
</style>`);

/* ---------- tranh đầu trang (SVG, viewBox 430×210, chân tranh nằm trên mép dưới) ---------- */
const bcBlk=(x,y,s,c,r=0,red=0,cl="")=>`<g transform="translate(${x} ${y}) rotate(${r})"><g class="${cl}"><rect x="0" y="6" width="${s}" height="${s}" rx="6" fill="${red?"#570b14":"#cdb08a"}"/><rect width="${s}" height="${s}" rx="6" fill="${red?"#a91b26":"#fff8ec"}"/><text x="${s/2}" y="${s*.79}" font-size="${s*.8}" text-anchor="middle" font-family="HTV Kai,KaiTi,serif" fill="${red?"#ffe9c4":"#a91b26"}">${c}</text></g></g>`;
const bcMan=(x,y,w,n,s)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*190/160}" viewBox="0 0 160 190">${stMan(n,s).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`;
const bcBar=(x,n,h,c)=>Array.from({length:n},(_,i)=>{const k=h*(.3+.7*Math.abs(Math.sin(i*1.9)*Math.cos(i*.55)));return `<rect class="eq" style="animation-delay:-${(i*.37%1.8).toFixed(2)}s" x="${x+i*10}" y="${118-k/2}" width="5" height="${k}" rx="2.5" fill="${c}"/>`}).join("");
const BC_ART={
  gt:()=>`<circle cx="318" cy="76" r="42" fill="#ffcf70"/><path d="M40 210 128 96l44 52 62-92 76 104 40-36 80 86z" fill="#c9564a" opacity=".55"/><path d="M0 210c50-52 108-60 160-34s96 8 142-14 88-10 128 48z" fill="#3a0d1b"/><path d="M176 210c34-12 62-16 62-26s-34-10-30-20 40-8 46-18" fill="none" stroke="#ffcf70" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(236 78)"><path d="M12 62h30v22H12z" fill="#fff8ec"/><path d="M20 62V40h14v22z" fill="#fff8ec"/><path d="M0 64q16-4 20-14h14q4 10 20 14zM8 42q12-4 15-13h8q3 9 15 13z" fill="#a91b26"/><path d="M27 29V16" stroke="#ffcf70" stroke-width="3"/><path d="M23 84V72h8v12z" fill="#7c111b"/></g><path class="fl" d="M84 62q14-11 27 0 17-5 23 7H76q0-7 8-7z" fill="#fff8ec" opacity=".85"/><path class="fl2" d="M366 120q12-9 23 0 15-4 20 6h-50q0-6 7-6z" fill="#fff8ec" opacity=".7"/>`,
  ht:()=>`<path d="M104 24h112a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14h-78l-18 18V80h-16a14 14 0 0 1-14-14V38a14 14 0 0 1 14-14z" fill="#fff8ec" class="fl"/><text class="fl" x="160" y="63" font-size="32" text-anchor="middle" font-family="HTV Kai,serif" fill="#a91b26">你好！</text><path class="fl2" d="M262 62h64a13 13 0 0 1 13 13v22a13 13 0 0 1-13 13h-2v16l-16-16h-46a13 13 0 0 1-13-13V75a13 13 0 0 1 13-13z" fill="#ffcf70"/><text class="fl2" x="294" y="96" font-size="28" text-anchor="middle" font-family="HTV Kai,serif" fill="#5c0d14">您好</text>${bcMan(20,70,118,"小明",0)}${bcMan(296,75,114,"小丽",1)}<rect x="146" y="188" width="140" height="22" rx="4" fill="#3a1a0e"/><path d="M196 160h38v12q0 16-19 16t-19-16z" fill="#fff8ec"/><path d="M234 165q11 0 9 8t-11 5" fill="none" stroke="#fff8ec" stroke-width="4"/><path d="M208 152q-5-7 0-13M220 152q-5-7 0-13" stroke="#fff8ec" stroke-width="2.5" fill="none" opacity=".7"/>`,
  tv:()=>`${bcBlk(70,128,76,"学")}${bcBlk(152,128,76,"书",0,1)}${bcBlk(234,128,76,"茶")}${bcBlk(316,128,76,"家")}${bcBlk(112,44,76,"爱",-4,1)}${bcBlk(196,42,76,"月",3)}${bcBlk(292,34,70,"人",13,0,"fl")}`,
  bt:()=>`<path d="M214 210c4-52-8-70-44-92M216 168c26-20 44-28 66-64M213 150c-2-36 6-58 4-82" fill="none" stroke="#6b3a1e" stroke-width="12" stroke-linecap="round"/>${bcBlk(110,66,62,"氵",-7,0,"fl")}${bcBlk(186,8,62,"木",3,1)}${bcBlk(268,54,62,"火",9,0,"fl2")}${bcBlk(60,138,50,"口",-4,1)}${bcBlk(322,134,50,"女",6)}`,
  kc:()=>[["因为下雨，所以我没去。",54,26,-5,"fl"],["你想喝茶还是喝咖啡？",104,84,3,"fl2"],["我已经吃饭了。",40,144,-2,""]].map(([t,x,y,r,c],i)=>`<g transform="translate(${x} ${y}) rotate(${r})"><g class="${c}"><rect width="${t.length*26+34}" height="50" rx="9" fill="${i===1?"#ffcf70":"#fff8ec"}"/><text x="18" y="34" font-size="25" font-family="HTV Kai,serif" fill="#5c0d14">${t}</text></g></g>`).join(""),
  np:()=>{const p=(x,y,w,t,c,k)=>`<path d="M${x} ${y}h${w}v22a14 14 0 1 1 0 28v22H${x}V${y+50}${k?`a14 14 0 1 0 0-28`:`v-28`}z" fill="${c}" stroke="#2f2350" stroke-width="2.5"/><text x="${x+w/2+(k?6:0)}" y="${y+50}" font-size="40" text-anchor="middle" font-family="HTV Kai,serif" fill="#fff8ec">${t}</text>`;return `<g class="fl">${p(296,22,84,"茶","#1f6f6b",1)}</g>${p(62,118,100,"我","#a91b26",0)}${p(166,118,100,"喝","#b3741a",1)}<path d="M282 176q46 2 56-54m-11 10 11-13 9 14" fill="none" stroke="#fff8ec" stroke-width="3" stroke-dasharray="6 6" opacity=".8"/>`},
  ng:()=>`${bcBar(20,40,104,"rgba(255,248,236,.34)")}<path d="M132 138V112a82 82 0 0 1 164 0v26" fill="none" stroke="#fff8ec" stroke-width="14"/><rect x="108" y="118" width="44" height="78" rx="18" fill="#a91b26"/><rect x="276" y="118" width="44" height="78" rx="18" fill="#a91b26"/><rect x="146" y="126" width="12" height="62" rx="6" fill="#ffcf70"/><rect x="270" y="126" width="12" height="62" rx="6" fill="#ffcf70"/><text x="214" y="168" font-size="74" text-anchor="middle" font-family="HTV Kai,serif" fill="#ffcf70">听</text>`,
  no:()=>`${bcMan(56,46,138,"小美",0)}<path d="M206 126q14 14 0 30M224 112q28 28 0 58M242 98q42 42 0 86" fill="none" stroke="#ffcf70" stroke-width="6" stroke-linecap="round"/><g transform="translate(306 42)"><rect width="52" height="88" rx="26" fill="#fff8ec"/><path d="M0 30h52M0 44h52M0 58h52" stroke="#d9bda4" stroke-width="3"/><path d="M-14 56a40 40 0 0 0 80 0M26 97v52M-4 156h60" fill="none" stroke="#ffcf70" stroke-width="7" stroke-linecap="round"/></g>`,
  dc:()=>`<g stroke="#8fae4e" stroke-width="13" stroke-linecap="butt"><path d="M342 210V0M384 210V26"/></g><path d="M334 64h16M334 132h16M376 88h16M376 156h16" stroke="#2d3d17" stroke-width="3"/><path class="fl" d="M342 62q-42-6-62 20 40 6 62-20zM384 86q34-16 36-44-32 10-36 44zM342 130q30-12 32-34-26 6-32 34z" fill="#a9c766"/><path d="M182 196c-34-24-84-26-128-14V72c44-12 94-10 128 14z" fill="#fff8ec"/><path d="M182 196c34-24 84-26 128-14V72c-44-12-94-10-128 14z" fill="#f3e3c8"/><path d="M182 86v110" stroke="#c9b18d" stroke-width="3"/><path d="M76 96q44-8 84 8M76 118q44-8 84 8M76 140q44-8 84 8M204 104q40-16 84-8M204 126q40-16 84-8" fill="none" stroke="#a0715a" stroke-width="4" stroke-linecap="round"/><path d="M228 158q28-10 60-4" stroke="#a91b26" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M42 192c54-16 108-10 140 12 32-22 86-28 140-12v10c-54-12-104-8-130 8h-20c-26-16-76-20-130-8z" fill="#a91b26"/>`,
  th:()=>`<path d="M112 210V34h150v176z" fill="#fff8ec"/><rect x="102" y="24" width="170" height="16" rx="8" fill="#a91b26"/><text x="187" y="88" font-size="38" text-anchor="middle" font-family="HTV Kai,serif" fill="#33201c">考 试</text><path d="M134 112h106M134 132h106M134 152h70M134 172h86" stroke="#d9bda4" stroke-width="5" stroke-linecap="round"/><rect x="214" y="152" width="40" height="40" rx="5" fill="#a91b26" transform="rotate(-8 234 172)"/><text x="234" y="184" font-size="31" text-anchor="middle" font-family="HTV Kai,serif" fill="#fff8ec" transform="rotate(-8 234 172)">优</text><g transform="rotate(24 340 110)"><rect x="332" y="-4" width="15" height="130" rx="6" fill="#6b3a1e"/><rect x="330" y="112" width="19" height="20" fill="#ffcf70"/><path d="M330 132h19q3 28-9.500 52-12.500-24-9.500-52z" fill="#33201c"/></g>`};
const bcArt=n=>`<div class="bh-art"><svg viewBox="0 0 430 210" aria-hidden="true">${BC_ART[n]()}</svg></div>`;

/* dải đầu trang danh sách. tabs: [[tên, lệnh bấm, đang chọn]]; acts: HTML nút; low: HTML thay cho tabs (kệ sách) */
function bcHead({t,p,tabs,acts,art,low}){return `<section class="bh ${art?"ar":""} ${tabs||low?"btm":""}">${art?bcArt(art):""}<div class="bh-t"><h1>${t}</h1>${p?`<p>${p}</p>`:""}${acts?`<div class="ctl">${acts}</div>`:""}</div>${low||""}${tabs?`<div class="bh-tabs">${tabs.map(x=>`<button class="${x[2]?"on":""}" ${x[2]?'aria-current="page"':""} onclick="${x[1]}">${x[0]}</button>`).join("")}</div>`:""}</section>`}
const bcLvTabs=(lv,f)=>LVS.map(l=>[LV_INFO[l].n,f(l),l==lv]);

/* ---------- bài đã mở: đèn sáng, gợi ý bài học tiếp ---------- */
const bcSeen=()=>store.get("bcseen",{});
function bcMark(k){const s=bcSeen();if(!s[k]){s[k]=1;store.set("bcseen",s)}}
function bcNext(pre,ns,done){const s=done||bcSeen();let last=-1;ns.forEach((n,i)=>{if(s[pre+n])last=i});return last<0?ns[0]:ns.slice(last).find(n=>!s[pre+n])||ns.find(n=>!s[pre+n])||ns[0]}

/* ---------- chữ tự viết từng nét trên ô mễ ---------- */
let bcU=0;
function bcWrite(el,c){const d=STROKES[c];if(!el||!d||!el.isConnected)return;const u="bcs"+(++bcU)+"_";
  el.innerHTML=`<svg viewBox="0 0 1024 1024" role="img" aria-label="${c}"><g transform="translate(0,900) scale(1,-1)">${d.strokes.map((s,i)=>`<clipPath id="${u+i}"><path d="${s}"/></clipPath><path d="${s}" fill="#f3d9cd"/>`).join("")}${d.medians.map((m,i)=>`<path class="m" clip-path="url(#${u+i})" pathLength="1" style="animation-delay:${(.1+i*.4).toFixed(2)}s" d="M${m.map(p=>p.join(" ")).join("L")}"/>`).join("")}</g></svg>`}

/* ---------- từ mới trong bài: bấm một từ thì nghe và xem chữ tự viết ở thẻ lớn ---------- */
let BW={ws:[],i:0};
function bcWords(ws){BW={ws,i:0};setTimeout(()=>bwInk(0));
  return `<div class="bw"><div class="bw-f" id="bwF">${bwCard()}</div><div>${ws.map((w,k)=>`<button class="bw-r ${k?"":"on"}" onclick="bwGo(${k})"><i>${k+1}</i><span class="hz">${esc(w[0])}</span><span class="p">${esc(w[1])}</span><span class="m">${esc(w[3])}</span></button>`).join("")}</div></div>`}
function bwCard(){const w=BW.ws[BW.i];if(!w)return"";const cs=[...w[0]].filter(isHz),s=cs.length<2?190:cs.length<3?150:cs.length<4?104:76;
  return `<div class="gz" style="--s:${s}px">${cs.map(c=>`<span class="mz">${c}</span>`).join("")}</div><b class="py1">${esc(w[1])}</b><div class="me">${esc(w[3])}</div><small>${esc(posName(w[2]))}</small><div class="bw-a"><button class="g" onclick="speak('${esc(w[0])}')">Nghe</button><button onclick="openWrite('${cs[0]||w[0]}')">Viết</button><button onclick="goWord('${esc(w[0])}')">Chi tiết</button></div>`}
function bwGo(k){BW.i=k;$("#bwF").innerHTML=bwCard();document.querySelectorAll(".bw-r").forEach((r,j)=>r.classList.toggle("on",j===k));speak(BW.ws[k][0]);bwInk(k)}
function bwInk(k){const w=BW.ws[k];if(!w||!$("#bwF"))return;const cs=[...w[0]].filter(isHz),els=document.querySelectorAll("#bwF .mz");HTV.strokes(cs).then(()=>{let t=0;cs.forEach((c,j)=>{setTimeout(()=>bcWrite(els[j],c),t);t+=STROKES[c]?STROKES[c].strokes.length*400:0})},()=>{})}

/* ---------- các kiểu danh sách ---------- */
/* mặt người nói: bài chỉ ghi A, B thì mượn tên để có một nam một nữ */
const bcName=n=>n==="A"?"小明":n==="B"?"小丽":n==="C"?"老王":n;
const bcFace=(n,s)=>`<span class="wf"><span>${stMan(bcName(n),s?1:0)}</span><b>${esc(n)}</b></span>`;
/* bìa sách + mục lục. rows: [số bài, tên Hán, nghĩa, [ghi chú], lệnh bấm, đã học] */
function bcBook({zh,n,no,c,sub,prog,rows}){return `<div class="bk"><div class="bk-l"><div class="cov" style="--c:${c}"><span class="hz">${zh}</span><b>${n}</b><small>${sub}</small><u>${no}</u></div><div>${prog||""}</div></div>
  <div class="lgrid toc">${rows.map(r=>`<div class="${r[5]?"done":""}" onclick="${r[4]}"><span class="ln">${r[0]}</span><div class="hz">${esc(r[1])}${r[5]?'<span class="nhdone">Đã học</span>':""}</div><div class="m">${esc(r[2])}</div><div class="scn">${r[3].map(x=>`<span>${x}</span>`).join("")}</div></div>`).join("")}</div></div>`}
/* công thức ngữ pháp: "·" ngăn các mẫu, "+" ngăn các khối */
function bcPuzzle(s){return `<div class="pz">${s.split(/\s+·\s+/).map(g=>`<div>${g.split(/\s\+\s/).map(x=>`<span><bdi>${hzLinks(x)}</bdi></span>`).join("")}</div>`).join("")}</div>`}
const bcWave=(n,k)=>`<span class="wv" aria-hidden="true">${Array.from({length:k},(_,i)=>`<i style="--h:${18+Math.round(Math.abs(Math.sin((n+2)*(i+1)*.83)+Math.sin(i*.7+n))*40)}%"></i>`).join("")}</span>`;

/* gắn tranh vào đầu trang chi tiết; tô mục lục ngữ pháp theo chỗ đang đọc */
function bcDeco(){if(!document.body.classList.contains("bc"))return;const s=document.querySelector("#app>.crumb+section.sec");
  if(s&&!s.querySelector(".bh-art")&&typeof stMan==="function")s.insertAdjacentHTML("beforeend",bcArt(document.body.dataset.pg))}
new MutationObserver(bcDeco).observe(document.getElementById("app"),{childList:true});
addEventListener("scroll",()=>{if(document.body.dataset.pg!=="np")return;const g=[...document.querySelectorAll(".gr .gp")],a=document.querySelectorAll(".gtoc a");let k=0;g.forEach((e,i)=>{if(e.getBoundingClientRect().top<200)k=i});
  if(a[k]&&!a[k].classList.contains("on")){a.forEach((x,i)=>x.classList.toggle("on",i===k));const b=a[k].parentElement;b.scrollTo({top:a[k].offsetTop-b.clientHeight/2,left:a[k].offsetLeft-40})}},{passive:true});
