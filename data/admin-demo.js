/* =========================================================================
   DỮ LIỆU DEMO CHO ĐĂNG NHẬP & QUẢN TRỊ – dùng chung cho web, trang admin, prototype.
   ⚠ Đây là bản demo chạy hoàn toàn trên trình duyệt: mật khẩu nằm trong file
   này nên KHÔNG có bảo mật thật. Khi làm thật cần máy chủ + mã hoá mật khẩu.

   Tài khoản đăng nhập demo (2 tài khoản có "pass"):
   ========================================================================= */
const RR_USERS = [
  { id: 'u1', name: 'Quản trị ReRally', role: 'admin', contact: 'admin@rerally.test', pass: 'Admin@2026', joined: '01/2026', area: 'Tây Hồ' },
  { id: 'u2', name: 'Hà N.',            role: 'user',  contact: 'user@rerally.test',  pass: 'User@2026',  joined: '03/2026', area: 'Cầu Giấy' },
  /* Người dùng khác (chỉ để hiển thị trong trang quản trị, không đăng nhập được) */
  { id: 'u3', name: 'Minh T.',  role: 'user', contact: '0912 *** 381', joined: '02/2026', area: 'Đống Đa' },
  { id: 'u4', name: 'Lan P.',   role: 'user', contact: '0987 *** 112', joined: '04/2026', area: 'Thanh Xuân' },
  { id: 'u5', name: 'Quang H.', role: 'user', contact: '0903 *** 774', joined: '05/2026', area: 'Long Biên' },
  { id: 'u6', name: 'Tuấn A.',  role: 'user', contact: '0868 *** 520', joined: '08/2026', area: 'Hà Đông', flagged: 'Bị báo cáo 2 lần: ảnh không đúng hàng' },
  { id: 'u7', name: 'Ngọc B.',  role: 'user', contact: '0977 *** 049', joined: '10/2026', area: 'Hai Bà Trưng' }
];

/* Tin người dùng gửi lên, chờ admin duyệt. Duyệt -> tự thêm vào danh sách thanh lý. */
const RR_LISTINGS = [
  { id: 'L1', seller: 'u3', cat: 'bad', brand: 'Yonex', name: 'Yonex Nanoflare 1000Z (4U5)', orig: 4990000, sale: 2890000, cond: 92, loc: 'Đống Đa', spec: '4U · G5 · Nhẹ đầu', photos: 6, verifyPhoto: true,  note: 'Dùng 3 tháng, còn tem, không nứt.', sent: '06/12/2026 09:12' },
  { id: 'L2', seller: 'u4', cat: 'pk',  brand: 'Selkirk', name: 'Selkirk Vanguard Power Air 16mm', orig: 6200000, sale: 3490000, cond: 88, loc: 'Thanh Xuân', spec: 'Carbon · 16mm', photos: 5, verifyPhoto: true,  note: 'Viền trầy nhẹ, mặt còn nhám.', sent: '06/12/2026 10:40' },
  { id: 'L3', seller: 'u6', cat: 'bad', brand: 'Victor', name: 'Victor Thruster K Falcon', orig: 3600000, sale: 900000, cond: 95, loc: 'Hà Đông', spec: '4U · G5', photos: 2, verifyPhoto: false, note: 'Như mới, giá rẻ cần bán gấp.', sent: '06/12/2026 11:05', risk: 'Thiếu ảnh xác minh · giá thấp bất thường so với độ mới' },
  { id: 'L4', seller: 'u5', cat: 'bad', brand: 'Lining', name: 'Lining Aeronaut 9000C', orig: 4100000, sale: 2100000, cond: 85, loc: 'Long Biên', spec: '3U · G5 · Cân bằng', photos: 6, verifyPhoto: true,  note: 'Sơn tróc vài chỗ, khung chắc.', sent: '06/12/2026 13:22' },
  { id: 'L5', seller: 'u7', cat: 'pk',  brand: 'Joola', name: 'Joola Hyperion CFS 16 Swift', orig: 5500000, sale: 2990000, cond: 90, loc: 'Hai Bà Trưng', spec: 'Carbon · 16mm', photos: 6, verifyPhoto: true,  note: 'Đánh 2 tháng, còn túi.', sent: '06/12/2026 15:48' }
];

/* Đơn hàng. money: held = đang giữ · released = đã giải ngân · locked = tạm khoá (tranh chấp) · refunded = đã hoàn tiền */
const RR_ORDERS = [
  { id: 'DH-1042', buyer: 'u2', seller: 'u3', item: 'Yonex Astrox 99 Pro (4U5)', amount: 2760000, money: 'held',     step: 'Chờ nhận tại sân', at: '05/12/2026' },
  { id: 'DH-1041', buyer: 'u4', seller: 'u1', item: 'Joola Perseus 3S Dual 16mm', amount: 2010000, money: 'held',     step: 'Kiểm tra 48h', at: '05/12/2026' },
  { id: 'DH-1039', buyer: 'u5', seller: 'u6', item: 'Victor Auraspeed 90K II', amount: 1960000, money: 'locked',   step: 'Tranh chấp', at: '04/12/2026',
    dispute: { reason: 'Khung có vết nứt chân chim, mô tả ghi “khung tốt”', evidence: '3 ảnh + 1 video mở hàng', sellerReply: 'Chưa phản hồi (còn 14 giờ)' } },
  { id: 'DH-1036', buyer: 'u2', seller: 'u7', item: 'Lining Halbertec 8000', amount: 2000000, money: 'locked',   step: 'Tranh chấp', at: '03/12/2026',
    dispute: { reason: 'Nhận sai màu so với ảnh', evidence: '2 ảnh', sellerReply: 'Người bán đồng ý nhận lại hàng' } },
  { id: 'DH-1030', buyer: 'u7', seller: 'u4', item: 'Victor TK 220H II 2023', amount: 820000,  money: 'released', step: 'Hoàn tất', at: '01/12/2026' },
  { id: 'DH-1027', buyer: 'u3', seller: 'u5', item: 'Kamito Novablitz Pro – Trắng', amount: 1009000, money: 'refunded', step: 'Đã hoàn tiền', at: '29/11/2026' }
];
