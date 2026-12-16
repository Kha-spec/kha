---
name: khdst-seo
description: >-
  Skill vận hành SEO – AEO – GEO toàn diện cho dự án Kh_DTS Kids Studio (https://www.khdst.io.vn/).
  Kích hoạt khi người dùng yêu cầu triển khai SEO, viết bài Cẩm nang chuẩn AEO/GEO, tối ưu sản phẩm,
  cập nhật Schema/Sitemap/Technical SEO, kiểm tra hoặc cập nhật tiến độ SEO, hoặc xin khuyến nghị bước tiếp theo.
---

# KHDST-SEO — Quy trình Vận hành SEO – AEO – GEO Toàn diện

Skill này điều phối toàn bộ hoạt động SEO, Answer Engine Optimization (AEO) và Generative Engine Optimization (GEO) cho **Kh_DTS Kids Studio** dựa trên cẩm nang chuẩn 12 chuyên đề (`cam_nang_seo_geo_aeo_ai_execution.md`).

## 1. Thông tin Cốt lõi Dự án (Source of Truth)
- **Website:** `https://www.khdst.io.vn/` (Deploy trên Vercel, cleanUrls)
- **Thương hiệu / Thực thể:** `Kh_DTS Kids Studio` (`Kh_DTS Kids`)
- **Sản phẩm:** Thời trang trẻ em 1–6 tuổi (1–2T, 3–4T, 5–6T | Size 73–120), thử đồ 3D trực tiếp
- **Địa phương (Local NAP):** `Thị trấn Yên Định, Hải Hậu, Nam Định` | Hotline: `0397.221.170` | Zalo: `https://zalo.me/0397221170`
- **Tracking:** GA4 `G-ELBKF19EJC` (`trackGA4()` trong `app.js`), GSC verification trong `index.html`
- **Build SSG SEO:** `npm run build` (chạy `scripts/build-seo.cjs` xuất HTML tĩnh cho danh mục, `/cam-nang/*`, `/san-pham/*` và cập nhật `sitemap.xml`)
- **Bảng theo dõi tiến độ:** `docs/SEO_ROADMAP_CHECKLIST.md`

---

## 2. Quy trình Bắt buộc Khi Kích hoạt Skill

Mỗi lần làm việc với bất kỳ tác vụ SEO nào của dự án, thực hiện đúng 5 bước sau:

1. **Đọc tiến độ hiện tại:** Đọc `docs/SEO_ROADMAP_CHECKLIST.md` để nắm chính xác hạng mục nào đã xong (`[x]`), hạng mục nào đang mở (`[ ]`), và các số liệu/ghi chú gần nhất.
2. **Đối chiếu mã nguồn thực tế:** Không suy đoán hiện trạng. Kiểm tra trực tiếp `data.js`, `index.html`, `scripts/build-seo.cjs`, `sitemap.xml`, `robots.txt` khi đụng đến Technical/On-page/Content.
3. **Thực thi theo Bộ tiêu chuẩn 15 Tiêu chí Vàng & RAG-Ready:**
   - **URL Slug:** Ngắn gọn, không dấu, gạch ngang `-`, chứa từ khóa chính.
   - **H1:** Duy nhất 01 thẻ H1 (< 65 ký tự), chứa từ khóa chính ngay đầu.
   - **Sapo:** Trong 150 từ đầu tiên, chứa từ khóa chính tự nhiên.
   - **Mục lục (TOC):** Tự động từ H2/H3, có ID hỗ trợ Jump Links.
   - **AEO (Top 0):** Có ít nhất 01 khối trả lời trực tiếp **45–55 từ** (Inverted Pyramid) hoặc 01 bảng `<table>` tóm tắt thông số.
   - **GEO (RAG-Ready):** Số liệu dẫn chứng cụ thể (cm, kg, giá VND, gsm vải, chính sách đổi size 7 ngày), văn phong trung lập, khách quan.
   - **Hình ảnh (Image SEO):** Định dạng `.webp`, dung lượng < 150KB, tên file chuẩn, 100% có `alt` mô tả ngữ cảnh và `width`/`height` chống CLS.
   - **Liên kết:** ≥ 3 Internal Links trong Topic Cluster (Anchor Text tự nhiên) + ≥ 1 External Link nguồn uy tín khi viết bài kiến thức.
   - **Meta:** Title < 60 ký tự, Description 145–155 ký tự có CTA.
   - **Schema JSON-LD:** Đầy đủ `BreadcrumbList`, `Product`/`Offer` (VND), `Article`, `FAQPage`, `ClothingStore` — không lỗi cú pháp.
   - **Build kiểm chứng:** Nếu sửa nội dung hoặc template SEO, bắt buộc chạy `npm run build` và kiểm tra file xuất ra.
4. **Cập nhật Tiến độ & Hiện trạng:** Ngay sau khi hoàn thành bất kỳ đầu việc nào (hoặc khi người dùng báo đã hoàn thành tác vụ ngoại sàn như GSC/GA4/GBP/Social), cập nhật `docs/SEO_ROADMAP_CHECKLIST.md`:
   - Đánh dấu `[x]` cho mục đã xong.
   - Ghi thêm 1 dòng vào phần **Nhật ký Cập nhật Tiến độ** (ngày `YYYY-MM-DD`, việc đã làm, kết quả/chỉ số).
5. **Đề xuất Khuyến nghị Bước tiếp theo:** Cuối mỗi phiên, luôn tóm tắt trạng thái và đề xuất **1–3 bước tiếp theo có tác động cao nhất** dựa trên giai đoạn hiện tại của `docs/SEO_ROADMAP_CHECKLIST.md` và chu kỳ KPI (Tháng 1–3).

---

## 3. Khung Topic Cluster & KPI Chuẩn

- **Pillar:** `thời trang trẻ em 1-6 tuổi`, `thử đồ trẻ em 3d`, `quần áo trẻ em Hải Hậu Nam Định`
- **Cluster 1 (Size & Số đo):** Bảng size 73–120, cân nặng (10kg, 12kg, 15kg, 18kg), đo giày tập đi & sneaker.
- **Cluster 2 (Phối đồ):** Set đi học mầm non, đi chơi cho bé trai & bé gái 1–6T.
- **Cluster 3 (Chất liệu & Bảo quản):** Cotton 100%, interlock, nỉ bông, cách giặt bền màu.
- **Cluster 4 (Local & BOFU):** Showroom Thị trấn Yên Định, Hải Hậu – ship 2H, đổi size 7 ngày.

**KPI Mục tiêu Tháng 1–3:**
- Index GSC: `> 85%` URL trong `sitemap.xml` (≥ 20/23 URL)
- PageSpeed Insights Mobile: `≥ 90` (LCP `≤ 2.5s`, CLS `< 0.1`)
- Featured Snippets (Top 0): `3–5` truy vấn
- Organic Clicks: Tăng trưởng `≥ 20%/tháng`
- AI Citation (GEO): Xuất hiện trong `≥ 5` truy vấn trên Perplexity / ChatGPT Search / Google AI Overviews
