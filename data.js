// data.js - Dữ liệu Kh_DTS Kids Fashion Studio (Chuẩn LitiBaby Style + Thử Đồ Trực Tiếp Đa Lớp 1–6 Tuổi)
(function (global) {
    const STORAGE_KEY = 'kh_dts_kids_studio_v9';
    const LEADS_KEY = 'kh_dts_kids_leads_v5';
    const ORDERS_KEY = 'kh_dts_kids_orders_v5';
    const ADMIN_AUTH_KEY = 'kh_dts_admin_pass_hash_v1';
    const DEFAULT_ADMIN_HASH = '8d493b7e061f47c187d56a360341a03283155246f504a062332c20a372a61d90';

    function slugify(text) {
        return String(text || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[đĐ]/g, 'd')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    function makeAgeProduct(id, name, ageGroup, ageLabel, category, gender, fitType, price, originalPrice, tag, sizes, colors, modelInfo, measurements, desc, customSlug) {
        const first = colors[0];
        return {
            id,
            slug: customSlug || slugify(name),
            name,
            ageGroup,
            ageLabel,
            category,
            gender,
            fitType,
            price,
            originalPrice,
            tag,
            image: first.image,
            backImage: first.backImage || '',
            fitUrl: first.fitUrl,
            modelImage: first.modelImage || (gender === 'girl' ? 'assets/products/full-p2-pink.webp' : 'assets/products/full-p1-sky.webp'),
            colors,
            sizes,
            inventory: sizes.reduce((acc, s, i) => { acc[s] = 10 + ((id + i) % 7); return acc; }, {}),
            selectedSize: sizes[0],
            modelInfo,
            measurements,
            desc,
            inStock: true
        };
    }

    const P1_COLORS = [
        { name: "Xanh Biển Nhạt", hex: "#91BDE4", image: "assets/products/p1-front-sky.webp", backImage: "assets/products/p1-back-sky.webp", fitUrl: "assets/products/full-p1-sky.webp", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Kem Vàng Ấm", hex: "#F4E8C9", image: "assets/products/p1-front.webp", backImage: "assets/products/p1-back.webp", fitUrl: "assets/products/full-p1-cream.webp", modelImage: "assets/products/full-p1-cream.webp" },
        { name: "Xanh Mint", hex: "#9ECDAA", image: "assets/products/p1-front-mint.webp", backImage: "assets/products/p1-back-mint.webp", fitUrl: "assets/products/full-p1-mint.webp", modelImage: "assets/products/full-p1-mint.webp" },
        { name: "Cam San Hô", hex: "#E2846C", image: "assets/products/p1-front-coral.webp", backImage: "assets/products/p1-back-coral.webp", fitUrl: "assets/products/full-p1-coral.webp", modelImage: "assets/products/full-p1-coral.webp" }
    ];

    const P2_COLORS = [
        { name: "Hồng Phấn", hex: "#E8B7BE", image: "assets/products/p2-front.webp", backImage: "assets/products/p2-back.webp", fitUrl: "assets/products/full-p2-pink.webp", modelImage: "assets/products/full-p2-pink.webp" },
        { name: "Vàng Bơ", hex: "#F4DE96", image: "assets/products/p2-front-butter.webp", backImage: "assets/products/p2-back-butter.webp", fitUrl: "assets/products/full-p2-butter.webp", modelImage: "assets/products/full-p2-butter.webp" },
        { name: "Tím Oải Hương", hex: "#CCBAE8", image: "assets/products/p2-front-lavender.webp", backImage: "assets/products/p2-back-lavender.webp", fitUrl: "assets/products/full-p2-lavender.webp", modelImage: "assets/products/full-p2-lavender.webp" },
        { name: "Trắng Sữa", hex: "#F2EEE6", image: "assets/products/p2-front-cream.webp", backImage: "assets/products/p2-back-cream.webp", fitUrl: "assets/products/full-p2-cream.webp", modelImage: "assets/products/full-p2-cream.webp" }
    ];

    const P3_COLORS = [
        { name: "Xanh Olive", hex: "#646D53", image: "assets/products/p3-front.webp", backImage: "assets/products/p3-back.webp", fitUrl: "assets/products/full-p3-olive.webp", modelImage: "assets/products/full-p3-olive.webp" },
        { name: "Xanh Navy", hex: "#384C70", image: "assets/products/p3-front-navy.webp", backImage: "assets/products/p3-back-navy.webp", fitUrl: "assets/products/full-p3-navy.webp", modelImage: "assets/products/full-p3-navy.webp" },
        { name: "Xanh Biển", hex: "#5C92C4", image: "assets/products/p3-front-sky.webp", backImage: "assets/products/p3-back-sky.webp", fitUrl: "assets/products/full-p3-sky.webp", modelImage: "assets/products/full-p3-sky.webp" },
        { name: "Đỏ Gạch", hex: "#A64E44", image: "assets/products/p3-front-brick.webp", backImage: "assets/products/p3-back-brick.webp", fitUrl: "assets/products/full-p3-brick.webp", modelImage: "assets/products/full-p3-brick.webp" }
    ];

    const P4_COLORS = [
        { name: "Be Kaki", hex: "#C7B59B", image: "assets/products/p4-front.webp", backImage: "", fitUrl: "", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Xanh Rêu", hex: "#66765C", image: "assets/products/p4-front-olive.webp", backImage: "", fitUrl: "assets/products/worn-shorts-olive.webp", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Xanh Navy", hex: "#3E4E6A", image: "assets/products/p4-front-navy.webp", backImage: "", fitUrl: "assets/products/worn-shorts-navy.webp", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Xám Ghi", hex: "#8E96A2", image: "assets/products/p4-front-slate.webp", backImage: "", fitUrl: "assets/products/worn-shorts-slate.webp", modelImage: "assets/products/full-p1-sky.webp" }
    ];

    const P5_COLORS = [
        { name: "Kem Sữa", hex: "#EDE5D5", image: "assets/products/p5-front.webp", backImage: "", fitUrl: "", modelImage: "assets/products/full-p2-pink.webp" },
        { name: "Hồng Phấn", hex: "#EEBAC6", image: "assets/products/p5-front-pink.webp", backImage: "", fitUrl: "assets/products/worn-skirt-pink.webp", modelImage: "assets/products/full-p2-pink.webp" },
        { name: "Xanh Denim", hex: "#86ACDA", image: "assets/products/p5-front-denim.webp", backImage: "", fitUrl: "assets/products/worn-skirt-denim.webp", modelImage: "assets/products/full-p2-pink.webp" },
        { name: "Vàng Bơ", hex: "#F4E09C", image: "assets/products/p5-front-butter.webp", backImage: "", fitUrl: "assets/products/worn-skirt-butter.webp", modelImage: "assets/products/full-p2-pink.webp" }
    ];

    const P6_COLORS = [
        { name: "Xanh Bơ Sage", hex: "#8E9E8B", image: "assets/products/p6-front.webp", backImage: "assets/products/p6-back.webp", fitUrl: "assets/products/full-p6-sage.webp", modelImage: "assets/products/full-p6-sage.webp" },
        { name: "Cam San Hô", hex: "#DE7E66", image: "assets/products/p6-front-coral.webp", backImage: "assets/products/p6-back-coral.webp", fitUrl: "assets/products/full-p6-coral.webp", modelImage: "assets/products/full-p6-coral.webp" },
        { name: "Xanh Biển Nhạt", hex: "#87B2E0", image: "assets/products/p6-front-sky.webp", backImage: "assets/products/p6-back-sky.webp", fitUrl: "assets/products/full-p6-sky.webp", modelImage: "assets/products/full-p6-sky.webp" },
        { name: "Kem Sữa", hex: "#EEE4D0", image: "assets/products/p6-front-cream.webp", backImage: "assets/products/p6-back-cream.webp", fitUrl: "assets/products/full-p6-cream.webp", modelImage: "assets/products/full-p6-cream.webp" }
    ];

    const P7_COLORS = [
        { name: "Kem Phối Cam", hex: "#E5C4AD", image: "assets/products/p7-front.webp", backImage: "", fitUrl: "", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Xanh Biển Nhạt", hex: "#9BC2E4", image: "assets/products/p7-front-sky.webp", backImage: "", fitUrl: "sky", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Xanh Mint", hex: "#A4D0B4", image: "assets/products/p7-front-mint.webp", backImage: "", fitUrl: "mint", modelImage: "assets/products/full-p1-sky.webp" }
    ];

    const P8_COLORS = [
        { name: "Vàng Mù Tạt", hex: "#D6AE66", image: "assets/products/p8-front.webp", backImage: "", fitUrl: "assets/products/worn-cap-mustard.webp", modelImage: "assets/products/full-p6-sage.webp" },
        { name: "Xanh Navy", hex: "#3A4E72", image: "assets/products/p8-front-navy.webp", backImage: "", fitUrl: "assets/products/worn-cap-navy.webp", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Hồng Pastel", hex: "#E8B2C0", image: "assets/products/p8-front-pink.webp", backImage: "", fitUrl: "assets/products/worn-cap-pink.webp", modelImage: "assets/products/full-p2-pink.webp" }
    ];

    const P9_COLORS = [
        { name: "Cam Đất", hex: "#CC7868", image: "assets/products/p9-front.webp", backImage: "", fitUrl: "coral", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Xanh Mint", hex: "#88BC9E", image: "assets/products/p9-front-mint.webp", backImage: "", fitUrl: "mint", modelImage: "assets/products/full-p1-sky.webp" },
        { name: "Xanh Biển", hex: "#70A2D4", image: "assets/products/p9-front-sky.webp", backImage: "", fitUrl: "sky", modelImage: "assets/products/full-p1-sky.webp" }
    ];

    const defaultData = {
        settings: {
            storeName: "Kh_DTS",
            tagline: "Thời Trang Trẻ Em 1–6 Tuổi | Hải Hậu, Nam Định",
            logoUrl: "assets/logo.webp",
            studioBg: "assets/products/full-p1-sky.webp",
            hotline: "0397.221.170",
            phone: "+84397221170",
            address: "Thị trấn Yên Định, huyện Hải Hậu, tỉnh Nam Định",
            mapUrl: "",
            geo: null,
            openHours: "08:30 – 21:30 (Mở cửa tất cả các ngày trong tuần)",
            topBanner: {
                enabled: true,
                text: "KH_DTS KIDS • THỜI TRANG TRẺ EM 1–6 TUỔI • PHÒNG THỬ ĐỒ TRỰC TIẾP 3D & GIÁ TREO VẬT LÝ • ĐỔI SIZE 7 NGÀY"
            },
            bank: {
                bankId: "MB",
                bankName: "Chưa cập nhật ngân hàng",
                accountNumber: "0000000000",
                accountName: "KH_DTS KIDS STORE"
            },
            shippingFees: { haiau: 15000, nationwide: 25000, freeThreshold: 2 },
            socialLinks: { tiktok: "", shopee: "", facebook: "", zalo: "https://zalo.me/0397221170" },
            hero: {
                badge: "KH_DTS KIDS STUDIO • 1–6 TUỔI",
                titleLine1: "KH_DTS KIDS.",
                titleLine2: "THỬ ĐỒ TRỰC TIẾP LÊN BÉ.",
                description: "Chọn độ tuổi 1–2T, 3–4T, 5–6T và thử trực tiếp từng mẫu quần áo, giày, mũ, balo lên người mẫu bé thật từ đầu đến chân.",
                bgImage: "assets/products/full-p1-sky.webp",
                btnShopText: "XEM TỦ ĐỒ BÉ",
                btnStoreText: "GIÁ TREO 3D"
            },
            promos: [
                {
                    id: 1,
                    tag: "🔥 SĂN SALE KH_DTS",
                    title: "GIẢM ĐẾN 25% + FREESHIP",
                    desc: "Miễn phí vận chuyển toàn quốc từ 2 sản phẩm. Dùng mã HAIHAU2H giao nhanh Hải Hậu.",
                    btnText: "XEM GIÁ TỐT →",
                    action: "filter:all"
                },
                {
                    id: 2,
                    tag: "👦 ĐỒ BÉ TRAI 1–6 TUỔI",
                    title: "ÁO THUN • POLO • SHORT KAKI",
                    desc: "Cotton 100% thấm hút mồ hôi, cạp quần dây rút mềm giúp bé chạy nhảy suốt cả ngày.",
                    btnText: "THỬ ĐỒ BÉ TRAI →",
                    action: "filter:tops"
                },
                {
                    id: 3,
                    tag: "👧 ĐỒ BÉ GÁI 1–6 TUỔI",
                    title: "TAY BỒNG • CHÂN VÁY • BALO",
                    desc: "Tông pastel ngọt ngào kèm quần bảo hộ tiện lợi, phối sẵn phụ kiện mũ & sneaker.",
                    btnText: "THỬ ĐỒ BÉ GÁI →",
                    action: "scrollSize"
                }
            ],
            storeVisual: {
                image: "assets/products/full-p3-olive.webp",
                badge: "SHOWROOM KH_DTS",
                title: "KH_DTS KIDS • YÊN ĐỊNH",
                subtitle: "Không gian thời trang trẻ em 1–6 tuổi tại Hải Hậu, Nam Định"
            }
        },
        categories: [
            { id: "tops", name: "ÁO BÉ (TOPS)", sub: "Áo thun cotton • Áo polo • 109k - 145k" },
            { id: "bottoms", name: "QUẦN & VÁY (BOTTOMS)", sub: "Short kaki • Chân váy xếp ly • 99k - 135k" },
            { id: "outerwear", name: "ÁO KHOÁC (OUTERWEAR)", sub: "Hoodie tai gấu nỉ bông • 189k" },
            { id: "shoes", name: "GIÀY BÉ (SHOES)", sub: "Giày tập đi & Sneaker • 149k - 169k" },
            { id: "accessory", name: "PHỤ KIỆN (ACCESSORIES)", sub: "Mũ lưỡi trai • Balo mini • 79k - 139k" }
        ],
        vouchers: [
            { code: "KIDS10", type: "fixed", value: 10000, minOrder: 150000, desc: "Giảm 10.000đ cho đơn đồ bé từ 150k" },
            { code: "FREESHIP", type: "shipping", value: 25000, minOrder: 200000, desc: "Miễn phí vận chuyển toàn quốc từ 200k" },
            { code: "HAIHAU2H", type: "shipping", value: 15000, minOrder: 0, desc: "Freeship hỏa tốc nội huyện Hải Hậu" }
        ],
        blogCategories: [
            { id: "all", name: "Tất Cả Bài Viết" },
            { id: "mix-match", name: "Phối Đồ Bé Yêu" },
            { id: "tips", name: "Chọn Size & Chăm Sóc" },
            { id: "trends", name: "BST Mới 2026" }
        ],
        articles: [
            {
                id: 1,
                slug: "cach-chon-size-quan-ao-cho-be-1-6-tuoi",
                title: "Cách Chọn Size Quần Áo Cho Bé 1–6 Tuổi Chuẩn Theo Cân Nặng & Độ Tuổi",
                category: "tips",
                categoryLabel: "Chọn Size",
                image: "assets/products/full-p1-sky.webp",
                thumb: "assets/products/p1-front-sky-thumb.webp",
                date: "14/12/2026",
                readTime: "4 phút đọc",
                author: "Kh_DTS Kids Studio",
                excerpt: "Bảng size chuẩn tách riêng 3 giai đoạn: Bé tập đi 1–2T (Size 73–80), Bé mầm non 3–4T (90–100) và Mẫu giáo lớn 5–6T (110–120).",
                content: `
<p class="mb-4"><strong>Cách chọn size quần áo cho bé 1–6 tuổi</strong> chuẩn xác nhất là đối chiếu đồng thời <strong>cân nặng (kg)</strong> và <strong>chiều cao (cm)</strong> của trẻ theo dải Size 73–120. Tại Kh_DTS Kids (Hải Hậu, Nam Định), mỗi độ tuổi được cắt may theo một phom dáng riêng để bé mặc vừa vặn khi tập đi, đi lớp mầm non hay vận động ngoài trời.</p>
<h2 id="nguyen-tac-chon-size-1-6-tuoi" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">1. Bé 1–6 tuổi mặc size quần áo nào là chuẩn?</h2>
<p class="mb-4">Quần áo trẻ em từ 1 đến 6 tuổi được chia thành 3 nhóm kích cỡ tiêu chuẩn: Size 73–80 dành cho bé tập đi 1–2 tuổi (7,5–11,5kg), Size 90–100 cho bé mầm non 3–4 tuổi (11–17kg) và Size 110–120 cho bé mẫu giáo lớn 5–6 tuổi (17–24kg). Nếu bé có vòng bụng tròn hoặc ở ngưỡng giao size, ba mẹ nên ưu tiên tăng thêm 1 size.</p>
<h2 id="bang-size-quan-ao-tre-em-73-120" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">2. Bảng size quần áo trẻ em 1–6 tuổi (Size 73–120) chi tiết</h2>
<div class="overflow-x-auto mb-4">
  <table class="w-full text-xs border border-gray-200 rounded-xl overflow-hidden">
    <thead class="bg-[#F7F0E6] text-[#1B050B] font-extrabold">
      <tr><th class="p-2.5 text-left">Size</th><th class="p-2.5 text-left">Độ tuổi</th><th class="p-2.5 text-left">Chiều cao</th><th class="p-2.5 text-left">Cân nặng</th><th class="p-2.5 text-left">Sản phẩm gợi ý</th></tr>
    </thead>
    <tbody class="divide-y divide-gray-100">
      <tr><td class="p-2.5 font-bold">73 – 80</td><td class="p-2.5">1–2 Tuổi</td><td class="p-2.5">73–85 cm</td><td class="p-2.5">7,5–11,5 kg</td><td class="p-2.5"><a href="/san-pham/ao-thun-cotton-mem-sunny-bear-baby-1-2t" class="text-[#8C6B47] font-bold underline">Áo Sunny Bear Baby</a>, <a href="/san-pham/quan-short-chun-sieu-mem-tiny-play-1-2t" class="text-[#8C6B47] font-bold underline">Short Tiny Play</a></td></tr>
      <tr class="bg-[#FAFAFA]"><td class="p-2.5 font-bold">90 – 100</td><td class="p-2.5">3–4 Tuổi</td><td class="p-2.5">86–105 cm</td><td class="p-2.5">11–17 kg</td><td class="p-2.5"><a href="/san-pham/ao-thun-cotton-be-trai-sunny-bear-26-3-4t" class="text-[#8C6B47] font-bold underline">Áo Sunny Bear 26</a>, <a href="/san-pham/chan-vay-xep-ly-be-gai-little-star-3-4t" class="text-[#8C6B47] font-bold underline">Chân Váy Little Star</a></td></tr>
      <tr><td class="p-2.5 font-bold">110 – 120</td><td class="p-2.5">5–6 Tuổi</td><td class="p-2.5">106–125 cm</td><td class="p-2.5">17–24 kg</td><td class="p-2.5"><a href="/san-pham/ao-polo-be-trai-junior-club-26-5-6t" class="text-[#8C6B47] font-bold underline">Polo Junior Club 26</a>, <a href="/san-pham/hoodie-ni-bong-tai-gau-bear-hug-5-6t" class="text-[#8C6B47] font-bold underline">Hoodie Bear Hug</a></td></tr>
    </tbody>
  </table>
</div>
<h2 id="quy-trinh-do-size-tai-nha" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">3. Quy trình 3 bước đo số đo cho bé tại nhà</h2>
<ol class="list-decimal pl-5 space-y-1.5 mb-4">
  <li><strong>Bước 1 — Đo chiều cao đứng:</strong> Cho bé đứng thẳng sát tường, đo từ gót chân đến đỉnh đầu (hoặc đo nằm với bé 12–18 tháng).</li>
  <li><strong>Bước 2 — Cân nặng buổi sáng:</strong> Ghi nhận cân nặng khi bé mặc đồ mỏng, không tính áo khoác dày.</li>
  <li><strong>Bước 3 — Kiểm tra nhanh bằng công cụ:</strong> Nhập số đo vào <a href="/#size-guide" onclick="scrollToSection('size-guide'); return false;" class="text-[#C81144] font-bold underline">Máy tính Size Kh_DTS Kids</a> để hệ thống đề xuất size chính xác kèm sản phẩm phù hợp và đổi size miễn phí trong 7 ngày.</li>
</ol>
<p class="text-xs text-[#595959]">Tham khảo thêm tiêu chuẩn an toàn trang phục trẻ nhỏ từ <a href="https://www.healthychildren.org/" target="_blank" rel="noopener noreferrer" class="underline text-[#7A5B3A]">Học viện Nhi khoa Hoa Kỳ (HealthyChildren.org)</a> để chọn quần áo thoáng khí, không chi tiết rườm rà gây vướng cho bé.</p>
                `,
                relatedProductIds: [101, 1, 3, 6]
            },
            {
                id: 2,
                slug: "phoi-do-cotton-di-hoc-cho-be-trai-be-gai",
                title: "Gợi Ý Phối Set Áo, Quần, Giày & Balo Cho Bé Trai & Bé Gái 1–6 Tuổi",
                category: "mix-match",
                categoryLabel: "Phối Đồ",
                image: "assets/products/full-p2-pink.webp",
                thumb: "assets/products/p2-front-thumb.webp",
                date: "13/12/2026",
                readTime: "4 phút đọc",
                author: "Kh_DTS Kids Studio",
                excerpt: "Thử trực tiếp combo áo cotton, chân váy xếp ly, giày sneaker quai dán và balo mini ngay trên phòng thử đồ 3D.",
                content: `
<p class="mb-4"><strong>Phối đồ cotton đi học cho bé 1–6 tuổi</strong> cần cân bằng giữa sự thoải mái vận động suốt 8 tiếng ở lớp và tính thẩm mỹ gọn gàng. Tại Kh_DTS Kids, ba mẹ có thể ghép thử trực tiếp áo, quần short, chân váy, giày và balo lên người mẫu bé trên Phòng Thử Đồ 3D trước khi đặt mua.</p>
<h2 id="nguyen-tac-phoi-do-mam-non" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">1. Phối đồ đi học mầm non cần ưu tiên tiêu chí nào?</h2>
<p class="mb-4">Trang phục đi học mầm non cho bé 1–6 tuổi nên ưu tiên chất liệu cotton 100% thấm hút mồ hôi, cạp quần chun dây rút dễ kéo khi đi vệ sinh và giày hai quai dán để bé tự mang. Chân váy bé gái nên có sẵn quần bảo hộ cotton bên trong giúp bé chạy nhảy tự tin.</p>
<h2 id="combo-phoi-do-theo-do-tuoi" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">2. 3 Combo phối đồ chuẩn form theo từng độ tuổi</h2>
<ul class="list-disc pl-5 space-y-2 mb-4">
  <li><strong>Bé Tập Đi (1–2 Tuổi):</strong> Kết hợp <a href="/san-pham/ao-thun-cotton-mem-sunny-bear-baby-1-2t" class="text-[#8C6B47] font-bold underline">Áo Thun Sunny Bear Baby</a> + <a href="/san-pham/quan-short-chun-sieu-mem-tiny-play-1-2t" class="text-[#8C6B47] font-bold underline">Quần Short Chun Đũng Rộng</a> + <a href="/san-pham/giay-tap-di-de-mem-first-step-baby-1-2t" class="text-[#8C6B47] font-bold underline">Giày Tập Đi First Step</a> (tổng chỉ từ 357.000đ, được Freeship toàn quốc từ 2 món).</li>
  <li><strong>Bé Gái Mầm Non (3–4 Tuổi):</strong> Phối <a href="/san-pham/ao-thun-be-gai-daisy-pastel-3-4t" class="text-[#8C6B47] font-bold underline">Áo Tay Bồng Daisy Pastel</a> + <a href="/san-pham/chan-vay-xep-ly-be-gai-little-star-3-4t" class="text-[#8C6B47] font-bold underline">Chân Váy Xếp Ly Little Star</a> + <a href="/san-pham/balo-mini-mam-non-pocket-bear-3-4t" class="text-[#8C6B47] font-bold underline">Balo Mini Pocket Bear 220g</a> đựng vừa 2 bộ đồ thay và bình sữa.</li>
  <li><strong>Bé Trai Mẫu Giáo Lớn (5–6 Tuổi):</strong> Mix <a href="/san-pham/ao-polo-be-trai-junior-club-26-5-6t" class="text-[#8C6B47] font-bold underline">Áo Polo Junior Club 26</a> + <a href="/san-pham/quan-short-kaki-day-rut-active-play-3-4t" class="text-[#8C6B47] font-bold underline">Short Kaki Dây Rút</a> + <a href="/san-pham/giay-sneaker-the-thao-explorer-run-5-6t" class="text-[#8C6B47] font-bold underline">Sneaker Explorer Run</a> và <a href="/san-pham/mu-luoi-trai-gau-explorer-cap-5-6t" class="text-[#8C6B47] font-bold underline">Mũ Lưỡi Trai Gấu</a> khi đi dã ngoại.</li>
</ul>
<h2 id="thu-do-3d-khdts" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">3. Cách thử đồ 3D trực tiếp tại Kh_DTS Kids</h2>
<p class="mb-4">Ba mẹ vào <a href="/" class="text-[#C81144] font-bold underline">Phòng Thử Đồ 3D Trang Chủ</a>, chọn độ tuổi 1–2T, 3–4T hoặc 5–6T, bấm đổi màu quần/váy/giày/balo để xem tổng thể màu sắc hài hòa trước khi thêm vào giỏ hàng.</p>
                `,
                relatedProductIds: [2, 4, 5, 9]
            },
            {
                id: 3,
                slug: "chon-giay-tap-di-va-sneaker-cho-be",
                title: "Bí Quyết Chọn Giày Quai Dán Siêu Nhẹ Chống Trượt Cho Bé Tập Đi & Mầm Non",
                category: "tips",
                categoryLabel: "Giày & Phụ Kiện",
                image: "assets/products/p7-front.webp",
                thumb: "assets/products/p7-front-thumb.webp",
                date: "12/12/2026",
                readTime: "3 phút đọc",
                author: "Kh_DTS Kids Studio",
                excerpt: "Đo chiều dài bàn chân cộng thêm 0.8cm để chọn chuẩn size giày 19–22 (1–2T) hay 25–28 (5–6T) giúp bé chạy nhảy thoải mái.",
                content: `
<p class="mb-4"><strong>Chọn giày tập đi và sneaker cho bé 1–6 tuổi</strong> đúng kích cỡ giúp bảo vệ cấu trúc vòm bàn chân đang phát triển và hạn chế vấp ngã. Công thức vàng cho ba mẹ là đo chiều dài lòng bàn chân bé vào buổi chiều tối rồi cộng thêm <strong>0,8 cm đến 1,0 cm</strong> để chọn size giày phù hợp.</p>
<h2 id="tieu-chuan-giay-tap-di-an-toan" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">1. Giày tập đi cho bé 1–2 tuổi cần đáp ứng tiêu chuẩn gì?</h2>
<p class="mb-4">Giày tập đi chuẩn cho bé 1–2 tuổi phải có trọng lượng siêu nhẹ (khoảng 95g/chiếc như dòng First Step Baby), đế cao su dẻo uốn cong tự nhiên theo phần mũi chân, gót định hình vừa phải và 2 quai dán mở rộng để không ép mu bàn chân mũm mĩm của bé.</p>
<h2 id="bang-quy-doi-size-giay-tre-em" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">2. Bảng quy đổi chiều dài chân sang size giày bé 1–6 tuổi</h2>
<div class="overflow-x-auto mb-4">
  <table class="w-full text-xs border border-gray-200 rounded-xl overflow-hidden">
    <thead class="bg-[#F7F0E6] text-[#1B050B] font-extrabold">
      <tr><th class="p-2.5 text-left">Size giày</th><th class="p-2.5 text-left">Lòng giày (cm)</th><th class="p-2.5 text-left">Độ tuổi &amp; Cân nặng</th><th class="p-2.5 text-left">Dòng giày Kh_DTS</th></tr>
    </thead>
    <tbody class="divide-y divide-gray-100">
      <tr><td class="p-2.5 font-bold">19 – 20</td><td class="p-2.5">11,5 – 12,2 cm</td><td class="p-2.5">12–16 tháng (8–10kg)</td><td class="p-2.5"><a href="/san-pham/giay-tap-di-de-mem-first-step-baby-1-2t" class="text-[#8C6B47] font-bold underline">Giày Tập Đi First Step Baby</a></td></tr>
      <tr class="bg-[#FAFAFA]"><td class="p-2.5 font-bold">21 – 22</td><td class="p-2.5">12,8 – 13,5 cm</td><td class="p-2.5">16–24 tháng (10–12kg)</td><td class="p-2.5"><a href="/san-pham/giay-tap-di-de-mem-first-step-baby-1-2t" class="text-[#8C6B47] font-bold underline">Giày Tập Đi First Step Baby</a></td></tr>
      <tr><td class="p-2.5 font-bold">25 – 26</td><td class="p-2.5">15,2 – 15,8 cm</td><td class="p-2.5">4,5–5 tuổi (16–19kg)</td><td class="p-2.5"><a href="/san-pham/giay-sneaker-the-thao-explorer-run-5-6t" class="text-[#8C6B47] font-bold underline">Sneaker Explorer Run</a></td></tr>
      <tr class="bg-[#FAFAFA]"><td class="p-2.5 font-bold">27 – 28</td><td class="p-2.5">16,4 – 17,0 cm</td><td class="p-2.5">5–6 tuổi (19–24kg)</td><td class="p-2.5"><a href="/san-pham/giay-sneaker-the-thao-explorer-run-5-6t" class="text-[#8C6B47] font-bold underline">Sneaker Explorer Run</a></td></tr>
    </tbody>
  </table>
</div>
<h2 id="loi-khuyen-khi-mua-giay-online" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">3. Lưu ý kiểm tra độ vừa giày khi nhận hàng</h2>
<p class="mb-4">Khi nhận hàng từ Kh_DTS Kids (ship nhanh 2H Hải Hậu hoặc toàn quốc), ba mẹ cho bé xỏ thử vào chân cùng tất mỏng và kiểm tra khe hở gót chân vừa 1 ngón tay út. Nếu chật hoặc rộng, shop hỗ trợ đổi size miễn phí trong vòng 7 ngày.</p>
                `,
                relatedProductIds: [104, 7, 8]
            },
            {
                id: 4,
                slug: "bao-quan-do-cotton-va-hoodie-ni-bong",
                title: "Mẹo Giặt Ủi Áo Cotton Hữu Cơ & Hoodie Nỉ Bông Tai Gấu Không Xù Lông",
                category: "trends",
                categoryLabel: "Chăm Sóc",
                image: "assets/products/p6-front.webp",
                thumb: "assets/products/p6-front-thumb.webp",
                date: "11/12/2026",
                readTime: "3 phút đọc",
                author: "Kh_DTS Kids Studio",
                excerpt: "Lộn trái áo khi giặt máy ở chế độ nhẹ giúp giữ bền hình thêu gấu và bề mặt nỉ lông mềm mịn cho làn da bé.",
                content: `
<p class="mb-4"><strong>Cách giặt quần áo cotton trẻ em và áo hoodie nỉ bông</strong> đúng kỹ thuật giúp sợi vải giữ nguyên độ mềm mịn, không co rút phom và bảo vệ làn da nhạy cảm của bé 1–6 tuổi. Chỉ cần 4 thói quen đơn giản khi giặt và phơi, đồ của bé luôn bền đẹp như mới suốt cả năm học.</p>
<h2 id="vi-sao-nen-chon-cotton-cho-be" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">1. Vì sao sợi cotton tự nhiên an toàn cho làn da trẻ em?</h2>
<p class="mb-4">Sợi <a href="https://en.wikipedia.org/wiki/Cotton" target="_blank" rel="noopener noreferrer" class="underline text-[#7A5B3A]">cotton tự nhiên (bông)</a> có cấu trúc rỗng thoáng khí, thấm hút mồ hôi nhanh và ít tích điện hơn sợi tổng hợp. Nhờ đó, áo thun cotton interlock và pique giúp bé 1–6 tuổi giảm nguy cơ rôm sảy khi vận động nhiều.</p>
<h2 id="4-buoc-giat-do-cotton-va-ni-bong" class="font-display text-lg font-extrabold text-[#1B050B] mt-5 mb-2">2. 4 Bước giặt áo cotton và hoodie nỉ bông không xù lông</h2>
<ol class="list-decimal pl-5 space-y-1.5 mb-4">
  <li><strong>Lộn trái trang phục trước khi giặt:</strong> Bảo vệ hình thêu gấu SUNNY 26, họa tiết hoa cúc trên <a href="/san-pham/ao-thun-be-gai-daisy-pastel-3-4t" class="text-[#8C6B47] font-bold underline">Áo Daisy Pastel</a> và phần mũ tai gấu 3D của <a href="/san-pham/hoodie-ni-bong-tai-gau-bear-hug-5-6t" class="text-[#8C6B47] font-bold underline">Hoodie Bear Hug</a>.</li>
  <li><strong>Giặt nước mát dưới 30°C với túi giặt:</strong> Tránh giặt nước nóng khiến cotton tự nhiên co rút và làm chai sợi nỉ lông.</li>
  <li><strong>Dùng nước giặt dịu nhẹ cho trẻ nhỏ:</strong> Hạn chế chất tẩy mạnh chứa clo; ưu tiên nước giặt trung tính không hương liệu nồng.</li>
  <li><strong>Phơi râm thoáng gió, tránh nắng gắt trực tiếp:</strong> Giữ màu pastel (hồng phấn, xanh mint, vàng bơ) bền lâu nhiều tháng.</li>
</ol>
<p class="mb-4">Xem toàn bộ các mẫu áo cotton và hoodie tai gấu đang có sẵn tại <a href="/tu-do-be" class="text-[#C81144] font-bold underline">Tủ Đồ Bé Kh_DTS Kids</a>.</p>
                `,
                relatedProductIds: [6, 101, 2]
            }
        ],
        products: [
            // === NHÓM 1–2 TUỔI (BÉ TẬP ĐI • SIZE 73–80 • 8–11KG) ===
            makeAgeProduct(
                101, "Áo Thun Cotton Mềm 'Sunny Bear Baby' (1–2T)", "1-2", "1–2 Tuổi", "tops", "boy", "top",
                109000, 145000, "BÉ TẬP ĐI 1–2T", ["73", "80"], P1_COLORS,
                "Bé Tập Đi 1–2 Tuổi (8–11kg • 73–82cm) mặc êm ái",
                { form: "Cotton sợi mảnh mềm mịn co giãn 2 chiều", table: [{ size: "73", length: "32cm", chest: "52cm", weight: "7.5–9.5kg" }, { size: "80", length: "35cm", chest: "56cm", weight: "9.5–11.5kg" }] },
                "Phiên bản riêng cho bé tập đi 1–2 tuổi với đường may lộn êm cổ, không cọ rát da bé."
            ),
            makeAgeProduct(
                102, "Áo Thun Tay Bồng Mềm 'Baby Daisy' (1–2T)", "1-2", "1–2 Tuổi", "tops", "girl", "top",
                115000, 149000, "BÉ TẬP ĐI 1–2T", ["73", "80"], P2_COLORS,
                "Bé Gái 1–2 Tuổi (8–11kg) mặc xinh xắn thoáng mát",
                { form: "Thun interlock nhẹ thoáng thấm hút tốt", table: [{ size: "73", length: "31cm", chest: "50cm", weight: "7.5–9.5kg" }, { size: "80", length: "34cm", chest: "54cm", weight: "9.5–11.5kg" }] },
                "Thiết kế tay bồng mềm nhẹ dành riêng cho bé gái 1–2 tuổi dễ dàng vận động bò, đứng, tập đi."
            ),
            makeAgeProduct(
                103, "Quần Short Chun Siêu Mềm 'Tiny Play' (1–2T)", "1-2", "1–2 Tuổi", "bottoms", "boy", "bottom",
                99000, 135000, "ÊM BỤNG 1–2T", ["73", "80"], P4_COLORS,
                "Cạp chun mềm vừa vặn mặc bỉm cho bé 1–2 tuổi",
                { form: "Đũng rộng mặc bỉm thoải mái, kaki wash siêu mềm", table: [{ size: "73", length: "22cm", chest: "40cm", weight: "7.5–9.5kg" }, { size: "80", length: "24cm", chest: "42cm", weight: "9.5–11.5kg" }] },
                "Thiết kế riêng cho bé 1–2 tuổi đang mặc bỉm với phần mông rộng và cạp chun êm không hằn bụng."
            ),
            makeAgeProduct(
                104, "Giày Tập Đi Đế Mềm 'First Step Baby' (1–2T)", "1-2", "1–2 Tuổi", "shoes", "unisex", "shoes",
                149000, 195000, "TẬP ĐI 1–2T", ["19", "20", "21", "22"], P7_COLORS,
                "Đế cao su dẻo uốn cong hỗ trợ những bước đi đầu đời",
                { form: "Đế chống trượt siêu nhẹ chỉ 95g/chiếc", table: [{ size: "19–20", length: "11.5–12.2cm", chest: "12–16 tháng", weight: "8–10kg" }, { size: "21–22", length: "12.8–13.5cm", chest: "16–24 tháng", weight: "10–12kg" }] },
                "Dòng giày chuyên biệt cho bé 1–2 tuổi với mũi bo chống vấp và 2 quai dán mở rộng dễ xỏ."
            ),

            // === NHÓM 3–4 TUỔI (BÉ MẦM NON • SIZE 90–100 • 11–17KG) ===
            makeAgeProduct(
                1, "Áo Thun Cotton Bé Trai 'Sunny Bear 26' (3–4T)", "3-4", "3–4 Tuổi", "tops", "boy", "top",
                119000, 155000, "BEST SELLER 3–4T", ["90", "100"], P1_COLORS,
                "Bé Mầm Non 3–4 Tuổi (11–17kg) mặc đi học & đi chơi",
                { form: "Cotton 100% hữu cơ form chuẩn thoáng khí", table: [{ size: "90", length: "38cm", chest: "60cm", weight: "11–14kg" }, { size: "100", length: "41cm", chest: "64cm", weight: "14–17kg" }] },
                "Mẫu áo bán chạy nhất cho bé trai mầm non 3–4 tuổi, thêu gấu SUNNY 26 sắc nét và số 26 sau lưng."
            ),
            makeAgeProduct(
                2, "Áo Thun Bé Gái 'Daisy Pastel' (3–4T)", "3-4", "3–4 Tuổi", "tops", "girl", "top",
                129000, 169000, "MẦM NON 3–4T", ["90", "100"], P2_COLORS,
                "Bé Gái 3–4 Tuổi (11–16kg) mặc phối chân váy cực xinh",
                { form: "Cotton interlock mềm mịn tay bồng nhẹ", table: [{ size: "90", length: "37cm", chest: "58cm", weight: "11–14kg" }, { size: "100", length: "40cm", chest: "62cm", weight: "14–17kg" }] },
                "Áo bé gái 3–4 tuổi thêu hoa cúc nổi bật với 4 sắc màu pastel ngọt ngào, dễ phối cùng chân váy xếp ly."
            ),
            makeAgeProduct(
                4, "Quần Short Kaki Dây Rút 'Active Play' (3–4T)", "3-4", "3–4 Tuổi", "bottoms", "boy", "bottom",
                109000, 145000, "SIÊU BỀN 3–4T", ["90", "100"], P4_COLORS,
                "Bé Trai 3–4 Tuổi mặc ngang gối chạy nhảy năng động",
                { form: "Kaki twill wash mềm có túi chéo & dây rút thật", table: [{ size: "90", length: "27cm", chest: "44cm", weight: "11–14kg" }, { size: "100", length: "29cm", chest: "46cm", weight: "14–17kg" }] },
                "Quần short dành riêng cho bé mầm non 3–4 tuổi tập tự mặc, cạp chun co giãn tốt kèm 2 túi sâu đựng đồ."
            ),
            makeAgeProduct(
                5, "Chân Váy Xếp Ly Bé Gái 'Little Star' (3–4T)", "3-4", "3–4 Tuổi", "bottoms", "girl", "bottom",
                135000, 175000, "HOT TREND 3–4T", ["90", "100"], P5_COLORS,
                "Bé Gái 3–4 Tuổi mặc có sẵn quần bảo hộ bên trong",
                { form: "Xếp ly đều mềm mại kèm quần lót cotton", table: [{ size: "90", length: "25cm", chest: "42cm", weight: "11–14kg" }, { size: "100", length: "27cm", chest: "44cm", weight: "14–17kg" }] },
                "Chân váy xếp ly thiết kế cho bé gái 3–4 tuổi có quần bảo hộ bên trong, giúp bé vui chơi ở lớp an toàn."
            ),
            makeAgeProduct(
                9, "Balo Mini Mầm Non 'Pocket Bear' (3–4T)", "3-4", "3–4 Tuổi", "accessory", "unisex", "bag",
                139000, 179000, "ĐI LỚP 3–4T", ["25x20cm (3–4T)"], P9_COLORS,
                "Vừa khít 2 bộ đồ thay, bình nước và sữa đi nhà trẻ",
                { form: "Canvas trượt nước nhẹ chỉ 220g, quai đeo lót xốp", table: [{ size: "Mầm Non", length: "25cm", chest: "20x9cm", weight: "Siêu nhẹ 220g" }] },
                "Balo kích thước chuẩn lưng bé mầm non 3–4 tuổi, ngăn khóa kéo trơn nhẹ giúp bé tự cất đồ đi học."
            ),

            // === NHÓM 5–6 TUỔI (MẪU GIÁO LỚN • SIZE 110–120 • 17–24KG) ===
            makeAgeProduct(
                3, "Áo Polo Bé Trai 'Junior Club 26' (5–6T)", "5-6", "5–6 Tuổi", "tops", "boy", "top",
                145000, 185000, "MẪU GIÁO LỚN", ["110", "120"], P3_COLORS,
                "Bé Trai 5–6 Tuổi (17–24kg) mặc chuẩn dáng chững chạc",
                { form: "Cá sấu pique cotton đứng form cổ dệt sang trọng", table: [{ size: "110", length: "45cm", chest: "68cm", weight: "17–20kg" }, { size: "120", length: "48cm", chest: "72cm", weight: "20–24kg" }] },
                "Thiết kế áo polo cổ bẻ thanh lịch cho bé 5–6 tuổi dự tiệc, chụp kỷ yếu mẫu giáo hoặc đi chơi cuối tuần."
            ),
            makeAgeProduct(
                6, "Hoodie Nỉ Bông Tai Gấu 'Bear Hug' (5–6T)", "5-6", "5–6 Tuổi", "outerwear", "unisex", "outerwear",
                189000, 239000, "GIỮ ẤM 5–6T", ["110", "120"], P6_COLORS,
                "Bé Trai & Gái 5–6 Tuổi giữ ấm đi học sáng sớm",
                { form: "Nỉ lông mềm mịn mũ tai gấu 3D có túi kangaroo", table: [{ size: "110", length: "45cm", chest: "72cm", weight: "17–20kg" }, { size: "120", length: "48cm", chest: "76cm", weight: "20–24kg" }] },
                "Áo khoác hoodie nỉ ấm áp cho bé 5–6 tuổi, cổ tay bo gân chắn gió và 4 gam màu phối đẹp cả bé trai lẫn bé gái."
            ),
            makeAgeProduct(
                7, "Giày Sneaker Thể Thao 'Explorer Run' (5–6T)", "5-6", "5–6 Tuổi", "shoes", "unisex", "shoes",
                169000, 219000, "VẬN ĐỘNG 5–6T", ["25", "26", "27", "28"], P7_COLORS,
                "Đế êm giảm chấn cho bé 5–6 tuổi chạy nhảy sân trường",
                { form: "Form thể thao 2 quai dán chắc cổ chân, đế rãnh bám sàn", table: [{ size: "25–26", length: "15.2–15.8cm", chest: "4.5–5 tuổi", weight: "16–19kg" }, { size: "27–28", length: "16.4–17.0cm", chest: "5–6 tuổi", weight: "19–24kg" }] },
                "Giày sneaker cỡ lớn dành cho bé 5–6 tuổi vận động ngoài trời, thoáng chân và cực bền."
            ),
            makeAgeProduct(
                8, "Mũ Lưỡi Trai Gấu 'Explorer Cap' (5–6T)", "5-6", "5–6 Tuổi", "accessory", "unisex", "hat",
                79000, 109000, "DÃ NGOẠI 5–6T", ["L (50–54cm)"], P8_COLORS,
                "Vòng đầu chuẩn bé 5–6 tuổi đi dã ngoại & thể thao",
                { form: "Kaki cotton thoáng khí khóa dán chỉnh vòng đầu", table: [{ size: "L (5–6T)", length: "50–54cm", chest: "Vành che nắng 6.5cm", weight: "65g" }] },
                "Mũ lưỡi trai phối thêu gấu nổi bật bảo vệ mắt và đầu bé 5–6 tuổi khi tham gia hoạt động ngoài trời."
            )
        ]
    };

    async function hashPassword(plain) {
        const text = String(plain || '');
        if (global.crypto && global.crypto.subtle) {
            const buf = new TextEncoder().encode(text);
            const digest = await global.crypto.subtle.digest('SHA-256', buf);
            return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        let h = 2166136261;
        for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24); }
        return 'fnv_' + (h >>> 0).toString(16);
    }

    function normalizeLocalAsset(url) {
        if (typeof url !== 'string' || !url.startsWith('assets/')) return url;
        return url.replace(/\.(png|jpe?g)$/i, '.webp');
    }

    function migrateStoreAssets(data) {
        if (!data || typeof data !== 'object') return data;
        if (data.settings) {
            data.settings.logoUrl = normalizeLocalAsset(data.settings.logoUrl);
            data.settings.studioBg = normalizeLocalAsset(data.settings.studioBg);
            if (!data.settings.hotline || data.settings.hotline === 'Chưa cập nhật (Vào Admin)' || data.settings.hotline === 'Tư vấn Zalo 24/7') data.settings.hotline = '0397.221.170';
            if (!data.settings.socialLinks) data.settings.socialLinks = { tiktok: '', shopee: '', facebook: '', zalo: 'https://zalo.me/0397221170' };
            else if (!data.settings.socialLinks.zalo) data.settings.socialLinks.zalo = 'https://zalo.me/0397221170';
            if (data.settings.hero) data.settings.hero.bgImage = normalizeLocalAsset(data.settings.hero.bgImage);
            if (data.settings.storeVisual) data.settings.storeVisual.image = normalizeLocalAsset(data.settings.storeVisual.image);
        }
        if (Array.isArray(data.products)) {
            data.products.forEach(p => {
                if (!p.slug && p.name) p.slug = slugify(p.name);
                p.image = normalizeLocalAsset(p.image);
                p.backImage = normalizeLocalAsset(p.backImage);
                p.fitUrl = normalizeLocalAsset(p.fitUrl);
                p.modelImage = normalizeLocalAsset(p.modelImage);
                if (Array.isArray(p.colors)) {
                    p.colors.forEach(c => {
                        c.image = normalizeLocalAsset(c.image);
                        c.backImage = normalizeLocalAsset(c.backImage);
                        c.fitUrl = normalizeLocalAsset(c.fitUrl);
                        c.modelImage = normalizeLocalAsset(c.modelImage);
                    });
                }
            });
        }
        if (Array.isArray(data.articles)) {
            data.articles.forEach(a => {
                a.image = normalizeLocalAsset(a.image);
                const defArt = defaultData.articles.find(d => d.id === a.id);
                if (defArt) {
                    a.slug = defArt.slug;
                    if (!a.thumb && defArt.thumb) a.thumb = defArt.thumb;
                    if (!a.content || a.content.length < 300) {
                        a.content = defArt.content;
                        a.date = defArt.date;
                        a.readTime = defArt.readTime;
                    }
                }
            });
        }
        return data;
    }

    let _storeCache = null;
    if (global.addEventListener) {
        global.addEventListener('storage', (e) => {
            if (e.key === STORAGE_KEY) _storeCache = null;
        });
    }

    const StoreService = {
        STORAGE_KEY,

        loadData() {
            if (_storeCache) return _storeCache;
            try {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored) {
                    const parsed = JSON.parse(stored);
                    _storeCache = migrateStoreAssets({
                        settings: { ...defaultData.settings, ...(parsed.settings || {}) },
                        categories: parsed.categories || defaultData.categories,
                        vouchers: parsed.vouchers || defaultData.vouchers,
                        products: parsed.products || defaultData.products,
                        blogCategories: parsed.blogCategories || defaultData.blogCategories,
                        articles: parsed.articles || defaultData.articles
                    });
                    return _storeCache;
                }
            } catch (e) {}
            const fresh = JSON.parse(JSON.stringify(defaultData));
            this.saveData(fresh);
            return _storeCache;
        },

        saveData(data) {
            _storeCache = migrateStoreAssets(data);
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(_storeCache)); return true; } catch (e) { return false; }
        },

        updateSettings(newSettings) {
            const data = this.loadData();
            data.settings = { ...data.settings, ...newSettings };
            this.saveData(data);
            return data.settings;
        },

        slugify,
        getProducts() { return this.loadData().products; },
        getProductById(id) { return this.getProducts().find(p => p.id === Number(id)) || null; },
        getProductBySlug(slug) { return this.getProducts().find(p => (p.slug || slugify(p.name)) === slug) || null; },
        getProductByIdOrSlug(idOrSlug) {
            if (!idOrSlug) return null;
            const s = String(idOrSlug).trim();
            if (/^\d+$/.test(s)) return this.getProductById(Number(s));
            return this.getProductBySlug(s);
        },
        getProductUrl(product) {
            if (!product) return '/tu-do-be';
            return `/san-pham/${product.slug || slugify(product.name)}`;
        },
        getArticleUrl(article) {
            if (!article) return '/cam-nang';
            return `/cam-nang/${article.slug || slugify(article.title) || article.id}`;
        },

        getProductImage(product, colorIdx = 0) {
            if (!product) return 'assets/products/p1-front-sky.webp';
            if (product.colors && product.colors[colorIdx] && product.colors[colorIdx].image) return normalizeLocalAsset(product.colors[colorIdx].image);
            return normalizeLocalAsset(product.image) || 'assets/products/p1-front-sky.webp';
        },

        getProductThumb(product, colorIdx = 0) {
            const src = this.getProductImage(product, colorIdx);
            if (/^assets\/products\/p\d+-[^/]+\.webp$/i.test(src)) {
                return src.replace(/\.webp$/i, '-thumb.webp');
            }
            return src;
        },

        getProductBackImage(product, colorIdx = 0) {
            if (!product) return '';
            if (product.colors && product.colors[colorIdx] && product.colors[colorIdx].backImage !== undefined) return normalizeLocalAsset(product.colors[colorIdx].backImage);
            return normalizeLocalAsset(product.backImage) || '';
        },

        getProductFitImage(product, colorIdx = 0) {
            if (!product) return '';
            if (product.colors && product.colors[colorIdx] && product.colors[colorIdx].fitUrl) return normalizeLocalAsset(product.colors[colorIdx].fitUrl);
            return normalizeLocalAsset(product.fitUrl) || this.getProductImage(product, colorIdx);
        },

        getProductModelImage(product, colorIdx = 0) {
            if (!product) return 'assets/products/full-p1-sky.webp';
            if (product.colors && product.colors[colorIdx] && product.colors[colorIdx].modelImage) return normalizeLocalAsset(product.colors[colorIdx].modelImage);
            return normalizeLocalAsset(product.modelImage) || (product.gender === 'girl' ? 'assets/products/full-p2-pink.webp' : 'assets/products/full-p1-sky.webp');
        },

        addProduct(product) {
            const data = this.loadData();
            const newId = data.products.length > 0 ? Math.max(...data.products.map(p => p.id)) + 1 : 1;
            const inventory = product.inventory || {};
            if (product.sizes) product.sizes.forEach(s => { if (inventory[s] === undefined) inventory[s] = 10; });

            const newProduct = {
                id: newId,
                slug: product.slug || slugify(product.name),
                inStock: true,
                gender: product.gender || 'unisex',
                ageGroup: product.ageGroup || '3-4',
                ageLabel: product.ageLabel || '3–4 Tuổi',
                fitType: product.fitType || (product.category === 'bottoms' ? 'bottom' : (product.category === 'shoes' ? 'shoes' : (product.category === 'outerwear' ? 'outerwear' : 'top'))),
                backImage: product.backImage || '',
                modelImage: product.modelImage || product.image || '',
                colors: product.colors || [{ name: product.colorName || 'Mặc định', hex: product.colorHex || '#F4E8C9', image: product.image, backImage: product.backImage || '', fitUrl: product.image }],
                inventory,
                selectedSize: product.sizes && product.sizes.length > 0 ? product.sizes[0] : '100',
                ...product
            };
            data.products.unshift(newProduct);
            this.saveData(data);
            return newProduct;
        },

        updateProduct(id, updatedFields) {
            const data = this.loadData();
            const index = data.products.findIndex(p => p.id === Number(id));
            if (index !== -1) {
                data.products[index] = { ...data.products[index], ...updatedFields };
                this.saveData(data);
                return data.products[index];
            }
            return null;
        },

        deleteProduct(id) {
            const data = this.loadData();
            data.products = data.products.filter(p => p.id !== Number(id));
            this.saveData(data);
            return true;
        },

        toggleProductStock(id) {
            const data = this.loadData();
            const p = data.products.find(p => p.id === Number(id));
            if (p) { p.inStock = !p.inStock; this.saveData(data); return p.inStock; }
            return false;
        },

        deductInventory(items) {
            const data = this.loadData();
            items.forEach(item => {
                const p = data.products.find(prod => prod.id === item.id);
                if (p && p.inventory && p.inventory[item.size] !== undefined) p.inventory[item.size] = Math.max(0, p.inventory[item.size] - item.quantity);
            });
            this.saveData(data);
        },

        getOrders() { try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch (e) { return []; } },
        saveOrders(orders) { try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); return true; } catch (e) { return false; } },

        addOrder(orderInput) {
            const orders = this.getOrders();
            const now = new Date();
            const dateStr = now.toISOString().slice(2, 10).replace(/-/g, '');
            const orderCode = `DTS-${dateStr}-${Math.floor(100 + Math.random() * 900)}`;
            const newOrder = { id: Date.now(), code: orderCode, status: 'pending', paymentStatus: orderInput.paymentMethod === 'vietqr' ? 'paid' : 'pending', createdAt: now.toLocaleString('vi-VN'), ...orderInput };
            orders.unshift(newOrder);
            this.saveOrders(orders);
            if (orderInput.items) this.deductInventory(orderInput.items);
            return newOrder;
        },

        updateOrderStatus(orderId, newStatus) {
            const orders = this.getOrders();
            const order = orders.find(o => o.id === Number(orderId));
            if (order) { order.status = newStatus; if (newStatus === 'completed') order.paymentStatus = 'paid'; this.saveOrders(orders); return order; }
            return null;
        },

        deleteOrder(orderId) { this.saveOrders(this.getOrders().filter(o => o.id !== Number(orderId))); return true; },
        getVouchers() { return this.loadData().vouchers || []; },

        applyVoucher(code, subtotal, shippingFee = 0) {
            const v = this.getVouchers().find(item => item.code.toUpperCase() === code.trim().toUpperCase());
            if (!v) return { valid: false, message: "Mã giảm giá không tồn tại!" };
            if (v.minOrder && subtotal < v.minOrder) return { valid: false, message: `Mã ${v.code} áp dụng cho đơn từ ${new Intl.NumberFormat('vi-VN').format(v.minOrder)}đ!` };
            const discount = v.type === 'shipping' ? Math.min(v.value, shippingFee) : (v.type === 'percent' ? Math.round((subtotal * v.value) / 100) : Math.min(v.value, subtotal));
            return { valid: true, voucher: v, discount, message: `Đã áp dụng mã ${v.code}: Giảm ${new Intl.NumberFormat('vi-VN').format(discount)}đ` };
        },

        addVoucher(v) { const d = this.loadData(); d.vouchers = d.vouchers || []; d.vouchers.push(v); this.saveData(d); return v; },
        deleteVoucher(code) { const d = this.loadData(); d.vouchers = (d.vouchers || []).filter(v => v.code !== code); this.saveData(d); return true; },
        resetToDefault() { const c = JSON.parse(JSON.stringify(defaultData)); this.saveData(c); return c; },

        exportBackupJSON() {
            const blob = new Blob([JSON.stringify({ store: this.loadData(), orders: this.getOrders(), exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a"); a.href = url; a.download = `Kh_DTS_Kids_Backup_${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url);
        },

        importBackupJSON(str) {
            try {
                const p = JSON.parse(str);
                if (p.store && p.store.products) { this.saveData(p.store); if (p.orders) this.saveOrders(p.orders); return true; }
                if (p.settings && p.products) { this.saveData(p); return true; }
            } catch (e) {}
            return false;
        },

        recordLead(info) { try { const l = JSON.parse(localStorage.getItem(LEADS_KEY) || '[]'); l.unshift({ id: Date.now(), timestamp: new Date().toLocaleString('vi-VN'), ...info }); localStorage.setItem(LEADS_KEY, JSON.stringify(l.slice(0, 200))); } catch (e) {} },
        getLeads() { try { return JSON.parse(localStorage.getItem(LEADS_KEY) || '[]'); } catch (e) { return []; } },
        clearLeads() { localStorage.removeItem(LEADS_KEY); },
        getBlogCategories() { return this.loadData().blogCategories || defaultData.blogCategories; },
        getArticles() { return this.loadData().articles || defaultData.articles; },
        getArticleById(id) { return this.getArticles().find(a => a.id === Number(id)); },
        getArticleBySlug(slug) { return this.getArticles().find(a => a.slug === slug); },

        saveArticle(articleData) {
            const data = this.loadData();
            data.articles = data.articles || defaultData.articles;
            if (articleData.id) {
                const idx = data.articles.findIndex(a => a.id === Number(articleData.id));
                if (idx > -1) data.articles[idx] = { ...data.articles[idx], ...articleData };
                else data.articles.unshift(articleData);
            } else {
                data.articles.unshift({ id: Date.now(), date: new Date().toLocaleDateString('vi-VN'), author: "Kh_DTS Team", ...articleData });
            }
            this.saveData(data);
            return true;
        },

        deleteArticle(id) { const d = this.loadData(); d.articles = (d.articles || []).filter(a => a.id !== Number(id)); this.saveData(d); return true; },
        findOrders(q) { if (!q) return []; const s = q.trim().toLowerCase(); return this.getOrders().filter(o => (o.code && o.code.toLowerCase().includes(s)) || (o.customer && o.customer.phone && o.customer.phone.includes(s))); },

        async verifyAdminPassword(plain) {
            const stored = localStorage.getItem(ADMIN_AUTH_KEY) || DEFAULT_ADMIN_HASH;
            const input = await hashPassword(plain);
            if (input === stored) return true;
            if (!localStorage.getItem(ADMIN_AUTH_KEY) && plain === 'khdts2026') return true;
            return false;
        },

        async setAdminPassword(newPlain) {
            localStorage.setItem(ADMIN_AUTH_KEY, await hashPassword(newPlain));
            return true;
        }
    };

    global.StoreService = StoreService;
    global.defaultStoreData = defaultData;
})(window);
