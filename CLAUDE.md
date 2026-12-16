# Rules dự án 14 Concept

@AGENTS.md

Website demo cho **14 Concept**, cho thuê studio chụp ảnh tại TP.HCM. Mục tiêu duy nhất là **đặt lịch / nhận tư vấn**.
Mọi thay đổi (code, nội dung, thiết kế, tính năng mới) **bắt buộc** tuân theo các rule dưới đây. Rule nào không làm được thì dừng lại và báo, không lặng lẽ bỏ qua.

---

## R0. Nguồn sự thật và thứ tự ưu tiên

1. **[docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)** là nguồn sự thật về phạm vi, dữ liệu và chức năng. Đọc nó trước khi làm bất kỳ việc gì.
2. Thứ tự ưu tiên khi có mâu thuẫn: **yêu cầu mới nhất của người dùng trong hội thoại** > `docs/REQUIREMENTS.md` > file rules này > thói quen/mặc định của agent.
3. Yêu cầu mới làm thay đổi phạm vi (thêm/bớt trang, chức năng, dữ liệu) thì làm theo thứ tự:
   **cập nhật `docs/REQUIREMENTS.md`** (thêm mã `F-xx` mới, ghi vào mục 13 "Nhật ký thay đổi") → rồi mới code.
4. Tính năng không có trong REQUIREMENTS và người dùng không yêu cầu thì **không làm** (không thêm giỏ hàng, đăng nhập, đa ngôn ngữ, blog… tự phát).

## R1. Không bịa dữ liệu kinh doanh

- Chỉ dùng số liệu đã xác nhận (✅) trong REQUIREMENTS: Zone 1 **200.000đ/giờ**; thảm **3,66m × 3m – 200.000đ/buổi**; **20+** phông canvas; phông giấy **miễn phí**; **4,7★ (31 đánh giá)**; Zone 4 mở **6/2026**, Zone 5 mở **12/2026**; tặng **1 giờ makeup khi book từ 2 giờ**; SĐT **0899 473 747**.
- Dữ liệu ⚠️ chưa có (giá zone 2–5, địa chỉ chi tiết, giờ mở cửa, diện tích, quy định cọc/hủy…):
  để giá trị `null` trong `data/`, UI hiển thị **"Liên hệ"** / **"Đang cập nhật"**, kèm comment `// TODO(data): <cần gì>`.
- **Cấm**: bịa đánh giá có tên người thật, bịa brand khách hàng, bịa địa chỉ/giá trông như thật. Ảnh minh họa tạm phải đặt trong `public/images/placeholder/` để dễ thay.
- Không hiển thị thông tin nội bộ: tên người liên hệ (Lê Ngọc Thanh Phong), mã DN, tên sale, việc khách đang chạy quảng cáo.

## R2. Một nguồn dữ liệu duy nhất

- Toàn bộ nội dung kinh doanh nằm trong `data/` (TypeScript có kiểu, theo mô hình ở REQUIREMENTS mục 9):
  `data/site.ts` (tên, SĐT, Zalo, Messenger, Facebook), `data/locations.ts`, `data/zones.ts`, `data/backdrops.ts`, `data/pricing.ts`, `data/faq.ts`, `data/lookbooks.ts`.
- **Không hard-code** giá, SĐT, địa chỉ, link mạng xã hội trong component. Luôn import từ `data/`.
- Định dạng tiền/ngày qua helper trong `lib/format.ts` (`formatVND(200000)` → `200.000đ`; ngày `dd/mm/yyyy`; giờ 24h).

## R3. Stack và quy ước kỹ thuật

Stack cố định: **Next.js 16.4 (App Router) · React 19.3 · TypeScript strict · Tailwind CSS 4 · Ant Design 6**. Không đổi stack hay thêm thư viện lớn khi chưa hỏi người dùng.

- **Next.js 16 khác dữ liệu huấn luyện** (xem AGENTS.md). Trước khi dùng API Next, đọc docs trong `node_modules/next/dist/docs/` hoặc kiểm tra type trong `node_modules/next`. Chú ý:
  - `cacheComponents: true` đang bật trong `next.config.ts`: dữ liệu động/runtime (cookies, headers, searchParams, `Date.now()`…) phải nằm trong `<Suspense>` hoặc dùng `'use cache'` đúng cách.
  - `params` / `searchParams` là **Promise**; dùng helper type toàn cục `PageProps<'/route'>`, `LayoutProps<'/route'>`.
