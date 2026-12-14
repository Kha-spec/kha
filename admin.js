// admin.js - Logic Quản Trị Chuyên Nghiệp Kh_DTS Kids CMS & OMS
const ADMIN_SESSION_KEY = 'kh_dts_admin_authed';

let adminData = null;
let currentAdminCategory = 'all';
let currentSearchTerm = '';
let currentOrderStatusFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') {
        unlockAdminUI();
    }
});

async function handleAdminLogin(e) {
    e.preventDefault();
    const pass = document.getElementById('adminLoginPassword')?.value || '';
    const err = document.getElementById('adminLoginError');
    if (typeof StoreService === 'undefined') return;

    const ok = await StoreService.verifyAdminPassword(pass);
    if (ok) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        if (err) err.classList.add('hidden');
        unlockAdminUI();
    } else {
        if (err) err.classList.remove('hidden');
    }
}

function unlockAdminUI() {
    document.getElementById('adminLoginOverlay')?.classList.add('hidden');
    initAdmin();
}

function logoutAdmin() {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    window.location.reload();
}

async function changeAdminPassword(e) {
    e.preventDefault();
    const p1 = document.getElementById('newAdminPassInput').value;
    const p2 = document.getElementById('confirmAdminPassInput').value;
    if (p1 !== p2) {
        showToast('Mật khẩu xác nhận không khớp!');
        return;
    }
    await StoreService.setAdminPassword(p1);
    document.getElementById('newAdminPassInput').value = '';
    document.getElementById('confirmAdminPassInput').value = '';
    showToast('Đã cập nhật mật khẩu đăng nhập mới!');
}

function initAdmin() {
    if (typeof StoreService === 'undefined') return;
    adminData = StoreService.loadData();
    renderDashboard();
    renderAdminOrders();
    renderAdminProducts();
    renderAdminVouchers();
    renderAdminArticles();
    fillStoreSettings();
    updateBadges();
}

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(b => {
        b.className = 'tab-btn flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap text-slate-300 hover:bg-white/5';
    });
    document.getElementById(`tab-${tabId}`)?.classList.remove('hidden');
    const btn = document.getElementById(`tabBtn-${tabId}`);
    if (btn) {
        btn.className = 'tab-btn flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap bg-white text-slate-900 shadow';
    }
}

function updateBadges() {
    const products = adminData.products || [];
    const setEl = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setEl('productBadgeCount', products.length);
    setEl('countAll', products.length);
    setEl('countTops', products.filter(p => p.category === 'tops').length);
    setEl('countBottoms', products.filter(p => p.category === 'bottoms').length);
    setEl('countOuterwear', products.filter(p => p.category === 'outerwear').length);
    setEl('countShoes', products.filter(p => p.category === 'shoes').length);
    setEl('countAccessory', products.filter(p => p.category === 'accessory').length);

    const orders = StoreService.getOrders();
    setEl('ordersBadgeCount', orders.filter(o => o.status === 'pending').length);
    setEl('voucherBadgeCount', StoreService.getVouchers().length);
    setEl('blogBadgeCount', StoreService.getArticles().length);
}

