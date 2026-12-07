/* =========================================================================
   DỮ LIỆU SẢN PHẨM THANH LÝ – DÙNG CHUNG cho rerally-thanh-ly.html (web)
   và rerally-prototype.html (prototype). Sửa ở ĐÂY, cả hai trang tự cập nhật.
   - orig  : giá gốc (giá niêm yết chính hãng)
   - sale  : giá thanh lý
   - cond  : độ mới (%), 100 = hàng mới tồn kho
   - imgs  : ảnh chụp thật (đặt file vào thư mục assets/). Để trống [] thì
             trang tự vẽ ảnh minh hoạ theo màu thương hiệu.
   - qty / sold : còn lại / đã bán -> thanh "sắp hết"
   - real  : true = hàng thật của shop (prototype không gắn nhãn [MẪU])
   - ck    : (tuỳ chọn) checklist cho trang chi tiết prototype: [[mục, [1=tốt|0=lưu ý, mô tả]], ...]
   ========================================================================= */
const RR_PRODUCTS = [
  /* --- Vợt giả định (dữ liệu mẫu để demo) --- */
  {id:1, cat:'pk', brand:'Selkirk', name:'Selkirk Labs Project Boomstik Elongated 16mm', orig:6500000, sale:3250000, cond:95, loc:'Cầu Giấy', spec:'Carbon · 16mm · Elongated',
   imgs:['assets/vot-pk-truoc.jpg','assets/vot-pk-mat.jpg','assets/vot-pk-nghieng.jpg','assets/vot-pk-canh.jpg','assets/vot-pk-tem.jpg'],
   note:'Mặt vợt còn nhám tốt, viền có xước nhẹ khi chơi. Cán đã quấn grip mới.', qty:1, sold:2, days:1, color:'#1E2F6B', accent:'#E5372B'},
  {id:2, cat:'bad', brand:'Yonex', name:'Yonex Astrox 99 Pro (4U5)', orig:4590000, sale:2750000, cond:90, loc:'Đống Đa', spec:'4U · G5 · Nặng đầu', imgs:[], note:'Khung không nứt, sơn tróc nhỏ ở đầu vợt. Đã căng 11kg.', qty:1, sold:3, days:2, color:'#B3122E', accent:'#F2F2F2'},
  {id:3, cat:'bad', brand:'Yonex', name:'Yonex Nanoflare 800 Pro', orig:4290000, sale:2490000, cond:92, loc:'Hai Bà Trưng', spec:'4U · G5 · Nhẹ đầu', imgs:[], note:'Dùng khoảng 2 tháng, còn tem chống giả.', qty:2, sold:1, days:3, color:'#0F7D3B', accent:'#C8F31D'},
  {id:4, cat:'bad', brand:'Yonex', name:'Yonex Arcsaber 11 Pro', orig:4390000, sale:2390000, cond:85, loc:'Thanh Xuân', spec:'3U · G5 · Cân bằng', imgs:[], note:'Có xước dăm ở khung, lưới mới căng.', qty:1, sold:4, days:6, color:'#8C1D2E', accent:'#E0C27A'},
  {id:5, cat:'bad', brand:'Yonex', name:'Yonex Astrox 77 Pro', orig:3890000, sale:2190000, cond:90, loc:'Cầu Giấy', spec:'4U · G5 · Nặng đầu', imgs:[], note:'Đẹp, không lỗi, kèm bao vợt.', qty:1, sold:2, days:4, color:'#D9681E', accent:'#1A1A1A'},
  {id:6, cat:'bad', brand:'Yonex', name:'Yonex Duora Z-Strike', orig:4100000, sale:1690000, cond:80, loc:'Long Biên', spec:'3U · G5 · Nặng đầu', imgs:[], note:'Sơn trầy nhiều, khung chắc, không ảnh hưởng lực đánh.', qty:1, sold:0, days:9, color:'#1C1C1C', accent:'#FF7A1A'},
  {id:7, cat:'bad', brand:'Victor', name:'Victor Thruster Ryuga II Pro', orig:4200000, sale:2300000, cond:90, loc:'Đống Đa', spec:'4U · G5 · Nặng đầu', imgs:[], note:'Hàng trưng bày, chưa đánh trận.', qty:2, sold:3, days:2, color:'#1F1F1F', accent:'#D4A017'},
  {id:8, cat:'bad', brand:'Victor', name:'Victor TK 220H II 2023', orig:1350000, sale:810000, cond:98, loc:'Hà Đông', spec:'4U · G5 · Nặng đầu', imgs:[], note:'Gần như mới, dùng 2 buổi.', qty:3, sold:5, days:1, color:'#2A5DAA', accent:'#FFFFFF'},
  {id:9, cat:'bad', brand:'Victor', name:'Victor Auraspeed 90K II', orig:3700000, sale:1950000, cond:85, loc:'Thanh Xuân', spec:'4U · G5 · Cân bằng', imgs:[], note:'Có vết xước ở tay cầm, khung tốt.', qty:1, sold:1, days:7, color:'#5B2D8E', accent:'#C8F31D'},
  {id:10, cat:'bad', brand:'Victor', name:'Victor Jetspeed S12 II', orig:3900000, sale:2190000, cond:92, loc:'Cầu Giấy', spec:'4U · G5 · Nhẹ đầu', imgs:[], note:'Đẹp 92%, còn hộp.', qty:1, sold:2, days:5, color:'#0E6FB8', accent:'#FFFFFF'},
  {id:11, cat:'bad', brand:'Lining', name:'Lining Axforce 90 Max (Dragon)', orig:4500000, sale:2590000, cond:95, loc:'Hai Bà Trưng', spec:'4U · G5 · Nặng đầu', imgs:[], note:'Mới đánh 3 buổi, kèm túi chính hãng.', qty:1, sold:2, days:2, color:'#C99A2E', accent:'#1A1A1A'},
  {id:12, cat:'bad', brand:'Lining', name:'Lining Halbertec 8000', orig:3900000, sale:1990000, cond:88, loc:'Long Biên', spec:'4U · G5 · Cân bằng', imgs:[], note:'Xước nhẹ đầu vợt.', qty:1, sold:1, days:8, color:'#E2E2E2', accent:'#D12B2B'},
  {id:13, cat:'bad', brand:'Lining', name:'Lining Bladex 900 Max', orig:4200000, sale:2290000, cond:93, loc:'Đống Đa', spec:'4U · G5 · Nhẹ đầu', imgs:[], note:'Đẹp, căng sẵn 10.5kg.', qty:1, sold:0, days:3, color:'#1B3A6B', accent:'#5FD3F3'},
  {id:14, cat:'bad', brand:'Mizuno', name:'Mizuno Fortius 11 Quick', orig:3800000, sale:1890000, cond:90, loc:'Hà Đông', spec:'4U · G5 · Nhẹ đầu', imgs:[], note:'Còn rất mới, không lỗi.', qty:1, sold:1, days:10, color:'#0B3D91', accent:'#FFD400'},
  {id:15, cat:'bad', brand:'Apacs', name:'Apacs Honor Pro chính hãng', orig:2500000, sale:1290000, cond:95, loc:'Thanh Xuân', spec:'4U · G5 · Cân bằng', imgs:[], note:'Vợt khoẻ, căng được 13kg.', qty:2, sold:4, days:4, color:'#2B2B2B', accent:'#E5372B'},
  {id:16, cat:'bad', brand:'Kamito', name:'Kamito Novablitz Pro – Trắng (3U5)', orig:1999000, sale:999000, cond:100, loc:'Cầu Giấy', spec:'3U · G5 · Nặng đầu', imgs:[], note:'Hàng mới tồn kho, nguyên seal.', qty:4, sold:6, days:0, color:'#F4F4F4', accent:'#1E88E5'},
  {id:17, cat:'bad', brand:'Felet', name:'Felet Woven TJ 1000 Speed', orig:1569000, sale:890000, cond:97, loc:'Hai Bà Trưng', spec:'4U · G5 · Nhẹ đầu', imgs:[], note:'Hàng trưng bày, như mới.', qty:2, sold:3, days:1, color:'#0F9D8A', accent:'#FFFFFF'},
  /* --- Hàng thật của shop (06/12/2026). orig:null = chưa có giá gốc -> không hiện % giảm --- */
  {id:18, cat:'pk', brand:'Joola', name:'Joola Ben Johns Perseus Pro V 16mm', orig:null, sale:2000000, cond:95, loc:'Phú Thượng', addr:'Lạc Long Quân – Phú Thượng, Hà Nội', deal:'GDTT thoải mái', spec:'Carbon · 16mm · Standard',
   imgs:['assets/Joola-Perseus-CFS-16mm.jpg','assets/Joola-Perseus-CFS -6mm_sau.jpg','assets/Joola-Perseus-CFS -6mm_ngang.jpg','assets/Joola-Perseus-CFS -6mm_tren.jpg'],
   note:'Mặt carbon còn nhám đều cả 2 mặt, viền đỏ nguyên vẹn. Cán quấn grip đen, có overgrip.', real:true,
   ck:[['Khung',[1,'Nguyên vẹn, không nứt']],['Mặt vợt',[1,'Còn nhám đều cả 2 mặt']],['Cán',[1,'Quấn grip đen, có overgrip']],['Viền',[1,'Viền đỏ nguyên vẹn']]], qty:1, sold:0, days:0, color:'#111111', accent:'#E5372B'},
  {id:19, cat:'pk', brand:'Joola', name:'Joola Perseus 3S Dual 16mm', orig:null, sale:2000000, cond:85, loc:'Phú Thượng', addr:'Lạc Long Quân – Phú Thượng, Hà Nội', deal:'GDTT thoải mái', spec:'Carbon · 16mm · Standard',
   imgs:['assets/Joola-3s-dual-perseus_truoc.jpg','assets/Joola-3s-dual-perseus_sau.jpg','assets/Joola-3s-dual-perseus_ngang1.jpg','assets/Joola-3s-dual-perseus_ngang2.jpg','assets/Joola-3s-dual-perseus_tren.jpg','assets/Joola-3s-dual-perseus_duoi.jpg'],
   note:'Viền xanh có trầy, tróc sơn vài chỗ (xem ảnh chụp cạnh). Mặt vợt còn tốt, cán quấn grip xanh.', real:true,
   ck:[['Khung',[1,'Nguyên vẹn, không nứt']],['Mặt vợt',[1,'Mặt vợt còn tốt']],['Cán',[0,'Quấn grip xanh']],['Viền',[0,'Viền xanh trầy, tróc sơn vài chỗ']]], qty:1, sold:0, days:0, color:'#2A2A2A', accent:'#2EC4C4'},
  {id:20, cat:'pk', brand:'Luzz', name:'Luzz M2 – Inferno 2 16mm (new, full hộp)', orig:null, sale:3300000, cond:100, loc:'Phú Thượng', addr:'Lạc Long Quân – Phú Thượng, Hà Nội', deal:'GDTT thoải mái', spec:'Aero-Black · 16mm',
   imgs:['assets/LuzzM2.jpg'],
   note:'Vợt mới, còn nguyên hộp và bao vợt, kèm túi đựng.', real:true,
   ck:[['Khung',[1,'Mới, chưa sử dụng']],['Mặt vợt',[1,'Mới']],['Cán',[1,'Mới']],['Viền',[1,'Còn nguyên hộp, bao vợt']]], qty:1, sold:0, days:0, color:'#141414', accent:'#E8B86A'},
  {id:21, cat:'pk', brand:'Triton', name:'Triton 5 Gold', orig:null, sale:1800000, cond:90, loc:'Hà Nội', addr:'Hà Nội', deal:'GDTT tại Hà Nội', spec:'Đang cập nhật thông số',
   imgs:[],
   note:'Mặt vợt đẹp, viền có xước ở đầu vợt.', real:true,
   ck:[['Mặt vợt',[1,'Mặt đẹp']],['Viền',[0,'Xước ở đầu vợt']],['Khung, cán',[1,'Người bán chưa ghi nhận lỗi']]], qty:1, sold:0, days:0, color:'#B8892B', accent:'#F5E2A8'},
];
