# A002-henna — Đối chiếu mockup Hi-Fi v1 ↔ product.md

> Nguồn: `SOURCE.md` (artifact version `1796717803-e844`). Đọc mã `components/bundle.js` (`HennaTrace.screens.*`) + README
> từng thẻ, rồi xem `index.html`. Ngày 2026-12-08. Luật: **giao diện → theo mockup**; **nghiệp vụ / dữ liệu → theo product.md**.

## 1. Kết luận nhanh
- **Đủ 20/20 màn** (S-01…S-19 + S-02a), đủ app icon + splash, khung 360×800 và 320×640, chữ 200 % (S-02/S-04/S-08).
  82 khung máy, sáng + tối (mọi màn đọc biến token nên `index.html` vẽ được bản tối cho cả những màn mockup chỉ vẽ sáng).
- **Trạng thái bắt buộc §9: đủ** (bảng §3). Thiếu vài trạng thái phụ — dựng theo mẫu sẵn có (§4.2), không cần vẽ thêm.
- **4 việc cần Phương quyết** (§5) — đều nhỏ, có đề xuất.
- **Mẫu henna:** 12 mẫu khớp đúng §8 (tên, vị trí, độ khó, số bước) và §3.1 (khung, bước luỹ tiến, phút, phong cách, dịp);
  nét sạch, dùng làm **thư viện hình gốc + 12 mẫu đầu** cho bộ sinh 2B được; còn đơn giản so với mehndi thật (§6).

## 2. Bảng màn
| Màn | Bảng mockup (`screens.*`) | Kết quả | Ghi chú |
|---|---|---|---|
| S-01 Onboarding | `onboarding` (3 trang + tối) | Có | Thêm nút "Next" trang 1–2, dòng phụ dưới mỗi gạch trang 2 → theo mockup |
| S-02 Library | `library` (đầu trang, cuộn + toast, tối, rỗng) | Có · lệch nhỏ | Nút "Filters" đứng **trước** chip vị trí; chữ rỗng "Try fewer filters or a different word." → theo mockup |
| S-02a Collection | `collection` (+ biến thể thẻ dịp) | Có · lệch nhỏ | Thẻ dịp tách "Coming up" (overline) + "Diwali · in 12 days"; **thẻ đổi màu nghệ khi dịp ≤ 3 ngày** (luật hiển thị mới) → theo mockup |
| S-03 Filters | `filters` (sheet, menu sắp xếp, đã lọc) | Có | Sheet có thêm nút ×: đóng kiểu nào cũng = áp dụng như "Show" → theo product.md |
| S-04 Pattern detail | `detail` (sáng, cuộn, Steps, tối) | Có · **lệch** | Thêm nút "⋯" và link "See all" ở "Your results" — product.md không định nghĩa → §5 Q2, Q3 |
| S-05 Trace | `trace` + `traceStates` | Có · thiếu nhỏ | Thiếu menu "⋯" (Reset position / Drawing on / Tips / Design info) và coach mark thứ 3 → §4.2. "%" độ mờ hiện thường trực (product: hiện khi kéo) → theo mockup |
| S-06 Lightbox | `lightbox` (thường, lưới + Bold, lần đầu, khoá) | Có · lệch nhỏ | Hàng bước **không có nút "All"** → theo product.md (thêm "All" như S-05). Hộp lần đầu thêm nút "Lock screen" → theo mockup |
| S-07 Import | `import` (3 bước, xử lý/lỗi, huỷ) | Có | Detail mặc định 5 (mockup ghi 6 chỉ là ví dụ). Camera bị từ chối → ẩn "Take a photo" (chưa vẽ, hiển nhiên) |
| S-08 Save result | `save` (sheet, gõ tên, hỏi bỏ, đã lưu) | Có | Thêm chip "+ Someone else" để gõ người mới → theo mockup |
| S-09 Timelapse | `timelapse` (ghép, xem trước, lỗi, thiếu bộ nhớ, Back khi quay) | Có · **thiếu trường** | Xem trước **thiếu "Note"** và chip Occasion chỉ 4/6 → theo product.md (đủ trường như S-08). Lỗi ghép thêm "Discard video" → theo mockup |
| S-10 Favorites | `favorites` (yêu thích, My designs + menu, 2 rỗng, xoá) | Có · **lệch** | Menu "⋯" thêm "Trace on paper" → theo mockup. Chạm thẻ My design đi đâu: chưa rõ → §5 Q1. Hộp "Rename" chưa vẽ → §4.2 |
| S-11 My henna | `myhenna` (lưới, sheet For, rỗng) | Có | "Start tracing" → tab Library (hiển nhiên) |
| S-12 Result detail | `result` (ảnh, video tối, mẫu đã xoá, hỏi xoá, Edit) | Có | "Edit" + "Share" lên thanh trên, "Share" lặp ở hàng nút → theo mockup |
| S-13 Settings | `settings` (sáng, cuộn tối, sheet radio) | Có | "Using 184 MB" làm dòng phụ của "Delete all data" → theo mockup |
| S-14 Backup | `backup` (thường, đang chạy, khôi phục, mật khẩu, lỗi) | Có | Lỗi hiện bằng toast đỏ → theo mockup. "Backup saved" chưa vẽ → §4.2 |
| S-15 How to trace | `help` | Có | 6 thẻ (product ghi "5 thẻ" nhưng liệt kê 6) + "Replay onboarding" |
| S-16 Safety | `help` | Có | Đủ 6 ý §3.12 + "This is general information, not medical advice." |
| S-17 Credits | `help` | Có | Danh sách thư viện trong mockup chỉ minh hoạ — app sinh tự động lúc build |
| S-18 Privacy | `help` | Có | "Contact the developer · M&A Global VN" |
| S-19 Delete all | `deleteAll` (nút tắt / bật) | Có | Đủ |
| Icon + splash | `brand` | Có | Xem §7.3 (splash cần xuất ảnh) |
| 320×640 | `compact` (Library, Trace, Detail) | Có | Trace: đèn + zoom sang góc trái |
| Chữ 200 % | `largeText` (S-02, S-04, S-08) | Có | Lưới 1 cột |