// 1. DASHBOARD TỔNG QUAN
function renderDashboard() {
    const orders = StoreService.getOrders();
    const products = adminData.products || [];
    const revenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + (o.total || 0), 0);
    const pendingCount = orders.filter(o => o.status === 'pending').length;
    const activeProducts = products.filter(p => p.inStock !== false).length;

    const lowStocks = [];
    products.forEach(p => {
        const inv = p.inventory || {};
        (p.sizes || []).forEach(sz => {
            const qty = inv[sz] !== undefined ? Number(inv[sz]) : 0;
            if (qty < 6) lowStocks.push({ id: p.id, name: p.name, size: sz, qty });
        });
    });

    document.getElementById('statRevenue').textContent = formatVND(revenue);
    document.getElementById('statPendingOrders').textContent = String(pendingCount);
    document.getElementById('statActiveProducts').textContent = String(activeProducts);
    document.getElementById('statLowStockCount').textContent = String(lowStocks.length);

    const lowEl = document.getElementById('dashboardLowStockList');
    if (lowEl) {
        lowEl.innerHTML = lowStocks.length === 0
            ? '<div class="p-4 rounded-xl bg-shell text-slate-400 text-center">Tồn kho các size đều ổn định (≥ 6 sản phẩm).</div>'
            : lowStocks.slice(0, 6).map(it => `
                <div class="flex items-center justify-between p-2.5 rounded-xl bg-shell border border-line">
                    <span class="truncate pr-2 font-semibold text-slate-200">${it.name} <strong class="text-sky-400">(Size ${it.size})</strong></span>
                    <button onclick="openProductModal(${it.id})" class="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 font-extrabold whitespace-nowrap">Còn ${it.qty} • Nhập thêm</button>
                </div>
            `).join('');
    }

    const recentEl = document.getElementById('dashboardRecentOrders');
    if (recentEl) {
        recentEl.innerHTML = orders.length === 0
            ? '<div class="p-4 rounded-xl bg-shell text-slate-400 text-center">Chưa có đơn hàng nào.</div>'
            : orders.slice(0, 5).map(o => `
                <div class="flex items-center justify-between p-2.5 rounded-xl bg-shell border border-line">
                    <div>
                        <strong class="font-mono text-amber-400">#${o.code}</strong>
                        <span class="text-slate-400 ml-2">${o.customer?.name || ''}</span>
                    </div>
                    <strong class="text-emerald-400">${formatVND(o.total)}</strong>
                </div>
            `).join('');
    }
}

// 2. ĐƠN HÀNG OMS
function setOrderFilter(status, btn) {
    currentOrderStatusFilter = status;
    document.querySelectorAll('.order-filter-pill').forEach(b => {
        b.className = 'order-filter-pill px-3.5 py-1.5 rounded-xl bg-panel border border-line text-slate-300 font-semibold';
    });
    if (btn) btn.className = 'order-filter-pill px-3.5 py-1.5 rounded-xl bg-white text-slate-900 font-bold';
    renderAdminOrders();
}

