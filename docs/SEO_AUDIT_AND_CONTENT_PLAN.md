# BÁO CÁO AUDIT SEO – AEO – GEO – PAGESPEED & KẾ HOẠCH NỘI DUNG (KH_DTS KIDS)

**Dự án:** `https://www.khdst.io.vn/` — Kh_DTS Kids Fashion Studio (Thời trang trẻ em 1–6 tuổi)  
**Khu vực trọng tâm:** Thị trấn Yên Định, Huyện Hải Hậu, Tỉnh Nam Định & Online toàn quốc (TikTok, Shopee, Facebook, Website)  
**Tham chiếu chuẩn:** `cam_nang_seo_geo_aeo_ai_execution.md` (12 Chuyên đề SEO – AEO – GEO)

---

## PHẦN 1: TỔNG HỢP KẾT QUẢ RÀ SOÁT (AUDIT) HIỆN TRẠNG

### 1.1. Audit SEO On-page, AEO & GEO
| Hạng mục | Hiện trạng trước khi tối ưu | Vấn đề / Khoảng trống | Phương án hoàn thiện |
|---|---|---|---|
| **Thẻ Meta & Canonical** | Đã có `<title>`, `<meta name="description">`, `lang="vi"` | Thiếu `<link rel="canonical">`, `meta robots`, `hreflang`, Open Graph (`og:*`), Twitter Card (`twitter:*`) | Bổ sung đầy đủ Canonical, `robots` max-snippet/max-image-preview, `hreflang="vi"`, Open Graph & Twitter Card; đồng bộ động khi chuyển route SPA |
| **Thẻ H1 & Cấu trúc Heading** | `<h1>` bị ẩn bằng `sr-only` (`index.html#L171`) | Người dùng không thấy H1; trang chủ thiếu các khối văn bản H2/H3 chuẩn AEO/GEO | Hiển thị `<h1>` rõ ràng ở khu vực Hero Studio; bổ sung khu vực Cẩm nang & Bảng Size + FAQ chuẩn H2/H3 |
| **Dữ liệu có cấu trúc (Schema JSON-LD)** | Chưa có bất kỳ thẻ `application/ld+json` nào | Công cụ tìm kiếm & AI Search (GEO) không nhận diện được Thực thể cửa hàng địa phương, giá sản phẩm, tồn kho, FAQ | Nhúng `@graph` gồm `ClothingStore`, `WebSite` (`SearchAction`), `ItemList` + `Product`/`Offer` (`VND`), `FAQPage`; cập nhật động `Product`/`Article` khi xem chi tiết |
| **Nội dung AEO (Top 0) & GEO (RAG-Ready)** | Trang chủ thuần UI sản phẩm; 4 bài blog trong `data.js` chỉ dài ~30 chữ/bài | Không có đoạn định nghĩa 40–58 từ, không có bảng HTML `<table>` cho Featured Snippet, không có TOC nhảy mục, không có FAQ | Bổ sung đoạn định nghĩa Inverted Pyramid, Bảng Size 1–6T chuẩn `<table>`, 5 câu FAQ chuẩn RAG-Ready trên trang chủ; nâng cấp 4 bài blog chuẩn 15 tiêu chí Quality Gate |
| **Quản trị Crawl & Index (`robots.txt`, `sitemap.xml`, `admin.html`)** | `robots.txt` chặn `/admin`, `/admin.html`; `sitemap.xml` có 1 URL `/`; `admin.html` không có `noindex` | Chưa mở tường minh bot AI (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`); link `admin.html` trên trang chủ dễ bị lộ index dạng không mô tả | Cập nhật `robots.txt` cho phép AI Search bots; thêm `noindex, nofollow` vào `admin.html` và `rel="nofollow"` trên link admin; bổ sung hướng dẫn chuyển sang Clean URLs trong lộ trình Content Plan |
| **Lỗi chức năng & UX ảnh hưởng SEO/User Signals** | `calculateSize()` trong `app.js` tham chiếu sai ID (`sizeResult`, `sizeAdviceText` thay vì `sizeResultBox`, `sizeDescText`); Chatbot gợi ý sai tên SP ID 104 và giá ID 7; Header/Footer hiển thị `"Chưa cập nhật (Vào Admin)"` | Công cụ đo size bị lỗi JS không hiện kết quả; thông tin chưa nhất quán làm giảm tín nhiệm E-E-A-T | Sửa đúng ID trong `calculateSize()`, đồng bộ dữ liệu Chatbot với `data.js`, chuẩn hóa thông tin hiển thị mặc định |

### 1.2. Audit Kết nối GSC & GA4
- **Google Search Console (GSC):**
  - Đã gắn thẻ xác minh `<meta name="google-site-verification" content="xGVg5_J447GSL-JovjgW3lVNfg4JPS1amSGocM9nGHo" />` trong `index.html`.
  - **Cần hoàn thiện ngoại sàn (trên giao diện GSC):** Submit `https://www.khdst.io.vn/sitemap.xml` và dùng **URL Inspection Tool** yêu cầu lập chỉ mục trang chủ sau khi deploy bản cập nhật Schema + AEO/GEO.
- **Google Analytics 4 (GA4):**
  - Đã gắn thẻ `gtag.js` (`G-ELBKF19EJC`) trong `index.html`.
  - **Khoảng trống kỹ thuật phát hiện:** Website dùng Hash SPA (`#/shop`, `#/product/:id`, `#/blog/:id`, `#/cart`, `#/checkout`), nên GA4 mặc định chỉ ghi nhận 1 `page_view` lúc tải trang đầu và **chưa có sự kiện E-commerce / Key Events** (`view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `search`, `try_on_3d`, `size_calculate`, `zalo_click`).
  - **Giải pháp:** Bổ sung hàm `trackGA4()` trong `app.js` tự động bắn `page_view` ảo khi đổi route và đầy đủ các sự kiện chuyển đổi thương mại điện tử.

### 1.3. Audit PageSpeed Insights / Lighthouse (Đo thực tế trên `https://www.khdst.io.vn/` ngày 14/12/2026)
- **Desktop:** Performance `99` | Accessibility `100` | Best Practices `96` | SEO `100` (FCP `0.5s`, LCP `0.9s`, CLS `0.017`, TBT `0ms`).
- **Mobile:** Performance `80` | Accessibility `100` | Best Practices `96` | SEO `100` (FCP `3.5s`, LCP `3.5s`, Speed Index `5.0s`, TTI `4.5s`, TBT `10ms`, CLS `0`).
- **Nguyên nhân nghẽn cổ chai Mobile tìm thấy từ báo cáo Lighthouse:**
  1. **Console Error (Best Practices 96 -> 100):** Thiếu `/favicon.ico` dẫn đến lỗi HTTP `404`.
  2. **Animation `.page-view` (`opacity: 0` -> `1`) + `elementRenderDelay` 2.208ms:** Làm toàn bộ vùng Hero `#view-home` không được tính là đã vẽ lúc khởi tạo, đẩy LCP xuống `span#topAnnouncementText` ở `3.5s`.
  3. **Tải `gtag.js` (~183 KB) ở đầu `<head>` trước CSS & ảnh Hero:** Cạnh tranh băng thông Slow 4G với `dist/styles.min.css` và `assets/products/full-p1-sky.webp`.
  4. **Render-blocking CSS (`dist/styles.min.css`, 199ms):** Chưa preload ảnh Hero `full-p1-sky.webp` và chưa áp dụng `content-visibility: auto` cho các section dưới màn hình.
  5. **Image Delivery (~205 KiB lãng phí):** Widget Tin tức Hero (`48x48px`) đang tải ảnh full `full-p2-pink.webp` (47.8 KB) và `full-p1-sky.webp` (47.8 KB) thay vì ảnh thumbnail (`~3 KB`).
  6. **Forced Reflow (~51ms trong `app.min.js`) + Render đồng bộ 100% DOM:** `initApp()` tạo toàn bộ Giá treo + Lưới Boy + Lưới Girl cùng lúc với Hero trong 1 tác vụ đồng bộ; đọc `window.innerWidth` ngay lúc khởi tạo.
  7. **Accessibility Warning (`label-content-name-mismatch`):** `aria-label` trên logo link và nút giỏ hàng chưa khớp text hiển thị bên trong.

---

## PHẦN 2: KẾ HOẠCH HÀNH ĐỘNG & TRIỂN KHAI (ACTION PLAN)

### Giai đoạn A — Tối ưu Kỹ thuật, SEO On-page, GA4 & PageSpeed (Thực thi & Build ngay)
1. **Hạ tầng & Technical SEO:**
   - Thêm `assets/favicon.svg` + khai báo icon trong `index.html`, `admin.html` + điều hướng `/favicon.ico` trong `vercel.json` để triệt tiêu lỗi 404 console.
   - Bổ sung `noindex, nofollow` cho `admin.html`, `rel="nofollow"` cho link quản trị; cập nhật `robots.txt` cho phép AI Crawlers (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`).
   - Bổ sung `<link rel="canonical">`, `hreflang="vi"`, Open Graph, Twitter Card, và sửa lỗi trùng `<symbol id="ic-chevron-up">`.
2. **Schema Markup & Nội dung AEO/GEO:**
   - Nhúng JSON-LD `@graph` (`ClothingStore`, `WebSite`, `ItemList`/`Product`, `FAQPage`) trong `index.html` + đồng bộ động khi xem PDP/Blog.
   - Hiện `<h1>` chuẩn SEO trên Hero Studio; thêm section **Cẩm Nang Chọn Size, Bảng Size 1–6 Tuổi (`<table>`) & FAQ (AEO/GEO)** cuối trang chủ.
   - Nâng cấp 4 bài viết mặc định trong `data.js` thành bài viết đầy đủ cấu trúc H2/H3, TOC Jump Links, khối trả lời 45–55 từ, bảng thông số, Internal Links & External Links.
3. **Hoàn thiện GA4 & Sửa lỗi JS:**
   - Tích hợp `trackGA4()` cho SPA `page_view`, `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `search`, `try_on_3d`, `size_calculate`, `zalo_click`.
   - Sửa lỗi ID trong `calculateSize()` (`sizeResultBox`, `sizeDescText`) và sửa thông tin gợi ý sản phẩm trong Chatbot.
4. **Tối ưu Tốc độ PageSpeed Mobile:**
   - Gỡ `opacity: 0` trên `.page-view` lúc load lần đầu (chỉ animate khi chuyển trang sau đó).
   - Preload ảnh Hero `assets/products/full-p1-sky.webp` (`fetchpriority="high"`), dời script `gtag.js` xuống sau tài nguyên hiển thị đầu trang (giữ `window.dataLayer` ở `<head>`), dùng `matchMedia` tránh forced reflow, tách render below-the-fold (`renderHangingRack`, `renderProducts`, `renderPromos`) sang frame kế tiếp + thêm `content-visibility: auto`.
   - Dùng ảnh `-thumb.webp` cho `heroNewsWidgetList` (giảm ~90 KB tải thừa).
   - Sửa `label-content-name-mismatch` trên Logo link và nút Giỏ hàng.
5. **Build & Kiểm định:** Chạy `npm run build` xuất `dist/` và chạy lại Lighthouse Mobile/Desktop để đối chiếu kết quả trước/sau.

### Giai đoạn B — Thao tác Ngoại sàn (Người vận hành thực hiện sau khi Deploy)
1. **Google Search Console:**
   - Vào **Sitemaps** -> gửi `sitemap.xml` -> kiểm tra trạng thái `Success`.
   - Vào **URL Inspection** -> nhập `https://www.khdst.io.vn/` -> bấm **Test Live URL** -> **Request Indexing**.
   - Kiểm tra báo cáo **Enhancements / Rich Results** (FAQ, Product, LocalBusiness) sau 3–7 ngày.
2. **Google Analytics 4:**
   - Vào **Admin -> Events -> Mark as key event** cho `purchase`, `begin_checkout`, `add_to_cart`, `zalo_click`, `size_calculate`.
   - Liên kết tài khoản **GSC với GA4** (Admin -> Product Links -> Search Console Links) để xem từ khóa tìm kiếm ngay trong GA4.
3. **Local Entity & Social Signals:**
   - Tạo **Google Business Profile (GBP)** tại *Thị trấn Yên Định, Hải Hậu, Nam Định*, giữ nhất quán 100% Tên – Địa chỉ – SĐT (NAP) với Schema trên web.
   - Gắn link Shopee, TikTok, Facebook, Zalo, Hotline thật trong `admin.html` (và cập nhật vào `data.js` nếu muốn cố định cho tất cả người dùng) để thuộc tính `sameAs` và nút liên hệ hoạt động 100%.
4. **Nâng cấp URL Clean Routing (Lộ trình mở rộng):**
   - Hiện tại web là Hash SPA (`#/...`), Google chỉ index chính thức `/`. Ở bước mở rộng tiếp theo, tách hoặc tạo static HTML pages cho các URL trọng điểm (`/tu-do-be`, `/cam-nang/chon-size-1-6-tuoi`, `/san-pham/...`) và cập nhật vào `sitemap.xml` để tăng số lượng URL được lập chỉ mục trên Google.

---

## PHẦN 3: SEO CONTENT PLAN (LỘ TRÌNH 4 TUẦN — TOPIC CLUSTER 1–6 TUỔI)

### 3.1. Kiến trúc Topic Cluster (1 Pillar + 4 Cluster)
- **Pillar Keyword (Trang Trụ Cột — Trang chủ / Hub):** `thời trang trẻ em 1-6 tuổi` / `quần áo trẻ em Hải Hậu Nam Định`
- **Cluster 1 (Chọn Size & Số đo — TOFU/MOFU):** Bảng size quần áo, giày dép bé 1–6 tuổi theo cân nặng & chiều cao (73–120).
- **Cluster 2 (Phối đồ & Phong cách — MOFU):** Gợi ý set đồ đi học mầm non, đi chơi cho bé trai & bé gái 1–6T kèm thử đồ 3D.
- **Cluster 3 (Chất liệu & Bảo quản — TOFU):** Cotton 100%, interlock, nỉ bông an toàn da nhạy cảm và cách giặt bền màu.
- **Cluster 4 (Mua sắm Địa phương & Tiện ích — BOFU):** Shop quần áo trẻ em tại Yên Định, Hải Hậu – thử đồ 3D trực tiếp, đổi size 7 ngày, ship hỏa tốc 2H.

### 3.2. Bộ 16 Từ khóa Phân tầng theo Search Intent (SOP 01)

| STT | Từ khóa mục tiêu | Nhóm Cluster | Search Intent | Phễu | Định dạng & URL đích |
|---|---|---|---|---|---|
| 1 | thời trang trẻ em 1 6 tuổi | Pillar | Informational / Commercial | TOFU/MOFU | Trang chủ Pillar (`/`) |
| 2 | thử đồ trẻ em 3d trực tuyến | Pillar | Commercial | MOFU | Studio Thử Đồ 3D (`/`) |
| 3 | bảng size quần áo trẻ em 1 đến 6 tuổi | Cluster 1 | Informational | TOFU | Bảng size `/` + Bài 1 (`#/blog/1`) |
| 4 | bé 15kg mặc size gì | Cluster 1 | Informational (AEO) | TOFU | FAQ & Công cụ đo size (`#size-guide`) |
| 5 | bé 10kg mặc size nào | Cluster 1 | Informational (AEO) | TOFU | Bài 1 (`#/blog/1`) + `#size-guide` |
| 6 | cách đo size giày tập đi cho bé 1 2 tuổi | Cluster 1 | Informational | TOFU | Bài 3 (`#/blog/3`) |
| 7 | phối đồ đi học mầm non cho bé trai 3 4 tuổi | Cluster 2 | Informational / Commercial | MOFU | Bài 2 (`#/blog/2`) + `#/shop` |
| 8 | chân váy xếp ly bé gái có quần bảo hộ | Cluster 2 | Commercial | MOFU | PDP Sản phẩm #5 (`#/product/5`) |
| 9 | áo polo bé trai 5 6 tuổi đi chơi | Cluster 2 | Commercial | MOFU | PDP Sản phẩm #3 (`#/product/3`) |
| 10 | balo mini cho bé đi mẫu giáo siêu nhẹ | Cluster 2 | Commercial | MOFU | PDP Sản phẩm #9 (`#/product/9`) |
| 11 | quần áo cotton an toàn cho da bé nhạy cảm | Cluster 3 | Informational | TOFU | Bài 4 (`#/blog/4`) |
| 12 | cách giặt áo hoodie nỉ bông không xù lông | Cluster 3 | Informational (AEO) | TOFU | Bài 4 (`#/blog/4`) |
| 13 | shop quần áo trẻ em ở hải hậu nam định | Cluster 4 | Navigational / Local | BOFU | Khối Showroom (`#store`) + GBP |
| 14 | mua quần áo trẻ em thị trấn yên định hải hậu | Cluster 4 | Transactional | BOFU | Trang chủ & `#/shop` |
| 15 | mua áo thun cotton bé trai 1 6 tuổi giá tốt | Cluster 4 | Transactional | BOFU | `#/shop/tops` |
| 16 | kh_dts kids studio | Brand | Navigational | MOFU/BOFU | Trang chủ (`/`) |

### 3.3. Lịch Xuất bản & Phân phối Đa kênh (4 Tuần Đầu)

| Tuần | Bài viết / Nội dung trọng tâm | Mục tiêu AEO / GEO | Tái chế Đa kênh (Content Flywheel) |
|---|---|---|---|
| **Tuần 1** | **Bài 1 (Pillar Support):** Bảng Size Quần Áo & Giày Trẻ Em 1–6 Tuổi (73–120) Chuẩn Theo Cân Nặng | Đoạt Featured Snippet bảng size `<table>` + từ khóa *"bé 15kg mặc size gì"* | 1 Video ngắn TikTok/Reels hướng dẫn đo chiều cao/cân nặng trong 45s + gắn link Bio về `#size-guide` |
| **Tuần 2** | **Bài 2:** Phối Set Áo Cotton, Chân Váy, Giày & Balo Cho Bé Trai/Gái Đi Mầm Non | Khối danh sách `<ol>` 3 công thức phối đồ theo từng độ tuổi + Internal Link về Studio 3D | 1 Video quay màn hình thử đồ 3D đổi màu trực tiếp trên Kh_DTS Studio đăng TikTok/Facebook |
| **Tuần 3** | **Bài 3:** Bí Quyết Chọn Giày Tập Đi Đế Mềm & Sneaker Siêu Nhẹ Cho Bé 1–6T | Bảng quy đổi chiều dài bàn chân (cm) -> Size 19–28 chuẩn Table Snippet | 1 Carousel ảnh trên Facebook Fanpage + bài chia sẻ vào hội nhóm Mẹ & Bé Hải Hậu |
| **Tuần 4** | **Bài 4 + Local BOFU:** Cách Bảo Quản Đồ Cotton & Nỉ Bông Tai Gấu + Giới Thiệu Showroom Yên Định, Hải Hậu | Khối Q&A chuẩn RAG-Ready + tối ưu bài đăng cập nhật Google Business Profile (GBP Post) | 1 Video mở hộp / quay trực tiếp giá treo tại shop Yên Định + ưu đãi mã `HAIHAU2H` |

---

## PHẦN 4: KPI ĐO LƯỜNG MỤC TIÊU (THÁNG 1–3)

- **PageSpeed Insights Mobile:** Đạt vùng xanh **≥ 90–95+**, CLS **< 0.1**, LCP **≤ 2.5s**, 0 lỗi Console.
- **Tỷ lệ Index & Rich Results (GSC):** Trang chủ `/` lập chỉ mục thành công, Schema `ClothingStore` / `FAQPage` / `ItemList` hợp lệ 100% trên Google Rich Results Test.
- **GA4 Events:** Ghi nhận đầy đủ lượt chuyển trang ảo `page_view` và sự kiện `try_on_3d`, `size_calculate`, `add_to_cart`, `purchase`.
- **Top 0 & AI Citation (GEO):** Xuất hiện trích dẫn thương hiệu `Kh_DTS Kids` với các truy vấn về bảng size 1–6 tuổi và shop quần áo trẻ em tại Hải Hậu, Nam Định.