- **Server Component mặc định.** Chỉ thêm `'use client'` cho component cần state/sự kiện/browser API (form, bộ lọc, lịch, lightbox, nút nổi, Pixel). Tách phần client thành component lá nhỏ; **không** đặt `'use client'` ở `page.tsx`/`layout.tsx`. ([app/page.tsx](app/page.tsx) hiện đang `'use client'`, phải bỏ khi dựng trang chủ.)
- Import dùng alias `@/` (vd. `@/data/zones`). Không dùng `any`; không tắt ESLint trừ khi có comment giải thích.
- Cấu trúc thư mục:
  ```
  app/                 # routes theo REQUIREMENTS mục 8 (slug tiếng Việt không dấu)
  components/
    layout/            # Header, Footer, FloatingContact
    sections/          # các khối trang chủ (Hero, Usp, ZoneGrid, Lookbook...)
    ui/                # thành phần nhỏ dùng lại
  data/                # nội dung kinh doanh (R2)
  lib/                 # format, pixel, helpers
  public/images/       # zones/, backdrops/, lookbooks/, brand/, placeholder/
  ```
- Tên file component `PascalCase.tsx`; route và slug `kebab-case` không dấu (`/khong-gian/zone-1`, `/phong-nen`, `/bang-gia`, `/dat-lich`, `/lien-he`, `/hoi-dap`).
- **Ant Design** dùng cho thành phần tương tác phức tạp (DatePicker, Select, Form, Modal, Drawer). **Tailwind** dùng cho layout và trình bày. Giữ thứ tự `@layer theme, base, antd, components, utilities` trong `globals.css`. Theme antd (màu, font, bo góc) cấu hình qua `ConfigProvider` cho khớp token ở R4, và đặt locale `vi_VN`.
- Ảnh luôn dùng `next/image`, có `sizes` đúng. Ảnh hero/LCP đánh dấu ưu tiên tải. Không dùng `<img>` thô.

## R4. Thiết kế (bắt buộc nhất quán)

- Phong cách: **tối giản editorial/gallery**, nhiều khoảng trắng, **ảnh không gian lớn tràn màn hình**.
- Màu (khai báo một lần thành token trong `@theme` của [app/globals.css](app/globals.css), không dùng mã màu rời rạc trong component):
  - `cream #F3EFE7` (nền chính) · `paper #FAF8F4` (nền xen kẽ) · `line #DFD8CA` (kẻ mảnh 1px) · `beige #D8C8B2` (nền khối phụ, tag)
  - `charcoal #1F1E1C` (chữ) · `ink-soft #5E5A54` (chữ phụ) · `navy #1F2F4F` (**CTA chính**, màu nhấn duy nhất của khung Swiss)
  - `wood #8B6A4E` **chỉ để trang trí** (kẻ nhấn, icon), **không dùng cho chữ** (4.29). Chữ/giá màu gỗ dùng `wood-deep #6E5038`.
  - Trên nền `beige` chỉ dùng chữ `charcoal`. Viền input ≥ 3:1 (dùng `ink-soft`), không dùng `line` làm viền input.
- Hệ style (chi tiết ở REQUIREMENTS 6.2): Swiss Modernism 2.0 làm khung; Exaggerated Minimalism **chỉ** cho hero/đầu trang zone; Editorial Grid cho hero (collage), USP (dải ảnh cắt chéo), lookbook/gallery; tổng quan zone là carousel ghim theo cuộn (`.zone-stack`); Conversion-Optimized cho đặt lịch/bảng giá (cấm khan hiếm giả, đếm ngược); Social Proof chỉ dùng số liệu thật; Micro-interactions 150–200ms có `active:` phản hồi.
  - Bản JS của token (cho theme antd, metadata) ở `lib/tokens.ts`. Đổi màu thì sửa **cả hai nơi**.
- Nhịp section (đã chốt): nền xen kẽ cream → paper → cream…; padding dọc mobile/desktop: 32px / 48px (hai section cùng nền liền nhau chỉ tính một lần); tiêu đề → nội dung 32px / 48px; gap lưới 16–20px / 28–32px; bo góc 6px + viền 1px `line`. Tiêu đề section luôn dùng `components/ui/SectionHeading.tsx`, khung lưới luôn dùng `components/ui/Container.tsx` (rộng tới 2200px để màn hình lớn không dư khoảng trống).
- **Không để 1 chữ rớt xuống dòng cuối**: mọi tiêu đề và đoạn văn bọc qua `nb()` (`lib/typography.ts`). CSS `text-wrap: balance/pretty` là lớp bảo vệ thứ hai.
- Font: **sans-serif gọn, giống logo**, **bắt buộc có subset `vietnamese`** (vd. Be Vietnam Pro, Inter, Manrope qua `next/font/google`). Thay font Geist mặc định. Không dùng font serif hay script trang trí.
- Không gradient sặc sỡ, không màu neon, không bóng đổ nặng, không icon emoji trong UI. Bo góc nhỏ hoặc vuông để hợp chất gallery.
- Animation: **dùng lại hệ thống có sẵn** trong `globals.css` (`data-reveal="up|left|right|flip|grow-x|grow-c|blur"`, `.reveal-zoom`, `.lightbox-fade`, `.deco-float`, biến `--reveal-delay`). Không thêm thư viện animation. Phải giữ hỗ trợ `prefers-reduced-motion`.
- **Mobile-first**: thiết kế và kiểm tra ở 375px trước. Nút bấm ≥ 44px. Nút liên hệ nổi (F-07) không được che CTA/nút gửi form.