function renderAdminOrders() {
    const tbody = document.getElementById('adminOrdersTableBody');
    if (!tbody) return;
    const q = (document.getElementById('orderSearchInput')?.value || '').trim().toLowerCase();
    let orders = StoreService.getOrders();
    if (currentOrderStatusFilter !== 'all') orders = orders.filter(o => o.status === currentOrderStatusFilter);
    if (q) orders = orders.filter(o => (o.code || '').toLowerCase().includes(q) || (o.customer?.phone || '').includes(q));

    if (orders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-10 text-slate-500">Không có đơn hàng nào khớp bộ lọc.</td></tr>`;
        return;
    }

    tbody.innerHTML = orders.map(o => `
        <tr class="hover:bg-white/[0.02]">
            <td class="py-3 px-4 font-mono font-bold text-amber-400">#${o.code}<div class="text-[10px] text-slate-500 font-sans">${o.createdAt || ''}</div></td>
            <td class="py-3 px-4"><strong class="text-white block">${o.customer?.name || ''}</strong><span class="text-slate-400">${o.customer?.phone || ''}</span></td>
            <td class="py-3 px-4 text-slate-300">${(o.items || []).map(i => `${i.name} (${i.size}) x${i.quantity}`).join('<br>')}</td>
            <td class="py-3 px-4 font-bold text-emerald-400">${formatVND(o.total)}</td>
            <td class="py-3 px-4">
                <select onchange="changeOrderStatus(${o.id}, this.value)" class="bg-shell border border-line rounded-lg px-2 py-1 text-white">
                    <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Chờ duyệt</option>
                    <option value="confirmed" ${o.status === 'confirmed' ? 'selected' : ''}>Đã xác nhận</option>
                    <option value="shipping" ${o.status === 'shipping' ? 'selected' : ''}>Đang giao</option>
                    <option value="completed" ${o.status === 'completed' ? 'selected' : ''}>Hoàn thành</option>
                    <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Đã hủy</option>
                </select>
            </td>
            <td class="py-3 px-4 text-right">
                <button onclick="deleteAdminOrder(${o.id})" class="p-1.5 rounded-lg bg-shell border border-line text-rose-400 hover:bg-rose-500 hover:text-white" title="Xóa đơn">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function changeOrderStatus(id, status) {
    StoreService.updateOrderStatus(id, status);
    renderDashboard();
    updateBadges();
    showToast('Đã cập nhật trạng thái đơn hàng!');
}

function deleteAdminOrder(id) {
    if (confirm('Xóa đơn hàng này?')) {
        StoreService.deleteOrder(id);
        renderAdminOrders();
        renderDashboard();
        updateBadges();
    }
}

// 3. SẢN PHẨM & TỒN KHO
function renderAdminProducts() {
    const tbody = document.getElementById('adminProductsTableBody');
    if (!tbody || !adminData.products) return;

    let list = adminData.products;
    if (currentAdminCategory !== 'all') list = list.filter(p => p.category === currentAdminCategory);
    if (currentSearchTerm.trim()) {
        const t = currentSearchTerm.toLowerCase();
        list = list.filter(p => p.name.toLowerCase().includes(t));
    }

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-10 text-slate-500">Không có sản phẩm nào.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(p => {
        const inv = p.inventory || {};
        const invHtml = (p.sizes || []).map(sz => {
            const c = inv[sz] !== undefined ? Number(inv[sz]) : 0;
            return `<span class="inline-block px-1.5 py-0.5 mr-1 mb-1 rounded ${c < 6 ? 'bg-rose-500/20 text-rose-300' : 'bg-shell border border-line text-slate-300'} font-mono">${sz}:<strong>${c}</strong></span>`;
        }).join('');

        return `
            <tr class="hover:bg-white/[0.02]">
                <td class="py-3 px-4">
                    <div class="flex items-center gap-1.5">
                        <img src="${StoreService.getProductImage(p)}" class="w-11 h-12 object-contain bg-white rounded-lg p-0.5 border border-line" title="Mặt trước">
                        ${p.backImage ? `<img src="${p.backImage}" class="w-11 h-12 object-contain bg-white rounded-lg p-0.5 border border-line" title="Mặt sau">` : `<span class="w-11 h-12 rounded-lg border border-dashed border-line flex items-center justify-center text-[9px] text-slate-500 text-center leading-tight px-1" title="Chưa có ảnh mặt sau">Chưa có sau</span>`}
                        ${p.modelImage ? `<img src="${p.modelImage}" class="w-11 h-12 object-cover object-top rounded-lg border border-line" title="Bé mẫu mặc">` : ''}
                    </div>
                </td>
                <td class="py-3 px-4">
                    <div class="font-bold text-white">${p.name}</div>
                    <div class="text-[11px] text-slate-400 mt-0.5">${p.ageLabel || (p.ageGroup ? p.ageGroup + ' Tuổi' : '1–6 Tuổi')} • ${p.gender === 'boy' ? 'Bé Trai' : (p.gender === 'girl' ? 'Bé Gái' : 'Unisex')} ${p.tag ? `• <span class="text-amber-400 font-bold">${p.tag}</span>` : ''}</div>
                </td>
                <td class="py-3 px-4 font-bold text-emerald-400 whitespace-nowrap">${formatVND(p.price)}</td>
                <td class="py-3 px-4">${invHtml}</td>
                <td class="py-3 px-4 text-center">
                    <label class="switch"><input type="checkbox" ${p.inStock !== false ? 'checked' : ''} onchange="toggleProductStock(${p.id})"><span class="slider"></span></label>
                </td>
                <td class="py-3 px-4 text-right whitespace-nowrap">
                    <button onclick="openProductModal(${p.id})" class="px-2.5 py-1.5 rounded-lg bg-shell border border-line hover:bg-white hover:text-slate-900 text-slate-200 mr-1" title="Chỉnh sửa">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button onclick="confirmDeleteProduct(${p.id}, '${p.name.replace(/'/g, "\\'")}')" class="px-2.5 py-1.5 rounded-lg bg-shell border border-line hover:bg-rose-500 text-rose-400 hover:text-white" title="Xóa">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function filterAdminProducts() {
    currentSearchTerm = document.getElementById('productSearchInput')?.value || '';
    renderAdminProducts();
}

