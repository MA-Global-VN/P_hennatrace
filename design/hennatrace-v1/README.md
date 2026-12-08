Henna Trace là app vẽ henna theo nét bằng camera (iOS + Android, chỉ dọc): chọn mẫu → đặt điện thoại trên cốc phía trên bàn tay → mẫu mờ đè lên hình thật → tô theo. Cảm giác: **ấm, thủ công, lễ hội nhưng gọn** — như cuốn sổ mẫu của thợ henna. Không lòe loẹt, không giống app game. Không quảng cáo, không tài khoản, không mạng.

## Nguyên tắc thiết kế

1. **Không gì che mẫu lúc vẽ.** Màn Trace và Lightbox tối giản tuyệt đối: nút tròn gom vào cột phải và thanh dưới, vùng giữa để trống cho mẫu, ẩn được hết nút ("Hide controls").
2. **Chạm nhầm không làm mẫu trôi.** Ghim vị trí và Khoá màn luôn trong tầm tay; mở khoá bằng giữ 2 s có vòng tiến độ.
3. **Một việc chính mỗi màn.** Tối đa một nút Primary `henna` mỗi màn.
4. **Hoạ tiết henna tiết chế.** Nét henna mảnh chỉ ở Onboarding, thẻ dịp, trạng thái rỗng, splash — không rải khắp nơi.
5. **Riêng tư nhìn thấy được.** Nói rõ ảnh ở lại trên máy, không xin quyền thư viện ảnh.

## Nội dung & giọng văn

- Chữ trên giao diện **tiếng Anh**, viết hoa chữ đầu câu: "Trace on hand", "Save & add to Photos", "No designs match". Tên mẫu viết hoa từng từ: "Lotus Palm Bloom".
- Ngắn, ấm, trực tiếp, nói với "you": "Snap a photo when you finish tracing — it'll appear here."
- Nút bắt đầu bằng động từ. Không dấu chấm than, không emoji, không cường điệu.
- Số liệu dạng gọn: "Palm · Easy · ~10 min", "Step 2 of 4 · Big flowers", "● 03:24", "Using 184 MB".
- An toàn henna là thông tin, không phải tư vấn: luôn kèm "This is general information, not medical advice." trên trang an toàn; không bao giờ hứa "an toàn cho da".

## Màu

Hai theme `light` (giấy kem) và `dark` (nâu đen), theo máy — **trừ** Trace (luôn tối trên camera) và Lightbox (luôn trắng).

- Nền màn `paper`; thẻ, sheet, thanh tab `paper-raised`; ảnh mẫu và ô tìm `paper-sunken`.
- Chữ chính `ink`, chữ phụ `ink-muted`; link và nút chữ `henna-text`.
- Màu chính `henna` (chữ trên nó `on-henna`): nút chính, tab đang chọn, thanh trượt, thẻ dịp.
- Điểm nhấn `turmeric` (chữ `on-turmeric`): chip lọc đang chọn, ghim đang bật — luôn kèm icon check, không chỉ dựa vào màu.
- `leaf` ít dùng, chỉ cho thành công ("Saved ✓"). `danger` / `danger-text` chỉ cho phá huỷ và lỗi.
- Nét mẫu henna trong thẻ: `pattern-ink` trên `paper-sunken`.
- Màn Trace: nút `trace-scrim` + `trace-ink`, đang bật `trace-active`, quay `record`. Màu nét mẫu đè: `overlay-black` · `overlay-white` · `overlay-henna` · `overlay-red`.
- Mọi cặp chữ/nền ở token đạt ≥ 4.5:1 cả hai theme; viền điều khiển `line-strong` ≥ 3:1.

## Chữ

