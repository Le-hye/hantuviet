/* Biểu tượng nét mảnh dùng chung cho các nút chỉ có hình, không có chữ. Gọi UI("tên") trong chuỗi HTML.
   Giao diện không dùng emoji: nút nào đã có chữ thì để chữ thôi, nút chỉ có hình thì lấy ở đây. */
const UI=(()=>{
  const P={
    search:["Tra cứu",'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],
    sun:["Giao diện sáng",'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
    moon:["Giao diện tối",'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'],
    bulb:["Gợi ý",'<path d="M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2h-5c0-.8-.4-1.5-1-2z"/>'],
    speaker:["Nghe giọng máy",'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'],
    globe:["Xem nghĩa",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'],
    share:["Chia sẻ",'<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>'],
    trash:["Xóa",'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>'],
    pen:["Luyện viết",'<path d="m4 20 1-4L16 5l3 3L8 19z"/><path d="m14 7 3 3"/>'],
    play:["Phát",'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'],
    mic:["Bấm để nói",'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'],
    stop:["Dừng",'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'],
    redo:["Làm lại",'<path d="M20 12a8 8 0 1 1-2.5-5.8L20 8M20 3v5h-5"/>'],
    headphones:["Nghe",'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>']};
  return n=>n==="slow"?'<b class="slo" title="Nghe chậm">0.5×</b>'
    :`<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${P[n][0]}"><title>${P[n][0]}</title>${P[n][1]}</svg>`;
})();
