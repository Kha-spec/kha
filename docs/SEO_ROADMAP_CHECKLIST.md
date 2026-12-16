# LỘ TRÌNH & CHECKLIST TRIỂN KHAI SEO – AEO – GEO (KH_DTS KIDS)

**Website:** `https://www.khdst.io.vn/`  
**Skill điều phối:** `.agents/skills/khdst-seo/SKILL.md`  
**Cập nhật lần cuối:** `2026-12-16`  
**Trạng thái chung:** Hoàn thành xuất sắc nền tảng Technical SEO, SSG 23 URLs, `/llms.txt`, IndexNow (`4ed8ef1`), PageSpeed Mobile **99/100**; chuẩn bị triển khai **Kế hoạch 30 ngày** mở khóa chuyển đổi (`bank`, `socialLinks`), dọn dẹp GSC/GA4 & Local SEO (GBP Hải Hậu).

---

## NỀN TẢNG KỸ THUẬT ĐÃ HOÀN THÀNH (TRÊN CODE)
- [x] **SSG Clean URLs & Sitemap (Chuyên đề 1):** `scripts/build-seo.cjs` xuất 23 trang tĩnh (`/`, 4 trang tủ đồ theo tuổi, `/cam-nang` + 4 bài viết, 13 trang `/san-pham/...`) và đồng bộ `sitemap.xml` (23 URLs).
- [x] **Robots & Noindex (Chuyên đề 1):** `robots.txt` mở bot AI (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`), chặn `/admin`; `vercel.json` gắn `X-Robots-Tag: noindex, nofollow` cho `/admin`, `/gio-hang`, `/thanh-toan`, `/tra-cuu-don`.
- [x] **Schema JSON-LD & Meta (Chuyên đề 11):** `index.html` có `@graph` (`ClothingStore`, `WebSite`, `ItemList`, `FAQPage`); trang con có `BreadcrumbList`, `Product`/`Offer` (VND, `MerchantReturnPolicy`), `Article`.
- [x] **PageSpeed & GA4 Tracking (Chuyên đề 12):** Inline CSS, minify JS (`dist/*.min.js`), preload ảnh Hero, `content-visibility: auto`, lazy-load GA4 (`G-ELBKF19EJC`) kèm `trackGA4()` (`page_view`, `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `search`, `try_on_3d`, `size_calculate`, `zalo_click`).

---

## GIAI ĐOẠN 1: Hoàn thiện Hạ tầng Khai báo & Đồng bộ Thực thể (Tuần 1)
- [ ] **1.0. [Khẩn cấp - CRO] Cập nhật thông tin ngân hàng thật:** Sửa `bank` trong `data.js` (thay `"Chưa cập nhật ngân hàng"` / `"0000000000"`) để khách đặt hàng chuyển khoản được ngay.
- [ ] **1.1. Điền đủ `socialLinks` & `sameAs`:** Cập nhật link thật TikTok, Shopee, Facebook, Google Maps vào `data.js` (dòng 131) và `ClothingStore.sameAs` trong `index.html`, sau đó chạy `npm run build` để đồng bộ toàn bộ 23 trang.
- [x] **1.2. Tạo file `/llms.txt` (Chuyên đề 10 - GEO):** Đã tích hợp tự động sinh `/llms.txt` trong `scripts/build-seo.cjs` (tóm tắt thực thể, bảng size 1–6T, danh mục độ tuổi, cẩm nang, 13 sản phẩm kèm giá VND & URL).
- [ ] **1.3. Google Search Console (GSC):** Đã submit `https://www.khdst.io.vn/sitemap.xml` (**Thành công**, phát hiện **23 trang**) và **Request Indexing** cho `/`, `/tu-do-be`, `/cam-nang` + **4/4 bài `/cam-nang/*`**. *(Cần làm tiếp: xóa 1 sitemap `/` đang báo **1 lỗi** & xác thực thêm property `sc-domain:khdst.io.vn`)*.
- [ ] **1.4. Google Analytics 4 (GA4):** Đã liên kết **GSC ↔ GA4** (14/12/2026) và `purchase` đã là Key event; **Realtime** đã ghi nhận `size_calculate`, `add_to_cart`, `begin_checkout`, `purchase` *(chưa có `zalo_click`)*. *(Cần làm tiếp: bật **Mark as key event** cho 4 sự kiện còn lại ở Admin → Sự kiện gần đây & rà soát nguyên nhân **3 phiên Paid Search có 0% engaged**)*.
- [x] **1.5. Bing Webmaster Tools & IndexNow:** Đã import `https://www.khdst.io.vn/` từ GSC (`sitemap.xml` **Success**, 23 URLs); đã submit `/`, `/tu-do-be`, `/cam-nang` qua **URL Submission**; đã push IndexNow API Key `1a9fcfa1210149058d7f4749700415b2.txt` lên `origin/main` (commit `4ed8ef1`).

## GIAI ĐOẠN 2: Local SEO & Google Business Profile (Tuần 1–2 | SOP 09)
- [ ] **2.1. Tạo & Xác minh Google Business Profile (GBP):** Địa chỉ tại *Thị trấn Yên Định, Hải Hậu, Nam Định*, đồng bộ 100% **NAP** (`Kh_DTS Kids Studio` | `Thị trấn Yên Định, Hải Hậu, Nam Định` | `0397.221.170` | `https://www.khdst.io.vn/`).
- [ ] **2.2. Bổ sung Geo Schema:** Đã có `openingHoursSpecification` (`08:30–21:30`); chờ bổ sung `geo` (`GeoCoordinates`) từ vị trí Google Maps chính thức của shop vào `index.html`.
- [ ] **2.3. Tối ưu GBP & Review:** Đăng ảnh thật cửa hàng/giá treo, cập nhật GBP Post hàng tuần; xin đánh giá Google Maps từ khách mua tại shop và phản hồi có lồng từ khóa tự nhiên (*quần áo trẻ em Hải Hậu*, *thử đồ 3D*).

## GIAI ĐOẠN 3: Kiểm định Technical, Rich Results & Pre-Publish Gate (Tuần 2 | SOP 04, 06)
- [x] **3.1. Test Rich Results & PageSpeed:** Đã kiểm tra (`2026-12-16`): **Google Rich Results Test** (**15 mục hợp lệ, 0 lỗi nghiêm trọng**, 37 cảnh báo không nghiêm trọng); **PageSpeed Insights** `/` Mobile **99/100** (LCP **2.1s**, CLS **0.002**, FCP **0.9s**, TBT **30ms**), `/` Desktop **100/100**; `/cam-nang` Mobile & Desktop **100/100**.
- [ ] **3.1b. Xử lý Lighthouse Diagnostics & Tối ưu Google Trends:** Nén thêm **148 KiB** ảnh Mobile (`/`), tách/defer `studio3d.js` (giảm **76 KiB** unused JS & 2 long tasks), xử lý 170ms render-blocking (`/cam-nang`), và lồng cụm từ khóa `quần áo trẻ em` (nhu cầu ~3x `thời trang trẻ em`) vào H2/H3 & Meta Description trang chủ + 4 trang độ tuổi.
- [ ] **3.2. Rà soát 15 Tiêu chí Vàng cho 4 bài `/cam-nang` & 13 trang `/san-pham`:**
  - [ ] H1 duy nhất < 65 ký tự, chứa từ khóa chính ngay đầu.
  - [ ] Sapo nằm trong 150 từ đầu; có khối trả lời AEO 45–55 từ hoặc bảng `<table>` tóm tắt (giật Top 0).
  - [ ] Mục lục (TOC) gắn ID Jump Links; phân cấp H2/H3 không nhảy cóc.
  - [ ] Ảnh WebP < 150KB, 100% có Alt Text mô tả ngữ cảnh (AI Vision) và khai báo `width`/`height` chống CLS.
  - [ ] Tối thiểu 3 Internal Links trong Topic Cluster (Anchor Text tự nhiên) + ≥ 1 External Link nguồn uy tín.
  - [ ] Văn phong RAG-Ready: có số liệu cụ thể (cm, kg, gsm cotton, đổi size 7 ngày), khách quan.

## GIAI ĐOẠN 4: Mở rộng Nội dung Topic Cluster & AEO/GEO (Tuần 2–4 | SOP 01, 02, 03)
- [ ] **4.1. Khai thác từ khóa dài (PAA / AlsoAsked / AnswerThePublic):** Tập trung 4 Cluster (Size & Số đo 1–6T; Phối đồ đi học mầm non; Chất liệu Cotton/Nỉ bông; Shop Hải Hậu).
- [ ] **4.2. Xuất bản bài viết mới chuẩn RAG-Ready** (thêm vào `data.js` → chạy `npm run build` tự động tạo URL sạch & cập nhật `sitemap.xml`):
  - [ ] *Bài 5 (AEO):* Bé 10kg, 12kg, 15kg, 18kg mặc size gì? Bảng quy đổi chi tiết 73–120.
  - [ ] *Bài 6 (Cluster 2):* Gợi ý set đồ đi học mầm non & đi chơi cho bé 1–6 tuổi (gắn link thử đồ 3D).
  - [ ] *Bài 7 (Cluster 3):* So sánh vải Cotton 100%, Interlock và Nỉ bông cho da bé nhạy cảm.
  - [ ] *Bài 8 (Local BOFU):* Kinh nghiệm chọn mua quần áo trẻ em tại Yên Định, Hải Hậu – Giao nhanh 2H & Thử đồ 3D.

## GIAI ĐOẠN 5: Off-page — Social Signal, Backlink & Brand Mention (Tuần 3–8 | Chuyên đề 6, 7, 8)
- [ ] **5.1. Content Flywheel Đa kênh (Chuyên đề 7):** Mỗi bài `/cam-nang` tái chế thành 1 Video ngắn TikTok/Reels (quay thử đồ 3D hoặc hướng dẫn đo size) + 1 bài/carousel Facebook Fanpage & hội nhóm Mẹ & Bé Hải Hậu, trỏ link về đúng URL bài viết/danh mục.
- [ ] **5.2. Entity & Social Profile Links (Chuyên đề 6):** Đặt link `https://www.khdst.io.vn/` trên Bio TikTok, Gian hàng Shopee, Facebook Fanpage, Zalo OA/Zalo Shop.
- [ ] **5.3. Giám sát Brand Mention (Chuyên đề 8):** Tạo **Google Alerts** cho `"Kh_DTS Kids"` và `"khdst.io.vn"` để phát hiện bài nhắc tên chưa gắn link (*Unlinked Mention*) và liên hệ xin gắn link.
- [ ] **5.4. Xây dựng Backlink an toàn (SOP 07 & 08):** Đặt liên kết từ danh bạ doanh nghiệp địa phương Nam Định / blog review Mẹ & Bé uy tín; kiểm tra định kỳ để loại trừ link rác/độc hại.

## GIAI ĐOẠN 6: Vận hành Đo lường & Tối ưu Liên tục (Hàng tuần & Tháng 1–3)
- [ ] **6.1. Thứ Hai hàng tuần:** Xuất dữ liệu GSC Performance lọc từ khóa **vị trí 11–20 có Impressions cao** → bổ sung H2/H3 & đoạn trả lời 45 từ đẩy lên Top 10; kiểm tra GA4 Key Events (`try_on_3d`, `size_calculate`, `add_to_cart`, `purchase`).
- [ ] **6.2. 2 tuần/lần (GEO Live Probing):** Kiểm tra trực tiếp trên **Perplexity AI**, **ChatGPT Search**, **Google AI Overviews** các truy vấn *"bảng size quần áo trẻ em 1-6 tuổi"*, *"shop quần áo trẻ em Hải Hậu"*, *"thử đồ trẻ em 3D"* để đo tỷ lệ trích dẫn thương hiệu.
- [ ] **6.3. Đánh giá KPI Tháng 1–3:**
  - [ ] Tỷ lệ Index GSC: **> 85%** (≥ 20/23 URL)
  - [ ] PageSpeed Mobile: **≥ 90**, CWV đạt vùng xanh
  - [ ] Top 0 Featured Snippets: **3–5 truy vấn** (bảng size & câu hỏi cân nặng)
  - [ ] Organic Clicks: **tăng ≥ 20%/tháng**; AI Citation xuất hiện trong **≥ 5 truy vấn**

---

## NHẬT KÝ CẬP NHẬT TIẾN ĐỘ (CHANGELOG)
| Ngày | Hạng mục hoàn thành | Ghi chú / Chỉ số đạt được |
|---|---|---|
| `2026-12-16` | Hoàn thiện nền tảng SSG 23 URLs, Schema, GA4 `trackGA4()`, khởi tạo skill `khdst-seo` & lộ trình 6 giai đoạn | Commit `23bab3a` lên `origin/main` |
| `2026-12-16` | Tích hợp `buildLlmsTxt()` vào `scripts/build-seo.cjs` & chạy `npm run build` xuất `/llms.txt` (mục 1.2) | File `llms.txt` (47 dòng) sẵn sàng cho AI Search Crawlers |
| `2026-12-16` | Tối ưu `vercel.json` (`trailingSlash: false`, cache immutable `/dist/`, headers `/llms.txt` & security), thêm `.vercelignore`, `.gitattributes`, `scripts/verify-seo.cjs` & GitHub Actions CI | Pass kiểm định 23/23 trang SEO |
| `2026-12-16` | Thực thi trình duyệt: kiểm tra `/llms.txt` & `sitemap.xml` (200 OK), Rich Results Test, PageSpeed Insights, submit GSC `sitemap.xml` (23 URLs) + Request Indexing, kiểm tra GA4 & GSC link | Rich Results **0 lỗi** (15 mục hợp lệ); PSI Mobile **99/100** (LCP 2.1s, CLS 0.002), Desktop **100/100**; GSC↔GA4 đã liên kết |
| `2026-12-16` | Request Indexing **4/4 bài `/cam-nang/*`** trên GSC; xác minh **GA4 Realtime** nhận đủ `size_calculate`, `add_to_cart`, `begin_checkout`, `purchase`; mở Bing Import GSC | Cả 4 bài cẩm nang vào hàng đợi index; Bing đang chờ user xác nhận Google OAuth |
| `2026-12-16` | Hoàn tất **Bing Webmaster Tools** (import GSC, `sitemap.xml` Success 23 URLs, submit 3 URLs chính) & push IndexNow key `1a9fcfa1210149058d7f4749700415b2.txt` lên `origin/main` | Commit `4ed8ef1`; Bing quota còn 97/100 |
| `2026-12-16` | Tổng hợp Audit toàn diện (`BAO_CAO_AUDIT_WEB_SEO_KHDST.pdf`), tích hợp Cẩm nang SEO–GEO–AEO (`cẩm nang seo.md`, 12 chuyên đề & 9 SOP) và Plan 30 ngày vào skill `khdst-seo` | Đồng bộ nguồn sự thật & lộ trình 3 nhóm (Kỹ thuật Web, SEO Content, Công cụ) |

---

## ĐỀ XUẤT KHUYẾN NGHỊ BƯỚC TIẾP THEO (NGÀY 1–2 KHẨN CẤP)
1. **Ưu tiên 1 (Mở khóa CRO & Entity trên Code):** Cập nhật thông tin **ngân hàng thật** (`bank`) + link **TikTok, Shopee, Facebook, Google Maps** (`socialLinks` & `sameAs`) trong `data.js` và `index.html` → chạy `npm run build` & `node scripts/verify-seo.cjs` rồi push.
2. **Ưu tiên 2 (Dọn dẹp GSC & GA4):** Xóa sitemap `/` bị 1 lỗi trên GSC, xác thực thêm `sc-domain:khdst.io.vn`; vào GA4 bật **Mark as key event** cho `size_calculate`, `add_to_cart`, `begin_checkout`, `zalo_click` & kiểm tra 3 phiên Paid Search 0% engaged.
3. **Ưu tiên 3 (Local SEO - Tuần 1):** Tạo & xác minh **Google Business Profile** tại Thị trấn Yên Định, Hải Hậu, Nam Định (NAP chuẩn) và lấy tọa độ `GeoCoordinates` cập nhật vào Schema.