## 3. Trạng thái bắt buộc (§9)
| Trạng thái | Có? | Ở đâu |
|---|---|---|
| Trace: Hide controls | ✓ | `trace` — chỉ mẫu + nút mắt mờ góc trên phải |
| Trace: Locked | ✓ | `trace` — ổ khoá góc dưới phải, vòng tiến độ vàng, nhắc "Hold the lock to unlock"; Lightbox khoá ✓ |
| Trace: đang quay | ✓ | `traceStates` — "03:24" chấm đỏ, ‖ + ■, ghim tự bật, Hand/Paper + Lật + Zoom mờ, toast "Stop recording to change this" |
| Trace: tạm dừng | ✓ | banner "Recording paused" + "Resume" |
| Quyền camera (xin / từ chối) | ✓ | "Allow camera" · "Camera is off" + "Open settings" + "Use Lightbox instead" |
| Camera lỗi | ✓ | "Camera unavailable" + "Try again" |
| Coach marks | ✓ (2/3) | thiếu "Lock the screen while you draw" → §4.2 |
| Thẻ an toàn On hand | ✓ | mockup có lớp phủ tối sau thẻ — product: **không chặn** → bỏ lớp phủ chặn chạm (nghiệp vụ → theo product.md) |
| AE/AF lock | ✓ | vòng + nhãn "AE/AF LOCK" (vòng lấy nét 0,8 s dùng cùng kiểu) |
| Ghép video | ✓ | "Making your timelapse… 42%" + "Cancel"; lỗi ghép; thiếu bộ nhớ; "Stop recording and leave?" |
| Sheet lọc | ✓ | `filters` |
| Hộp thoại xoá | ✓ | xoá mẫu nhập, xoá kết quả, bỏ ảnh, bỏ ảnh nhập, khôi phục |
| Toast | ✓ | "Added to Favorites", "Saved to My henna and Photos", "Backup in progress", toast lỗi |
| Sáng + tối | ✓ | mọi màn (Trace luôn tối, Lightbox luôn trắng) |
| Chữ 200 % S-02/S-04/S-08 | ✓ | `largeText` |
| Khung 320×640 | ✓ | `compact` |
| Icon + splash | ✓ | `brand` |