## R5. Nội dung và ngôn ngữ

- Chỉ **tiếng Việt**, đủ dấu, đúng chính tả. `<html lang="vi">`. Thông báo lỗi form, `alt` ảnh, metadata đều bằng tiếng Việt.
- Giọng văn: thân thiện, ngắn gọn, chuyên nghiệp, xưng "14 Concept" / "bạn". Không phóng đại ("số 1", "rẻ nhất") khi không có căn cứ.
- Viết đúng tên: **14 Concept**, **Zone 1 … Zone 5**, **Blanke – Lookbook 34**.
- Mỗi trang phải có ít nhất một CTA dẫn tới đặt lịch hoặc Zalo/Messenger/Gọi (mục tiêu R0).

## R6. Quy tắc theo chức năng (mã F-xx trong REQUIREMENTS)

- **F-03 Form đặt lịch** có đủ: zone, ngày, khung giờ, số người, ghi chú, họ tên, SĐT/Zalo (validate SĐT VN). Ngày quá khứ không chọn được. Book ≥ 2 giờ thì hiện ghi chú "Tặng 1 giờ makeup". Demo không có backend: sau khi gửi hiện xác nhận và cho mở Zalo/Messenger với nội dung soạn sẵn.
- **F-02 Lịch trống** ở bản demo dùng dữ liệu giả lập trong `data/` hoặc `lib/`, đặt tên rõ `mock…` và comment `// MOCK: thay bằng API thật`.
- **F-04 Phông nền**: bộ lọc màu chạy phía client, mỗi item hiển thị **mã + giá**; phân biệt *miễn phí tại studio / cho thuê toàn quốc / bán*.
- **F-07 Nút nổi** Zalo (`https://zalo.me/0899473747`), Messenger, Gọi (`tel:+84899473747`) có mặt ở mọi trang.
- **F-10 Facebook Pixel**: ID lấy từ `NEXT_PUBLIC_FB_PIXEL_ID`, không có ID thì không load script và không lỗi. Mọi event đi qua `lib/pixel.ts`: `PageView` (đổi route), `ViewContent` (trang zone), `Schedule`/`Lead` (gửi form), `Contact` (bấm Zalo/Messenger/Gọi). Tải script bằng `next/script`, không chặn render.
- **F-13 SEO**: mỗi route có `metadata` (title dạng `"<Trang> | 14 Concept"`, description, Open Graph ảnh). Có JSON-LD `LocalBusiness` cho 2 cơ sở. Sửa `metadata` trong [app/layout.tsx](app/layout.tsx) (đang là "Booking Homestay" của template).

## R7. Quy trình mỗi lần thay đổi

1. Đọc `docs/REQUIREMENTS.md` và xác định mã `F-xx`/`NF-xx` liên quan.
2. Kiểm tra code hiện có để tái sử dụng component, token, data trước khi tạo mới.
3. Code theo R1–R6.
4. Chạy `npm run lint` và `npm run build`. Cả hai phải sạch lỗi. Thay đổi UI thì kiểm tra thêm ở 375px và 1440px.
5. Thêm/đổi phạm vi thì cập nhật REQUIREMENTS (mục 7/8/11/13). Lấy được dữ liệu ⚠️ thì cập nhật cả `data/` lẫn REQUIREMENTS (đổi ⚠️ thành ✅).
6. Báo cáo ngắn: đã làm gì, mã F-xx nào, còn `TODO(data)` nào.

## R8. Definition of Done (checklist trước khi coi là xong)

- [ ] Đúng phạm vi REQUIREMENTS, không có tính năng tự phát.
- [ ] Không có số liệu bịa; dữ liệu thiếu đã để `null` + `TODO(data)`.
- [ ] Không hard-code nội dung kinh doanh ngoài `data/`.
- [ ] Màu/font chỉ dùng token; tiếng Việt hiển thị đúng dấu.
- [ ] Responsive 375px → 1440px; tương phản AA; ảnh có `alt`; form có label.
- [ ] Có CTA đặt lịch/liên hệ; nút nổi hoạt động; event Pixel đúng.
- [ ] `npm run lint` và `npm run build` pass.
