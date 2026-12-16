---
name: khdst-seo
description: >-
  Skill vận hành SEO – AEO – GEO toàn diện cho dự án Kh_DTS Kids Studio (https://www.khdst.io.vn/).
  Kích hoạt khi người dùng yêu cầu triển khai SEO, viết bài Cẩm nang chuẩn AEO/GEO, tối ưu sản phẩm,
  cập nhật Schema/Sitemap/Technical SEO, kiểm tra hoặc cập nhật tiến độ SEO, hoặc xin khuyến nghị bước tiếp theo.
---

# KHDST-SEO — Quy trình Vận hành SEO – AEO – GEO Toàn diện

Skill điều phối toàn bộ hoạt động **SEO – AEO – GEO** cho **Kh_DTS Kids Studio** dựa trên Cẩm nang chuẩn 12 chuyên đề & 9 SOP (`c:\Users\ADMIN\Downloads\cẩm nang seo.md`), Audit ([docs/SEO_AUDIT_AND_CONTENT_PLAN.md](file:///g:/web/docs/SEO_AUDIT_AND_CONTENT_PLAN.md)), Báo cáo ([docs/BAO_CAO_AUDIT_WEB_SEO_KHDST.pdf](file:///g:/web/docs/BAO_CAO_AUDIT_WEB_SEO_KHDST.pdf)) và Roadmap ([docs/SEO_ROADMAP_CHECKLIST.md](file:///g:/web/docs/SEO_ROADMAP_CHECKLIST.md)).

---

## 1. Thông tin Cốt lõi & Trạng thái Hiện tại (Source of Truth)
- **Website:** `https://www.khdst.io.vn/` (Deploy Vercel, `cleanUrls`, `trailingSlash: false`)
- **Thương hiệu / Thực thể:** `Kh_DTS Kids Studio` (`Kh_DTS Kids`)
- **Sản phẩm:** Quần áo & thời trang trẻ em 1–6 tuổi (`1–2T`, `3–4T`, `5–6T` | Size `73–120`), thử đồ 3D trực tiếp
- **Địa phương (Local NAP 100%):** `Thị trấn Yên Định, Hải Hậu, Nam Định` | Hotline: `0397.221.170` | Zalo: `https://zalo.me/0397221170`
- **Tracking:** GA4 `G-ELBKF19EJC` (`trackGA4()` trong `app.js`), GSC (`https://www.khdst.io.vn/` đã xác thực), Bing Webmaster Tools + IndexNow (`1a9fcfa1210149058d7f4749700415b2.txt`)
- **Build & Kiểm định SSG:** `npm run build` (`scripts/build-seo.cjs` xuất 23+ trang tĩnh, `sitemap.xml`, `llms.txt`) & `node scripts/verify-seo.cjs`
- **Trạng thái nền tảng (`2026-12-16`):**
  - PageSpeed Insights: `/` Mobile **99/100** (LCP 2.1s, CLS 0.002), Desktop **100/100**; `/cam-nang` Mobile/Desktop **100/100**.
  - Rich Results Test: **15 mục hợp lệ, 0 lỗi nghiêm trọng**.
  - Đã submit `sitemap.xml` (23 URLs `Success`) trên GSC & Bing; đã Request Indexing `/`, `/tu-do-be`, `/cam-nang` + 4/4 bài `/cam-nang/*`; IndexNow key đã push (`4ed8ef1`).
  - **Điểm nghẽn đang mở (Ưu tiên xử lý):** (1) `bank` trong `data.js` vẫn là `0000000000`, (2) `socialLinks` & `ClothingStore.sameAs` thiếu TikTok/Shopee/Facebook/Google Maps, (3) Chưa có Google Business Profile & `GeoCoordinates`, (4) GSC còn 1 sitemap `/` lỗi & chưa xác thực `sc-domain:khdst.io.vn`, (5) GA4 chưa bật Key Events phụ & có 3 phiên Paid Search 0% engaged.

---

## 2. Quy trình Bắt buộc Khi Kích hoạt Skill

Mỗi lần làm việc với bất kỳ tác vụ SEO nào của dự án, thực hiện đúng 5 bước sau:

1. **Đọc tiến độ hiện tại:** Đọc `docs/SEO_ROADMAP_CHECKLIST.md` để nắm chính xác hạng mục nào đã xong (`[x]`), hạng mục nào đang mở (`[ ]`), và các số liệu/ghi chú gần nhất.
2. **Đối chiếu mã nguồn thực tế:** Không suy đoán hiện trạng. Kiểm tra trực tiếp `data.js`, `index.html`, `scripts/build-seo.cjs`, `sitemap.xml`, `robots.txt`, `llms.txt` khi đụng đến Technical/On-page/Content.
3. **Thực thi theo Bộ tiêu chuẩn 15 Tiêu chí Vàng, AEO & RAG-Ready (Phần 3 & 5.1 Cẩm nang):**
   - **URL Slug:** Ngắn gọn, không dấu, gạch ngang `-`, chứa từ khóa chính.
   - **H1:** Duy nhất 01 thẻ H1 (`< 65` ký tự), chứa từ khóa chính ngay đầu.
   - **Sapo:** Trong 120–150 từ đầu tiên (công thức PAS hoặc 5W1H), chứa từ khóa chính trong 100 từ đầu.
   - **Mục lục (TOC) & Heading:** Tự động sinh từ H2/H3 có `id` Jump Links; phân cấp logic không nhảy cóc; H2/H3 ưu tiên dạng câu hỏi tự nhiên (Q&A) chứa từ khóa LSI.
   - **AEO (Top 0):** Có ít nhất 01 khối trả lời trực tiếp **42–55 từ** (Kim tự tháp ngược: `[Chủ thể] là...` → Cơ chế → Lợi ích) hoặc `<ol>`/`<ul>` hoặc bảng `<table>` (`<thead>/<th>/<tr>/<td>`).
   - **GEO (RAG-Ready):** Tính độc lập ngữ cảnh (không dùng *"như đã nói ở trên"*), mật độ dữ liệu cao (cm, kg, giá VND, gsm cotton, đổi size 7 ngày), văn phong trung lập khách quan, cập nhật năm hiện tại.
   - **Hình ảnh (Image SEO & AI Vision):** Định dạng `.webp`/`.avif`, `< 150KB` (`< 250KB` Hero), tên file kebab-case không dấu, 100% có `alt` (15–25 từ theo công thức `[Vật thể/Hành động] + [Bối cảnh/Thực thể]`) và khai báo `width`/`height` chống CLS.
   - **Liên kết & Anchor Text:** ≥ 3 Internal Links trong Topic Cluster + ≥ 1 External Link nguồn uy tín (Wikipedia, Google, W3C...) cho bài kiến thức. Tỷ lệ Anchor Text: 50% chính xác/ngữ cảnh, 30% thương hiệu/tự nhiên, 20% CTA (cấm *"xem thêm"*, *"bấm vào đây"*).
   - **Meta & Schema:** Title `< 60` ký tự, Description `145–155` ký tự có CTA; JSON-LD `@graph` (`ClothingStore`, `WebSite`, `Product`/`Offer`, `Article`, `FAQPage`, `BreadcrumbList`) hợp lệ 100%.
   - **Build & Kiểm định:** Bắt buộc chạy `npm run build` và `node scripts/verify-seo.cjs` sau khi sửa nội dung/template SEO.
4. **Cập nhật Tiến độ & Hiện trạng:** Ngay sau khi hoàn thành đầu việc (hoặc khi người dùng báo đã hoàn thành tác vụ ngoại sàn như GSC/GA4/GBP/Social), cập nhật `docs/SEO_ROADMAP_CHECKLIST.md` (đánh `[x]` + ghi 1 dòng vào **Changelog** với ngày `YYYY-MM-DD`, việc đã làm, chỉ số).
5. **Đề xuất Khuyến nghị Bước tiếp theo:** Cuối mỗi phiên, tóm tắt trạng thái và đề xuất **1–3 bước tiếp theo có tác động cao nhất** theo Plan 30 ngày & chu kỳ KPI.

---

## 3. Bộ 9 SOP Thực thi Nhanh (Tham chiếu Cẩm nang Phần 4)

| SOP | Nhiệm vụ | Chuẩn đầu ra bắt buộc |
|---|---|---|
| **SOP 01** | Nghiên cứu từ khóa & Search Intent | 1 Pillar + 4 Cluster, tối thiểu 15 từ khóa trải đủ 4 tầng Intent, không Keyword Cannibalization |
| **SOP 02** | Lập Outline SEO/AEO/GEO | 3 H1 `< 65` ký tự, Sapo PAS 120–150 từ, 1 khối AEO 40–55 từ, 1 bảng/list, 3 FAQ |
| **SOP 03** | Viết đoạn AEO giật Top 0 | Đúng **42–55 từ**, Kim tự tháp ngược, không câu mở sáo rỗng |
| **SOP 04** | Tối ưu Ảnh & Alt AI Vision | Tên file kebab-case, Title, Alt Text **15–25 từ**, Caption 1 câu |
| **SOP 05** | Sinh Schema JSON-LD | Cấu trúc `@graph` liên kết thực thể, chuẩn ISO 8601, test 0 lỗi Rich Results |
| **SOP 06** | Technical & CWV Audit | Phân tích gốc rễ & checklist 24h đưa về vùng xanh (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`) |
| **SOP 07** | Outreach Email Pitch | Subject `< 7` từ, cá nhân hóa, Win-Win value; 1 Email chính + 1 Follow-up sau 4 ngày (`< 60` từ) |
| **SOP 08** | Lọc Link Độc hại & Disavow | Phân loại domain rác (Spam Score `> 40%`), xuất `disavow.txt` UTF-8 chuẩn `domain:...` |
| **SOP 09** | Local SEO & Review Maps | NAP nhất quán 100%, phản hồi review trong 24h lồng từ khóa địa phương, GBP Post ~100 từ |

---

## 4. Khung Topic Cluster, Plan 30 Ngày & Nhịp Toolstack

### Topic Cluster & Từ khóa Trọng tâm
- **Pillar:** `quần áo trẻ em` (nhu cầu ~3x `thời trang trẻ em`, Nam Định & Thái Bình dẫn đầu 100/100 Trends), `thời trang trẻ em 1-6 tuổi`, `thử đồ trẻ em 3d`, `quần áo trẻ em Hải Hậu Nam Định`
- **Cluster 1 (Size & Số đo):** Bảng size 73–120, cân nặng (10kg, 12kg, 15kg, 18kg), đo giày tập đi & sneaker.
- **Cluster 2 (Phối đồ):** Set đi học mầm non, đi chơi cho bé trai & bé gái 1–6T.
- **Cluster 3 (Chất liệu & Bảo quản):** Cotton 100%, interlock, nỉ bông, cách giặt bền màu.
- **Cluster 4 (Local & BOFU):** Showroom Thị trấn Yên Định, Hải Hậu – ship 2H, đổi size 7 ngày (`HAIHAU2H`).

### Lộ trình 30 Ngày (3 Nhóm: Kỹ thuật Web | SEO Content | Kết nối Công cụ)
- **Ngày 1–2 (Khẩn cấp):** Sửa `bank` & `socialLinks` trong `data.js`, `sameAs` trong `index.html`, build & push; xóa sitemap `/` lỗi trên GSC, xác thực `sc-domain:khdst.io.vn`; bật Key Events GA4 (`size_calculate`, `add_to_cart`, `begin_checkout`, `zalo_click`) & kiểm tra 3 phiên Paid Search 0% engaged.
- **Ngày 3–7 (Tuần 1):** Tạo & xác minh GBP, thêm `GeoCoordinates` vào Schema; gắn link web lên Bio TikTok, Shopee, Fanpage, Zalo; tạo Google Alerts; nén 148 KiB ảnh Mobile & tách tải `studio3d.js`.
- **Ngày 8–14 (Tuần 2):** Rà soát 15 Tiêu chí Vàng cho 4 bài cũ + 13 sản phẩm; lồng `quần áo trẻ em` vào H2/H3 & Meta trang chủ + 4 trang tuổi; xuất bản **Bài 5 (AEO size)** + Video TikTok 45s; Request Indexing GSC/IndexNow; GEO Probing lần 1.
- **Ngày 15–21 (Tuần 3):** Xuất bản **Bài 6 (Phối đồ mầm non)** + Video thử đồ 3D; tối ưu thứ Hai GSC (đẩy từ khóa top 11–20); GBP Post & xin review khách tại shop; 1–2 backlink địa phương/Mẹ & Bé.
- **Ngày 22–30 (Tuần 4):** Xuất bản **Bài 7 (So sánh chất liệu)** + Carousel FB & **Bài 8 (Local BOFU Yên Định - Ship 2H)** + Video giá treo mã `HAIHAU2H`; GEO Probing lần 2; tổng kết KPI tháng 1.

### Nhịp Sử dụng Công cụ (Toolstack Cadence)
- **Trước mỗi lần Publish:** Google Rich Results Test + PageSpeed Insights + `verify-seo.cjs`.
- **Thứ Hai hàng tuần:** GSC Performance (lọc vị trí 11–20) + GA4 (Key Events, Engagement Time) + Google Alerts (Unlinked Mentions).
- **2 tuần/lần:** GEO Live Probing trên Perplexity AI, ChatGPT Search, Google AI Overviews + rà soát lỗi 404/Crawl trên GSC & Bing.
- **KPI Tháng 1–3:** Index GSC `> 85%` (≥ 20/23 URL) | PSI Mobile `≥ 90` (LCP `≤ 2.5s`, CLS `< 0.1`, INP `< 200ms`) | Top 0 Featured Snippets `3–5` | Organic Clicks `≥ +20%/tháng` | AI Citation `≥ 5` truy vấn.