- Tiêu đề: **Fraunces** (serif mềm, cảm giác thủ công) — `display` cho onboarding/splash, `title-lg` cho màn cấp tab, `title` cho tên mẫu, tiêu đề hộp thoại, trạng thái rỗng.
- Thân: **Figtree** — `heading`, `body`, `label`, `body-sm`, `caption`, `overline`.
- Cả hai từ Google Fonts (OFL); đóng gói vào app, không tải mạng. Không dùng font Ấn / Ả Rập giả.
- Chữ phóng tới 200 % không vỡ: lưới thẻ về 1 cột từ 160 %, nút cao lên theo chữ.

## Khoảng cách, bo góc, bóng

- Lề màn `space-4` (16), khe lưới `space-3` (12), giữa khối `space-5`, nhóm lớn `space-6`.
- Bo: thẻ `radius-lg` (16), ô nhập `radius-md`, sheet/hộp thoại `radius-xl`, nút/chip `radius-pill`.
- Bóng rất nhẹ: `shadow-card` cho thẻ, `shadow-sheet` cho sheet/hộp thoại/menu. Không viền màu bên trái thẻ.
- Vùng chạm ≥ `tap-min` (48 dp); màn 320 dp rộng vẫn đủ nút.

## Iconography

Bộ icon gốc nét 24 px, stroke 1.8, đầu nét tròn, `currentColor` — `HennaTrace.icon(name, size)`; xem thẻ **Icons**. Khi làm app, xuất ra SVG/vector drawable từ chính các path này. Không dùng emoji làm icon.

## Hoạ tiết & hình ảnh

- Mẫu henna là **nét SVG gốc** ("Henna Trace original"), chia bước luỹ tiến — `HennaTrace.pattern(id, {step})`; xem thẻ **HennaPatterns**.
- Thẻ mẫu: nét nâu `pattern-ink` trên nền kem có vân giấy nhẹ, bo 16, bóng rất nhẹ.
- Ảnh kết quả mẫu trong mockup dùng render mẫu trên giấy / bàn tay minh hoạ, **không** dùng ảnh tay người thật lấy từ mạng, không ảnh AI.

## Màn Trace (S-05) và Lightbox (S-06)

- Camera toàn màn; status bar mờ trên nền gradient tối; không thanh tab.
- Thanh trên ≤ 56 dp: ← · tên mẫu (1 dòng) · "Hand | Paper" · ⋯.
- Cột phải nút tròn 48 dp: Đèn · 1× · Lật · Lưới · Màu nét · Ghim · Khoá màn; "Hide controls" ngay dưới thanh trên. Khung 320×640: đèn + zoom chuyển sang góc trái.
- Thanh dưới: Opacity → bước (khi > 1 bước) → Timelapse · Chụp · Ảnh cuối.
- Nét bước hiện tại theo độ mờ đã chọn, bước trước 50 %. Mặc định On hand: trắng 55 %; On paper: đen 75 %; Lightbox: đen 100 % nền trắng.
- Phải vẽ riêng các trạng thái: Hide controls, Locked, đang quay, tạm dừng, quyền camera, camera lỗi, coach marks, thẻ an toàn.

## Nền tảng

- Một thiết kế cho cả iOS và Android; dùng điều khiển hệ thống ở chỗ hệ thống quen: bộ chọn ảnh, hộp quyền, share sheet, nút Back Android (khi khoá màn: chỉ nhắc "Hold the lock to unlock").
- Status bar và home indicator tôn trọng safe area; khung thiết kế 360×800 và 320×640.

## Dùng hệ thống này

- Token ở `tokens.json` (CSS: `tokens.css`, biến `--paper`, `--henna`…; lớp chữ `.title`, `.body`…).
- `components/bundle.css` là bộ lớp UI `ht-*` (nút, chip, thẻ, sheet, điều khiển Trace) chỉ dùng biến token.
- `components/bundle.js` gán `window.HennaTrace`: `icon()`, `pattern()`, `appIcon()`, `screens.*()` (mockup từng màn S-01…S-19), `kit.*()` (bảng thành phần) và `render(html)`.
- Thẻ **S01…S19** là mockup Hi-Fi theo `product.md`; giao diện: mockup thắng, nghiệp vụ / dữ liệu: `product.md` thắng.