## 4. Chỗ lệch & cách xử lý
### 4.1 Giao diện → theo mockup (ghi để 3B–3D không "sửa lại" theo product.md)
- Library: "Filters" đứng đầu hàng chip; empty text dài hơn. Thẻ dịp: overline + tiêu đề tách dòng; nền nghệ khi ≤ 3 ngày.
- Onboarding có "Next"; S-04 "Drawing on" có dòng phụ "Flips the design for your left hand"; Lightbox lần đầu có nút "Lock screen".
- S-05: % độ mờ luôn hiện; nút "Show" khi ẩn điều khiển là icon mắt (không chữ). S-08 chip "+ Someone else".
- S-10 menu thêm "Trace on paper"; S-12 Edit/Share trên thanh trên; S-14 lỗi bằng toast đỏ; S-09 lỗi thêm "Discard video".
### 4.2 Thiếu nhỏ — dựng theo mẫu có sẵn, không cần Phương vẽ thêm
- S-05 menu "⋯": dùng `ht-menu` (như menu sắp xếp) với 4 mục §5 S-05. Coach mark 3 "Lock the screen while you draw": `ht-tcard` mũi tên phải chỉ ổ khoá.
- Tự dừng ở 60 phút: hộp thoại 1 nút (như "Not enough storage"). Hỏi lại khi "Cancel" lúc ghép và "Discard" ở S-09: `dialog` 2 nút đỏ phải.
- Toast "Can't save to Photos — allow it in Settings" + hành động: `toast(text, act)` đã hỗ trợ nút. S-14 "Backup saved": toast + `leaf`.
- S-10 "Rename": hộp thoại có ô nhập (kiểu hộp mật khẩu S-14). Zoom 0.5× khi máy có ống góc rộng: nút xoay vòng 0.5×/1×/2×.
### 4.3 Nghiệp vụ → theo product.md
- S-09 xem trước phải có **Note** và đủ 6 Occasion. S-06 hàng bước có **"All"**. Thẻ an toàn On hand **không chặn** chạm.
- S-03: × / vuốt / chạm nền đều = áp dụng. Detail mặc định 5. Số liệu trong mockup (14 designs, 152 MB…) là ví dụ.

## 5. Cần Phương quyết (có đề xuất)
- **Q1 — Chạm thẻ mẫu nhập (S-10 My designs) mở gì?** Product.md chỉ nói nhấn giữ / "⋯" → Rename, Delete.
  A) S-04 rút gọn: ảnh nét, tên, ngày, 3 nút vẽ, "Drawing on" — không chip / mẹo / ghi nguồn **(đề xuất: một màn chung, mẫu nhập
  dùng được cả 3 chế độ như §3.9)** · B) vào thẳng S-05 On paper · C) chạm không làm gì, chỉ dùng "⋯".
- **Q2 — Nút "⋯" trên S-04** (mockup có, chưa có chức năng). A) Bỏ **(đề xuất)** · B) Menu "Design info" (→ S-17) + "Reset saved position".
- **Q3 — "See all" ở "Your results (2)" S-04.** A) Bỏ, hàng ảnh nhỏ cuộn ngang, chạm → S-12 **(đề xuất, đúng product.md)** ·
  B) Mở My henna lọc theo mẫu (thêm bộ lọc mới cho S-11).
- **Q4 — Tên bước trong catalog.** S-05/S-04/S-06 hiện "Step 2 of 4 · Big flowers" nhưng §3.1 chỉ có `steps` (số). Đề xuất bổ sung
  §3.1: `steps` = danh sách `{name}` (tên ≤ 18 ký tự, EN) — 12 mẫu mockup đã có tên bước. A) Thêm **(đề xuất)** · B) Chỉ hiện "Step 2 of 4".

## 6. Mẫu henna trong mockup (`HennaTrace.pattern`, thẻ HennaPatterns)
- **12 mẫu**, đúng 12 tên §8, cùng thứ tự `patternOrder`. SVG **nét stroke** (`stroke-width` 2.2, đầu tròn, `fill="none"`) + **chấm tròn
  đặc nhỏ** (`circle.d`, r 1,8–4, tô bằng `--pc`) — hợp "không tô đặc lớn". `pattern(id,{step})` vẽ bước 1…N cộng dồn, bước trước
  mờ 50 % → **đúng bước luỹ tiến**.