function filterAdminCategory(cat) {
    currentAdminCategory = cat;
    document.querySelectorAll('.admin-cat-pill').forEach(btn => {
        const active = btn.getAttribute('data-cat') === cat;
        btn.className = active
            ? 'admin-cat-pill px-3.5 py-1.5 rounded-xl bg-white text-slate-900 font-bold'
            : 'admin-cat-pill px-3.5 py-1.5 rounded-xl bg-panel border border-line text-slate-300 font-semibold';
    });
    renderAdminProducts();
}

function toggleProductStock(id) {
    StoreService.toggleProductStock(id);
    adminData = StoreService.loadData();
    renderDashboard();
    showToast('Đã đổi trạng thái bán sản phẩm!');
}

function confirmDeleteProduct(id, name) {
    if (confirm(`Xóa sản phẩm "${name}"?`)) {
        StoreService.deleteProduct(id);
        adminData = StoreService.loadData();
        renderAdminProducts();
        renderDashboard();
        updateBadges();
        showToast('Đã xóa sản phẩm!');
    }
}

// Upload & tự nén ảnh từ máy tính để lưu an toàn vào LocalStorage
function handleLocalImageUpload(event, targetInputId, previewImgId) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const maxDim = 800;
            let w = img.width, h = img.height;
            if (w > maxDim || h > maxDim) {
                const ratio = Math.min(maxDim / w, maxDim / h);
                w = Math.round(w * ratio);
                h = Math.round(h * ratio);
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
            document.getElementById(targetInputId).value = dataUrl;
            updateImgPrev(previewImgId, dataUrl);
            showToast('Đã tải và tối ưu ảnh thành công!');
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function updateImgPrev(imgId, val) {
    const el = document.getElementById(imgId);
    if (!el) return;
    if (val && val.trim()) {
        el.src = val.trim();
        el.classList.remove('hidden');
    } else {
        el.classList.add('hidden');
    }
}

function openProductModal(id = null) {
    const form = document.getElementById('productForm');
    form.reset();
    ['prevFront', 'prevBack', 'prevModel'].forEach(pid => updateImgPrev(pid, ''));

    if (id) {
        const p = adminData.products.find(x => x.id === Number(id));
        if (!p) return;
        document.getElementById('productModalTitle').textContent = 'CHỈNH SỬA: ' + p.name;
        document.getElementById('formProductId').value = p.id;
        document.getElementById('formProductName').value = p.name;
        document.getElementById('formProductCategory').value = p.category;
        if (document.getElementById('formProductAgeGroup')) document.getElementById('formProductAgeGroup').value = p.ageGroup || '3-4';
        document.getElementById('formProductGender').value = p.gender || 'unisex';
        document.getElementById('formProductTag').value = p.tag || '';
        document.getElementById('formProductPrice').value = p.price;
        document.getElementById('formProductOriginalPrice').value = p.originalPrice || '';
        const firstColor = (p.colors && p.colors[0]) || {};
        document.getElementById('formProductColorName').value = p.colorName || firstColor.name || '';
        document.getElementById('formProductColorHex').value = p.colorHex || firstColor.hex || '#F4E8C9';
        document.getElementById('formProductImage').value = p.image || '';
        document.getElementById('formProductBackImage').value = p.backImage || '';
        document.getElementById('formProductModelImage').value = p.modelImage || '';
        document.getElementById('formProductModelInfo').value = p.modelInfo || '';
        document.getElementById('formProductDesc').value = p.desc || '';

        updateImgPrev('prevFront', p.image);
        updateImgPrev('prevBack', p.backImage);
        updateImgPrev('prevModel', p.modelImage);

        const inv = p.inventory || {};
        ['80', '90', '100', '110', '120', 'Freesize'].forEach(sz => {
            const el = document.getElementById('stock' + sz);
            if (el) el.value = inv[sz] !== undefined ? inv[sz] : (sz === 'Freesize' ? 0 : 10);
        });
    } else {
        document.getElementById('productModalTitle').textContent = 'THÊM MẪU QUẦN ÁO BÉ MỚI';
        document.getElementById('formProductId').value = '';
    }
    document.getElementById('productModal').classList.remove('hidden');
}

function closeProductModal() { document.getElementById('productModal').classList.add('hidden'); }

function saveProductForm(e) {
    e.preventDefault();
    const id = document.getElementById('formProductId').value;
    const category = document.getElementById('formProductCategory').value;
    const inventory = {};
    ['80', '90', '100', '110', '120', 'Freesize'].forEach(sz => {
        inventory[sz] = parseInt(document.getElementById('stock' + sz)?.value) || 0;
    });

    const sizes = [];
    if (category === 'accessory') sizes.push('Freesize');
    else {
        ['80', '90', '100', '110', '120'].forEach(s => { if (inventory[s] > 0 || id) sizes.push(s); });
        if (sizes.length === 0) sizes.push('Freesize');
    }

    const ageGroupVal = document.getElementById('formProductAgeGroup')?.value || '3-4';
    const ageLabelMap = { '1-2': '1–2 Tuổi', '3-4': '3–4 Tuổi', '5-6': '5–6 Tuổi' };
    const payload = {
        name: document.getElementById('formProductName').value.trim(),
        category,
        ageGroup: ageGroupVal,
        ageLabel: ageLabelMap[ageGroupVal] || '3–4 Tuổi',
        gender: document.getElementById('formProductGender').value,
        tag: document.getElementById('formProductTag').value.trim().toUpperCase(),
        price: parseFloat(document.getElementById('formProductPrice').value),
        originalPrice: parseFloat(document.getElementById('formProductOriginalPrice').value) || null,
        colorName: document.getElementById('formProductColorName').value.trim(),
        colorHex: document.getElementById('formProductColorHex').value,
        image: document.getElementById('formProductImage').value.trim(),
        backImage: document.getElementById('formProductBackImage').value.trim(),
        modelImage: document.getElementById('formProductModelImage').value.trim(),
        modelInfo: document.getElementById('formProductModelInfo').value.trim(),
        desc: document.getElementById('formProductDesc').value.trim(),
        sizes,
        inventory
    };

    if (id) {
        const existing = StoreService.getProductById(id);
        if (existing && Array.isArray(existing.colors) && existing.colors.length > 0) {
            const updatedColors = [...existing.colors];
            updatedColors[0] = {
                ...updatedColors[0],
                name: payload.colorName || updatedColors[0].name,
                hex: payload.colorHex || updatedColors[0].hex,
                image: payload.image,
                backImage: payload.backImage
            };
            payload.colors = updatedColors;
        }
        StoreService.updateProduct(id, payload);
    }
    else StoreService.addProduct(payload);

    adminData = StoreService.loadData();
    renderAdminProducts();
    renderDashboard();
    updateBadges();
    closeProductModal();
    showToast('Đã lưu sản phẩm thành công!');
}

// 4. VOUCHERS & BLOG
function renderAdminVouchers() {
    const tbody = document.getElementById('adminVouchersTableBody');
    if (!tbody) return;
    const list = StoreService.getVouchers();
    tbody.innerHTML = list.map(v => `
        <tr>
            <td class="py-3 px-4 font-mono font-bold text-amber-400">${v.code}</td>
            <td class="py-3 px-4 font-bold">${formatVND(v.value)} (${v.type})</td>
            <td class="py-3 px-4">${formatVND(v.minOrder || 0)}</td>
            <td class="py-3 px-4 text-slate-400">${v.desc || ''}</td>
            <td class="py-3 px-4 text-right"><button onclick="deleteAdminVoucher('${v.code}')" class="text-rose-400 hover:underline">Xóa</button></td>
        </tr>
    `).join('');
}

function openVoucherModal() { document.getElementById('voucherModal').classList.remove('hidden'); }
function closeVoucherModal() { document.getElementById('voucherModal').classList.add('hidden'); }
function saveVoucherForm(e) {
    e.preventDefault();
    StoreService.addVoucher({
        code: document.getElementById('voucherCode').value.trim().toUpperCase(),
        type: document.getElementById('voucherType').value,
        value: parseFloat(document.getElementById('voucherValue').value),
        minOrder: parseFloat(document.getElementById('voucherMinOrder').value) || 0,
        desc: document.getElementById('voucherDesc').value.trim()
    });
    renderAdminVouchers();
    updateBadges();
    closeVoucherModal();
    showToast('Đã tạo mã khuyến mãi!');
}
function deleteAdminVoucher(code) { StoreService.deleteVoucher(code); renderAdminVouchers(); updateBadges(); }

function renderAdminArticles() {
    const tbody = document.getElementById('adminArticlesTableBody');
    if (!tbody) return;
    tbody.innerHTML = StoreService.getArticles().map(a => `
        <tr>
            <td class="py-3 px-4 font-bold text-white">${a.title}</td>
            <td class="py-3 px-4 text-sky-400">${a.categoryName || a.category}</td>
            <td class="py-3 px-4 text-slate-400">${a.date}</td>
            <td class="py-3 px-4 text-right">
                <button onclick="openArticleModal(${a.id})" class="text-slate-300 hover:text-white mr-3">Sửa</button>
                <button onclick="deleteAdminArticle(${a.id})" class="text-rose-400 hover:underline">Xóa</button>
            </td>
        </tr>
    `).join('');
}

function openArticleModal(id = null) {
    document.getElementById('articleForm').reset();
    if (id) {
        const a = StoreService.getArticleById(id);
        if (a) {
            document.getElementById('formArticleId').value = a.id;
            document.getElementById('formArticleTitle').value = a.title;
            document.getElementById('formArticleCat').value = a.category;
            document.getElementById('formArticleImage').value = a.image || '';
            document.getElementById('formArticleExcerpt').value = a.excerpt || '';
            document.getElementById('formArticleContent').value = a.content || '';
        }
    } else document.getElementById('formArticleId').value = '';
    document.getElementById('articleModal').classList.remove('hidden');
}
function closeArticleModal() { document.getElementById('articleModal').classList.add('hidden'); }
function saveArticleForm(e) {
    e.preventDefault();
    const cat = document.getElementById('formArticleCat').value;
    const catNames = { 'tips': 'Chọn Size & Chăm Sóc', 'mix-match': 'Phối Đồ Bé Yêu', 'trends': 'BST Mới 2026' };
    StoreService.saveArticle({
        id: document.getElementById('formArticleId').value ? Number(document.getElementById('formArticleId').value) : null,
        title: document.getElementById('formArticleTitle').value.trim(),
        category: cat,
        categoryName: catNames[cat] || 'Cẩm Nang',
        image: document.getElementById('formArticleImage').value.trim(),
        excerpt: document.getElementById('formArticleExcerpt').value.trim(),
        content: document.getElementById('formArticleContent').value.trim(),
        readTime: '3 phút đọc'
    });
    renderAdminArticles();
    updateBadges();
    closeArticleModal();
    showToast('Đã lưu bài viết!');
}
function deleteAdminArticle(id) { StoreService.deleteArticle(id); renderAdminArticles(); updateBadges(); }

// 5. CÀI ĐẶT SHOP & VIETQR PREVIEW
function fillStoreSettings() {
    const s = adminData.settings || {};
    document.getElementById('settingStoreName').value = s.storeName || '';
    document.getElementById('settingHotline').value = s.hotline || '';
    document.getElementById('settingStoreAddress').value = s.address || '';
    document.getElementById('settingStoreHours').value = s.openHours || '';
    document.getElementById('settingTopBannerEnabled').checked = Boolean(s.topBanner?.enabled);
    document.getElementById('settingTopBannerText').value = s.topBanner?.text || '';

    const bank = s.bank || {};
    document.getElementById('settingBankId').value = bank.bankId || 'MB';
    document.getElementById('settingBankAccNo').value = bank.accountNumber || '';
    document.getElementById('settingBankAccName').value = bank.accountName || '';

    const soc = s.socialLinks || {};
    document.getElementById('settingLinkTiktok').value = soc.tiktok || '';
    document.getElementById('settingLinkShopee').value = soc.shopee || '';
    document.getElementById('settingLinkFacebook').value = soc.facebook || '';
    document.getElementById('settingLinkZalo').value = soc.zalo || '';
    previewAdminVietQR();
}

function previewAdminVietQR() {
    const bankId = document.getElementById('settingBankId')?.value || 'MB';
    const accNo = document.getElementById('settingBankAccNo')?.value || '0000000000';
    const accName = document.getElementById('settingBankAccName')?.value || 'KH_DTS';
    const img = document.getElementById('adminVietqrPreview');
    if (img) {
        img.src = `https://img.vietqr.io/image/${bankId}-${accNo}-compact2.png?amount=100000&addInfo=KHDTS&accountName=${encodeURIComponent(accName)}`;
    }
}

function saveStoreSettings(e) {
    e.preventDefault();
    const bankId = document.getElementById('settingBankId').value;
    StoreService.updateSettings({
        storeName: document.getElementById('settingStoreName').value.trim(),
        hotline: document.getElementById('settingHotline').value.trim(),
        address: document.getElementById('settingStoreAddress').value.trim(),
        openHours: document.getElementById('settingStoreHours').value.trim(),
        topBanner: {
            enabled: document.getElementById('settingTopBannerEnabled').checked,
            text: document.getElementById('settingTopBannerText').value.trim()
        },
        bank: {
            bankId,
            bankName: bankId,
            accountNumber: document.getElementById('settingBankAccNo').value.trim(),
            accountName: document.getElementById('settingBankAccName').value.trim().toUpperCase()
        },
        socialLinks: {
            tiktok: document.getElementById('settingLinkTiktok').value.trim(),
            shopee: document.getElementById('settingLinkShopee').value.trim(),
            facebook: document.getElementById('settingLinkFacebook').value.trim(),
            zalo: document.getElementById('settingLinkZalo').value.trim()
        }
    });
    adminData = StoreService.loadData();
    showToast('Đã lưu cài đặt cửa hàng!');
}

function exportBackupData() { StoreService.exportBackupJSON(); }
function importBackupData(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        if (StoreService.importBackupJSON(ev.target.result)) {
            initAdmin();
            showToast('Đã khôi phục dữ liệu thành công!');
        } else alert('File JSON không hợp lệ!');
    };
    reader.readAsText(file);
}
function resetDefaultData() {
    if (confirm('Khôi phục dữ liệu mẫu ban đầu?')) {
        StoreService.resetToDefault();
        initAdmin();
        showToast('Đã khôi phục dữ liệu mặc định!');
    }
}

function formatVND(val) { return new Intl.NumberFormat('vi-VN').format(val || 0) + ' đ'; }
function showToast(msg) {
    const t = document.getElementById('adminToast');
    const m = document.getElementById('adminToastMsg');
    if (!t || !m) return;
    m.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2600);
}
