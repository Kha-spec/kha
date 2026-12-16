# BÁO CÁO AUDIT SEO – AEO – GEO – PAGESPEED & KẾ HOẠCH NỘI DUNG (KH_DTS KIDS)

**Dự án:** `https://www.khdst.io.vn/` — Kh_DTS Kids Studio (Thời trang trẻ em 1–6 tuổi)  
**Khu vực trọng tâm:** Thị trấn Yên Định, Huyện Hải Hậu, Tỉnh Nam Định & Online toàn quốc (TikTok, Shopee, Facebook, Website)  
**Cập nhật Audit toàn diện:** `2026-12-16` *(Gộp On-page đã làm + PageSpeed Insights + GSC + GA4 + Google Trends)*  
**Tham chiếu chuẩn:** `cam_nang_seo_geo_aeo_ai_execution.md` (12 Chuyên đề SEO – AEO – GEO)

---

## PHẦN 1: TỔNG HỢP KẾT QUẢ RÀ SOÁT (AUDIT) HIỆN TRẠNG

### 1.1. Audit SEO On-page, Technical, AEO & GEO (Đã triển khai tính đến `2026-12-16`)
| Hạng mục | Trước tối ưu (`14/12/2026`) | Đã hoàn thiện (`16/12/2026`) | Khoảng trống còn lại |
|---|---|---|---|
| **SSG Clean URLs & Sitemap** | Hash SPA (`#/...`), `sitemap.xml` chỉ có 1 URL `/` | `scripts/build-seo.cjs` xuất **23 trang tĩnh** (`/`, 4 trang tủ đồ theo tuổi, `/cam-nang` + 4 bài, 13 trang `/san-pham/...`); `sitemap.xml` đồng bộ **23 URLs** | Còn 1 sitemap `/` bị submit nhầm trên GSC gây `1 lỗi` (cần xóa) |
| **Thẻ Meta, Canonical & Social** | Thiếu Canonical, `robots`, `hreflang`, OG/Twitter | Đủ `<link rel="canonical">`, `robots` max-snippet/max-image-preview, `hreflang="vi"`, Open Graph & Twitter Card đồng bộ trên 23 trang | Tiếp tục rà soát 15 Tiêu chí Vàng cho từng bài `/cam-nang` & `/san-pham` (Mục 3.2 Checklist) |
| **Thẻ H1 & Cấu trúc Heading** | `<h1>` bị ẩn bằng `sr-only` | Hiện `<h1>` rõ ràng ở Hero Studio; bổ sung khối Cẩm nang, Bảng Size 1–6T (`<table>`) & FAQ chuẩn H2/H3 | Bổ sung thêm cụm từ khóa `quần áo trẻ em` (nhu cầu cao gấp ~3x `thời trang trẻ em`) vào Heading/Meta |
| **Dữ liệu có cấu trúc (Schema JSON-LD)** | Chưa có thẻ `application/ld+json` | Nhúng `@graph` (`ClothingStore`, `WebSite`, `ItemList`, `FAQPage`) + trang con có `BreadcrumbList`, `Product`/`Offer` (VND, `MerchantReturnPolicy`), `Article`. **Rich Results Test:** 15 mục hợp lệ, **0 lỗi nghiêm trọng** | `ClothingStore.sameAs` chưa đủ link thật (TikTok, Shopee, Facebook, Google Maps); thiếu `geo` (`GeoCoordinates`) |
| **Quản trị Crawl, AI Search (GEO) & Noindex** | `sitemap.xml` 1 URL; chưa mở bot AI; `admin.html` thiếu `noindex` | `robots.txt` mở bot AI (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`); `vercel.json` gắn `X-Robots-Tag: noindex, nofollow` cho `/admin`, `/gio-hang`, `/thanh-toan`, `/tra-cuu-don`; đã tạo `/llms.txt` & IndexNow key `1a9fcfa1210149058d7f4749700415b2.txt` | Cần push file IndexNow key lên `origin/main` để Vercel deploy live |
| **Chức năng & E-E-A-T** | `calculateSize()` lỗi ID DOM; Chatbot sai tên/giá SP; thiếu favicon 404 | Đã sửa `calculateSize()`, đồng bộ dữ liệu Chatbot với `data.js`, thêm `favicon.svg`, sửa `label-content-name-mismatch` | Hoàn thiện Google Business Profile (GBP) tại Yên Định, Hải Hậu để đồng bộ Local NAP |

### 1.2. Audit Tốc độ & Hiệu năng (PageSpeed Insights / Lighthouse 13.8.0)
*So sánh trước tối ưu (`14/12/2026`) và đo live thực tế (`16/12/2026, 14:15–14:16 GMT+7`):*

| URL & Thiết bị | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|---|---|
| **`/` Mobile (Trước: 14/12)** | 80 | 100 | 96 | 100 | 3.5s | 3.5s | 10ms | 0 | 5.0s |
| **`/` Mobile (Sau: 16/12)** | **99** | **100** | **100** | **100** | **0.9s** | **2.1s** | **30ms** | **0.002** | **0.9s** |
| **`/` Desktop (Sau: 16/12)** | **100** | **100** | **100** | **100** | **0.3s** | **0.5s** | **0ms** | **0.002** | **0.5s** |
| **`/cam-nang` Mobile (16/12)** | **100** | **100** | **100** | **100** | **0.9s** | **1.2s** | **50ms** | **0.009** | **2.1s** |
| **`/cam-nang` Desktop (16/12)** | **100** | **100** | **100** | **100** | **0.2s** | **0.3s** | **50ms** | **0.001** | **0.4s** |

- **Dữ liệu người dùng thực tế (CrUX):** `No Data` (cả GSC và PSI đều chưa đủ 90 ngày traffic thực tế).
- **Điểm tối ưu còn lại từ Lighthouse Diagnostics (16/12/2026):**
  1. **Improve image delivery:** Có thể tiết kiệm thêm **148 KiB** (`/` Mobile), **187 KiB** (`/` Desktop) và **89 KiB** (`/cam-nang` Mobile).
  2. **Reduce unused JavaScript & Main-thread:** Còn **76 KiB** JS chưa dùng và **2 long tasks** trên main-thread.
  3. **Render-blocking requests (`/cam-nang` Mobile):** Tiết kiệm tiềm năng **170 ms**.

### 1.3. Audit Kết nối GSC, GA4 & Thị trường (Đo thực tế `16/12/2026`)
- **Google Search Console (`https://www.khdst.io.vn/`):**
  - *Property:* `https://www.khdst.io.vn/` đã xác thực; `sc-domain:khdst.io.vn` **chưa xác thực**.
  - *Performance (28 ngày & 3 tháng, dữ liệu từ 13–14/12):* **0** Clicks, **0** Impressions, **0%** CTR, **0** Position (site vừa submit).
  - *Indexing:* Pages đang xử lý dữ liệu; `/sitemap.xml` **Thành công** (**23 trang**), nhưng còn sitemap `/` bị **1 lỗi** (cần xóa). HTTPS đạt **1 URL HTTPS**, **0** lỗi.
- **Google Analytics 4 (`khdst.io.vn` | `G-ELBKF19EJC`, kỳ 18/11 – 15/12/2026):**
  - *Lưu lượng:* **15** Active users, **15** Sessions, **10** Engaged sessions (**66,67%**), **59** Events (`page_view`: 28, `first_visit`: 15, `session_start`: 15, `scroll`: 1), **0** Key events, **0s** Avg engagement time.
  - *Kênh thu nạp:* **Direct** 12 phiên (80%, 83,33% engaged), **Paid Search** 3 phiên (20%, **0% engaged**), **Organic Search / Social / Referral: 0 phiên**.
  - *Trang xem nhiều:* `/` chiếm **100%** (28 lượt xem). *(Realtime 16/12 đã ghi nhận `size_calculate`, `add_to_cart`, `begin_checkout`, `purchase`, chưa có `zalo_click`).*
- **Google Trends (Việt Nam, 12 tháng `16/12/2025 – 16/12/2026`):**
  - `quần áo trẻ em` (**35–100**, đỉnh **100** tuần `2026-11-08`, cao điểm cuối năm 90–98) áp đảo gấp ~3x `thời trang trẻ em` (**0–36**, đỉnh **36**); `bảng size quần áo trẻ em` là ngách nhỏ (đạt **11** tuần `2026-01-18`).
  - **Nam Định (100)** và **Thái Bình (100)** dẫn đầu mức độ quan tâm `quần áo trẻ em` toàn quốc — lợi thế trực tiếp cho showroom tại Hải Hậu, Nam Định.
  - *Từ khóa Top & Rising:* `shop quần áo trẻ em` (Top 100), `shop quần áo trẻ em gần đây` (**+60%**), `thời trang trẻ em cao cấp` (**+110%**), `quần áo siêu nhân trẻ em` (**+160%**), `bảng size quần áo trẻ em quảng châu` (Top 100).
- **Google Ads Keyword Planner:** Tạm dừng tại màn hình thiết lập thanh toán `ads.google.com/aw/signup/payment` (chưa lấy được Search Volume/CPC).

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
