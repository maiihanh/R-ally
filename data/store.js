/* =========================================================================
   RR – lớp dữ liệu dùng chung (web, trang admin, prototype).
   Ghép dữ liệu gốc (thanh-ly.js, admin-demo.js) với thay đổi admin đã lưu
   trong localStorage của trình duyệt. Cần nạp SAU thanh-ly.js và admin-demo.js.
   Demo thuần trình duyệt: không có bảo mật thật.
   ========================================================================= */
const RR = (() => {
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const K = { prod: 'rr_prod', list: 'rr_list', listNew: 'rr_list_new', users: 'rr_users', orders: 'rr_orders', ordersNew: 'rr_orders_new',
              cart: 'rr_cart', fav: 'rr_fav', session: 'rr_session' };
  const who = () => (get(K.session, null) || { id: 'guest' }).id;
  const listeners = [];
  const changed = () => listeners.forEach(f => f());

  /* ---------- Vợt thanh lý ---------- */
  function products(opt = {}) {
    const st = get(K.prod, { edits: {}, added: [] });
    const all = RR_PRODUCTS.concat(st.added).map(p => Object.assign({}, p, st.edits[p.id] || {}));
    return opt.all ? all : all.filter(p => !p.hidden);
  }
  function saveProduct(id, patch) {
    const st = get(K.prod, { edits: {}, added: [] });
    st.edits[id] = Object.assign({}, st.edits[id] || {}, patch); set(K.prod, st); changed();
  }
  function addProduct(p) {
    const st = get(K.prod, { edits: {}, added: [] });
    const id = Math.max(0, ...RR_PRODUCTS.map(x => x.id), ...st.added.map(x => x.id)) + 1;
    st.added.push(Object.assign({ imgs: [], qty: 1, sold: 0, days: 0, color: '#0F2A44', accent: '#C8F31D', spec: '', note: '', loc: 'Hà Nội' }, p, { id }));
    set(K.prod, st); changed(); return id;
  }

  /* ---------- Tin chờ duyệt ---------- */
  const allListings = () => RR_LISTINGS.concat(get(K.listNew, []));
  function listings() {
    const st = get(K.list, {});
    return allListings().map(l => Object.assign({ status: 'pending' }, l, st[l.id] || {}));
  }
  function submitListing(d) {               // user đăng bán -> vào hàng chờ duyệt của admin
    const s = session(); if (!s) return { error: 'Cần đăng nhập để đăng bán.' };
    if (!d.name || !d.brand || !d.sale) return { error: 'Nhập tên vợt, thương hiệu và giá bán.' };
    if (d.orig != null && d.orig <= d.sale) return { error: 'Giá gốc phải cao hơn giá bán (hoặc để trống).' };
    if (!(d.cond >= 1 && d.cond <= 100)) return { error: 'Độ mới từ 1 đến 100%.' };
    const arr = get(K.listNew, []), now = new Date();
    const l = Object.assign({ photos: 0, verifyPhoto: false, spec: '', note: '', loc: 'Hà Nội' }, d,
      { id: 'L' + (RR_LISTINGS.length + arr.length + 1), seller: s.id, sent: now.toLocaleDateString('vi-VN') + ' ' + now.toTimeString().slice(0, 5) });
    arr.push(l); set(K.listNew, arr); changed(); return { ok: true, listing: l };
  }
  const myListings = () => { const s = session(); return s ? listings().filter(l => l.seller === s.id) : []; };
  function setListing(id, status, reason) {
    const st = get(K.list, {}), l = allListings().find(x => x.id === id); if (!l) return;
    const prev = st[id] || {};
    let productId = prev.productId;
    if (status === 'approved' && !productId) {
      productId = addProduct({ cat: l.cat, brand: l.brand, name: l.name, orig: l.orig, sale: l.sale, cond: l.cond, loc: l.loc, spec: l.spec, note: l.note, days: 0, fromListing: id });
    }
    if (status !== 'approved' && productId) saveProduct(productId, { hidden: true });
    if (status === 'approved' && prev.productId) saveProduct(productId, { hidden: false });
    st[id] = { status, reason: reason || '', productId }; set(K.list, st); changed();
  }

  /* ---------- Người dùng ---------- */
  function users() {
    const st = get(K.users, { locks: {}, added: [] }), pw = st.pass || {};
    return RR_USERS.concat(st.added).map(u => Object.assign({}, u, { locked: !!st.locks[u.id] }, pw[u.id] ? { pass: pw[u.id] } : {}));
  }
  function resetPassword(contact, pass) {   // quên mật khẩu (demo: mã xác nhận chỉ hiển thị trên màn hình)
    const u = users().find(x => x.pass && x.contact.toLowerCase() === String(contact).trim().toLowerCase());
    if (!u) return { error: 'Không tìm thấy tài khoản với email/số điện thoại này.' };
    if (!pass || pass.length < 6) return { error: 'Mật khẩu mới cần ít nhất 6 ký tự.' };
    const st = get(K.users, { locks: {}, added: [] }); st.pass = Object.assign({}, st.pass, { [u.id]: pass }); set(K.users, st);
    changed(); return { ok: true };
  }
  const hasAccount = c => users().some(x => x.pass && x.contact.toLowerCase() === String(c).trim().toLowerCase());
  const user = id => users().find(u => u.id === id) || { name: id };
  function setLock(id, locked) {
    const st = get(K.users, { locks: {}, added: [] }); st.locks[id] = locked; set(K.users, st);
    const s = session(); if (locked && s && s.id === id) logout(); changed();
  }
  function register({ name, contact, pass }) {
    if (!name || !contact || !pass) return { error: 'Vui lòng nhập đủ họ tên, email/số điện thoại và mật khẩu.' };
    if (pass.length < 6) return { error: 'Mật khẩu cần ít nhất 6 ký tự.' };
    if (users().some(u => u.contact.toLowerCase() === contact.toLowerCase())) return { error: 'Email/số điện thoại này đã có tài khoản.' };
    const st = get(K.users, { locks: {}, added: [] });
    const u = { id: 'n' + Date.now(), name, contact, pass, role: 'user', joined: new Date().toLocaleDateString('vi-VN', { month: '2-digit', year: 'numeric' }), area: 'Hà Nội' };
    st.added.push(u); set(K.users, st);
    return login(contact, pass);
  }

  /* ---------- Đơn hàng & tranh chấp ---------- */
  function orders() {
    const st = get(K.orders, {});
    return get(K.ordersNew, []).concat(RR_ORDERS).map(o => Object.assign({}, o, st[o.id] || {}));
  }
  const patchOrder = (id, p) => { const st = get(K.orders, {}); st[id] = Object.assign({}, st[id] || {}, p); set(K.orders, st); changed(); };
  function placeOrder({ ids = [], items: extra = [], name, phone, method, note, addFee = 0 }) {     // đặt mua -> tiền "đang giữ", vợt chuyển "đã bán"
    const s = session(); if (!s) return { error: 'Cần đăng nhập để thanh toán.' };
    if (!name || !/^0\d{9}$/.test(String(phone).replace(/\s/g, ''))) return { error: 'Nhập họ tên và số điện thoại 10 số (bắt đầu bằng 0).' };
    const P = products({ all: true }), items = ids.map(id => P.find(p => p.id === id)).filter(p => p && !p.soldOut && !p.hidden)
      .concat(extra.map(x => Object.assign({ custom: true }, x)));       // món ngoài danh sách thanh lý (vợt mẫu trong app)
    if (!items.length) return { error: 'Các vợt trong giỏ đã được bán hoặc gỡ.' };
    const arr = get(K.ordersNew, []), today = new Date().toLocaleDateString('vi-VN');
    const made = items.map((p, i) => {
      const o = { id: 'DH-' + (1043 + arr.length + i), buyer: s.id, seller: p.real ? 'u1' : 'u3', item: p.name, productId: p.custom ? null : p.id, amount: p.sale + SAFE_FEE + addFee,
                  money: 'held', step: method === 'ship' ? 'Chờ người bán gửi hàng' : 'Chờ gặp người bán', at: today, contact: { name, phone, method, note } };
      if (!p.custom) saveProduct(p.id, { soldOut: true }); return o;
    });
    set(K.ordersNew, made.reverse().concat(arr));
    set(K.cart, cart().filter(id => !ids.includes(id))); changed();
    return { ok: true, orders: made };
  }
  const SAFE_FEE = 10000;
  const myOrders = () => { const s = session(); return s ? orders().filter(o => o.buyer === s.id) : []; };
  const confirmReceived = id => patchOrder(id, { money: 'released', step: 'Hoàn tất · người mua đã xác nhận' });
  const openDispute = (id, reason) => patchOrder(id, { money: 'locked', step: 'Tranh chấp',
    dispute: { reason: reason || 'Hàng không đúng mô tả', evidence: 'Người mua mô tả bằng chữ', sellerReply: 'Chờ người bán phản hồi (48 giờ)' } });

  /* ---------- Giỏ hàng & vợt đã lưu ---------- */
  function cart() { const c = get(K.cart, {}); return c[who()] || []; }
  function setCart(list) { const c = get(K.cart, {}); c[who()] = list; set(K.cart, c); changed(); }
  const cartAdd = id => { if (!cart().includes(id)) setCart(cart().concat(id)); };
  const cartRemove = id => setCart(cart().filter(x => x !== id));
  function favs() { const f = get(K.fav, {}); return f[who()] || []; }
  function toggleFav(key) { const f = get(K.fav, {}), l = f[who()] || []; f[who()] = l.includes(key) ? l.filter(x => x !== key) : l.concat(key); set(K.fav, f); changed(); return f[who()].includes(key); }
  function resolveOrder(id, outcome) {      // outcome: 'refund' | 'release'
    const st = get(K.orders, {});
    st[id] = outcome === 'refund'
      ? { money: 'refunded', step: 'Đã hoàn tiền (admin xử lý)' }
      : { money: 'released', step: 'Đã giải ngân (admin xử lý)' };
    set(K.orders, st); changed();
  }

  /* ---------- Phiên đăng nhập ---------- */
  function session() { return get(K.session, null); }
  function login(contact, pass) {
    const u = users().find(x => x.pass && x.contact.toLowerCase() === String(contact).trim().toLowerCase());
    if (!u || u.pass !== pass) return { error: 'Sai email/số điện thoại hoặc mật khẩu.' };
    if (u.locked) return { error: 'Tài khoản đang bị khoá. Liên hệ hỗ trợ ReRally.' };
    const s = { id: u.id, name: u.name, role: u.role, contact: u.contact }; set(K.session, s);
    [K.cart, K.fav].forEach(k => {          // gộp giỏ hàng / vợt đã lưu lúc chưa đăng nhập vào tài khoản
      const m = get(k, {}); if (m.guest && m.guest.length) { m[u.id] = [...new Set((m[u.id] || []).concat(m.guest))]; delete m.guest; set(k, m); }
    });
    changed(); return { ok: true, session: s };
  }
  function quickLogin(role) { const u = RR_USERS.find(x => x.role === role && x.pass); return login(u.contact, u.pass); }
  function logout() { localStorage.removeItem(K.session); changed(); }

  /* ---------- Tiện ích ---------- */
  function resetDemo() { [K.prod, K.list, K.listNew, K.users, K.orders, K.ordersNew, K.cart, K.fav].forEach(k => localStorage.removeItem(k)); changed(); }
  const initials = n => { const w = String(n).split(/\s+/).filter(Boolean); return ((w[0] || '?')[0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };
  addEventListener('storage', e => { if (e.key && e.key.startsWith('rr_')) changed(); });   // đồng bộ giữa các tab

  return { products, saveProduct, addProduct, listings, setListing, submitListing, myListings, users, user, setLock, register, resetPassword, hasAccount,
           orders, resolveOrder, placeOrder, myOrders, confirmReceived, openDispute, SAFE_FEE,
           cart, cartAdd, cartRemove, favs, toggleFav,
           session, login, quickLogin, logout, resetDemo, initials, onChange: f => listeners.push(f) };
})();