| id | Tên | Vị trí | Độ khó | ~phút | Bước (tên) | Khung | Đoạn path |
|---|---|---|---|---|---|---|---|
| palm-lotus-01 | Lotus Palm Bloom | Palm | Easy | 10 | 3: Outline → Lotus petals → Dots & veins | 300×400 | 79 |
| palm-bridal-01 | Royal Bridal Mandala | Palm | Hard | 50 | 6: Frame → Inner petals → Outer petals → Scallops → Lattice → Dots | 300×400 | 279 |
| back-paisley-01 | Paisley Vine Trail | Back of hand | Medium | 22 | 4: Vine → Paisleys → Leaves → Dots | 300×400 | 89 |
| back-leaf-01 | Arabic Leaf Cascade | Back of hand | Easy | 12 | 3: Stem & flower → Leaves → Shading dots | 300×400 | 63 |
| finger-caps-01 | Fingertip Caps | Finger | Easy | 6 | 2: Caps → Bands & dots | 300×300 | 57 |
| finger-jaal-01 | Jaal Lattice Ring | Finger | Medium | 18 | 3: Ring lines → Lattice → Dots | 300×300 | 118 |
| wrist-peacock-01 | Peacock Wrist Band | Wrist | Medium | 20 | 4: Band → Feathers → Scallops → Dots | 300×300 | 59 |
| wrist-dots-01 | Minimal Dot Bracelet | Wrist | Easy | 5 | 2: Chain → Drops | 300×300 | 14 |
| foot-moroccan-01 | Moroccan Ankle Grid | Foot | Hard | 45 | 5: Ankle band → Grid → Stars → Arches → Dots | 300×400 | 374 |
| foot-rose-01 | Rose Toe Garden | Foot | Medium | 25 | 4: Vine → Roses → Leaves → Dots | 300×400 | 258 |
| palm-diya-01 | Diwali Diya Palm | Palm | Medium | 24 | 4: Diya → Rays → Border → Dots | 300×400 | 75 |
| back-eid-01 | Eid Crescent Vine | Back of hand | Easy | 14 | 3: Crescent & vine → Star & leaves → Dots | 300×400 | 55 |

- **Khớp §3.1 / §8:** vị trí, độ khó, số bước khớp §8 cả 12; phút nằm đúng khoảng theo độ khó (easy 5–14, medium 18–25, hard 45–50);
  khung 3:4 cho palm/back/foot, vuông cho finger/wrist; `styles` 1–2 trong 5 giá trị; `occasions` 1–2 trong danh sách; ≤ 374 đoạn
  (≪ 4.000). **Thiếu trường:** `tags`, `featuredRank`, `source`, `licence`, `addedIn`; `placement`/`difficulty` đang là chữ hiển thị
  ("Back of hand", "Easy") → 2B đổi sang khoá (`back_of_hand`, `easy`) + chuỗi i18n. Tên bước: xem Q4.
- **Chất lượng:** sạch, cân đối, cùng một ngôn ngữ nét với giao diện; dựng **bằng thủ tục** từ ~20 hàm hình gốc trong `bundle.js`
  (`petals`, `rpetals`, `veins`, `dotRing`, `scallop`, `paisley`, `paisleyDots`, `leaf`, `curve`/`along`, `spiral`, `rose`, `fan`,
  `band`, `bandCurve`, `bandDots`, `zigzag`, `lattice`, `star8`, `crescent`, `fingerCap`). Hạn chế: mẫu palm là mandala trong khung chữ
  nhật, **chưa ôm dáng bàn tay / ngón**; mẫu "Hard" còn thưa so với mehndi cưới thật; finger chỉ là mũ ngón chung.
- **Kết luận cho 2B:** dùng được làm nguồn. (1) Lấy **12 mẫu này vào catalog nguyên dạng** (render tĩnh ra SVG theo từng bước, khớp mockup).
  (2) **Port bộ hình gốc** sang bộ sinh 2B (cùng tham số nét) để làm 36 mẫu còn lại, đủ phân bổ §3.1 (thiếu nhiều nhất: Karva Chauth
  mới có 1/8, Moroccan 1/6, Pakistani 1/6, Minimal 2/6, foot/finger/wrist mỗi loại 2). (3) Mẫu Hard tăng mật độ (lưới jaal, viền
  lớp, hoa phụ) và thêm đường ôm ngón cho mẫu palm/back. Không có ảnh mạng / AI trong mockup — giữ "Henna Trace original".

