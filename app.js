// app.js - Kh_DTS Kids Fashion Studio (LitiBaby Theme + Direct-Fit Try-On 1-6T + 3D Hanging Rack)
(function (global) {
    'use strict';

    let storeData = null;
    let cart = [];
    let currentShippingMethod = 'haihau';
    let appliedVoucher = null;
    let lastCreatedOrder = null;

    // Engines
    let studioParallax = null;
    let modalFlip3D = null;
    let pdpFlip3D = null;
    let rackPhysics = null;

    // Studio State (Video 1 Direct-Fit)
    let studioAge = 'all';       // 'all' | '1-2' | '3-4' | '5-6'
    let studioCategory = 'all';  // 'all' | 'tops' | 'bottoms' | 'outerwear' | 'shoes' | 'accessory'
    let studioGender = 'all';    // 'all' | 'boy' | 'girl'
    let studioModelGender = 'boy'; // 'boy' | 'girl' (stage model rendered)
    let studioFilteredProducts = [];
    let studioActiveIndex = 0;
    let studioSelectedColorIndex = 0;
    let studioSelectedSize = '100';

    // Direct-Fit Multi-Layer Outfit Slots per Gender
    const DEFAULT_OUTFITS = {
        boy: {
            top: { productId: 1, colorIdx: 0 },
            bottom: { productId: 4, colorIdx: 0 },
            outerwear: null,
            shoes: { productId: 7, colorIdx: 0 },
            hat: null,
            bag: null
        },
        girl: {
            top: { productId: 2, colorIdx: 0 },
            bottom: { productId: 5, colorIdx: 0 },
            outerwear: null,
            shoes: { productId: 7, colorIdx: 1 },
            hat: null,
            bag: null
        }
    };

    const liveOutfit = {
        boy: { ...DEFAULT_OUTFITS.boy },
        girl: { ...DEFAULT_OUTFITS.girl }
    };

    // Hanging Rack State (Video 2)
    let rackActiveProductId = 1;
    let rackActiveColorIndex = 0;

    // Inspector State (Video 2 Modal)
    let inspectorProduct = null;
    let inspectorColorIndex = 0;
    let inspectorSelectedSize = '100';

    // LitiBaby BOY / GIRL Grid Filter State
    let boySectionFilter = 'all';
    let girlSectionFilter = 'all';

    // Shop / PDP State
    let currentShopCategory = 'all';
    let currentPdpProduct = null;
    let currentPdpColorIndex = 0;
    let currentPdpSelectedSize = '100';
    let currentPdpQuantity = 1;

    // Per-card selected color map on grids
    const cardColorSelection = {};

    // Performance & Routing state
    let homeInitialized = false;
    let belowFoldInitialized = false;
    let hasRoutedOnce = false;
    const mobileMq = global.matchMedia ? global.matchMedia('(max-width: 639px)') : null;
    let cachedIsMobile = mobileMq ? mobileMq.matches : false;
    let resizeTimer = null;
    global.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const nextMobile = mobileMq ? mobileMq.matches : (global.innerWidth < 640);
            if (nextMobile !== cachedIsMobile) {
                cachedIsMobile = nextMobile;
                if (homeInitialized) renderStudioCarousel();
            }
        }, 150);
    }, { passive: true });

    function trackGA4(eventName, params = {}) {
        try {
            if (typeof global.gtag === 'function') {
                global.gtag('event', eventName, params);
            }
        } catch (e) {}
    }

    function svgIcon(name, cls = '') {
        return `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#ic-${name}"/></svg>`;
    }

    const SITE_ORIGIN = 'https://www.khdst.io.vn';
    const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

    function toAssetUrl(url) {
        if (!url || typeof url !== 'string') return url;
        if (url.startsWith('http') || url.startsWith('data:') || url.startsWith('/')) return url;
        return (global.location && global.location.protocol !== 'file:') ? '/' + url : url;
    }

    function toIsoDate(dateStr) {
        if (!dateStr) return '2026-12-16';
        const m = String(dateStr).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
        return String(dateStr);
    }

    function setMetaTag(selector, attrName, attrVal, content) {
        let el = document.querySelector(selector);
        if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attrName, attrVal);
            document.head.appendChild(el);
        }
        el.setAttribute('content', content);
    }

    function setLinkTag(rel, href, extraAttrs = {}) {
        const selector = extraAttrs.hreflang
            ? `link[rel="${rel}"][hreflang="${extraAttrs.hreflang}"]`
            : `link[rel="${rel}"]`;
        let el = document.querySelector(selector);
        if (!el) {
            el = document.createElement('link');
            el.setAttribute('rel', rel);
            Object.keys(extraAttrs).forEach(k => el.setAttribute(k, extraAttrs[k]));
            document.head.appendChild(el);
        }
        el.setAttribute('href', href);
    }

    function updatePageMeta(title, description, options = {}) {
        const canonicalPath = options.canonicalPath !== undefined ? options.canonicalPath : (window.location.pathname || '/');
        const canonicalUrl = `${SITE_ORIGIN}${canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '')}`;
        const imageUrl = options.image
            ? (options.image.startsWith('http') ? options.image : `${SITE_ORIGIN}${toAssetUrl(options.image)}`)
            : `${SITE_ORIGIN}/assets/products/full-p1-sky.webp`;
        const robotsVal = options.noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

        if (title) {
            document.title = title;
            setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
            setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
        }
        if (description) {
            setMetaTag('meta[name="description"]', 'name', 'description', description);
            setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
            setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
        }
        setMetaTag('meta[name="robots"]', 'name', 'robots', robotsVal);
        setMetaTag('meta[property="og:type"]', 'property', 'og:type', options.ogType || 'website');
        setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
        setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
        setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
        setLinkTag('canonical', canonicalUrl);
        setLinkTag('alternate', canonicalUrl, { hreflang: 'vi' });
    }

    function syncActiveViewH1(activeViewId) {
        document.querySelectorAll('[data-view-h1]').forEach(el => {
            const viewId = el.getAttribute('data-view-h1');
            const shouldBeH1 = viewId === activeViewId;
            const currentTag = el.tagName.toLowerCase();
            if ((shouldBeH1 && currentTag === 'h1') || (!shouldBeH1 && currentTag === 'div')) return;

            const replacement = document.createElement(shouldBeH1 ? 'h1' : 'div');
            Array.from(el.attributes).forEach(attr => {
                if (!shouldBeH1 && (attr.name === 'role' || attr.name === 'aria-level')) return;
                if (shouldBeH1 && (attr.name === 'role' || attr.name === 'aria-level')) return;
                replacement.setAttribute(attr.name, attr.value);
            });
            if (!shouldBeH1) {
                replacement.setAttribute('role', 'heading');
                replacement.setAttribute('aria-level', '1');
            }
            replacement.innerHTML = el.innerHTML;
            el.replaceWith(replacement);
        });
    }

    function updateDynamicSchema(schemaObj) {
        const el = document.getElementById('dynamicJsonLd');
        if (!el) return;
        el.textContent = schemaObj ? JSON.stringify(schemaObj) : '';
    }

    document.addEventListener('DOMContentLoaded', initApp);
    window.addEventListener('storage', (e) => {
        if (e.key === (global.StoreService && global.StoreService.STORAGE_KEY)) {
            homeInitialized = false;
            belowFoldInitialized = false;
            initApp();
        }
    });

    function ensureBelowFoldInitialized() {
        if (belowFoldInitialized || !storeData) return;
        belowFoldInitialized = true;
        renderHangingRack();
        renderProducts();
        renderPromos();
    }

    function ensureHomeInitialized() {
        if (homeInitialized || !storeData) return;
        homeInitialized = true;
        initStudio();
        renderHeroNewsWidget();
        if (typeof global.requestAnimationFrame === 'function') {
            global.requestAnimationFrame(() => setTimeout(ensureBelowFoldInitialized, 0));
        } else {
            setTimeout(ensureBelowFoldInitialized, 0);
        }
    }

    function initApp() {
        if (typeof StoreService === 'undefined') return;
        storeData = StoreService.loadData();
        loadCartFromSession();

        renderSiteSettings();
        setupMobileMenu();
        updateCartUI();

        window.removeEventListener('hashchange', handleRoute);
        window.addEventListener('hashchange', handleRoute);
        window.removeEventListener('popstate', handleRoute);
        window.addEventListener('popstate', handleRoute);
        setupCleanLinkInterception();
        handleRoute();
    }

    function navigateTo(urlPath, replace = false) {
        const cleanTarget = urlPath.startsWith('/') ? urlPath : '/' + urlPath;
        if (global.location && global.location.protocol !== 'file:' && global.history && global.history.pushState) {
            if (replace) global.history.replaceState(null, '', cleanTarget);
            else global.history.pushState(null, '', cleanTarget);
            handleRoute();
            return;
        }
        window.location.hash = '#' + cleanTarget;
    }

    function setupCleanLinkInterception() {
        if (document.body.dataset.cleanLinkBound === '1') return;
        document.body.dataset.cleanLinkBound = '1';
        document.addEventListener('click', (e) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = e.target.closest('a[href]');
            if (!a) return;
            const rawHref = a.getAttribute('href') || '';
            if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('http') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;
            if (a.target === '_blank' || rawHref.includes('admin')) return;
            if (rawHref.startsWith('/')) {
                e.preventDefault();
                navigateTo(rawHref);
            }
        });
    }

    function loadCartFromSession() {
        try { const raw = sessionStorage.getItem('kh_dts_kids_cart'); if (raw) cart = JSON.parse(raw) || []; } catch (e) { cart = []; }
    }
    function saveCartToSession() {
        try { sessionStorage.setItem('kh_dts_kids_cart', JSON.stringify(cart)); } catch (e) {}
    }
    function formatCurrency(amount) { return new Intl.NumberFormat('vi-VN').format(amount || 0) + ' đ'; }
    function showToast(msg) {
        const toast = document.getElementById('toastNotification');
        const msgEl = document.getElementById('toastMessage');
        if (!toast || !msgEl) return;
        msgEl.textContent = msg;
        toast.classList.remove('hidden');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.add('hidden'), 2600);
    }
    function getGenderBadge(gender) {
        if (gender === 'boy') return 'Bé Trai';
        if (gender === 'girl') return 'Bé Gái';
        return 'Bé Trai & Gái';
    }
    function getAgeText(ageGroup) {
        if (ageGroup === '1-2') return '1–2 Tuổi';
        if (ageGroup === '3-4') return '3–4 Tuổi';
        if (ageGroup === '5-6') return '5–6 Tuổi';
        return '1–6 Tuổi';
    }
    function getAgeShortTag(ageGroup) {
        if (ageGroup === '1-2') return '1–2T';
        if (ageGroup === '3-4') return '3–4T';
        if (ageGroup === '5-6') return '5–6T';
        return '1–6T';
    }

    // =========================================================================
    // 1. CÀI ĐẶT CHUNG & TIN TỨC WIDGET & NAVIGATION
    // =========================================================================
    function renderSiteSettings() {
        const s = storeData.settings || {};
        const topBar = document.getElementById('topAnnouncementBar');
        const topText = document.getElementById('topAnnouncementText');
        if (topBar && topText) {
            if (s.topBanner && s.topBanner.enabled) {
                topBar.classList.remove('hidden');
                if (topText.textContent !== s.topBanner.text) topText.textContent = s.topBanner.text;
            } else topBar.classList.add('hidden');
        }
        const hotlineLabel = s.hotline || 'Tư vấn Zalo 24/7';
        document.querySelectorAll('.hotline-text').forEach(el => { if (el.textContent !== hotlineLabel) el.textContent = hotlineLabel; });
        const storeAddr = document.getElementById('storeAddressText');
        if (storeAddr && s.address && storeAddr.textContent !== s.address) storeAddr.textContent = s.address;
        const storeHours = document.getElementById('storeHoursText');
        if (storeHours && s.openHours && storeHours.textContent !== s.openHours) storeHours.textContent = s.openHours;
        const footerAddr = document.getElementById('footerAddressText');
        if (footerAddr && s.address && footerAddr.textContent !== s.address) footerAddr.textContent = s.address;

        if (s.storeVisual) {
            const img = document.getElementById('storeImgVisual');
            if (img && s.storeVisual.image) img.src = toAssetUrl(s.storeVisual.image);
        }
        if (s.socialLinks) {
            [['footerSocialTiktok', s.socialLinks.tiktok], ['footerSocialShopee', s.socialLinks.shopee], ['footerSocialFacebook', s.socialLinks.facebook], ['footerSocialZalo', s.socialLinks.zalo]].forEach(([id, url]) => {
                const el = document.getElementById(id);
                if (!el) return;
                if (url && url.startsWith('http')) { el.href = url; el.target = '_blank'; el.rel = 'noopener noreferrer'; }
                else if (id === 'footerSocialZalo') { el.href = '/'; el.removeAttribute('target'); el.onclick = (e) => { e.preventDefault(); openZaloModal(); }; }
                else { el.href = '/tu-do-be'; el.removeAttribute('target'); el.onclick = (e) => { e.preventDefault(); showToast('Bạn có thể thêm link kênh bán trong trang Quản Trị!'); }; }
            });
        }
    }

    function renderHeroNewsWidget() {
        const box = document.getElementById('heroNewsWidgetList');
        if (!box) return;
        const articles = (storeData.articles || []).slice(0, 4);
        if (articles.length === 0) {
            box.innerHTML = '<div class="text-xs text-muted py-4 text-center">Chưa có bài viết mới.</div>';
            return;
        }
        box.innerHTML = articles.map(a => {
            const thumbSrc = toAssetUrl(a.thumb || a.image);
            const artUrl = StoreService.getArticleUrl(a);
            return `
            <a href="${artUrl}" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-[#FAF6F0] transition-colors group">
                ${thumbSrc ? `<img src="${thumbSrc}" alt="${a.title}" width="48" height="48" loading="lazy" decoding="async" class="w-12 h-12 rounded-lg object-contain bg-[#FAF6F0] flex-shrink-0 border border-borderwarm p-0.5">` : `<span class="w-12 h-12 rounded-lg bg-[#F7F0E6] flex items-center justify-center text-[#7A5B3A] flex-shrink-0">${svgIcon('newspaper')}</span>`}
                <div class="min-w-0 flex-1">
                    <div class="text-xs font-bold text-ink group-hover:text-[#7A5B3A] line-clamp-2 leading-snug">${a.title}</div>
                    <div class="text-[10px] text-muted mt-0.5 font-semibold">${a.categoryLabel || a.categoryName || 'Cẩm nang'} • ${a.date}</div>
                </div>
            </a>
        `;
        }).join('');
    }

    function setupMobileMenu() {
        const btn = document.getElementById('mobileMenuBtn');
        const menu = document.getElementById('mobileMenu');
        if (!btn || !menu) return;
        btn.onclick = () => menu.classList.toggle('hidden');
        menu.querySelectorAll('.mobile-link').forEach(link => { link.onclick = () => menu.classList.add('hidden'); });
    }

    function scrollToSection(id) {
        ensureHomeInitialized();
        ensureBelowFoldInitialized();
        const isHome = !document.getElementById('view-home')?.classList.contains('hidden');
        if (!isHome) {
            navigateTo('/');
            setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    }

    function handleHeaderSearch(e) {
        if (e) e.preventDefault();
        const q = document.getElementById('headerSearchInput')?.value.trim() || '';
        if (q) trackGA4('search', { search_term: q });
        const shopSearch = document.getElementById('shopSearchInput');
        if (shopSearch) shopSearch.value = q;
        navigateTo(q ? `/tu-do-be?q=${encodeURIComponent(q)}` : '/tu-do-be');
        setTimeout(() => applyShopFilters(), 80);
    }

    function filterAgeEverywhere(ageGroup) {
        ensureHomeInitialized();
        ensureBelowFoldInitialized();
        setStudioAgeFilter(ageGroup);
        setBoySectionFilter(`age:${ageGroup}`);
        setGirlSectionFilter(`age:${ageGroup}`);
        const shopAgeEl = document.getElementById('shopAgeFilter');
        if (shopAgeEl) shopAgeEl.value = ageGroup;
        scrollToSection('studio3dSection');
        showToast(`Đã lọc bộ sưu tập riêng cho bé ${getAgeText(ageGroup)}`);
    }

    function quickJumpCategory(cat) {
        ensureHomeInitialized();
        if (document.getElementById('view-home')?.classList.contains('hidden')) navigateTo('/');
        setStudioCategory(cat);
        setTimeout(() => document.getElementById('studio3dSection')?.scrollIntoView({ behavior: 'smooth' }), 80);
    }

    // =========================================================================
    // 2. VIDEO 1: DIRECT-FIT LAYERED STUDIO (HEAD-TO-TOE + AGE SCALE)
    // =========================================================================
    function initStudio() {
        if (!studioParallax && typeof StudioParallaxEngine !== 'undefined') {
            studioParallax = new StudioParallaxEngine('studio3dSection', 'studioUnifiedLayer');
        }
        applyStudioFilters(false);
        renderLiveOutfitLayers();
    }

    function setStudioAgeFilter(age) {
        studioAge = age || 'all';
        document.querySelectorAll('.studio-age-btn').forEach(btn => {
            const active = btn.getAttribute('data-studio-age') === studioAge;
            btn.className = active
                ? 'studio-age-btn px-3 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap bg-[#8C6B47] text-white shadow'
                : 'studio-age-btn px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap text-ink hover:text-[#7A5B3A]';
        });
        const badge = document.getElementById('studioAgeBadgeLabel');
        if (badge) {
            badge.textContent = studioAge === 'all' ? '1–6 Tuổi • Đủ 3 Form Riêng' : `Riêng Bé ${getAgeText(studioAge)}`;
        }
        applyStudioFilters(true);
        renderLiveOutfitLayers();
    }

    function setStudioCategory(cat) {
        studioCategory = cat || 'all';
        if (studioCategory === 'all') {
            studioGender = 'all';
            document.querySelectorAll('.studio-gender-btn').forEach(btn => {
                btn.className = 'studio-gender-btn px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap text-ink hover:text-[#7A5B3A] border-l border-ink/15 ml-0.5';
            });
        }
        document.querySelectorAll('.studio-cat-btn').forEach(btn => {
            const active = btn.getAttribute('data-studio-cat') === studioCategory;
            btn.className = active
                ? 'studio-cat-btn px-3.5 py-1.5 rounded-full text-[11px] font-extrabold whitespace-nowrap bg-[#8C6B47] text-white shadow'
                : 'studio-cat-btn px-3.5 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap text-ink hover:text-[#7A5B3A]';
        });
        applyStudioFilters(false);
    }

    function setStudioGenderFilter(gender) {
        studioGender = (studioGender === gender) ? 'all' : gender;
        if (gender === 'boy' || gender === 'girl') {
            studioModelGender = gender;
        }
        document.querySelectorAll('.studio-gender-btn').forEach(btn => {
            const isMatch = btn.getAttribute('data-studio-gender') === studioGender;
            btn.className = isMatch
                ? 'studio-gender-btn px-3 py-1.5 rounded-full text-[11px] font-extrabold whitespace-nowrap bg-[#C81144] text-white shadow border-l border-ink/15 ml-0.5'
                : 'studio-gender-btn px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap text-ink hover:text-[#7A5B3A] border-l border-ink/15 ml-0.5';
        });
        applyStudioFilters(false);
        renderLiveOutfitLayers();
    }

    function applyStudioFilters(autoWearFirst = false) {
        const all = (storeData.products || []).filter(p => p.inStock !== false);
        let list = all;
        if (studioAge !== 'all') list = list.filter(p => p.ageGroup === studioAge);
        if (studioCategory !== 'all') list = list.filter(p => p.category === studioCategory);
        if (studioGender !== 'all') list = list.filter(p => p.gender === studioGender || p.gender === 'unisex');
        if (list.length === 0) list = all;

        studioFilteredProducts = list;
        studioActiveIndex = 0;
        studioSelectedColorIndex = 0;
        syncStudioActiveItem(autoWearFirst);
    }

    function getOutfitTargetGender(p) {
        if (p && p.fitType === 'outerwear') return 'boy'; // Hoodie full-scene model is real boy studio
        if (p && p.gender === 'boy') return 'boy';
        if (p && p.gender === 'girl') return 'girl';
        return studioModelGender;
    }

    function applyItemToLiveTryOn(p, colorIdx = 0) {
        if (!p) return;
        const g = getOutfitTargetGender(p);
        studioModelGender = g;
        const outfit = liveOutfit[g];
        const fitType = p.fitType || (p.category === 'outerwear' ? 'outerwear' : p.category === 'bottoms' ? 'bottom' : p.category === 'shoes' ? 'shoes' : 'top');

        if (fitType === 'top') {
            outfit.top = { productId: p.id, colorIdx };
            outfit.outerwear = null;
        } else if (fitType === 'outerwear') {
            outfit.outerwear = { productId: p.id, colorIdx };
        } else if (fitType === 'bottom') {
            outfit.bottom = { productId: p.id, colorIdx };
        } else if (fitType === 'shoes') {
            outfit.shoes = { productId: p.id, colorIdx };
        } else if (fitType === 'hat') {
            outfit.hat = { productId: p.id, colorIdx };
        } else if (fitType === 'bag') {
            outfit.bag = { productId: p.id, colorIdx };
        }
        renderLiveOutfitLayers();
        trackGA4('try_on_3d', { item_id: String(p.id), item_name: p.name, item_category: p.category });
    }

    function resetLiveTryOnOutfit() {
        liveOutfit.boy = { ...DEFAULT_OUTFITS.boy };
        liveOutfit.girl = { ...DEFAULT_OUTFITS.girl };
        renderLiveOutfitLayers();
        showToast(`Đã đưa bộ đồ ${studioModelGender === 'girl' ? 'Bé Gái' : 'Bé Trai'} về mặc định.`);
    }

    function setSlotImage(el, src, extraStyleFn) {
        if (!el) return;
        if (!src) {
            el.classList.add('hidden');
            el.src = TRANSPARENT_PIXEL;
            return;
        }
        const resolved = toAssetUrl(src);
        el.classList.remove('hidden');
        if (el.getAttribute('src') !== resolved) el.src = resolved;
        if (extraStyleFn) extraStyleFn(el);
    }

    function renderLiveOutfitLayers() {
        const g = studioModelGender === 'girl' ? 'girl' : 'boy';
        const outfit = liveOutfit[g];

        // Giữ nguyên tỉ lệ 1:1 khớp tuyệt đối trên cơ thể bé thật
        const scaler = document.getElementById('tryonOutfitScaler');
        if (scaler) {
            scaler.style.transformOrigin = '50% 85%';
            scaler.style.transform = 'scale(1)';
        }

        // Lớp 0: Ảnh Người Thật Toàn Thân mặc đúng Áo / Hoodie đang chọn
        const outerP = outfit.outerwear ? StoreService.getProductById(outfit.outerwear.productId) : null;
        const topP = outfit.top ? StoreService.getProductById(outfit.top.productId) : null;
        const wornTop = outerP || topP;
        const wornTopColor = outerP ? outfit.outerwear.colorIdx : (outfit.top ? outfit.top.colorIdx : 0);
        const isHoodie = Boolean(outerP && wornTop);

        const bgEl = document.getElementById('studioStageBg');
        if (bgEl) {
            const fallbackStage = g === 'girl' ? 'assets/products/full-p2-pink.webp' : 'assets/products/full-p1-sky.webp';
            const topFitUrl = wornTop ? StoreService.getProductFitImage(wornTop, wornTopColor) : '';
            const bgSrc = toAssetUrl((topFitUrl && topFitUrl.includes('full-p')) ? topFitUrl : fallbackStage);
            if (bgEl.getAttribute('src') !== bgSrc) bgEl.src = bgSrc;
        }

        // Lớp Quần Short / Chân Váy thật đúng nếp gấp (chỉ hiện khi chọn màu khác màu mặc định)
        const bottomP = outfit.bottom ? StoreService.getProductById(outfit.bottom.productId) : null;
        const bottomColor = outfit.bottom ? outfit.bottom.colorIdx : 0;
        const bottomFit = bottomP ? StoreService.getProductFitImage(bottomP, bottomColor) : '';
        const validBottom = (bottomFit && (bottomFit.includes('worn-shorts') || bottomFit.includes('worn-skirt'))) ? bottomFit : null;
        setSlotImage(document.getElementById('tryonSlotBottom'), validBottom);

        // Lớp Đôi Giày thật trên chân bé (chỉ hiện lớp tint khi đổi sang Xanh Biển / Xanh Mint)
        const shoesP = outfit.shoes ? StoreService.getProductById(outfit.shoes.productId) : null;
        const shoesColor = outfit.shoes ? outfit.shoes.colorIdx : 0;
        const shoesKey = shoesP ? StoreService.getProductFitImage(shoesP, shoesColor) : '';
        const validShoes = (shoesKey === 'sky' || shoesKey === 'mint') ? `assets/products/worn-${g}-shoes-${shoesKey}.webp` : null;
        setSlotImage(document.getElementById('tryonSlotShoes'), validShoes);

        // Lớp Balo đặt vững trên sàn gỗ cạnh bé với bóng đổ tiếp sàn thật
        const bagP = outfit.bag ? StoreService.getProductById(outfit.bag.productId) : null;
        const bagColor = outfit.bag ? outfit.bag.colorIdx : 0;
        const bagKey = bagP ? StoreService.getProductFitImage(bagP, bagColor) : '';
        const validBag = (bagKey === 'coral' || bagKey === 'mint' || bagKey === 'sky') ? `assets/products/worn-bag-${bagKey}.webp` : null;
        setSlotImage(document.getElementById('tryonSlotBag'), validBag);

        // Lớp Mũ Lưỡi Trai xoay cân đối & ôm trán bé tự nhiên (không che lông mày, không chới với đỉnh tóc)
        const hatP = outfit.hat ? StoreService.getProductById(outfit.hat.productId) : null;
        const hatColor = outfit.hat ? outfit.hat.colorIdx : 0;
        const hatUrl = (!isHoodie && hatP) ? StoreService.getProductFitImage(hatP, hatColor) : null;
        setSlotImage(
            document.getElementById('tryonSlotHat'),
            hatUrl,
            (el) => {
                el.style.left = '50.0%';
                el.style.top = g === 'girl' ? '21.2%' : '21.5%';
                el.style.width = g === 'girl' ? '7.3%' : '7.8%';
            }
        );
    }

    function syncStudioActiveItem(shouldWear = true) {
        const p = studioFilteredProducts[studioActiveIndex];
        if (!p) return;

        studioSelectedSize = p.selectedSize || (p.sizes && p.sizes[0]) || '100';
        if (shouldWear) applyItemToLiveTryOn(p, studioSelectedColorIndex);
        renderStudioCarousel();
        renderStudioBottomBar();
    }

    function renderStudioCarousel() {
        const stage = document.getElementById('studioCarouselStage');
        if (!stage) return;
        const list = studioFilteredProducts;
        if (list.length === 0) { stage.innerHTML = ''; return; }

        const isMobile = cachedIsMobile;
        stage.innerHTML = list.map((p, idx) => {
            let offset = idx - studioActiveIndex;
            const half = Math.floor(list.length / 2);
            if (offset > half) offset -= list.length;
            if (offset < -half) offset += list.length;
            if (Math.abs(offset) > 2) return '';

            let tx = 0, tz = 0, ry = 0, scale = 1, opacity = 1;
            if (offset === 0) { tx = isMobile ? 105 : 275; tz = 60; ry = -10; scale = isMobile ? 0.84 : 1; opacity = 1; }
            else if (offset === -1) { tx = isMobile ? -115 : -275; tz = -10; ry = 12; scale = isMobile ? 0.76 : 0.92; opacity = 0.96; }
            else if (offset === 1) { tx = isMobile ? 245 : 530; tz = -150; ry = -22; scale = isMobile ? 0.62 : 0.74; opacity = 0.72; }
            else if (offset === -2) { tx = isMobile ? -245 : -530; tz = -155; ry = 22; scale = isMobile ? 0.62 : 0.72; opacity = 0.7; }
            else { tx = 680; tz = -250; ry = -28; scale = 0.58; opacity = 0.4; }

            const colorIdx = (offset === 0) ? studioSelectedColorIndex : 0;
            const imgSrc = toAssetUrl(StoreService.getProductImage(p, colorIdx));
            const isActive = offset === 0;

            return `
                <div onclick="selectStudioProductIndex(${idx})"
                     class="carousel-3d-card pointer-events-auto cursor-pointer w-36 sm:w-44 rounded-3xl p-2.5 bg-white border-2 ${isActive ? 'border-[#B8966E] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.36)]' : 'border-white shadow-xl hover:border-[#B8966E]/50'}"
                     style="transform: translate(-50%, -50%) translate3d(${tx}px, ${isActive ? -6 : 10}px, ${tz}px) rotateY(${ry}deg) scale(${scale}); opacity: ${opacity}; z-index: ${20 - Math.abs(offset)};">
                    <div class="relative rounded-2xl overflow-hidden bg-[#FAF6F0] aspect-[4/4.1] mb-2 flex items-center justify-center border border-[#EAEAEA]">
                        <img src="${imgSrc}" alt="${p.name}" width="480" height="593" decoding="async" class="w-full h-full object-contain p-1">
                        <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 border border-[#EAEAEA] text-[9px] font-extrabold text-[#7A5B3A]">${getAgeShortTag(p.ageGroup)}</span>
                        ${isActive ? `<span class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#C81144] text-white text-[9px] font-extrabold uppercase tracking-wider shadow">ĐANG THỬ</span>` : ''}
                    </div>
                    <div class="text-xs font-extrabold text-ink line-clamp-1 title-safe">${p.name}</div>
                    <div class="flex items-center justify-between mt-0.5">
                        <span class="text-xs font-black text-[#C81144]">${formatCurrency(p.price)}</span>
                        <span class="text-[10px] text-muted font-bold">${(p.colors || []).length} màu</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    function shiftStudioCarousel(delta) {
        if (studioFilteredProducts.length === 0) return;
        studioActiveIndex = (studioActiveIndex + delta + studioFilteredProducts.length) % studioFilteredProducts.length;
        studioSelectedColorIndex = 0;
        syncStudioActiveItem(true);
    }

    function selectStudioProductIndex(idx) {
        studioActiveIndex = idx;
        studioSelectedColorIndex = 0;
        syncStudioActiveItem(true);
    }

    function renderStudioBottomBar() {
        const p = studioFilteredProducts[studioActiveIndex];
        if (!p) return;

        const colors = p.colors || [{ name: 'Mặc định', hex: '#F4E8C9', image: p.image }];
        const activeColor = colors[studioSelectedColorIndex] || colors[0];

        const thumb = document.getElementById('studioDockThumb');
        if (thumb) {
            thumb.src = toAssetUrl(StoreService.getProductThumb(p, studioSelectedColorIndex));
            thumb.alt = `${p.name} - ${activeColor.name}`;
        }
        if (document.getElementById('studioActiveName')) document.getElementById('studioActiveName').textContent = p.name;
        if (document.getElementById('studioActivePrice')) document.getElementById('studioActivePrice').textContent = formatCurrency(p.price);
        if (document.getElementById('studioActiveColorLabel')) document.getElementById('studioActiveColorLabel').textContent = `${activeColor.name} • ${p.ageLabel || getAgeText(p.ageGroup)}`;

        const sizeBox = document.getElementById('studioSizeSelector');
        if (sizeBox) {
            sizeBox.innerHTML = (p.sizes || ['100']).map(sz => {
                const active = sz === studioSelectedSize;
                return `<button onclick="selectStudioSize('${sz}')" class="px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${active ? 'bg-[#8C6B47] text-white border-[#8C6B47]' : 'bg-white text-ink border-[#EAEAEA] hover:border-[#B8966E]'}">${sz}</button>`;
            }).join('');
        }

        const colorBox = document.getElementById('studioColorSelector');
        if (colorBox) {
            colorBox.innerHTML = colors.map((c, idx) => {
                const active = idx === studioSelectedColorIndex;
                return `<button onclick="selectStudioColor(${idx})" title="${c.name}" aria-label="Màu ${c.name}" class="w-6 h-6 rounded-full flex items-center justify-center"><span class="w-5 h-5 rounded-full border-2 block transition-transform ${active ? 'border-[#8C6B47] scale-115 shadow' : 'border-white hover:scale-110'}" style="background-color:${c.hex};"></span></button>`;
            }).join('');
        }
    }

    function selectStudioSize(sz) { studioSelectedSize = sz; renderStudioBottomBar(); }
    function selectStudioColor(idx) {
        studioSelectedColorIndex = idx;
        const p = studioFilteredProducts[studioActiveIndex];
        if (p) applyItemToLiveTryOn(p, idx);
        renderStudioCarousel();
        renderStudioBottomBar();
    }
    function openInspectorForActiveStudio() {
        const p = studioFilteredProducts[studioActiveIndex];
        if (p) openGarmentInspectorModal(p.id, studioSelectedColorIndex);
    }
    function addActiveStudioToCart() {
        const p = studioFilteredProducts[studioActiveIndex];
        if (p) addToCart(p.id, studioSelectedSize, 1, studioSelectedColorIndex);
    }

    function applyProductToStudioAndScroll(productId, colorIdx = 0) {
        ensureHomeInitialized();
        const p = StoreService.getProductById(productId);
        if (!p) return;
        if (document.getElementById('view-home')?.classList.contains('hidden')) navigateTo('/');
        studioAge = 'all';
        studioCategory = 'all';
        studioGender = 'all';
        document.querySelectorAll('.studio-age-btn').forEach(btn => {
            const active = btn.getAttribute('data-studio-age') === 'all';
            btn.className = active
                ? 'studio-age-btn px-3 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap bg-[#8C6B47] text-white shadow'
                : 'studio-age-btn px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap text-ink hover:text-[#7A5B3A]';
        });
        applyStudioFilters(false);
        const idx = studioFilteredProducts.findIndex(item => item.id === p.id);
        if (idx > -1) {
            studioActiveIndex = idx;
            studioSelectedColorIndex = colorIdx || 0;
            syncStudioActiveItem(true);
        } else {
            applyItemToLiveTryOn(p, colorIdx || 0);
        }
        setTimeout(() => document.getElementById('studio3dSection')?.scrollIntoView({ behavior: 'smooth' }), 80);
        showToast(`Đã mặc trực tiếp "${p.name}" lên bé!`);
    }

    // =========================================================================
    // 3. VIDEO 2 REPLAY: GIÁ TREO VẬT LÝ THUẦN TÚY
    // =========================================================================
    function renderHangingRack() {
        const track = document.getElementById('hangingRackTrack');
        if (!track) return;

        const products = (storeData.products || []).filter(p => p.inStock !== false);
        if (!products.find(p => p.id === rackActiveProductId) && products[0]) {
            rackActiveProductId = products[0].id;
            rackActiveColorIndex = 0;
        }

        track.innerHTML = products.map((p, idx) => {
            const cIdx = (p.id === rackActiveProductId) ? rackActiveColorIndex : 0;
            const cObj = (p.colors && p.colors[cIdx]) || null;
            const imgSrc = toAssetUrl(StoreService.getProductImage(p, cIdx));
            const altText = cObj ? `${p.name} - ${cObj.name}` : p.name;
            const isFocused = p.id === rackActiveProductId;
            const needsHookCord = p.category === 'shoes' || p.category === 'accessory';

            return `
                <div onclick="openGarmentInspectorModal(${p.id}, ${cIdx})"
                     onmouseenter="focusHangingRackItem(${p.id}, ${idx})"
                     class="rack-hanger-item flex-shrink-0 w-44 sm:w-52 cursor-pointer select-none pt-0 pb-2 flex flex-col items-center group"
                     style="transform-origin: 50% 4px;">
                    ${needsHookCord ? `<div class="w-[2px] h-10 bg-zinc-400 rounded-full relative flex items-end justify-center"><span class="w-2.5 h-2.5 rounded-full border-2 border-zinc-500 bg-white translate-y-1"></span></div>` : ''}
                    <img id="rackImg-${p.id}" src="${imgSrc}" alt="${altText}" width="480" height="593" loading="lazy" decoding="async"
                         class="w-full ${needsHookCord ? 'h-48 sm:h-56 p-3' : 'h-60 sm:h-68'} object-contain object-top transition-transform duration-300 ${isFocused ? 'scale-105 drop-shadow-[0_22px_28px_rgba(0,0,0,0.18)]' : 'opacity-85 group-hover:scale-105 drop-shadow-[0_12px_18px_rgba(0,0,0,0.12)]'}"
                         draggable="false">
                </div>
            `;
        }).join('');

        if (!rackPhysics && typeof HangingRackPhysics !== 'undefined') {
            rackPhysics = new HangingRackPhysics('hangingRackTrack');
        }
        if (rackPhysics) rackPhysics.refreshItems();
        renderRackSummaryBar();
    }

    function focusHangingRackItem(productId, idx) {
        if (rackPhysics) rackPhysics.impulseOne(idx, (idx % 2 === 0 ? 1 : -1) * 1.3);
        if (rackActiveProductId !== productId) {
            rackActiveProductId = productId;
            rackActiveColorIndex = 0;
            renderRackSummaryBar();
        }
    }

    function renderRackSummaryBar() {
        const products = (storeData.products || []).filter(p => p.inStock !== false);
        const p = StoreService.getProductById(rackActiveProductId) || products[0];
        if (!p) return;

        if (document.getElementById('rackActiveName')) document.getElementById('rackActiveName').textContent = p.name;
        if (document.getElementById('rackActivePrice')) document.getElementById('rackActivePrice').textContent = formatCurrency(p.price);

        const colors = p.colors || [];
        const activeC = colors[rackActiveColorIndex] || colors[0];
        if (document.getElementById('rackActiveDesc')) {
            document.getElementById('rackActiveDesc').textContent = `${activeC ? activeC.name : 'Chuẩn'} • ${p.ageLabel || getAgeText(p.ageGroup)} • ${p.measurements?.form || 'Cotton 100%'}`;
        }

        const dotsBox = document.getElementById('rackPagerDots');
        if (dotsBox) {
            dotsBox.innerHTML = products.map((item, idx) => {
                const active = item.id === p.id;
                return `<button onclick="selectRackDot(${item.id}, ${idx})" class="w-6 h-6 flex items-center justify-center rounded-full" aria-label="${item.name}"><span class="block h-2 rounded-full ${active ? 'w-5 bg-[#8C6B47]' : 'w-2 bg-[#D6C3AA] hover:bg-[#8C6B47]'}"></span></button>`;
            }).join('');
        }

        const swBox = document.getElementById('rackActiveSwatches');
        if (swBox) {
            swBox.innerHTML = colors.map((c, cIdx) => {
                const active = cIdx === rackActiveColorIndex;
                return `<button onclick="changeRackItemColor(${p.id}, ${cIdx})" title="${c.name}" aria-label="Màu ${c.name}" class="w-6 h-6 rounded-full border-2 transition-transform ${active ? 'border-[#B8966E] scale-115 shadow' : 'border-[#EAEAEA] hover:scale-110'}" style="background-color:${c.hex};"></button>`;
            }).join('');
        }
    }

    function selectRackDot(productId, idx) {
        rackActiveProductId = productId;
        rackActiveColorIndex = 0;
        if (rackPhysics) rackPhysics.impulseOne(idx, 1.4);
        document.getElementById(`rackImg-${productId}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        renderRackSummaryBar();
    }

    function changeRackItemColor(productId, colorIdx) {
        rackActiveProductId = productId;
        rackActiveColorIndex = colorIdx;
        const p = StoreService.getProductById(productId);
        const imgEl = document.getElementById(`rackImg-${productId}`);
        if (p && imgEl) {
            const cObj = (p.colors && p.colors[colorIdx]) || null;
            imgEl.src = toAssetUrl(StoreService.getProductImage(p, colorIdx));
            imgEl.alt = cObj ? `${p.name} - ${cObj.name}` : p.name;
        }
        const all = (storeData.products || []).filter(x => x.inStock !== false);
        const idx = all.findIndex(x => x.id === productId);
        if (rackPhysics && idx > -1) rackPhysics.impulseOne(idx, 1.4);
        renderRackSummaryBar();
    }

    function openInspectorForRackActive() {
        openGarmentInspectorModal(rackActiveProductId, rackActiveColorIndex);
    }

    function tryRackActiveOnKid() {
        applyProductToStudioAndScroll(rackActiveProductId, rackActiveColorIndex);
    }

    function scrollHangingRack(delta) {
        document.getElementById('hangingRackTrack')?.scrollBy({ left: delta, behavior: 'smooth' });
    }

    // =========================================================================
    // MODAL VIDEO 2 (XOAY LẬT 3D + CHẤM MÀU CẠNH PHẢI)
    // =========================================================================
    function openGarmentInspectorModal(productId, colorIdx = 0) {
        const p = StoreService.getProductById(productId);
        if (!p) return;

        inspectorProduct = p;
        inspectorColorIndex = colorIdx || 0;
        inspectorSelectedSize = p.selectedSize || (p.sizes && p.sizes[0]) || '100';

        document.getElementById('garmentInspectorModal').classList.remove('hidden');

        if (!modalFlip3D && typeof GarmentFlip3D !== 'undefined') {
            modalFlip3D = new GarmentFlip3D('modalInspector3DCanvas');
            modalFlip3D.onSideChange = (side) => updateInspectorSideButtons(side);
        }
        if (modalFlip3D) {
            modalFlip3D.loadProduct(p, inspectorColorIndex);
            updateInspectorSideButtons('front');
        }
        renderInspectorMeta();
    }

    function closeGarmentInspectorModal() {
        document.getElementById('garmentInspectorModal').classList.add('hidden');
    }

    function renderInspectorMeta() {
        const p = inspectorProduct;
        if (!p) return;
        const colors = p.colors || [{ name: 'Mặc định', hex: '#F4E8C9' }];
        const activeColor = colors[inspectorColorIndex] || colors[0];

        document.getElementById('inspectorTitle').textContent = p.name;
        document.getElementById('inspectorPrice').textContent = formatCurrency(p.price);
        document.getElementById('inspectorColorName').textContent = `• ${activeColor.name} (${p.ageLabel || getAgeText(p.ageGroup)})`;
        document.getElementById('inspectorDesc').textContent = p.desc || '';

        document.getElementById('inspectorColorSwatches').innerHTML = colors.map((c, idx) => {
            const active = idx === inspectorColorIndex;
            return `<button onclick="selectInspectorColor(${idx})" title="${c.name}" aria-label="Màu ${c.name}" class="w-6 h-6 rounded-full border-2 transition-transform ${active ? 'border-[#B8966E] scale-120 shadow' : 'border-white hover:scale-110'}" style="background-color:${c.hex};"></button>`;
        }).join('');

        document.getElementById('inspectorSizeButtons').innerHTML = (p.sizes || ['100']).map(sz => {
            const active = sz === inspectorSelectedSize;
            return `<button onclick="selectInspectorSize('${sz}')" class="py-2 rounded-xl text-xs font-extrabold border ${active ? 'bg-[#8C6B47] text-white border-[#8C6B47]' : 'bg-[#FAF6F0] text-ink border-[#EAEAEA] hover:border-[#B8966E]'}">${sz}</button>`;
        }).join('');

        const measEl = document.getElementById('inspectorSizeMeasure');
        if (measEl) {
            const row = p.measurements && p.measurements.table && p.measurements.table.find(r => r.size === inspectorSelectedSize);
            measEl.textContent = row ? `Dài ${row.length} • Ngực/Bụng ${row.chest}` : (p.modelInfo || '');
        }
    }

    function selectInspectorColor(idx) {
        inspectorColorIndex = idx;
        renderInspectorMeta();
        if (modalFlip3D && inspectorProduct) {
            modalFlip3D.setColorVariant(inspectorProduct, idx);
        }
    }

    function selectInspectorSize(sz) { inspectorSelectedSize = sz; renderInspectorMeta(); }
    function updateInspectorSideButtons(side) {
        document.getElementById('inspSideFrontBtn').className = side === 'front' ? 'px-4 py-1.5 rounded-full text-[11px] font-bold bg-[#8C6B47] text-white' : 'px-4 py-1.5 rounded-full text-[11px] font-bold bg-[#FAF6F0] text-ink hover:text-[#7A5B3A] border border-[#EAEAEA]';
        document.getElementById('inspSideBackBtn').className = side === 'back' ? 'px-4 py-1.5 rounded-full text-[11px] font-bold bg-[#8C6B47] text-white' : 'px-4 py-1.5 rounded-full text-[11px] font-bold bg-[#FAF6F0] text-ink hover:text-[#7A5B3A] border border-[#EAEAEA]';
    }
    function turnInspectorSide(side) { if (modalFlip3D) modalFlip3D.showSide(side); updateInspectorSideButtons(side); }

    function addInspectorToCart() {
        if (!inspectorProduct) return;
        const btn = document.getElementById('inspectorAddBtn');
        const origHtml = btn.innerHTML;
        btn.innerHTML = `${svgIcon('spinner', 'animate-spin')}<span>Đang thêm...</span>`;
        btn.disabled = true;

        setTimeout(() => {
            addToCart(inspectorProduct.id, inspectorSelectedSize, 1, inspectorColorIndex);
            btn.innerHTML = `${svgIcon('check')}<span>Đã thêm vào giỏ!</span>`;
            setTimeout(() => { btn.innerHTML = origHtml; btn.disabled = false; }, 800);
        }, 300);
    }

    function tryInspectorItemOnStudio() {
        if (!inspectorProduct) return;
        const targetId = inspectorProduct.id;
        const targetColor = inspectorColorIndex;
        closeGarmentInspectorModal();
        applyProductToStudioAndScroll(targetId, targetColor);
    }

    // =========================================================================
    // 4. LƯỚI LITIBABY BOY & GIRL (THUẦN MÀU TRẮNG - TEAL #B8966E - ĐỎ #EB1751)
    // =========================================================================
    function buildProductCardHTML(p) {
        const colors = p.colors || [{ name: 'Mặc định', hex: '#F4E8C9', image: p.image }];
        const cIdx = cardColorSelection[p.id] || 0;
        const activeColor = colors[cIdx] || colors[0];
        const imgSrc = toAssetUrl(StoreService.getProductImage(p, cIdx));
        const prodUrl = StoreService.getProductUrl(p);
        const discount = p.originalPrice && p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
        const defaultSize = p.selectedSize || (p.sizes && p.sizes[0]) || '100';

        const swatchesHtml = colors.map((c, idx) => `
            <button onclick="selectCardColor(${p.id}, ${idx}, event)" title="${c.name}" aria-label="Màu ${c.name}"
                    class="w-6 h-6 rounded-full flex items-center justify-center">
                <span class="w-3.5 h-3.5 rounded-full block border transition-transform ${idx === cIdx ? 'border-[#8C6B47] scale-115 shadow-sm ring-1 ring-[#8C6B47]/40' : 'border-[#DCDCDC] hover:scale-110'}"
                      style="background-color:${c.hex};"></span>
            </button>
        `).join('');

        return `
            <div class="product-card bg-white border border-[#EAEAEA] rounded-2xl p-3 flex flex-col justify-between hover:border-[#B8966E]">
                <div>
                    <div onclick="openGarmentInspectorModal(${p.id}, cardColorSelection[${p.id}] || 0)" class="relative rounded-xl overflow-hidden bg-[#FAF6F0] aspect-[4/4.2] mb-2.5 cursor-pointer group border border-[#F0F0F0]">
                        <img id="cardImg-${p.id}" src="${imgSrc}" alt="${p.name} - ${activeColor.name}" width="480" height="593" loading="lazy" decoding="async" class="w-full h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-105">
                        <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 border border-[#E5E5E5] text-[10px] font-extrabold text-[#7A5B3A]">${getAgeShortTag(p.ageGroup)}</span>
                        ${discount > 0 ? `<span class="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#C81144] text-white text-[10px] font-extrabold shadow-sm">-${discount}%</span>` : ''}
                    </div>
                    <div class="flex items-center justify-between text-[10px] text-muted font-bold mb-1">
                        <span>${getGenderBadge(p.gender)}</span>
                        <div class="flex items-center gap-0.5">${swatchesHtml}</div>
                    </div>
                    <a href="${prodUrl}" class="font-bold text-xs sm:text-[13px] text-ink hover:text-[#7A5B3A] line-clamp-2 title-safe block leading-snug min-h-[2.4em]">${p.name}</a>
                </div>

                <div class="pt-2.5 mt-2 border-t border-[#F2F2F2] space-y-2">
                    <div class="flex items-baseline gap-2">
                        <span class="text-sm sm:text-[15px] font-black text-[#C81144]">${formatCurrency(p.price)}</span>
                        ${p.originalPrice ? `<span class="text-[11px] text-[#595959] line-through">${formatCurrency(p.originalPrice)}</span>` : ''}
                    </div>
                    <div class="grid grid-cols-2 gap-1.5">
                        <button onclick="applyProductToStudioAndScroll(${p.id}, cardColorSelection[${p.id}] || 0)" class="py-1.5 rounded-lg border border-[#8C6B47]/60 text-[#7A5B3A] hover:bg-[#8C6B47] hover:text-white text-[11px] font-bold">
                            Thử Lên Bé
                        </button>
                        <button onclick="addToCart(${p.id}, '${defaultSize}', 1, cardColorSelection[${p.id}] || 0)" class="py-1.5 rounded-lg bg-[#8C6B47] hover:bg-[#7A5B3A] text-white text-[11px] font-extrabold">
                            + Giỏ
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    function selectCardColor(productId, colorIdx, event) {
        if (event) event.stopPropagation();
        cardColorSelection[productId] = colorIdx;
        renderProducts();
        if (!document.getElementById('view-shop')?.classList.contains('hidden')) applyShopFilters();
    }

    function filterByCompoundRule(products, genderTarget, filterStr) {
        let list = products.filter(p => p.gender === genderTarget || p.gender === 'unisex');
        if (!filterStr || filterStr === 'all') return list;
        if (filterStr.startsWith('age:')) {
            const ageVal = filterStr.split(':')[1];
            return list.filter(p => p.ageGroup === ageVal);
        }
        if (filterStr.startsWith('cat:')) {
            const catVal = filterStr.split(':')[1];
            return list.filter(p => p.category === catVal);
        }
        return list;
    }

    function setBoySectionFilter(filterStr) {
        boySectionFilter = filterStr || 'all';
        document.querySelectorAll('[data-boy-tab]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-boy-tab') === boySectionFilter);
        });
        renderProducts();
    }

    function setGirlSectionFilter(filterStr) {
        girlSectionFilter = filterStr || 'all';
        document.querySelectorAll('[data-girl-tab]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-girl-tab') === girlSectionFilter);
        });
        renderProducts();
    }

    function renderProducts() {
        const products = (storeData.products || []).filter(p => p.inStock !== false);

        const boyBox = document.getElementById('boyGridContainer');
        if (boyBox) {
            const boyList = filterByCompoundRule(products, 'boy', boySectionFilter);
            boyBox.innerHTML = boyList.length > 0
                ? boyList.map(buildProductCardHTML).join('')
                : '<div class="col-span-full py-8 text-center text-xs text-muted">Chưa có sản phẩm phù hợp bộ lọc Bé Trai.</div>';
        }

        const girlBox = document.getElementById('girlGridContainer');
        if (girlBox) {
            const girlList = filterByCompoundRule(products, 'girl', girlSectionFilter);
            girlBox.innerHTML = girlList.length > 0
                ? girlList.map(buildProductCardHTML).join('')
                : '<div class="col-span-full py-8 text-center text-xs text-muted">Chưa có sản phẩm phù hợp bộ lọc Bé Gái.</div>';
        }
    }

    function renderPromos() {
        const container = document.getElementById('promoCardsContainer');
        if (!container || !storeData.settings || !storeData.settings.promos) return;
        const bgColors = ['bg-[#F7F0E6]', 'bg-[#FFF5F7]', 'bg-[#F3F8FF]'];
        container.innerHTML = storeData.settings.promos.map((promo, i) => `
            <div class="p-5 rounded-2xl ${bgColors[i % bgColors.length]} border border-[#EAEAEA] flex flex-col justify-between space-y-3">
                <div>
                    <span class="text-[10px] font-extrabold tracking-widest uppercase text-[#7A5B3A]">${promo.tag}</span>
                    <h3 class="font-display text-base font-extrabold text-ink mt-1">${promo.title}</h3>
                    <p class="text-xs text-muted mt-1 leading-relaxed">${promo.desc}</p>
                </div>
                <button onclick="handlePromoAction('${promo.action}')" class="text-left text-xs font-extrabold uppercase tracking-wider text-[#C81144] hover:underline py-1">
                    ${promo.btnText}
                </button>
            </div>
        `).join('');
    }

    function handlePromoAction(action) {
        if (!action) return;
        if (action.startsWith('filter:')) {
            setStudioCategory(action.split(':')[1] || 'all');
            scrollToSection('studio3dSection');
        } else if (action === 'scrollSize') {
            scrollToSection('size-guide');
        } else navigateTo('/tu-do-be');
    }

    function scrollToSizeWithPreset(h, w) {
        if (document.getElementById('userHeight')) document.getElementById('userHeight').value = h;
        if (document.getElementById('userWeight')) document.getElementById('userWeight').value = w;
        calculateSize();
        scrollToSection('size-guide');
    }

    // =========================================================================
    // 5. TÍNH SIZE TRẺ EM 1–6 TUỔI
    // =========================================================================
    function calculateSize() {
        const h = parseFloat(document.getElementById('userHeight')?.value);
        const w = parseFloat(document.getElementById('userWeight')?.value);
        if (!h && !w) { alert('Vui lòng nhập chiều cao hoặc cân nặng của bé!'); return; }

        let size = '100', ageNote = 'Bé 3–4 tuổi';
        const weight = w || (h ? (h - 60) * 0.38 : 15);
        const height = h || (w ? 65 + w * 2.2 : 98);

        if (weight <= 11 && height <= 86) { size = '80'; ageNote = 'Bé 1–2 tuổi (75–85cm • 9–11kg)'; }
        else if (weight <= 14 && height <= 96) { size = '90'; ageNote = 'Bé 2–3 tuổi (85–95cm • 11–14kg)'; }
        else if (weight <= 17 && height <= 106) { size = '100'; ageNote = 'Bé 3–4 tuổi (95–105cm • 14–17kg)'; }
        else if (weight <= 20 && height <= 116) { size = '110'; ageNote = 'Bé 4–5 tuổi (105–115cm • 17–20kg)'; }
        else { size = '120'; ageNote = 'Bé 5–6 tuổi (115–125cm • 20–24kg)'; }

        document.getElementById('recommendedSizeText').textContent = `SIZE ${size}`;
        const descEl = document.getElementById('sizeDescText');
        if (descEl) descEl.textContent = `${ageNote} — Nếu bé bụ bẫm hoặc thích mặc rộng thoải mái, ba mẹ có thể nhích lên 1 size.`;
        document.getElementById('sizeResultBox')?.classList.remove('hidden');
        trackGA4('size_calculate', { recommended_size: size, weight_kg: Number(weight.toFixed(1)), height_cm: Number(height.toFixed(1)) });
    }

    // =========================================================================
    // 6. ROUTING SPA & SHOP (LỌC ĐỘ TUỔI) & PDP & BLOG
    // =========================================================================
    function parseCurrentRoute() {
        const rawHash = window.location.hash || '';
        const params = new URLSearchParams(window.location.search || '');
        if (rawHash.startsWith('#/')) {
            const parts = rawHash.replace(/^#/, '').split('?')[0].split('/').filter(Boolean);
            const hashQuery = rawHash.includes('?') ? new URLSearchParams(rawHash.split('?')[1]) : params;
            return { mainRoute: parts[0] || '', subParam: parts[1] || '', params: hashQuery, fromHash: true };
        }
        const pathParts = (window.location.pathname || '/').replace(/\.html$/i, '').split('/').filter(Boolean);
        const seg0 = pathParts[0] || '';
        const seg1 = pathParts[1] || '';
        if (!seg0 || seg0 === 'index') return { mainRoute: 'home', subParam: '', params, fromHash: false };
        if (seg0 === 'tu-do-be' || seg0 === 'shop') return { mainRoute: 'shop', subParam: seg1, params, fromHash: false };
        if (seg0 === 'do-be-1-2-tuoi') return { mainRoute: 'shop', subParam: 'age:1-2', params, fromHash: false };
        if (seg0 === 'do-be-3-4-tuoi') return { mainRoute: 'shop', subParam: 'age:3-4', params, fromHash: false };
        if (seg0 === 'do-be-5-6-tuoi') return { mainRoute: 'shop', subParam: 'age:5-6', params, fromHash: false };
        if (seg0 === 'san-pham' || seg0 === 'product') return { mainRoute: 'product', subParam: seg1, params, fromHash: false };
        if (seg0 === 'cam-nang' || seg0 === 'blog') return { mainRoute: 'blog', subParam: seg1, params, fromHash: false };
        if (seg0 === 'gio-hang' || seg0 === 'cart') return { mainRoute: 'cart', subParam: '', params, fromHash: false };
        if (seg0 === 'thanh-toan' || seg0 === 'checkout') return { mainRoute: 'checkout', subParam: '', params, fromHash: false };
        if (seg0 === 'tra-cuu-don' || seg0 === 'tracking') return { mainRoute: 'tracking', subParam: '', params, fromHash: false };
        return { mainRoute: 'home', subParam: '', params, fromHash: false };
    }

    function handleRoute() {
        const { mainRoute, subParam, params, fromHash } = parseCurrentRoute();
        if (fromHash && global.location && global.location.protocol !== 'file:' && global.history && global.history.replaceState) {
            const mapped = mainRoute === 'shop' ? (subParam ? `/tu-do-be/${subParam}` : '/tu-do-be')
                : mainRoute === 'product' ? `/san-pham/${subParam}`
                : mainRoute === 'blog' ? (subParam ? `/cam-nang/${subParam}` : '/cam-nang')
                : mainRoute === 'cart' ? '/gio-hang'
                : mainRoute === 'checkout' ? '/thanh-toan'
                : mainRoute === 'tracking' ? '/tra-cuu-don'
                : '/';
            global.history.replaceState(null, '', mapped);
        }

        document.querySelectorAll('.page-view').forEach(v => v.classList.add('hidden'));
        if (mainRoute !== 'blog' || !subParam) {
            const artBox = document.getElementById('articleDetailBody');
            if (artBox) artBox.innerHTML = '';
        }

        let activeViewId = 'view-home';
        if (!mainRoute || mainRoute === 'home') {
            activeViewId = 'view-home';
            document.getElementById('view-home')?.classList.remove('hidden');
            ensureHomeInitialized();
            const tryonId = params.get('tryon');
            if (tryonId) {
                setTimeout(() => applyProductToStudioAndScroll(Number(tryonId), 0), 60);
            }
            updateDynamicSchema(null);
            updatePageMeta(
                'Kh_DTS Kids | Thời Trang Trẻ Em 1–6 Tuổi & Thử Đồ 3D',
                'Thời trang trẻ em 1–6 tuổi tại Hải Hậu, Nam Định. Thử đồ 3D trực tiếp theo độ tuổi 1–2T, 3–4T, 5–6T, cotton an toàn, đổi size 7 ngày, ship nhanh toàn quốc.',
                { canonicalPath: '/' }
            );
        } else if (mainRoute === 'shop') {
            activeViewId = 'view-shop';
            document.getElementById('view-shop')?.classList.remove('hidden');
            const qParam = params.get('q');
            if (qParam !== null && document.getElementById('shopSearchInput')) {
                document.getElementById('shopSearchInput').value = qParam;
            }
            let catArg = subParam || 'all';
            let canonicalShopPath = '/tu-do-be';
            if (subParam && subParam.startsWith('age:')) {
                const ageVal = subParam.split(':')[1];
                const ageSel = document.getElementById('shopAgeFilter');
                if (ageSel) ageSel.value = ageVal;
                catArg = 'all';
                canonicalShopPath = `/do-be-${ageVal}-tuoi`;
            } else if (subParam && subParam !== 'all') {
                canonicalShopPath = `/tu-do-be/${subParam}`;
            }
            setShopCategory(catArg, false);
            updatePageMeta(
                'Tủ Đồ Trẻ Em 1–6 Tuổi (Size 73–120) | Kh_DTS Kids',
                'Xem tất cả quần áo, giày dép, phụ kiện cho bé 1–6 tuổi (73–120) tại Kh_DTS Kids. Lọc theo độ tuổi, kích cỡ, giới tính và thử đồ trực tiếp.',
                { canonicalPath: canonicalShopPath }
            );
            updateDynamicSchema({
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE_ORIGIN}/` },
                            { "@type": "ListItem", "position": 2, "name": "Tủ Đồ Bé 1–6 Tuổi", "item": `${SITE_ORIGIN}${canonicalShopPath}` }
                        ]
                    },
                    {
                        "@type": "CollectionPage",
                        "name": "Tủ Đồ Trẻ Em 1–6 Tuổi Kh_DTS Kids",
                        "url": `${SITE_ORIGIN}${canonicalShopPath}`
                    }
                ]
            });
        } else if (mainRoute === 'product') {
            activeViewId = 'view-product-detail';
            document.getElementById('view-product-detail')?.classList.remove('hidden');
            if (subParam) renderProductDetailPage(subParam);
            else navigateTo('/tu-do-be', true);
        } else if (mainRoute === 'blog') {
            if (subParam) {
                activeViewId = 'view-article-detail';
                document.getElementById('view-article-detail')?.classList.remove('hidden');
                renderArticleDetailPage(subParam);
            } else {
                activeViewId = 'view-blog';
                document.getElementById('view-blog')?.classList.remove('hidden');
                renderBlogPage('all');
                updatePageMeta(
                    'Cẩm Nang Mẹ & Bé 1–6 Tuổi | Kh_DTS Kids Studio',
                    'Hướng dẫn chọn size quần áo trẻ em 1–6 tuổi, cách phối đồ cotton, chọn giày và bảo quản trang phục bé bền đẹp.',
                    { canonicalPath: '/cam-nang', image: 'assets/products/full-p2-pink.webp' }
                );
                updateDynamicSchema({
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "BreadcrumbList",
                            "itemListElement": [
                                { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE_ORIGIN}/` },
                                { "@type": "ListItem", "position": 2, "name": "Cẩm Nang Mẹ & Bé", "item": `${SITE_ORIGIN}/cam-nang` }
                            ]
                        },
                        {
                            "@type": "Blog",
                            "name": "Cẩm Nang Chọn Size & Phối Đồ Bé 1–6 Tuổi",
                            "url": `${SITE_ORIGIN}/cam-nang`,
                            "publisher": { "@type": "Organization", "name": "Kh_DTS Kids Studio" }
                        }
                    ]
                });
            }
        } else if (mainRoute === 'cart') {
            activeViewId = 'view-cart';
            document.getElementById('view-cart')?.classList.remove('hidden');
            updateDynamicSchema(null);
            updateFullCartUI();
            updatePageMeta('Giỏ Hàng Của Bé | Kh_DTS Kids', 'Giỏ hàng quần áo và phụ kiện trẻ em 1–6 tuổi tại Kh_DTS Kids.', { canonicalPath: '/gio-hang', noindex: true });
        } else if (mainRoute === 'checkout') {
            activeViewId = 'view-checkout';
            document.getElementById('view-checkout')?.classList.remove('hidden');
            updateDynamicSchema(null);
            renderFullCheckoutUI();
            updatePageMeta('Thanh Toán Đơn Hàng | Kh_DTS Kids', 'Thanh toán đơn hàng thời trang trẻ em Kh_DTS Kids.', { canonicalPath: '/thanh-toan', noindex: true });
        } else if (mainRoute === 'tracking') {
            activeViewId = 'view-tracking';
            document.getElementById('view-tracking')?.classList.remove('hidden');
            updateDynamicSchema(null);
            updatePageMeta('Tra Cứu Đơn Hàng | Kh_DTS Kids', 'Tra cứu trạng thái đơn hàng thời trang trẻ em Kh_DTS Kids.', { canonicalPath: '/tra-cuu-don', noindex: true });
        } else {
            activeViewId = 'view-home';
            document.getElementById('view-home')?.classList.remove('hidden');
            ensureHomeInitialized();
            updateDynamicSchema(null);
        }

        syncActiveViewH1(activeViewId);

        trackGA4('page_view', {
            page_title: document.title,
            page_path: window.location.pathname || '/',
            page_location: window.location.href
        });

        if (hasRoutedOnce) {
            document.querySelectorAll('.page-view:not(.hidden)').forEach(v => v.classList.add('animate-fade-in'));
            if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        hasRoutedOnce = true;
    }

    function setShopCategory(cat, updateUrl = true) {
        currentShopCategory = cat || 'all';
        document.querySelectorAll('.shop-cat-btn').forEach(btn => {
            const active = btn.getAttribute('data-category') === currentShopCategory;
            btn.className = active
                ? 'shop-cat-btn w-full text-left px-3 py-2 rounded-xl border border-[#8C6B47] bg-[#8C6B47] text-white font-bold'
                : 'shop-cat-btn w-full text-left px-3 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAF6F0] text-ink font-semibold';
        });
        if (updateUrl && global.location && global.location.protocol !== 'file:' && global.history && global.history.pushState) {
            const nextPath = currentShopCategory === 'all' ? '/tu-do-be' : `/tu-do-be/${currentShopCategory}`;
            global.history.pushState(null, '', nextPath);
            updatePageMeta(
                'Tủ Đồ Trẻ Em 1–6 Tuổi (Size 73–120) | Kh_DTS Kids',
                'Xem tất cả quần áo, giày dép, phụ kiện cho bé 1–6 tuổi (73–120) tại Kh_DTS Kids. Lọc theo độ tuổi, kích cỡ, giới tính và thử đồ trực tiếp.',
                { canonicalPath: nextPath }
            );
        }
        applyShopFilters();
    }

    function applyShopFilters() {
        const grid = document.getElementById('shopGridContainer');
        if (!grid) return;
        const q = (document.getElementById('shopSearchInput')?.value || '').trim().toLowerCase();
        const age = document.getElementById('shopAgeFilter')?.value || 'all';
        const gender = document.getElementById('shopGenderFilter')?.value || 'all';
        const size = document.getElementById('shopSizeFilter')?.value || 'all';
        const price = document.getElementById('shopPriceFilter')?.value || 'all';
        const sort = document.getElementById('shopSortOrder')?.value || 'default';

        let list = (storeData.products || []).filter(p => p.inStock !== false);
        if (currentShopCategory !== 'all') list = list.filter(p => p.category === currentShopCategory);
        if (age !== 'all') list = list.filter(p => p.ageGroup === age);
        if (gender !== 'all') list = list.filter(p => p.gender === gender || p.gender === 'unisex');
        if (size !== 'all') list = list.filter(p => (p.sizes || []).includes(size));
        if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || (p.desc || '').toLowerCase().includes(q));
        if (price === 'under130') list = list.filter(p => p.price < 130000);
        else if (price === '130to190') list = list.filter(p => p.price >= 130000 && p.price <= 190000);
        else if (price === 'over190') list = list.filter(p => p.price > 190000);
        if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
        else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);

        const countEl = document.getElementById('shopResultCount');
        if (countEl) countEl.textContent = `${list.length} sản phẩm`;
        grid.innerHTML = list.length > 0 ? list.map(buildProductCardHTML).join('') : '<div class="col-span-full p-10 text-center bg-white border border-[#EAEAEA] rounded-2xl text-sm text-muted">Không tìm thấy sản phẩm phù hợp.</div>';
    }

    function resetShopFilters() {
        ['shopSearchInput', 'shopAgeFilter', 'shopGenderFilter', 'shopSizeFilter', 'shopPriceFilter', 'shopSortOrder'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = id === 'shopSearchInput' ? '' : (id === 'shopSortOrder' ? 'default' : 'all');
        });
        setShopCategory('all', false);
    }

    function renderProductDetailPage(pidOrSlug) {
        const p = StoreService.getProductByIdOrSlug(pidOrSlug);
        if (!p) { navigateTo('/tu-do-be', true); return; }

        const prodPath = StoreService.getProductUrl(p);
        const prodFullUrl = `${SITE_ORIGIN}${prodPath}`;
        if (global.location && global.location.protocol !== 'file:' && global.history && global.history.replaceState && window.location.pathname !== prodPath) {
            global.history.replaceState(null, '', prodPath);
        }

        currentPdpProduct = p;
        currentPdpColorIndex = cardColorSelection[p.id] || 0;
        currentPdpSelectedSize = p.selectedSize || (p.sizes && p.sizes[0]) || '100';
        currentPdpQuantity = 1;
        const prodImgRel = StoreService.getProductImage(p, currentPdpColorIndex);
        updatePageMeta(`${p.name} | Kh_DTS Kids`, p.desc || `${p.name} - Thời trang trẻ em Kh_DTS Kids`, {
            ogType: 'product',
            canonicalPath: prodPath,
            image: prodImgRel
        });
        updateDynamicSchema({
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE_ORIGIN}/` },
                        { "@type": "ListItem", "position": 2, "name": "Tủ Đồ Bé", "item": `${SITE_ORIGIN}/tu-do-be` },
                        { "@type": "ListItem", "position": 3, "name": p.name, "item": prodFullUrl }
                    ]
                },
                {
                    "@type": "Product",
                    "name": p.name,
                    "sku": `KHDTS-${p.id}`,
                    "category": p.category,
                    "image": `${SITE_ORIGIN}${toAssetUrl(prodImgRel)}`,
                    "description": p.desc || p.name,
                    "brand": { "@type": "Brand", "name": "Kh_DTS Kids" },
                    "offers": {
                        "@type": "Offer",
                        "price": String(p.price),
                        "priceCurrency": "VND",
                        "priceValidUntil": "2027-12-31",
                        "availability": p.inStock !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                        "url": prodFullUrl,
                        "hasMerchantReturnPolicy": {
                            "@type": "MerchantReturnPolicy",
                            "applicableCountry": "VN",
                            "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                            "merchantReturnDays": 7,
                            "returnMethod": "https://schema.org/ReturnByMail",
                            "returnFees": "https://schema.org/FreeReturn"
                        }
                    }
                }
            ]
        });
        trackGA4('view_item', {
            currency: 'VND',
            value: p.price,
            items: [{ item_id: String(p.id), item_name: p.name, item_category: p.category, price: p.price }]
        });

        document.getElementById('pdpBreadcrumbName').textContent = p.name;
        document.getElementById('pdpTag').textContent = `${p.ageLabel || getAgeText(p.ageGroup)} • ${getGenderBadge(p.gender)}`;
        document.getElementById('pdpTitle').textContent = p.name;
        document.getElementById('pdpPrice').textContent = formatCurrency(p.price);
        document.getElementById('pdpDesc').textContent = p.desc || '';
        document.getElementById('pdpModelInfo').textContent = p.modelInfo || '';
        document.getElementById('pdpQuantityDisplay').textContent = '1';

        const origEl = document.getElementById('pdpOriginalPrice');
        const discEl = document.getElementById('pdpDiscountBadge');
        if (p.originalPrice && p.originalPrice > p.price) {
            origEl.textContent = formatCurrency(p.originalPrice); origEl.classList.remove('hidden');
            discEl.textContent = `-${Math.round((1 - p.price / p.originalPrice) * 100)}%`; discEl.classList.remove('hidden');
        } else { origEl.classList.add('hidden'); discEl.classList.add('hidden'); }

        if (!pdpFlip3D && typeof GarmentFlip3D !== 'undefined') {
            pdpFlip3D = new GarmentFlip3D('pdpFlip3DCanvas');
            pdpFlip3D.onSideChange = (side) => updatePdpSideButtons(side);
        }
        if (pdpFlip3D) {
            pdpFlip3D.loadProduct(p, currentPdpColorIndex);
            updatePdpSideButtons('front');
        }

        renderPdpSwatchesAndSizes();
        renderPdpPhotoSwitchers();
        document.getElementById('pdpRelatedProducts').innerHTML = (storeData.products || []).filter(item => item.id !== p.id).slice(0, 4).map(buildProductCardHTML).join('');
    }

    function renderPdpPhotoSwitchers() {
        const p = currentPdpProduct;
        const sw = document.getElementById('pdpPhotoSwitchers');
        if (!p || !sw) return;
        const frontSrc = toAssetUrl(StoreService.getProductThumb(p, currentPdpColorIndex));
        const backRaw = StoreService.getProductBackImage(p, currentPdpColorIndex);
        const backThumb = toAssetUrl(backRaw && /^assets\/products\/p\d+-[^/]+\.webp$/i.test(backRaw) ? backRaw.replace(/\.webp$/i, '-thumb.webp') : backRaw);
        const thumbs = [
            { label: 'Mặt trước', src: frontSrc, side: 'front' },
            backRaw ? { label: 'Mặt sau', src: backThumb, side: 'back' } : null,
            p.modelImage ? { label: 'Bé mẫu mặc', src: toAssetUrl(p.modelImage), isModel: true } : null
        ].filter(Boolean);
        sw.innerHTML = thumbs.map(t => `
            <button onclick="${t.isModel ? `showPdpModelPhoto('${t.src}')` : `showPdpGarmentSide('${t.side}')`}"
                    class="flex flex-col items-center gap-1 p-1.5 rounded-2xl border border-[#EAEAEA] hover:border-[#B8966E] bg-white">
                <img src="${t.src}" alt="${p.name} - ${t.label}" width="128" height="158" decoding="async" class="w-14 h-16 object-contain rounded-xl">
                <span class="text-[10px] font-bold text-ink">${t.label}</span>
            </button>
        `).join('');
    }

    function renderPdpSwatchesAndSizes() {
        const p = currentPdpProduct;
        if (!p) return;
        const colors = p.colors || [{ name: 'Mặc định', hex: '#F4E8C9' }];
        const activeColor = colors[currentPdpColorIndex] || colors[0];
        document.getElementById('pdpSelectedColorName').textContent = activeColor.name;

        document.getElementById('pdpColorSwatches').innerHTML = colors.map((c, idx) => `
            <button onclick="selectPdpColor(${idx})" title="${c.name}" aria-label="Màu ${c.name}"
                    class="w-8 h-8 rounded-full border-2 transition-transform ${idx === currentPdpColorIndex ? 'border-[#8C6B47] scale-115 shadow' : 'border-[#EAEAEA]'}"
                    style="background-color:${c.hex};"></button>
        `).join('');

        document.getElementById('pdpSizesContainer').innerHTML = (p.sizes || ['100']).map(sz => {
            const stock = p.inventory && p.inventory[sz] !== undefined ? p.inventory[sz] : 10;
            const active = sz === currentPdpSelectedSize;
            return `<button onclick="selectPdpSize('${sz}', ${stock})" class="px-4 py-2 rounded-xl text-xs font-bold border ${active ? 'bg-[#8C6B47] text-white border-[#8C6B47]' : 'bg-[#FAF6F0] text-ink border-[#EAEAEA] hover:border-[#8C6B47]'}">${sz} <span class="${active ? 'text-white' : 'text-[#595959]'} text-[10px]">(${stock})</span></button>`;
        }).join('');
    }

    function selectPdpColor(idx) {
        currentPdpColorIndex = idx;
        renderPdpSwatchesAndSizes();
        renderPdpPhotoSwitchers();
        if (pdpFlip3D && currentPdpProduct) pdpFlip3D.setColorVariant(currentPdpProduct, idx);
    }

    function showPdpGarmentSide(side) {
        if (!pdpFlip3D || !currentPdpProduct) return;
        pdpFlip3D.loadProduct(currentPdpProduct, currentPdpColorIndex);
        pdpFlip3D.showSide(side);
        updatePdpSideButtons(side);
    }

    function showPdpModelPhoto(src) {
        if (!pdpFlip3D || !pdpFlip3D.frontImg) return;
        pdpFlip3D.showSide('front');
        pdpFlip3D.frontImg.src = toAssetUrl(src);
        updatePdpSideButtons('front');
    }

    function updatePdpSideButtons(side) {
        document.getElementById('pdpSideFrontBtn').className = side === 'front' ? 'px-3.5 py-1 rounded-full text-[11px] font-bold bg-[#8C6B47] text-white' : 'px-3.5 py-1 rounded-full text-[11px] font-bold text-[#4C4C4C]';
        document.getElementById('pdpSideBackBtn').className = side === 'back' ? 'px-3.5 py-1 rounded-full text-[11px] font-bold bg-[#8C6B47] text-white' : 'px-3.5 py-1 rounded-full text-[11px] font-bold text-[#4C4C4C]';
    }

    function selectPdpSize(sz, stock) {
        currentPdpSelectedSize = sz;
        document.getElementById('pdpStockStatus').textContent = stock > 0 ? `Còn ${stock} sản phẩm` : 'Tạm hết';
        renderPdpSwatchesAndSizes();
    }
    function turnPdpSide(side) { showPdpGarmentSide(side); }
    function changePdpQuantity(delta) { currentPdpQuantity = Math.max(1, currentPdpQuantity + delta); document.getElementById('pdpQuantityDisplay').textContent = String(currentPdpQuantity); }
    function addPdpToCart() { if (currentPdpProduct) addToCart(currentPdpProduct.id, currentPdpSelectedSize, currentPdpQuantity, currentPdpColorIndex); }
    function tryPdpOnStudio() {
        if (!currentPdpProduct) return;
        applyProductToStudioAndScroll(currentPdpProduct.id, currentPdpColorIndex);
    }

    // BLOG
    function renderBlogPage(catId = 'all') {
        const catBox = document.getElementById('blogCatFilterContainer');
        if (catBox) catBox.innerHTML = (storeData.blogCategories || []).map(c => `<button onclick="renderBlogPage('${c.id}')" class="px-4 py-2 rounded-full text-xs font-bold border ${c.id === catId ? 'bg-[#8C6B47] text-white border-[#8C6B47]' : 'bg-white text-ink border-[#EAEAEA]'}">${c.name}</button>`).join('');
        const grid = document.getElementById('blogGridContainer');
        if (!grid) return;
        const articles = (storeData.articles || []).filter(a => catId === 'all' || a.category === catId);
        grid.innerHTML = articles.map((a, idx) => `
            <a href="${StoreService.getArticleUrl(a)}" class="bg-white border border-[#EAEAEA] rounded-2xl overflow-hidden hover:border-[#B8966E] flex flex-col justify-between">
                ${a.image ? `<img src="${toAssetUrl(a.image)}" alt="${a.title}" width="480" height="304" ${idx > 2 ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" class="w-full h-48 object-cover object-top">` : ''}
                <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                        <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#7A5B3A]">${a.categoryLabel || a.categoryName || 'Cẩm nang'}</span>
                        <h2 class="font-display font-bold text-base text-ink mt-1 title-safe">${a.title}</h2>
                        <p class="text-xs text-muted mt-1.5 line-clamp-3">${a.excerpt}</p>
                    </div>
                    <div class="text-[11px] font-bold text-ink/80 flex justify-between pt-3 border-t border-[#EAEAEA]"><span>${a.date}</span><span class="text-[#C81144]">Đọc tiếp →</span></div>
                </div>
            </a>
        `).join('');
    }
    function renderArticleDetailPage(idOrSlug) {
        const article = StoreService.getArticleById(idOrSlug) || StoreService.getArticleBySlug(idOrSlug);
        const box = document.getElementById('articleDetailBody');
        if (!article || !box) { navigateTo('/cam-nang', true); return; }
        const artPath = StoreService.getArticleUrl(article);
        const artFullUrl = `${SITE_ORIGIN}${artPath}`;
        if (global.location && global.location.protocol !== 'file:' && global.history && global.history.replaceState && window.location.pathname !== artPath) {
            global.history.replaceState(null, '', artPath);
        }
        const isoDate = toIsoDate(article.date);
        updatePageMeta(`${article.title} | Kh_DTS Kids`, article.excerpt, {
            ogType: 'article',
            canonicalPath: artPath,
            image: article.image || 'assets/logo.webp'
        });
        updateDynamicSchema({
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE_ORIGIN}/` },
                        { "@type": "ListItem", "position": 2, "name": "Cẩm Nang", "item": `${SITE_ORIGIN}/cam-nang` },
                        { "@type": "ListItem", "position": 3, "name": article.title, "item": artFullUrl }
                    ]
                },
                {
                    "@type": "Article",
                    "headline": article.title,
                    "description": article.excerpt,
                    "image": article.image ? `${SITE_ORIGIN}${toAssetUrl(article.image)}` : `${SITE_ORIGIN}/assets/logo.webp`,
                    "datePublished": isoDate,
                    "dateModified": isoDate,
                    "mainEntityOfPage": { "@type": "WebPage", "@id": artFullUrl },
                    "author": { "@type": "Organization", "name": article.author || "Kh_DTS Kids Studio" },
                    "publisher": { "@type": "Organization", "name": "Kh_DTS Kids Studio", "logo": { "@type": "ImageObject", "url": `${SITE_ORIGIN}/assets/logo.webp` } }
                }
            ]
        });

        const tmp = document.createElement('div');
        tmp.innerHTML = article.content || '';
        const headings = Array.from(tmp.querySelectorAll('h2[id], h3[id]'));
        const tocHtml = headings.length > 0 ? `
            <nav aria-label="Mục lục bài viết" class="mb-6 p-4 rounded-2xl bg-[#FAF6F0] border border-[#E6D5BF]">
                <div class="text-xs font-extrabold uppercase tracking-wider text-[#7A5B3A] mb-2">Mục lục bài viết</div>
                <ul class="space-y-1 text-xs">
                    ${headings.map(h => `<li><a href="#${h.id}" onclick="document.getElementById('${h.id}')?.scrollIntoView({behavior:'smooth'}); return false;" class="font-semibold text-[#1B050B] hover:text-[#C81144] hover:underline">${h.textContent}</a></li>`).join('')}
                </ul>
            </nav>` : '';

        const relatedIds = article.relatedProductIds || [];
        const relatedProducts = relatedIds.map(id => StoreService.getProductById(id)).filter(Boolean);
        const relatedHtml = relatedProducts.length > 0 ? `
            <div class="mt-8 pt-6 border-t border-[#EAEAEA]">
                <h2 class="font-display text-base font-extrabold uppercase text-[#1B050B] mb-4">Sản phẩm gợi ý trong bài</h2>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${relatedProducts.map(buildProductCardHTML).join('')}</div>
            </div>` : '';

        box.innerHTML = `<span class="text-xs font-extrabold uppercase tracking-widest text-[#7A5B3A]">${article.categoryLabel || article.categoryName || 'Cẩm nang'} • ${article.readTime || '3 phút đọc'}</span><h1 class="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-2 mb-3 title-safe">${article.title}</h1><div class="text-xs text-muted mb-5 pb-4 border-b border-[#EAEAEA]">${article.author} • ${article.date}</div>${tocHtml}<div class="text-sm text-ink/85 leading-relaxed">${article.content}</div>${relatedHtml}`;
    }

    // CART & CHECKOUT & TRACKING
    function addToCart(productId, size, qty = 1, colorIdx = 0) {
        const p = StoreService.getProductById(productId);
        if (!p) return;
        const cObj = (p.colors && p.colors[colorIdx]) || null;
        const colorName = cObj ? cObj.name : '';
        const img = StoreService.getProductImage(p, colorIdx);

        const existing = cart.find(i => i.id === p.id && i.size === size && i.colorName === colorName);
        if (existing) existing.quantity += qty;
        else cart.push({ id: p.id, name: p.name, price: p.price, size, colorName, image: img, quantity: qty });
        saveCartToSession();
        updateCartUI();
        trackGA4('add_to_cart', {
            currency: 'VND',
            value: p.price * qty,
            items: [{ item_id: String(p.id), item_name: p.name, item_category: p.category, item_variant: `${colorName} - ${size}`, price: p.price, quantity: qty }]
        });
        showToast(`Đã thêm "${p.name}" (${colorName ? colorName + ' • ' : ''}Size ${size}) vào giỏ!`);
    }

    function updateCartItemQty(idx, delta) {
        if (!cart[idx]) return;
        cart[idx].quantity += delta;
        if (cart[idx].quantity <= 0) cart.splice(idx, 1);
        saveCartToSession(); updateCartUI(); updateFullCartUI();
    }

    function updateCartUI() {
        const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
        const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
        if (document.getElementById('cartCount')) document.getElementById('cartCount').textContent = String(totalQty);
        if (document.getElementById('drawerCartCount')) document.getElementById('drawerCartCount').textContent = String(totalQty);
        if (document.getElementById('cartSubtotalText')) document.getElementById('cartSubtotalText').textContent = formatCurrency(subtotal);

        const list = document.getElementById('cartItemsContainer');
        if (list) {
            list.innerHTML = cart.length === 0 ? '<div class="text-center py-12 text-xs text-muted">Giỏ hàng của bé đang trống.</div>' : cart.map((i, idx) => `
                <div class="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF6F0] border border-[#EAEAEA] text-xs">
                    <img src="${toAssetUrl(i.image)}" alt="${i.name}" width="56" height="64" loading="lazy" decoding="async" class="w-14 h-16 object-contain bg-white rounded-xl p-0.5">
                    <div class="flex-1 min-w-0">
                        <strong class="block text-ink line-clamp-1">${i.name}</strong>
                        <span class="text-muted text-[11px]">Size ${i.size}${i.colorName ? ' • ' + i.colorName : ''}</span>
                        <div class="font-extrabold text-[#C81144] mt-0.5">${formatCurrency(i.price)}</div>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <button onclick="updateCartItemQty(${idx}, -1)" class="w-6 h-6 rounded-full bg-white border border-[#EAEAEA] font-bold">-</button>
                        <span class="w-5 text-center font-bold">${i.quantity}</span>
                        <button onclick="updateCartItemQty(${idx}, 1)" class="w-6 h-6 rounded-full bg-white border border-[#EAEAEA] font-bold">+</button>
                    </div>
                </div>
            `).join('');
        }
    }

    function openCartDrawer() { document.getElementById('cartDrawer')?.classList.remove('hidden'); }
    function closeCartDrawer() { document.getElementById('cartDrawer')?.classList.add('hidden'); }
    function setShippingMethod(method) { currentShippingMethod = method; updateFullCartUI(); }

    function calculateTotals() {
        const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
        const totalQty = cart.reduce((s, i) => s + i.quantity, 0);
        const baseFee = currentShippingMethod === 'haihau' ? 15000 : 25000;
        const shippingFee = totalQty === 0 || totalQty >= 2 ? 0 : baseFee;
        const discount = appliedVoucher ? (StoreService.applyVoucher(appliedVoucher.code, subtotal, shippingFee).discount || 0) : 0;
        return { subtotal, totalQty, shippingFee, discount, finalTotal: Math.max(0, subtotal + shippingFee - discount) };
    }

    function updateFullCartUI() {
        const list = document.getElementById('fullCartItemsList');
        const bar = document.getElementById('fullCartFreeShipBar');
        if (!list) return;
        const { subtotal, totalQty, shippingFee, discount, finalTotal } = calculateTotals();
        if (bar) bar.innerHTML = totalQty >= 2 ? 'Bạn đã được <strong>MIỄN PHÍ VẬN CHUYỂN</strong> toàn quốc!' : `Mua thêm <strong>${2 - totalQty} sản phẩm</strong> nữa để được Freeship toàn quốc!`;
        list.innerHTML = cart.length === 0 ? `<div class="text-center py-10 text-xs text-muted space-y-3"><p>Giỏ hàng trống.</p><a href="/" class="inline-block px-5 py-2.5 rounded-full bg-[#8C6B47] text-white font-bold uppercase">Quay về Trang Chủ</a></div>` : cart.map((i, idx) => `
            <div class="flex items-center gap-4 p-3 rounded-2xl bg-[#FAF6F0] border border-[#EAEAEA] text-xs">
                <img src="${toAssetUrl(i.image)}" alt="${i.name}" width="64" height="72" loading="lazy" decoding="async" class="w-16 h-18 object-contain bg-white rounded-xl p-0.5">
                <div class="flex-1 min-w-0">
                    <strong class="block text-sm text-ink line-clamp-1">${i.name}</strong>
                    <span class="text-muted">Size ${i.size}${i.colorName ? ' • ' + i.colorName : ''}</span>
                    <div class="font-extrabold text-[#C81144] mt-1">${formatCurrency(i.price)}</div>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="updateCartItemQty(${idx}, -1)" class="w-7 h-7 rounded-full bg-white border border-[#EAEAEA] font-bold">-</button>
                    <span class="w-6 text-center font-extrabold">${i.quantity}</span>
                    <button onclick="updateCartItemQty(${idx}, 1)" class="w-7 h-7 rounded-full bg-white border border-[#EAEAEA] font-bold">+</button>
                </div>
            </div>
        `).join('');
        document.getElementById('fullCartSubtotal').textContent = formatCurrency(subtotal);
        document.getElementById('fullCartShipping').textContent = shippingFee === 0 ? 'MIỄN PHÍ' : formatCurrency(shippingFee);
        const discRow = document.getElementById('fullCartDiscountRow');
        if (discount > 0) { discRow.classList.remove('hidden'); document.getElementById('fullCartDiscount').textContent = `-${formatCurrency(discount)}`; } else discRow.classList.add('hidden');
        document.getElementById('fullCartFinalTotal').textContent = formatCurrency(finalTotal);
    }

    function applyFullCartVoucher() {
        const code = document.getElementById('fullCartVoucherInput')?.value || '';
        const msgEl = document.getElementById('fullCartVoucherMsg');
        const { subtotal, shippingFee } = calculateTotals();
        const res = StoreService.applyVoucher(code, subtotal, shippingFee);
        if (msgEl) { msgEl.classList.remove('hidden'); msgEl.textContent = res.message; msgEl.className = res.valid ? 'text-xs text-emerald-600 font-bold' : 'text-xs text-rose-500 font-bold'; }
        appliedVoucher = res.valid ? res.voucher : null;
        updateFullCartUI();
    }

    function renderFullCheckoutUI() {
        if (cart.length === 0) { showToast('Giỏ hàng đang trống!'); navigateTo('/tu-do-be', true); return; }
        document.getElementById('chkItemsSummaryList').innerHTML = cart.map(i => `<div class="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF6F0] text-xs"><img src="${toAssetUrl(i.image)}" alt="${i.name}" width="44" height="48" loading="lazy" decoding="async" class="w-11 h-12 object-contain bg-white rounded-lg p-0.5"><div class="flex-1 min-w-0"><strong class="block text-ink line-clamp-1">${i.name}</strong><span class="text-muted text-[11px]">Size ${i.size}${i.colorName ? ' • ' + i.colorName : ''} • SL: ${i.quantity}</span></div><strong class="text-ink">${formatCurrency(i.price * i.quantity)}</strong></div>`).join('');
        const { subtotal, shippingFee, discount, finalTotal } = calculateTotals();
        document.getElementById('chkSubtotalText').textContent = formatCurrency(subtotal);
        document.getElementById('chkShippingText').textContent = shippingFee === 0 ? 'MIỄN PHÍ' : formatCurrency(shippingFee);
        const discRow = document.getElementById('chkDiscountRow');
        if (discount > 0) { discRow.classList.remove('hidden'); document.getElementById('chkDiscountText').textContent = `-${formatCurrency(discount)}`; } else discRow.classList.add('hidden');
        document.getElementById('chkFinalTotalText').textContent = formatCurrency(finalTotal);
        const bank = (storeData.settings && storeData.settings.bank) || {};
        const memo = `DTS-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;
        document.getElementById('chkVietqrAmountText').textContent = formatCurrency(finalTotal);
        document.getElementById('chkVietqrBankName').textContent = bank.bankName || 'MBBank';
        document.getElementById('chkVietqrAccountNo').textContent = bank.accountNumber || '0000000000';
        document.getElementById('chkVietqrAccountName').textContent = bank.accountName || 'KH_DTS';
        document.getElementById('chkVietqrMemo').textContent = memo;
        document.getElementById('chkVietqrImage').src = `https://img.vietqr.io/image/${bank.bankId || 'MB'}-${bank.accountNumber || '0000000000'}-compact2.png?amount=${finalTotal}&addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(bank.accountName || 'KH_DTS')}`;
        trackGA4('begin_checkout', {
            currency: 'VND',
            value: finalTotal,
            items: cart.map(i => ({ item_id: String(i.id), item_name: i.name, item_variant: `${i.colorName || ''} - ${i.size}`, price: i.price, quantity: i.quantity }))
        });
    }

    function toggleChkPaymentDisplay(method) { document.getElementById('chkVietqrBox')?.classList.toggle('hidden', method !== 'vietqr'); }

    function submitFullCheckoutOrder(e) {
        if (e) e.preventDefault();
        if (cart.length === 0) return;
        const name = document.getElementById('chkCustomerName')?.value.trim();
        const phone = document.getElementById('chkCustomerPhone')?.value.trim();
        const address = document.getElementById('chkCustomerAddress')?.value.trim();
        const note = document.getElementById('chkCustomerNote')?.value.trim() || '';
        const paymentMethod = document.querySelector('input[name="chkPaymentMethod"]:checked')?.value || 'vietqr';
        if (!name || !phone || !address) { alert('Vui lòng nhập đầy đủ Tên, Số điện thoại và Địa chỉ!'); return; }
        const { subtotal, shippingFee, discount, finalTotal } = calculateTotals();
        const newOrder = StoreService.addOrder({ customer: { name, phone, address, note }, items: [...cart], shippingMethod: currentShippingMethod, shippingFee, subtotal, discount, voucherCode: appliedVoucher ? appliedVoucher.code : null, total: finalTotal, paymentMethod });
        trackGA4('purchase', {
            transaction_id: newOrder.code,
            currency: 'VND',
            value: finalTotal,
            shipping: shippingFee,
            items: newOrder.items.map(i => ({ item_id: String(i.id), item_name: i.name, item_variant: `${i.colorName || ''} - ${i.size}`, price: i.price, quantity: i.quantity }))
        });
        lastCreatedOrder = newOrder; cart = []; appliedVoucher = null; saveCartToSession(); updateCartUI();
        document.getElementById('successOrderCode').textContent = `#${newOrder.code}`;
        document.getElementById('successOrderTotal').textContent = formatCurrency(newOrder.total);
        document.getElementById('successPaymentMethod').textContent = paymentMethod === 'vietqr' ? 'Chuyển khoản VietQR' : 'Tiền mặt (COD)';
        document.getElementById('orderSuccessModal').classList.remove('hidden');
    }

    function closeSuccessModal() { document.getElementById('orderSuccessModal').classList.add('hidden'); navigateTo('/tra-cuu-don'); }
    function searchOrderTracking(e) {
        if (e) e.preventDefault();
        const q = document.getElementById('trackingSearchInput')?.value || '';
        const box = document.getElementById('trackingResultsContainer');
        if (!box) return;
        const orders = StoreService.findOrders(q);
        box.innerHTML = orders.length === 0 ? `<div class="p-6 text-center bg-[#FAF6F0] rounded-2xl text-xs text-muted">Không tìm thấy đơn hàng nào khớp với "<strong>${q}</strong>".</div>` : orders.map(o => `<div class="p-5 bg-[#FAF6F0] border border-[#EAEAEA] rounded-2xl mb-3 text-xs space-y-2"><div class="flex justify-between font-extrabold"><span class="font-mono text-[#7A5B3A]">#${o.code}</span><span class="text-[#C81144]">${o.status.toUpperCase()} • ${formatCurrency(o.total)}</span></div><div class="text-muted">${o.customer?.name} - ${o.customer?.phone}</div><div class="text-ink font-semibold">${(o.items || []).map(i => `${i.name} (${i.size}${i.colorName ? ', ' + i.colorName : ''}) x${i.quantity}`).join(', ')}</div></div>`).join('');
    }
    function printOrderInvoice(orderId) {
        const o = orderId ? StoreService.getOrders().find(x => x.id === Number(orderId)) : lastCreatedOrder;
        if (!o) return;
        const w = window.open('', '_blank');
        w.document.write(`<html><body style="font-family:Arial;padding:24px;"><h2>HÓA ĐƠN KH_DTS KIDS #${o.code}</h2><p>Khách: ${o.customer?.name} (${o.customer?.phone})</p><p>Địa chỉ: ${o.customer?.address}</p><hr/><ul>${(o.items || []).map(i => `<li>${i.name} (${i.colorName || ''}, Size ${i.size}) x${i.quantity} = ${formatCurrency(i.price * i.quantity)}</li>`).join('')}</ul><h3>Tổng: ${formatCurrency(o.total)}</h3><script>window.onload=()=>window.print()</script></body></html>`);
        w.document.close();
    }

    // ZALO & CHATBOT
    function openZaloModal() {
        trackGA4('zalo_click', { method: 'zalo_or_hotline' });
        const zalo = storeData.settings?.socialLinks?.zalo;
        if (zalo && zalo.startsWith('http')) window.open(zalo, '_blank');
        else document.getElementById('zaloContactModal')?.classList.remove('hidden');
    }

    function toggleChatbot(forceState) {
        const panel = document.getElementById('kidsChatbotPanel');
        if (!panel) return;
        const shouldOpen = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !shouldOpen);
        if (shouldOpen) setTimeout(() => document.getElementById('chatbotInput')?.focus(), 80);
    }

    function appendChatMessage(role, htmlText) {
        const box = document.getElementById('chatbotMessages');
        if (!box) return;
        const div = document.createElement('div');
        div.className = role === 'user' ? 'flex justify-end' : 'flex items-start gap-2';
        div.innerHTML = role === 'user'
            ? `<div class="bg-[#8C6B47] text-white rounded-2xl rounded-tr-sm px-3 py-2 max-w-[82%] shadow-sm">${htmlText}</div>`
            : `<span class="w-6 h-6 rounded-full bg-[#F7F0E6] text-[#7A5B3A] flex items-center justify-center flex-shrink-0 text-xs">${svgIcon('robot')}</span><div class="bg-white border border-[#EAEAEA] rounded-2xl rounded-tl-sm px-3 py-2 text-ink leading-relaxed max-w-[85%] shadow-sm">${htmlText}</div>`;
        box.appendChild(div);
        box.scrollTop = box.scrollHeight;
    }

    function jumpToChatRecommendation(productId) {
        applyProductToStudioAndScroll(productId, 0);
    }

    function buildChatbotReply(rawText) {
        const q = String(rawText || '').toLowerCase();
        const kgMatch = q.match(/(\d+(?:\.\d+)?)\s*(kg|cân|ki)/);
        const ageMatch = q.match(/(\d+)\s*(tuổi|t\b)/);

        if (kgMatch || ageMatch) {
            const kg = kgMatch ? parseFloat(kgMatch[1]) : null;
            const age = ageMatch ? parseInt(ageMatch[1], 10) : null;
            let recSize = 'Size 100 (3–4 tuổi)';
            let shoeSize = '25–26';
            let ageBucket = '3-4';

            if ((age && age <= 2) || (!age && kg && kg <= 13)) {
                recSize = 'Size 80–90 (9–13kg)'; shoeSize = '22–24'; ageBucket = '1-2';
            } else if ((age && age <= 4) || (!age && kg && kg <= 17)) {
                recSize = 'Size 100 (14–17kg)'; shoeSize = '25–26'; ageBucket = '3-4';
            } else {
                recSize = 'Size 110–120 (18–24kg)'; shoeSize = '26–28'; ageBucket = '5-6';
            }

            const isGirl = q.includes('gái') || q.includes('váy');
            let sugHtml = '';
            if (ageBucket === '1-2') {
                sugHtml = isGirl
                    ? `<button onclick="jumpToChatRecommendation(102)" class="underline font-bold text-[#B8966E]">Áo Tay Bồng Baby Daisy (1–2T)</button> + <button onclick="jumpToChatRecommendation(104)" class="underline font-bold text-[#B8966E]">Giày Tập Đi First Step Baby</button>`
                    : `<button onclick="jumpToChatRecommendation(101)" class="underline font-bold text-[#B8966E]">Áo Thun Sunny Bear Baby (1–2T)</button> + <button onclick="jumpToChatRecommendation(103)" class="underline font-bold text-[#B8966E]">Short Chun Tiny Play</button>`;
            } else if (ageBucket === '5-6') {
                sugHtml = `<button onclick="jumpToChatRecommendation(3)" class="underline font-bold text-[#B8966E]">Polo Junior Club 26</button> + <button onclick="jumpToChatRecommendation(6)" class="underline font-bold text-[#B8966E]">Hoodie Bear Hug</button> + <button onclick="jumpToChatRecommendation(7)" class="underline font-bold text-[#B8966E]">Sneaker Explorer Run</button>`;
            } else {
                sugHtml = isGirl
                    ? `<button onclick="jumpToChatRecommendation(2)" class="underline font-bold text-[#B8966E]">Áo Daisy Pastel</button> + <button onclick="jumpToChatRecommendation(5)" class="underline font-bold text-[#B8966E]">Chân Váy Xếp Ly</button>`
                    : `<button onclick="jumpToChatRecommendation(1)" class="underline font-bold text-[#B8966E]">Áo Sunny Bear 26</button> + <button onclick="jumpToChatRecommendation(4)" class="underline font-bold text-[#B8966E]">Short Kaki</button>`;
            }
            return `Với bé ${kg ? kg + 'kg' : age + ' tuổi'}, ba mẹ chọn <strong>${recSize}</strong> (Giày size <strong>${shoeSize}</strong>) mặc vừa xinh ạ!<br/>Đồ hợp form tuổi bé: ${sugHtml}. (Bấm vào để mặc thử ngay lên bé!)`;
        }

        if (q.includes('giày') || q.includes('balo') || q.includes('mũ') || q.includes('phụ kiện')) {
            return `Phụ kiện đang hot cho bé 1–6T:<br/>• <button onclick="jumpToChatRecommendation(7)" class="underline font-bold text-[#B8966E]">Sneaker Explorer Run (169k)</button><br/>• <button onclick="jumpToChatRecommendation(8)" class="underline font-bold text-[#B8966E]">Mũ Lưỡi Trai Gấu (79k)</button><br/>• <button onclick="jumpToChatRecommendation(9)" class="underline font-bold text-[#B8966E]">Balo Mini Pocket Bear (139k)</button><br/>Bấm vào tên để bé đội/mang/đeo thử ngay nhé!`;
        }

        if (q.includes('hoodie') || q.includes('khoác') || q.includes('lạnh')) {
            return `Bé mặc <button onclick="jumpToChatRecommendation(6)" class="underline font-bold text-[#B8966E]">Hoodie Nỉ Bông Tai Gấu (189k)</button> cực ấm với 3 màu (Coral, Xanh Da Trời, Kem) ạ!`;
        }

        if (q.includes('ship') || q.includes('đổi') || q.includes('hải hậu') || q.includes('giá')) {
            return `• <strong>Freeship toàn quốc</strong> từ 2 sản phẩm (mã <code>HAIHAU2H</code> freeship nội huyện Hải Hậu).<br/>• <strong>Đổi size miễn phí trong 7 ngày</strong> nếu bé mặc chưa vừa.<br/>• Ba mẹ cần tư vấn nhanh bấm nút <strong>Zalo</strong> bên cạnh nhé!`;
        }

        if (q.includes('zalo') || q.includes('liên hệ') || q.includes('sdt')) {
            openZaloModal();
            return `Em đã mở hộp thoại kết nối <strong>Zalo Kh_DTS Kids</strong> (Yên Định, Hải Hậu) cho ba mẹ rồi ạ!`;
        }

        return `Ba mẹ có thể hỏi theo cân nặng/tuổi (VD: <em>"Bé 3 tuổi 15kg"</em>), chọn riêng đồ <strong>1-2 tuổi / 3-4 tuổi / 5-6 tuổi</strong>, hỏi về <strong>hoodie, giày, mũ, balo</strong> hoặc bấm <strong>Zalo</strong> nhé!`;
    }

    function sendChatbotMessage(e) {
        if (e) e.preventDefault();
        const input = document.getElementById('chatbotInput');
        if (!input) return;
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        appendChatMessage('user', text.replace(/</g, '&lt;'));
        setTimeout(() => appendChatMessage('bot', buildChatbotReply(text)), 220);
    }

    function askChatbotPreset(promptText) {
        toggleChatbot(true);
        appendChatMessage('user', promptText);
        setTimeout(() => appendChatMessage('bot', buildChatbotReply(promptText)), 220);
    }

    Object.assign(global, {
        handleHeaderSearch, scrollToSection, filterAgeEverywhere, quickJumpCategory, navigateTo,
        setStudioAgeFilter, setStudioCategory, setStudioGenderFilter, resetLiveTryOnOutfit,
        shiftStudioCarousel, selectStudioProductIndex, selectStudioSize, selectStudioColor,
        openInspectorForActiveStudio, addActiveStudioToCart, applyProductToStudioAndScroll,
        focusHangingRackItem, selectRackDot, changeRackItemColor, openInspectorForRackActive, tryRackActiveOnKid, scrollHangingRack,
        setBoySectionFilter, setGirlSectionFilter,
        openGarmentInspectorModal, closeGarmentInspectorModal, selectInspectorColor, selectInspectorSize, turnInspectorSide, addInspectorToCart, tryInspectorItemOnStudio,
        selectCardColor, handlePromoAction, scrollToSizeWithPreset, calculateSize,
        setShopCategory, applyShopFilters, resetShopFilters,
        selectPdpColor, showPdpGarmentSide, showPdpModelPhoto, selectPdpSize, turnPdpSide, changePdpQuantity, addPdpToCart, tryPdpOnStudio,
        renderBlogPage, addToCart, updateCartItemQty, openCartDrawer, closeCartDrawer, setShippingMethod, applyFullCartVoucher,
        toggleChkPaymentDisplay, submitFullCheckoutOrder, closeSuccessModal, searchOrderTracking, printOrderInvoice, openZaloModal,
        toggleChatbot, sendChatbotMessage, askChatbotPreset, jumpToChatRecommendation,
        cardColorSelection
    });
})(window);
