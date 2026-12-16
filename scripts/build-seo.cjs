const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://www.khdst.io.vn';
const BUILD_DATE = new Date().toISOString().slice(0, 10);

function loadStoreData() {
    const dataJsPath = path.join(ROOT, 'data.js');
    const code = fs.readFileSync(dataJsPath, 'utf8');
    const sandbox = { window: {}, localStorage: { getItem: () => null, setItem: () => {} } };
    sandbox.window = sandbox;
    vm.runInNewContext(code, sandbox, { filename: 'data.js' });
    return sandbox.defaultStoreData;
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatVnd(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount || 0) + 'đ';
}

function getGenderLabel(g) {
    if (g === 'boy') return 'Bé Trai';
    if (g === 'girl') return 'Bé Gái';
    return 'Bé Trai & Gái';
}

function assetUrl(rel) {
    if (!rel) return '/assets/products/full-p1-sky.webp';
    return rel.startsWith('/') ? rel : '/' + rel;
}

function buildProductPageHtml(product, allProducts, settings) {
    const slug = product.slug;
    const canonicalUrl = `${SITE_ORIGIN}/san-pham/${slug}`;
    const primaryColor = (product.colors && product.colors[0]) || { name: 'Mặc định', hex: '#F4E8C9', image: product.image };
    const mainImg = assetUrl(primaryColor.image || product.image);
    const fullMainImg = `${SITE_ORIGIN}${mainImg}`;
    const discount = product.originalPrice && product.originalPrice > product.price
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;
    const hotline = settings.hotline || '0397.221.170';
    const zaloUrl = (settings.socialLinks && settings.socialLinks.zalo) || 'https://zalo.me/0397221170';
    const related = allProducts
        .filter(item => item.id !== product.id && (item.ageGroup === product.ageGroup || item.category === product.category))
        .slice(0, 4);

    const schemaGraph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE_ORIGIN}/` },
                    { "@type": "ListItem", "position": 2, "name": "Tủ Đồ Bé 1–6 Tuổi", "item": `${SITE_ORIGIN}/tu-do-be` },
                    { "@type": "ListItem", "position": 3, "name": product.name, "item": canonicalUrl }
                ]
            },
            {
                "@type": "Product",
                "name": product.name,
                "sku": `KHDTS-${product.id}`,
                "category": product.category,
                "image": fullMainImg,
                "description": product.desc || product.name,
                "brand": { "@type": "Brand", "name": "Kh_DTS Kids" },
                "offers": {
                    "@type": "Offer",
                    "price": String(product.price),
                    "priceCurrency": "VND",
                    "priceValidUntil": "2027-12-31",
                    "availability": product.inStock !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                    "url": canonicalUrl,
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
    };

    const colorChips = (product.colors || []).map(c => `
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-[#FAF6F0] text-xs font-bold text-[#1B050B]">
            <span class="w-3.5 h-3.5 rounded-full border border-gray-300" style="background-color:${escapeHtml(c.hex)};"></span>
            ${escapeHtml(c.name)}
        </span>
    `).join('');

    const sizeChips = (product.sizes || []).map(sz => {
        const stock = product.inventory && product.inventory[sz] !== undefined ? product.inventory[sz] : 10;
        return `<span class="px-3.5 py-1.5 rounded-xl border border-gray-200 bg-[#FAF6F0] text-xs font-bold text-[#1B050B]">Size ${escapeHtml(sz)} <span class="text-[#595959] font-normal">(Còn ${stock})</span></span>`;
    }).join('');

    const tableRows = (product.measurements && product.measurements.table) || [];
    const measurementHtml = tableRows.length > 0 ? `
        <section class="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-3">
            <h2 class="font-display text-lg font-black text-[#1B050B]">Thông số &amp; Bảng chọn size ${escapeHtml(product.name)}</h2>
            <p class="text-xs text-[#595959]">Chất liệu &amp; Form: <strong>${escapeHtml((product.measurements && product.measurements.form) || '')}</strong></p>
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs border border-gray-200 rounded-xl overflow-hidden">
                    <thead class="bg-[#F7F0E6] text-[#1B050B] font-extrabold">
                        <tr>
                            <th class="p-2.5 border-b border-gray-200">Size</th>
                            <th class="p-2.5 border-b border-gray-200">Chiều dài / Cỡ</th>
                            <th class="p-2.5 border-b border-gray-200">Ngực / Bụng / Độ tuổi</th>
                            <th class="p-2.5 border-b border-gray-200">Cân nặng / Trọng lượng</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[#4C4C4C]">
                        ${tableRows.map(r => `
                            <tr>
                                <td class="p-2.5 font-extrabold text-[#C81144]">${escapeHtml(r.size)}</td>
                                <td class="p-2.5">${escapeHtml(r.length)}</td>
                                <td class="p-2.5">${escapeHtml(r.chest)}</td>
                                <td class="p-2.5 font-semibold">${escapeHtml(r.weight)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    ` : '';

    const relatedHtml = related.map(r => {
        const rImg = assetUrl((r.colors && r.colors[0] && r.colors[0].image) || r.image);
        return `
            <article class="border border-gray-200 rounded-2xl p-4 flex flex-col justify-between bg-[#FAF6F0]/40">
                <div>
                    <img src="${escapeHtml(rImg)}" alt="${escapeHtml(r.name)}" width="480" height="593" loading="lazy" decoding="async" class="w-full h-44 object-contain bg-[#FAF6F0] rounded-xl mb-3">
                    <h3 class="font-display font-bold text-sm text-[#1B050B] line-clamp-2">${escapeHtml(r.name)}</h3>
                    <p class="text-xs text-[#595959] mt-1 line-clamp-2">${escapeHtml(r.modelInfo || r.desc)}</p>
                </div>
                <div class="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <strong class="text-[#C81144] font-black text-sm">${formatVnd(r.price)}</strong>
                    <a href="/san-pham/${escapeHtml(r.slug)}" class="px-3 py-1.5 rounded-lg bg-[#8C6B47] text-white text-xs font-bold">Xem chi tiết</a>
                </div>
            </article>
        `;
    }).join('');

    const galleryHtml = (product.colors || []).map(c => `
        <div class="flex flex-col items-center gap-1 p-1.5 rounded-xl border border-gray-200 bg-white">
            <img src="${escapeHtml(assetUrl(c.image))}" alt="${escapeHtml(product.name)} màu ${escapeHtml(c.name)}" width="128" height="158" loading="lazy" decoding="async" class="w-14 h-16 object-contain rounded-lg bg-[#FAF6F0]">
            <span class="text-[10px] font-bold text-[#4C4C4C]">${escapeHtml(c.name)}</span>
        </div>
    `).join('');

    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="google-site-verification" content="xGVg5_J447GSL-JovjgW3lVNfg4JPS1amSGocM9nGHo" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="theme-color" content="#8C6B47">
    <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="alternate" hreflang="vi" href="${canonicalUrl}">
    <title>${escapeHtml(product.name)} | Kh_DTS Kids</title>
    <meta name="description" content="${escapeHtml(product.desc)} Giá ${formatVnd(product.price)}, đổi size 7 ngày tại Kh_DTS Kids Hải Hậu, Nam Định.">
    <meta property="og:type" content="product">
    <meta property="og:locale" content="vi_VN">
    <meta property="og:site_name" content="Kh_DTS Kids Studio">
    <meta property="og:title" content="${escapeHtml(product.name)} | Kh_DTS Kids">
    <meta property="og:description" content="${escapeHtml(product.desc)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${fullMainImg}">
    <meta property="og:image:alt" content="${escapeHtml(product.name)} - ${escapeHtml(primaryColor.name)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(product.name)} | Kh_DTS Kids">
    <meta name="twitter:description" content="${escapeHtml(product.desc)}">
    <meta name="twitter:image" content="${fullMainImg}">
    <link rel="stylesheet" href="/dist/styles.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap&subset=vietnamese" rel="stylesheet" media="print" onload="this.media='all'">
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ELBKF19EJC');
    </script>
    <script type="application/ld+json">${JSON.stringify(schemaGraph)}</script>
</head>
<body class="bg-[#F4F4F4] text-[#4C4C4C] font-sans antialiased">
    <div class="bg-[#1B050B] text-white py-1.5 px-4 text-[11px] sm:text-xs text-center">
        KH_DTS KIDS • HẢI HẬU, NAM ĐỊNH • HOTLINE ZALO: <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#F4E8C9] underline">${escapeHtml(hotline)}</a> • ĐỔI SIZE 7 NGÀY
    </div>
    <header class="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div class="bg-[#8C6B47] text-white">
            <div class="max-w-[1320px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
                <a href="/" class="flex items-center gap-2.5 bg-white rounded-xl px-2.5 py-1.5 text-[#1B050B]">
                    <img src="/assets/logo.webp" alt="Logo Kh_DTS Kids" width="256" height="144" class="h-7 w-auto object-contain bg-[#1B050B] rounded-lg p-0.5">
                    <span class="font-display font-black text-sm">Kh_DTS <span class="text-[#C81144]">Kids 1–6T</span></span>
                </a>
                <div class="flex items-center gap-3 text-xs font-bold">
                    <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-full bg-white text-[#1B050B] font-extrabold">Zalo: ${escapeHtml(hotline)}</a>
                    <a href="/?tryon=${product.id}" class="px-4 py-1.5 rounded-full bg-[#1B050B] text-white font-extrabold">Thử Lên Bé 3D →</a>
                </div>
            </div>
        </div>
        <nav aria-label="Menu chính" class="max-w-[1320px] mx-auto px-4 py-2.5 flex flex-wrap items-center gap-5 text-xs font-bold text-[#4C4C4C]">
            <a href="/" class="hover:text-[#7A5B3A]">Trang chủ • Studio 3D</a>
            <a href="/tu-do-be" class="text-[#8C6B47] font-extrabold">Tủ Đồ Bé (1–6T)</a>
            <a href="/cam-nang" class="hover:text-[#7A5B3A]">Cẩm Nang Mẹ &amp; Bé</a>
            <a href="/cam-nang/cach-chon-size-quan-ao-cho-be-1-6-tuoi" class="hover:text-[#7A5B3A]">Bảng Size 73–120</a>
            <a href="/tra-cuu-don" class="text-[#C81144] hover:underline">Tra Cứu Đơn</a>
        </nav>
    </header>

    <main class="max-w-[1320px] mx-auto px-4 py-6 space-y-6">
        <nav aria-label="Breadcrumb" class="text-xs text-[#595959] font-semibold">
            <a href="/" class="hover:text-[#7A5B3A]">Trang Chủ</a> /
            <a href="/tu-do-be" class="hover:text-[#7A5B3A]">Tủ Đồ Bé</a> /
            <span class="text-[#1B050B]">${escapeHtml(product.name)}</span>
        </nav>

        <section class="bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start shadow-sm">
            <div class="lg:col-span-5 space-y-3">
                <div class="rounded-2xl overflow-hidden bg-[#FAF6F0] border border-gray-200 p-4 flex items-center justify-center">
                    <img src="${escapeHtml(mainImg)}" alt="${escapeHtml(product.name)} - ${escapeHtml(primaryColor.name)}" width="480" height="593" fetchpriority="high" decoding="async" class="max-h-[420px] w-auto object-contain">
                </div>
                <div class="flex flex-wrap items-center justify-center gap-2">${galleryHtml}</div>
            </div>

            <div class="lg:col-span-4 space-y-4">
                <div>
                    <span class="inline-block px-3 py-1 rounded-full bg-[#F7F0E6] text-[#7A5B3A] text-[11px] font-extrabold uppercase tracking-wider mb-2">${escapeHtml(product.ageLabel)} • ${escapeHtml(getGenderLabel(product.gender))}</span>
                    <h1 class="font-display text-2xl font-black text-[#1B050B] leading-snug">${escapeHtml(product.name)}</h1>
                    <div class="flex items-center gap-3 mt-2">
                        <strong class="text-2xl font-black text-[#C81144]">${formatVnd(product.price)}</strong>
                        ${product.originalPrice ? `<span class="text-sm text-[#595959] line-through">${formatVnd(product.originalPrice)}</span>` : ''}
                        ${discount > 0 ? `<span class="px-2 py-0.5 rounded bg-[#C81144] text-white text-xs font-bold">-${discount}%</span>` : ''}
                    </div>
                </div>

                <p class="text-sm text-[#4C4C4C] leading-relaxed">${escapeHtml(product.desc)}</p>
                <p class="text-xs text-[#595959] font-semibold">📌 ${escapeHtml(product.modelInfo)}</p>

                <div>
                    <div class="text-xs font-extrabold uppercase text-[#1B050B] mb-2">Màu sắc hiện có:</div>
                    <div class="flex flex-wrap gap-2">${colorChips}</div>
                </div>

                <div>
                    <div class="text-xs font-extrabold uppercase text-[#1B050B] mb-2">Kích thước có sẵn:</div>
                    <div class="flex flex-wrap gap-2">${sizeChips}</div>
                </div>

                <div class="flex flex-wrap gap-2.5 pt-2">
                    <a href="/?tryon=${product.id}" class="flex-1 text-center py-3 px-4 rounded-xl bg-[#8C6B47] hover:bg-[#7A5B3A] text-white font-extrabold text-xs uppercase tracking-wider shadow-sm">
                        👕 Thử Lên Bé 3D Trực Tiếp
                    </a>
                    <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="py-3 px-4 rounded-xl bg-[#0068FF] hover:bg-[#0052CC] text-white font-extrabold text-xs uppercase tracking-wider">
                        Nhắn Zalo Giữ Size
                    </a>
                </div>
            </div>

            <div class="lg:col-span-3 space-y-3">
                <div class="rounded-2xl border border-[#B8966E]/40 bg-[#FAF6F0] p-4 space-y-2.5 text-xs">
                    <div class="font-display font-extrabold text-[#7A5B3A] uppercase">Chỉ có tại Kh_DTS Kids</div>
                    <div>✔ Chất liệu cotton an toàn cho da bé 1–6T</div>
                    <div>✔ Đổi size miễn phí trong vòng 7 ngày</div>
                    <div>✔ Freeship toàn quốc từ 2 sản phẩm</div>
                    <div>✔ Giao hỏa tốc 2H nội huyện Hải Hậu (mã <code>HAIHAU2H</code>)</div>
                </div>
                <div class="rounded-2xl border border-gray-200 bg-white p-4 text-xs space-y-1">
                    <div class="font-extrabold text-[#1B050B]">Showroom Hải Hậu, Nam Định</div>
                    <div class="text-[#595959]">Thị trấn Yên Định, Hải Hậu • 08:30 – 21:30</div>
                    <div class="font-bold text-[#7A5B3A]">Hotline / Zalo: ${escapeHtml(hotline)}</div>
                </div>
            </div>
        </section>

        ${measurementHtml}

        <section class="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
            <h2 class="font-display text-lg font-black uppercase text-[#1B050B]">Sản phẩm tương tự cho bé</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${relatedHtml}</div>
        </section>
    </main>

    <footer class="bg-white border-t-4 border-[#B8966E] py-8 mt-8 text-xs">
        <div class="max-w-[1320px] mx-auto px-4 flex flex-col md:flex-row justify-between gap-4">
            <div>
                <strong class="text-[#1B050B] text-sm">Kh_DTS Kids Studio</strong>
                <p class="mt-1">Thị trấn Yên Định, huyện Hải Hậu, tỉnh Nam Định • Giờ mở cửa: 08:30 – 21:30</p>
                <p class="mt-0.5">Hotline / Zalo: <strong class="text-[#1B050B]">${escapeHtml(hotline)}</strong></p>
            </div>
            <div class="flex flex-wrap gap-4 font-bold text-[#7A5B3A]">
                <a href="/" class="hover:underline">Phòng Thử Đồ 3D</a>
                <a href="/tu-do-be" class="hover:underline">Tủ Đồ Bé 1–6T</a>
                <a href="/cam-nang" class="hover:underline">Cẩm Nang Mẹ &amp; Bé</a>
                <a href="/tra-cuu-don" class="hover:underline">Tra Cứu Đơn</a>
            </div>
        </div>
    </footer>
    <script>
      window.addEventListener('load', function () {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-ELBKF19EJC';
        document.body.appendChild(s);
      });
    </script>
</body>
</html>`;
}

function updateStaticInternalLinks(products) {
    const idToSlug = new Map(products.map(p => [String(p.id), p.slug]));
    const targets = [
        path.join(ROOT, 'tu-do-be.html'),
        path.join(ROOT, 'cam-nang', 'index.html'),
        path.join(ROOT, 'cam-nang', 'cach-chon-size-quan-ao-cho-be-1-6-tuoi.html'),
        path.join(ROOT, 'cam-nang', 'phoi-do-cotton-di-hoc-cho-be-trai-be-gai.html'),
        path.join(ROOT, 'cam-nang', 'chon-giay-tap-di-va-sneaker-cho-be.html'),
        path.join(ROOT, 'cam-nang', 'bao-quan-do-cotton-va-hoodie-ni-bong.html'),
    ];
    for (const file of targets) {
        if (!fs.existsSync(file)) continue;
        let html = fs.readFileSync(file, 'utf8');
        html = html.replace(/\/?#\/product\/(\d+)/g, (m, id) => {
            const slug = idToSlug.get(String(id));
            return slug ? `/san-pham/${slug}` : '/tu-do-be';
        });
        html = html.replace(/\/?#\/tracking/g, '/tra-cuu-don');
        html = html.replace(/\/?#\/shop/g, '/tu-do-be');
        html = html.replace(/\/?#\/blog/g, '/cam-nang');
        fs.writeFileSync(file, html, 'utf8');
    }
}

function buildAgeCategoryPageHtml(ageMeta, allProducts, settings) {
    const { slug, ageGroup, title, h1, description, intro, sizeRange } = ageMeta;
    const canonicalUrl = `${SITE_ORIGIN}/${slug}`;
    const items = allProducts.filter(p => p.ageGroup === ageGroup);
    const primaryImg = assetUrl((items[0] && items[0].image) || 'assets/products/full-p1-sky.webp');
    const fullPrimaryImg = `${SITE_ORIGIN}${primaryImg}`;
    const hotline = settings.hotline || '0397.221.170';
    const zaloUrl = (settings.socialLinks && settings.socialLinks.zalo) || 'https://zalo.me/0397221170';

    const schemaGraph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE_ORIGIN}/` },
                    { "@type": "ListItem", "position": 2, "name": "Tủ Đồ Bé 1–6 Tuổi", "item": `${SITE_ORIGIN}/tu-do-be` },
                    { "@type": "ListItem", "position": 3, "name": h1, "item": canonicalUrl }
                ]
            },
            {
                "@type": "CollectionPage",
                "name": h1,
                "url": canonicalUrl,
                "description": description
            }
        ]
    };

    const cardsHtml = items.map(p => {
        const pImg = assetUrl((p.colors && p.colors[0] && p.colors[0].image) || p.image);
        return `
            <article class="border border-gray-200 rounded-2xl p-4 flex flex-col justify-between bg-[#FAF6F0]/40">
                <div>
                    <img src="${escapeHtml(pImg)}" alt="${escapeHtml(p.name)}" width="480" height="593" loading="lazy" decoding="async" class="w-full h-48 object-contain bg-[#FAF6F0] rounded-xl mb-3">
                    <h2 class="font-display font-bold text-sm text-[#1B050B]">${escapeHtml(p.name)}</h2>
                    <p class="text-xs text-[#595959] mt-1">${escapeHtml(p.modelInfo || p.desc)}</p>
                </div>
                <div class="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <strong class="text-[#C81144] font-black text-sm">${formatVnd(p.price)}</strong>
                    <a href="/san-pham/${escapeHtml(p.slug)}" class="px-3 py-1.5 rounded-lg bg-[#8C6B47] text-white text-xs font-bold">Xem &amp; Thử 3D</a>
                </div>
            </article>
        `;
    }).join('');

    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="google-site-verification" content="xGVg5_J447GSL-JovjgW3lVNfg4JPS1amSGocM9nGHo" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="theme-color" content="#8C6B47">
    <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="alternate" hreflang="vi" href="${canonicalUrl}">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="vi_VN">
    <meta property="og:site_name" content="Kh_DTS Kids Studio">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${fullPrimaryImg}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${fullPrimaryImg}">
    <link rel="stylesheet" href="/dist/styles.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap&subset=vietnamese" rel="stylesheet" media="print" onload="this.media='all'">
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ELBKF19EJC');
    </script>
    <script type="application/ld+json">${JSON.stringify(schemaGraph)}</script>
</head>
<body class="bg-[#F4F4F4] text-[#4C4C4C] font-sans antialiased">
    <div class="bg-[#1B050B] text-white py-1.5 px-4 text-[11px] sm:text-xs text-center">
        KH_DTS KIDS • HẢI HẬU, NAM ĐỊNH • HOTLINE ZALO: <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#F4E8C9] underline">${escapeHtml(hotline)}</a> • ĐỔI SIZE 7 NGÀY
    </div>
    <header class="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div class="bg-[#8C6B47] text-white">
            <div class="max-w-[1320px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
                <a href="/" class="flex items-center gap-2.5 bg-white rounded-xl px-2.5 py-1.5 text-[#1B050B]">
                    <img src="/assets/logo.webp" alt="Logo Kh_DTS Kids" width="256" height="144" class="h-7 w-auto object-contain bg-[#1B050B] rounded-lg p-0.5">
                    <span class="font-display font-black text-sm">Kh_DTS <span class="text-[#C81144]">Kids 1–6T</span></span>
                </a>
                <div class="flex items-center gap-3 text-xs font-bold">
                    <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-full bg-white text-[#1B050B] font-extrabold">Zalo: ${escapeHtml(hotline)}</a>
                    <a href="/" class="px-4 py-1.5 rounded-full bg-[#1B050B] text-white font-extrabold">Thử Đồ 3D →</a>
                </div>
            </div>
        </div>
        <nav aria-label="Menu chính" class="max-w-[1320px] mx-auto px-4 py-2.5 flex flex-wrap items-center gap-5 text-xs font-bold text-[#4C4C4C]">
            <a href="/" class="hover:text-[#7A5B3A]">Trang chủ • Studio 3D</a>
            <a href="/tu-do-be" class="hover:text-[#7A5B3A]">Tất cả đồ bé</a>
            <a href="/do-be-1-2-tuoi" class="${ageGroup === '1-2' ? 'text-[#8C6B47] font-extrabold' : 'hover:text-[#7A5B3A]'}">Bé 1–2 Tuổi</a>
            <a href="/do-be-3-4-tuoi" class="${ageGroup === '3-4' ? 'text-[#8C6B47] font-extrabold' : 'hover:text-[#7A5B3A]'}">Bé 3–4 Tuổi</a>
            <a href="/do-be-5-6-tuoi" class="${ageGroup === '5-6' ? 'text-[#8C6B47] font-extrabold' : 'hover:text-[#7A5B3A]'}">Bé 5–6 Tuổi</a>
            <a href="/cam-nang" class="hover:text-[#7A5B3A]">Cẩm Nang Mẹ &amp; Bé</a>
            <a href="/tra-cuu-don" class="text-[#C81144] hover:underline">Tra Cứu Đơn</a>
        </nav>
    </header>

    <main class="max-w-[1320px] mx-auto px-4 py-6 space-y-6">
        <nav aria-label="Breadcrumb" class="text-xs text-[#595959] font-semibold">
            <a href="/" class="hover:text-[#7A5B3A]">Trang Chủ</a> /
            <a href="/tu-do-be" class="hover:text-[#7A5B3A]">Tủ Đồ Bé</a> /
            <span class="text-[#1B050B]">${escapeHtml(h1)}</span>
        </nav>

        <section class="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-3">
            <span class="text-[11px] font-extrabold uppercase tracking-widest text-[#7A5B3A]">${escapeHtml(sizeRange)}</span>
            <h1 class="font-display text-2xl sm:text-3xl font-black text-[#1B050B]">${escapeHtml(h1)}</h1>
            <p class="text-sm text-[#4C4C4C] leading-relaxed">${escapeHtml(intro)}</p>
        </section>

        <section class="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${cardsHtml}</div>
        </section>
    </main>

    <footer class="bg-white border-t-4 border-[#B8966E] py-8 mt-8 text-xs">
        <div class="max-w-[1320px] mx-auto px-4 flex flex-col md:flex-row justify-between gap-4">
            <div>
                <strong class="text-[#1B050B] text-sm">Kh_DTS Kids Studio</strong>
                <p class="mt-1">Thị trấn Yên Định, huyện Hải Hậu, tỉnh Nam Định • Giờ mở cửa: 08:30 – 21:30</p>
                <p class="mt-0.5">Hotline / Zalo: <strong class="text-[#1B050B]">${escapeHtml(hotline)}</strong></p>
            </div>
            <div class="flex flex-wrap gap-4 font-bold text-[#7A5B3A]">
                <a href="/" class="hover:underline">Phòng Thử Đồ 3D</a>
                <a href="/tu-do-be" class="hover:underline">Tủ Đồ Bé 1–6T</a>
                <a href="/cam-nang/cach-chon-size-quan-ao-cho-be-1-6-tuoi" class="hover:underline">Bảng Size 1–6T</a>
                <a href="/tra-cuu-don" class="hover:underline">Tra Cứu Đơn</a>
            </div>
        </div>
    </footer>
    <script>
      window.addEventListener('load', function () {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-ELBKF19EJC';
        document.body.appendChild(s);
      });
    </script>
</body>
</html>`;
}

const AGE_CATEGORIES = [
    {
        slug: 'do-be-1-2-tuoi',
        ageGroup: '1-2',
        sizeRange: 'BÉ TẬP ĐI 1–2 TUỔI • SIZE 73–80 • 7,5–11,5KG',
        title: 'Quần Áo & Giày Tập Đi Bé 1–2 Tuổi (Size 73–80) | Kh_DTS Kids',
        h1: 'Thời Trang Bé Tập Đi 1–2 Tuổi (Size 73–80)',
        description: 'Bộ sưu tập áo thun cotton mềm, quần short đũng rộng mặc bỉm và giày tập đi đế dẻo 95g cho bé 1–2 tuổi (7,5–11,5kg) tại Kh_DTS Kids Hải Hậu.',
        intro: 'Thiết kế riêng cho bé 1–2 tuổi đang tập đi với đường may lộn êm cổ, chất liệu cotton sợi mảnh thấm hút mồ hôi, quần đũng rộng mặc bỉm thoải mái và giày 2 quai dán chống trượt.'
    },
    {
        slug: 'do-be-3-4-tuoi',
        ageGroup: '3-4',
        sizeRange: 'BÉ MẦM NON 3–4 TUỔI • SIZE 90–100 • 11–17KG',
        title: 'Quần Áo & Balo Đi Học Bé Mầm Non 3–4 Tuổi (Size 90–100) | Kh_DTS Kids',
        h1: 'Thời Trang Bé Mầm Non 3–4 Tuổi (Size 90–100)',
        description: 'Áo thun cotton hữu cơ, áo tay bồng pastel, quần short kaki dây rút, chân váy có quần bảo hộ và balo mini 220g cho bé 3–4 tuổi đi học mầm non.',
        intro: 'Form đồ linh hoạt cho bé 3–4 tuổi vận động cả ngày ở trường mầm non: áo cotton thoáng khí, cạp quần chun dây rút bé tự mặc, chân váy xếp ly kèm quần lót bảo hộ an toàn.'
    },
    {
        slug: 'do-be-5-6-tuoi',
        ageGroup: '5-6',
        sizeRange: 'MẪU GIÁO LỚN 5–6 TUỔI • SIZE 110–120 • 17–24KG',
        title: 'Quần Áo, Hoodie & Sneaker Bé 5–6 Tuổi (Size 110–120) | Kh_DTS Kids',
        h1: 'Thời Trang Bé Mẫu Giáo Lớn 5–6 Tuổi (Size 110–120)',
        description: 'Áo polo cá sấu pique đứng form, hoodie nỉ bông tai gấu 3D, giày sneaker quai dán và mũ lưỡi trai cho bé 5–6 tuổi (17–24kg) tại Kh_DTS Kids.',
        intro: 'Trang phục chỉn chu và bền bỉ cho bé 5–6 tuổi chụp kỷ yếu, đi học và dã ngoại: polo đứng form, hoodie nỉ lông giữ ấm cùng sneaker giảm chấn.'
    }
];

function buildLlmsTxt(products, articles, settings) {
    const hotline = settings.hotline || '0397.221.170';
    const zaloUrl = (settings.socialLinks && settings.socialLinks.zalo) || 'https://zalo.me/0397221170';
    const lines = [
        '# Kh_DTS Kids Studio',
        '',
        '> Cửa hàng thời trang trẻ em 1–6 tuổi (Size 73–120) tại Thị trấn Yên Định, Hải Hậu, Nam Định với phòng thử đồ 3D trực tiếp theo độ tuổi, giá treo vật lý, chất liệu cotton an toàn cho da bé và đổi size trong 7 ngày.',
        '',
        '## Thông tin Thực thể & Chính sách',
        '- **Website:** https://www.khdst.io.vn/',
        '- **Địa chỉ:** Thị trấn Yên Định, Huyện Hải Hậu, Tỉnh Nam Định, Việt Nam',
        `- **Hotline / Zalo:** ${hotline} (${zaloUrl})`,
        '- **Giờ mở cửa:** 08:30 – 21:30 (Thứ 2 – Chủ nhật)',
        '- **Đổi trả:** Đổi size miễn phí trong 7 ngày nếu còn tem mác',
        '- **Vận chuyển:** Giao nhanh 2H khu vực Hải Hậu (15.000đ), toàn quốc (25.000đ), miễn phí ship từ 2 sản phẩm',
        '',
        '## Bảng Size Chuẩn 1–6 Tuổi',
        '| Độ tuổi | Size | Chiều cao | Cân nặng |',
        '|---|---|---|---|',
        '| 1–2 tuổi | 80 (S) | 73–85 cm | 8–12 kg |',
        '| 3–4 tuổi | 90–100 (M) | 86–105 cm | 12–17 kg |',
        '| 5–6 tuổi | 110–120 (L) | 106–120 cm | 17–23 kg |',
        '',
        '## Danh mục Trang Chính & Độ tuổi',
        '- [Trang chủ & Studio Thử Đồ 3D](https://www.khdst.io.vn/)',
        '- [Tủ Đồ Bé 1–6 Tuổi](https://www.khdst.io.vn/tu-do-be)',
        ...AGE_CATEGORIES.map(c => `- [${c.h1}](${SITE_ORIGIN}/${c.slug}): ${c.intro}`),
        '',
        '## Cẩm Nang Chọn Size & Phối Đồ',
        '- [Trang tổng hợp Cẩm Nang Kh_DTS Kids](https://www.khdst.io.vn/cam-nang)',
        ...articles.map(a => `- [${a.title}](${SITE_ORIGIN}/cam-nang/${a.slug})`),
        '',
        '## Danh sách Sản phẩm Hiện có',
        ...products.map(p => `- [${p.name}](${SITE_ORIGIN}/san-pham/${p.slug}) — ${formatVnd(p.price)} (${p.ageLabel || p.ageGroup}, Size ${(p.sizes || []).join('/')})`)
    ];
    fs.writeFileSync(path.join(ROOT, 'llms.txt'), lines.join('\n') + '\n', 'utf8');
}

function buildSitemapXml(products, articles) {
    const urls = [
        { loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' },
        { loc: `${SITE_ORIGIN}/tu-do-be`, changefreq: 'weekly', priority: '0.9' },
        ...AGE_CATEGORIES.map(c => ({
            loc: `${SITE_ORIGIN}/${c.slug}`,
            changefreq: 'weekly',
            priority: '0.9'
        })),
        { loc: `${SITE_ORIGIN}/cam-nang`, changefreq: 'weekly', priority: '0.9' },
        ...articles.map(a => ({
            loc: `${SITE_ORIGIN}/cam-nang/${a.slug}`,
            changefreq: 'monthly',
            priority: '0.8'
        })),
        ...products.map(p => ({
            loc: `${SITE_ORIGIN}/san-pham/${p.slug}`,
            changefreq: 'weekly',
            priority: '0.8'
        }))
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>\n`;
    fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
    return urls.length;
}

function getFileHash(filePath) {
    if (!fs.existsSync(filePath)) return BUILD_DATE.replace(/-/g, '');
    const buf = fs.readFileSync(filePath);
    return crypto.createHash('sha1').update(buf).digest('hex').slice(0, 8);
}

function stampDistAndSyncInlineCss() {
    const cssPath = path.join(ROOT, 'dist', 'styles.min.css');
    const cssHash = getFileHash(cssPath);
    const dataHash = getFileHash(path.join(ROOT, 'dist', 'data.min.js'));
    const studioHash = getFileHash(path.join(ROOT, 'dist', 'studio3d.min.js'));
    const appHash = getFileHash(path.join(ROOT, 'dist', 'app.min.js'));

    const minCss = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8').trim() : '';

    // Sync #inlineStyles in index.html from dist/styles.min.css
    const indexPath = path.join(ROOT, 'index.html');
    if (fs.existsSync(indexPath) && minCss) {
        let indexHtml = fs.readFileSync(indexPath, 'utf8');
        indexHtml = indexHtml.replace(
            /<style id="inlineStyles">[\s\S]*?<\/style>/,
            `<style id="inlineStyles">${minCss}</style>`
        );
        indexHtml = indexHtml
            .replace(/\/dist\/data\.min\.js(\?v=[a-z0-9]+)?/g, `/dist/data.min.js?v=${dataHash}`)
            .replace(/\/dist\/studio3d\.min\.js(\?v=[a-z0-9]+)?/g, `/dist/studio3d.min.js?v=${studioHash}`)
            .replace(/\/dist\/app\.min\.js(\?v=[a-z0-9]+)?/g, `/dist/app.min.js?v=${appHash}`);
        fs.writeFileSync(indexPath, indexHtml, 'utf8');
    }

    const htmlDirs = [
        path.join(ROOT, 'tu-do-be.html'),
        ...AGE_CATEGORIES.map(c => path.join(ROOT, `${c.slug}.html`)),
        ...fs.readdirSync(path.join(ROOT, 'cam-nang')).filter(f => f.endsWith('.html')).map(f => path.join(ROOT, 'cam-nang', f)),
        ...fs.readdirSync(path.join(ROOT, 'san-pham')).filter(f => f.endsWith('.html')).map(f => path.join(ROOT, 'san-pham', f))
    ];
    for (const file of htmlDirs) {
        if (!fs.existsSync(file)) continue;
        let html = fs.readFileSync(file, 'utf8');
        if (minCss) {
            if (/<style id="inlineStyles">[\s\S]*?<\/style>/.test(html)) {
                html = html.replace(/<style id="inlineStyles">[\s\S]*?<\/style>/, `<style id="inlineStyles">${minCss}</style>`);
            } else {
                html = html.replace(/<link rel="stylesheet" href="\/dist\/styles\.min\.css(\?v=[a-z0-9]+)?">/, `<style id="inlineStyles">${minCss}</style>`);
            }
        } else {
            html = html.replace(/\/dist\/styles\.min\.css(\?v=[a-z0-9]+)?/g, `/dist/styles.min.css?v=${cssHash}`);
        }
        fs.writeFileSync(file, html, 'utf8');
    }
}

function toIsoDate(vnDate) {
    const parts = String(vnDate || '').split('/');
    if (parts.length === 3) {
        return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
    }
    return '2026-12-17';
}

function extractTocItems(htmlContent) {
    const items = [];
    const regex = /<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/gi;
    let m;
    while ((m = regex.exec(htmlContent)) !== null) {
        const text = m[2]
            .replace(/<[^>]+>/g, '')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .trim();
        if (text) items.push({ id: m[1], text });
    }
    return items;
}

function buildArticlePageHtml(article, settings) {
    const canonicalUrl = `${SITE_ORIGIN}/cam-nang/${article.slug}`;
    const imgPath = assetUrl(article.image || 'assets/products/full-p1-sky.webp');
    const fullImg = `${SITE_ORIGIN}${imgPath}`;
    const hotline = settings.hotline || '0397.221.170';
    const zaloUrl = (settings.socialLinks && settings.socialLinks.zalo) || 'https://zalo.me/0397221170';
    const isoDate = toIsoDate(article.date);
    const metaTitle = `${article.seoTitle || article.title} | Kh_DTS Kids`;
    const metaDesc = article.metaDescription || article.excerpt;
    const h1Text = article.h1 || article.title;
    const tocItems = extractTocItems(article.content || '');

    const graph = [
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE_ORIGIN}/` },
                { "@type": "ListItem", "position": 2, "name": "Cẩm Nang", "item": `${SITE_ORIGIN}/cam-nang` },
                { "@type": "ListItem", "position": 3, "name": h1Text, "item": canonicalUrl }
            ]
        },
        {
            "@type": "Article",
            "headline": article.title,
            "description": metaDesc,
            "image": fullImg,
            "datePublished": isoDate,
            "dateModified": isoDate,
            "author": { "@type": "Organization", "name": "Kh_DTS Kids Studio" },
            "publisher": { "@type": "Organization", "name": "Kh_DTS Kids Studio", "logo": { "@type": "ImageObject", "url": `${SITE_ORIGIN}/assets/logo.webp` } }
        }
    ];

    if (Array.isArray(article.faqs) && article.faqs.length > 0) {
        graph.push({
            "@type": "FAQPage",
            "mainEntity": article.faqs.map(f => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": { "@type": "Answer", "text": f.a }
            }))
        });
    }

    const tocHtml = tocItems.length > 0 ? `
            <nav aria-label="Mục lục bài viết" class="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E6D5BF] text-xs space-y-1.5">
                <div class="font-extrabold uppercase tracking-wider text-[#7A5B3A] mb-1">Mục lục bài viết</div>
                <ul class="space-y-1 font-semibold text-[#1B050B]">
                    ${tocItems.map(item => `<li><a href="#${escapeHtml(item.id)}" class="hover:text-[#C81144] hover:underline">${escapeHtml(item.text)}</a></li>`).join('\n                    ')}
                </ul>
            </nav>` : '';

    const faqSectionHtml = (Array.isArray(article.faqs) && article.faqs.length > 0) ? `
            <section id="cau-hoi-thuong-gap" class="scroll-mt-24 space-y-3 pt-2 border-t border-gray-100">
                <h2 class="font-display text-xl font-black text-[#1B050B]">Câu hỏi thường gặp</h2>
                <div class="space-y-3">
                    ${article.faqs.map(f => `<div class="p-4 rounded-xl bg-[#FAF6F0] border border-[#E6D5BF]">
                        <h3 class="font-display text-sm font-extrabold text-[#1B050B] mb-1">${escapeHtml(f.q)}</h3>
                        <p class="text-xs text-[#4C4C4C] leading-relaxed">${escapeHtml(f.a)}</p>
                    </div>`).join('\n                    ')}
                </div>
            </section>` : '';

    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="google-site-verification" content="xGVg5_J447GSL-JovjgW3lVNfg4JPS1amSGocM9nGHo" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="theme-color" content="#8C6B47">
    <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="alternate" hreflang="vi" href="${canonicalUrl}">
    <title>${escapeHtml(metaTitle)}</title>
    <meta name="description" content="${escapeHtml(metaDesc)}">
    <meta property="og:type" content="article">
    <meta property="og:locale" content="vi_VN">
    <meta property="og:site_name" content="Kh_DTS Kids Studio">
    <meta property="og:title" content="${escapeHtml(metaTitle)}">
    <meta property="og:description" content="${escapeHtml(metaDesc)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${fullImg}">
    <link rel="stylesheet" href="/dist/styles.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap&subset=vietnamese" rel="stylesheet" media="print" onload="this.media='all'">
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ELBKF19EJC');
    </script>
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>
</head>
<body class="bg-[#F4F4F4] text-[#4C4C4C] font-sans antialiased">
    <div class="bg-[#1B050B] text-white py-1.5 px-4 text-[11px] sm:text-xs text-center">
        KH_DTS KIDS • HẢI HẬU, NAM ĐỊNH • HOTLINE ZALO: <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#F4E8C9] underline">${escapeHtml(hotline)}</a> • ĐỔI SIZE 7 NGÀY
    </div>
    <header class="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div class="bg-[#8C6B47] text-white">
            <div class="max-w-[1320px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
                <a href="/" class="flex items-center gap-2.5 bg-white rounded-xl px-2.5 py-1.5 text-[#1B050B]">
                    <img src="/assets/logo.webp" alt="Logo Kh_DTS Kids" width="256" height="144" class="h-7 w-auto object-contain bg-[#1B050B] rounded-lg p-0.5">
                    <span class="font-display font-black text-sm">Kh_DTS <span class="text-[#C81144]">Kids 1–6T</span></span>
                </a>
                <div class="flex items-center gap-3 text-xs font-bold">
                    <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-full bg-white text-[#1B050B] font-extrabold">Zalo: ${escapeHtml(hotline)}</a>
                    <a href="/" class="px-4 py-1.5 rounded-full bg-[#1B050B] text-white font-extrabold">Thử Đồ 3D →</a>
                </div>
            </div>
        </div>
        <nav aria-label="Menu chính" class="max-w-[1320px] mx-auto px-4 py-2.5 flex flex-wrap items-center gap-4 text-xs font-bold text-[#1B050B]">
            <a href="/" class="hover:text-[#7A5B3A]">Trang chủ &amp; Thử đồ 3D</a>
            <a href="/tu-do-be" class="hover:text-[#7A5B3A]">Tủ Đồ Bé (1–6T)</a>
            <a href="/do-be-1-2-tuoi" class="hover:text-[#7A5B3A]">1–2 Tuổi</a>
            <a href="/do-be-3-4-tuoi" class="hover:text-[#7A5B3A]">3–4 Tuổi</a>
            <a href="/do-be-5-6-tuoi" class="hover:text-[#7A5B3A]">5–6 Tuổi</a>
            <a href="/cam-nang" class="text-[#8C6B47] font-extrabold">Cẩm Nang Mẹ &amp; Bé</a>
        </nav>
    </header>

    <main class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-xs text-[#595959] mb-4">
            <a href="/" class="hover:text-[#7A5B3A]">Trang chủ</a> /
            <a href="/cam-nang" class="hover:text-[#7A5B3A]">Cẩm Nang</a> /
            <span class="text-[#1B050B] font-bold">${escapeHtml(h1Text)}</span>
        </nav>

        <article class="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
            <header class="space-y-3 border-b border-gray-100 pb-5">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-[#7A5B3A]">${escapeHtml(article.categoryLabel || 'Cẩm Nang')} • ${escapeHtml(article.readTime || '4 phút đọc')} • Cập nhật ${escapeHtml(article.date || '17/12/2026')}</div>
                <h1 class="font-display text-2xl sm:text-3xl font-black text-[#1B050B] leading-snug">${escapeHtml(h1Text)}</h1>
                <p class="text-sm text-[#4C4C4C] leading-relaxed">${escapeHtml(article.excerpt)}</p>
            </header>
            ${tocHtml}
            <figure class="rounded-2xl overflow-hidden border border-gray-200 bg-[#FAF6F0]">
                <img src="${escapeHtml(imgPath)}" alt="${escapeHtml(article.imageAlt || h1Text)}" width="1008" height="639" class="w-full h-auto object-contain">
                <figcaption class="text-[11px] text-[#595959] px-4 py-2 text-center">${escapeHtml(article.imageCaption || h1Text + ' tại Kh_DTS Kids Studio.')}</figcaption>
            </figure>
            <div class="text-sm leading-relaxed text-[#4C4C4C] space-y-4">
                ${article.content}
            </div>
            ${faqSectionHtml}
        </article>
    </main>

    <footer class="bg-white border-t-4 border-[#B8966E] py-8 mt-8 text-xs">
        <div class="max-w-4xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-4">
            <div>
                <strong class="text-[#1B050B] text-sm">Kh_DTS Kids Studio</strong>
                <p class="mt-1">Thị trấn Yên Định, huyện Hải Hậu, tỉnh Nam Định • Hotline / Zalo: <strong>${escapeHtml(hotline)}</strong></p>
            </div>
            <div class="flex gap-4 font-bold text-[#7A5B3A]">
                <a href="/" class="hover:underline">Thử Đồ 3D</a>
                <a href="/tu-do-be" class="hover:underline">Tủ Đồ Bé</a>
                <a href="/cam-nang" class="hover:underline">Cẩm Nang</a>
            </div>
        </div>
    </footer>
    <script>
      window.addEventListener('load', function () {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-ELBKF19EJC';
        document.body.appendChild(s);
      });
    </script>
</body>
</html>`;
}

function buildBlogIndexHtml(articles, settings) {
    const hotline = settings.hotline || '0397.221.170';
    const zaloUrl = (settings.socialLinks && settings.socialLinks.zalo) || 'https://zalo.me/0397221170';
    const sorted = [...articles].sort((a, b) => Number(b.id) - Number(a.id));
    const cardsHtml = sorted.map(a => {
        const thumb = assetUrl(a.thumb || a.image || 'assets/products/p1-front-sky-thumb.webp');
        return `
            <a href="/cam-nang/${escapeHtml(a.slug)}" class="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-[#B8966E] shadow-sm flex flex-col justify-between">
                <img src="${escapeHtml(thumb)}" alt="${escapeHtml(a.imageAlt || a.title)}" width="480" height="480" loading="lazy" class="w-full h-52 object-contain bg-[#FAF6F0] p-3">
                <div class="p-5 space-y-2">
                    <span class="text-[10px] font-extrabold uppercase text-[#7A5B3A]">${escapeHtml(a.categoryLabel || 'Cẩm Nang')} • ${escapeHtml(a.readTime || '4 phút đọc')}</span>
                    <h2 class="font-display text-lg font-extrabold text-[#1B050B]">${escapeHtml(a.title)}</h2>
                    <p class="text-xs text-[#595959] line-clamp-3">${escapeHtml(a.excerpt)}</p>
                    <div class="text-xs font-extrabold text-[#C81144] pt-2">Đọc bài chi tiết →</div>
                </div>
            </a>`;
    }).join('\n');

    const schemaGraph = {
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
    };

    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="google-site-verification" content="xGVg5_J447GSL-JovjgW3lVNfg4JPS1amSGocM9nGHo" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="theme-color" content="#8C6B47">
    <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
    <link rel="canonical" href="https://www.khdst.io.vn/cam-nang">
    <link rel="alternate" hreflang="vi" href="https://www.khdst.io.vn/cam-nang">
    <title>Cẩm Nang Mẹ &amp; Bé 1–6 Tuổi | Kh_DTS Kids Studio</title>
    <meta name="description" content="Chuyên trang hướng dẫn chọn size quần áo 73–120, phối đồ cotton đi học, chọn giày tập đi chống trượt và giặt ủi đồ trẻ em 1–6 tuổi từ Kh_DTS Kids.">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="vi_VN">
    <meta property="og:site_name" content="Kh_DTS Kids Studio">
    <meta property="og:title" content="Cẩm Nang Mẹ &amp; Bé 1–6 Tuổi | Kh_DTS Kids">
    <meta property="og:description" content="Tổng hợp kiến thức chọn size, phối set đồ cotton và bảo quản trang phục trẻ em 1–6 tuổi.">
    <meta property="og:url" content="https://www.khdst.io.vn/cam-nang">
    <meta property="og:image" content="https://www.khdst.io.vn/assets/products/full-p2-pink.webp">
    <link rel="stylesheet" href="/dist/styles.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap&subset=vietnamese" rel="stylesheet" media="print" onload="this.media='all'">
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ELBKF19EJC');
    </script>
    <script type="application/ld+json">${JSON.stringify(schemaGraph)}</script>
</head>
<body class="bg-[#F4F4F4] text-[#4C4C4C] font-sans antialiased">
    <div class="bg-[#1B050B] text-white py-1.5 px-4 text-[11px] sm:text-xs text-center">
        KH_DTS KIDS • HẢI HẬU, NAM ĐỊNH • HOTLINE ZALO: <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-[#F4E8C9] underline">${escapeHtml(hotline)}</a> • ĐỔI SIZE 7 NGÀY
    </div>
    <header class="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div class="bg-[#8C6B47] text-white">
            <div class="max-w-[1320px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
                <a href="/" class="flex items-center gap-2.5 bg-white rounded-xl px-2.5 py-1.5 text-[#1B050B]">
                    <img src="/assets/logo.webp" alt="Logo Kh_DTS Kids" width="256" height="144" class="h-7 w-auto object-contain bg-[#1B050B] rounded-lg p-0.5">
                    <span class="font-display font-black text-sm">Kh_DTS <span class="text-[#C81144]">Kids 1–6T</span></span>
                </a>
                <div class="flex items-center gap-3 text-xs font-bold">
                    <a href="${escapeHtml(zaloUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-full bg-white text-[#1B050B] font-extrabold">Zalo: ${escapeHtml(hotline)}</a>
                    <a href="/" class="px-4 py-1.5 rounded-full bg-[#1B050B] text-white font-extrabold">Thử Đồ 3D →</a>
                </div>
            </div>
        </div>
        <nav aria-label="Menu chính" class="max-w-[1320px] mx-auto px-4 py-2.5 flex flex-wrap items-center gap-4 text-xs font-bold text-[#1B050B]">
            <a href="/" class="hover:text-[#7A5B3A]">Trang chủ &amp; Thử đồ 3D</a>
            <a href="/tu-do-be" class="hover:text-[#7A5B3A]">Tủ Đồ Bé (1–6T)</a>
            <a href="/do-be-1-2-tuoi" class="hover:text-[#7A5B3A]">1–2 Tuổi</a>
            <a href="/do-be-3-4-tuoi" class="hover:text-[#7A5B3A]">3–4 Tuổi</a>
            <a href="/do-be-5-6-tuoi" class="hover:text-[#7A5B3A]">5–6 Tuổi</a>
            <a href="/cam-nang" class="text-[#8C6B47] font-extrabold">Cẩm Nang Mẹ &amp; Bé</a>
        </nav>
    </header>

    <main class="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div class="text-center max-w-2xl mx-auto space-y-2">
            <span class="text-xs font-extrabold uppercase tracking-widest text-[#7A5B3A]">BLOG CHIA SẺ KINH NGHIỆM</span>
            <h1 class="font-display text-2xl sm:text-3xl font-black text-[#1B050B]">Cẩm Nang Chọn Size &amp; Phối Đồ Cho Bé 1–6 Tuổi</h1>
            <p class="text-sm text-[#595959]">Tổng hợp bảng size chuẩn 73–120, mẹo phối set cotton đi học mầm non, chọn giày tập đi chống trượt và bảo quản trang phục bền đẹp cho bé.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${cardsHtml}
        </div>
    </main>

    <footer class="bg-white border-t-4 border-[#B8966E] py-8 mt-8 text-xs">
        <div class="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-4">
            <div>
                <strong class="text-[#1B050B] text-sm">Kh_DTS Kids Studio</strong>
                <p class="mt-1">Thị trấn Yên Định, huyện Hải Hậu, tỉnh Nam Định • Hotline / Zalo: <strong>${escapeHtml(hotline)}</strong></p>
            </div>
            <div class="flex gap-4 font-bold text-[#7A5B3A]">
                <a href="/" class="hover:underline">Trang chủ</a>
                <a href="/tu-do-be" class="hover:underline">Tủ Đồ Bé</a>
                <a href="/tra-cuu-don" class="hover:underline">Tra Cứu Đơn</a>
            </div>
        </div>
    </footer>
    <script>
      window.addEventListener('load', function () {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-ELBKF19EJC';
        document.body.appendChild(s);
      });
    </script>
</body>
</html>`;
}

function main() {
    const isStampOnly = process.argv.includes('--stamp');
    const data = loadStoreData();
    const products = data.products || [];
    const articles = data.articles || [];
    const settings = data.settings || {};

    if (!isStampOnly) {
        const prodDir = path.join(ROOT, 'san-pham');
        fs.mkdirSync(prodDir, { recursive: true });
        for (const p of products) {
            const outPath = path.join(prodDir, `${p.slug}.html`);
            fs.writeFileSync(outPath, buildProductPageHtml(p, products, settings), 'utf8');
        }
        for (const cat of AGE_CATEGORIES) {
            fs.writeFileSync(path.join(ROOT, `${cat.slug}.html`), buildAgeCategoryPageHtml(cat, products, settings), 'utf8');
        }
        const blogDir = path.join(ROOT, 'cam-nang');
        fs.mkdirSync(blogDir, { recursive: true });
        fs.writeFileSync(path.join(blogDir, 'index.html'), buildBlogIndexHtml(articles, settings), 'utf8');
        let generatedArticles = 0;
        for (const a of articles) {
            if (Number(a.id) >= 5) {
                fs.writeFileSync(path.join(blogDir, `${a.slug}.html`), buildArticlePageHtml(a, settings), 'utf8');
                generatedArticles++;
            }
        }
        updateStaticInternalLinks(products);
        buildLlmsTxt(products, articles, settings);
        const count = buildSitemapXml(products, articles);
        console.log(`Generated ${products.length} product pages, ${AGE_CATEGORIES.length} age pages, ${generatedArticles} new article pages, llms.txt, and sitemap.xml (${count} URLs).`);
    } else {
        stampDistAndSyncInlineCss();
        console.log('Synced inline CSS and stamped dist asset cache-busters.');
    }
}

main();