## 7. Cho theme RN (3A) — liệt kê, chưa code
### 7.1 Token (nguồn: `tokens.json`)
- **Màu theo theme (light / dark), 25:** paper #FBF6EE/#17110D · paper-raised #FFFFFF/#221913 · paper-sunken #F4EBDD/#2B2019 ·
  line #E8DCCB/#3A2C22 · line-strong #9C8571/#7F6A58 · ink #2A1A10/#F3E9DD · ink-muted #6E5646/#BFAE9C · henna #9A4A1C/#D0743A ·
  on-henna #FFFFFF/#1A0F08 · henna-text #9A4A1C/#EBA274 · henna-soft #F3E0D0/#3D2516 · turmeric #D99A2B/#E5AE48 ·
  on-turmeric #2A1A10/#2A1A10 · turmeric-soft #FBEBCB/#3A2B12 · leaf #5E6B3A/#A9B97A · leaf-soft #E6EAD6/#262B17 ·
  danger #C62828/#EF6B5E · on-danger #FFFFFF/#1A0F08 · danger-text #B3261E/#F28B7E · pattern-ink #7A3B12/#E0A77F ·
  focus-ring #9A4A1C/#E5AE48 · scrim rgba(42,26,16,.45)/rgba(0,0,0,.6) · toast-bg #2A1A10/#F3E9DD · on-toast #FBF6EE/#2A1A10.
- **Màu cố định (Trace / Lightbox / overlay), 9:** trace-scrim rgba(16,10,6,.42) · trace-ink #FFFFFF · trace-active #F2C063 ·
  record #E5483B · lightbox-bg #FFFFFF · overlay-black #1A1A1A · overlay-white #FFFFFF · overlay-henna #7A3B12 · overlay-red #C62828
  (khớp §3.4). Mặc định độ mờ: On hand 55 %, On paper 75 %, Lightbox 100 %; bước trước 50 %; lưới 35 %.
- **Chữ:** display Fraunces 34/40 600 (−0.01em) · title-lg Fraunces 28/34 600 · title Fraunces 22/28 600 · heading Figtree 17/24 700 ·
  body 16/24 400 · label 15/20 600 · body-sm 14/20 400 · caption 12/16 600 · overline 11/14 700 (+0.08em, hoa).
  RN: cần file **tĩnh theo độ đậm** (Fraunces 600; Figtree 400/500/600/700) — biến thể variable trên Android không chắc; cho `allowFontScaling` tới 200 %.
- **Khoảng cách:** space-1 4 · 2 8 · 3 12 · 4 16 (lề màn) · 5 20 · 6 24 · 8 32.
- **Bo:** sm 8 · md 12 · lg 16 (thẻ) · xl 28 (sheet / hộp thoại) · pill 999.
- **Bóng:** shadow-card light `0 1 2 .06 + 0 4 14 .06 (#2A1A10)` / dark `0 1 2 rgba(0,0,0,.4)`; shadow-sheet light `0 -8 32 .16` /
  dark `0 -8 32 .5` → RN: `boxShadow` (RN ≥ 0.76, New Arch) hoặc elevation 1 / 8.
- **Kích thước:** tap-min 48 · button-h 52 · chip-h 36 · tabbar-h 72 · trace-btn 48 · shutter 76 (+ thanh trên Trace ≤ 56, ổ khoá 56).
### 7.2 Icon — 61 tên (`HennaTrace.icons`, lưới 24, nét 1.8, đầu tròn, `currentColor`)
search · close · filters · heart · heartFill · back · chevR · chevL · chevD · more · flash · flashOff · flip · grid · pin · lock ·
unlock · eye · eyeOff · camera · image · imagePlus · timelapse · pause · stop · play · share · download · trash · edit · settings ·
library · hand · paper · sun · info · shield · check · plus · rotate · crop · steps · user · calendar · archive · help · sparkle ·
lightbox · drop · sort · clock · glass · phone · mail · link · tag · alert · focus · move · pinch · layers.
→ 3A: sinh một component `<Icon name>` (react-native-svg) thẳng từ chuỗi path trong `bundle.js` (stop/play/heartFill/more có fill).
### 7.3 Icon app & splash
- `assets/Logos/app-icon.svg` có nền bo sẵn → Android adaptive: tách **lớp trước** (bàn tay + sen, nền trong) + nền `#9A4A1C`,
  giữ trong vùng an toàn 66 %; themed icon = `app-icon-monochrome.svg`; iOS PNG 1024 không bo.
- Splash mockup = nền henna + mẫu bridal mờ 16 % + icon 112 + "Henna Trace" + câu phụ. `expo-splash-screen` chỉ nhận 1 ảnh + màu nền
  → xuất ảnh ghép (icon + tên) làm `image`, `backgroundColor #9A4A1C`; bỏ mẫu mờ nếu ảnh vỡ ở màn nhỏ.
