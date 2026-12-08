# Nguồn — Henna Trace Hi-Fi mockup v1

- **Artifact:** Design System "Henna Trace" — https://claude.ai/artifact/2Wxs1noJpjWU5jPhs5SqiR
  (slug `0c482265-4649-4368-98a8-979253a2228a`), **version `1796717803-e844`**, Phương làm ở Claude Design 2026-12-08.
- **Tải về:** 2026-12-08, bằng `claude-artifacts` `read_file(paths)`. Chép mọi file không phải `of_type` (toàn bộ `project/**`,
  68 file) vào thư mục này, **bỏ tiền tố `project/`**, giữ nguyên cấu trúc con. sha256 khớp `list_files` (vd `bundle.js`
  37fbcca9…, `tokens.json` 30e331ea…). Không sửa artifact; không sửa file đã chép.
- **Logo:** `assets/Logos/app-icon.svg` + `app-icon-monochrome.svg` lấy từ asset store của artifact (blob `62e167f2…`,
  `27402542…`, sha256 khớp). Cùng hình với `../app-icon*.svg` (bản Phương export kèm siêu dữ liệu C2PA).
- **Font:** `fonts/Fraunces-Variable.woff2` (36 KB) + `fonts/Figtree-Variable.woff2` (20 KB) tách từ base64 trong
  `../Henna-Trace-HiFi-mockup.html` (bản export offline của Phương). Đây là bản **cắt gọn (subset) cho mockup**, đủ xem offline;
  app phải đóng gói file font đầy đủ (OFL 1.1, Google Fonts / `@expo-google-fonts`). `bundle.css` vẫn `@import` Google Fonts —
  không có mạng thì lệnh đó hỏng im lặng và `@font-face` cục bộ trong `index.html` thắng.
- **Không chép:** file `of_type` của loại Design System (`SKILL.md`, `artifact-type/**`, `index.html` gốc) — là khung xem
  của Claude, không phải thiết kế.

## Xem offline
`index.html` nạp `tokens.css` + `components/bundle.css` + `components/bundle.js`, vẽ mọi `HennaTrace.screens.*()` (21 bảng) và
`HennaTrace.kit.*()` (9 bảng), mỗi bảng hai lượt **Light + Dark** (chọn ở góc phải). Mở thẳng bằng Chrome/Edge (`file://`)
được. Ô Browser trong app Claude chỉ hiện ảnh tĩnh của file cục bộ → khi đó chạy `python -m http.server 8765` trong thư mục
này rồi mở `http://localhost:8765/` (đã kiểm 2026-12-08: 30 bảng, 164 khung máy, 0 lỗi, font cục bộ nạp được).
`components/<Thẻ>/preview.html` là thẻ gốc của artifact, chỉ chạy trong khung Design System (không tự nạp bundle).

## Các file khác trong `design/`
`../Henna-Trace-HiFi-mockup.html` (export một file, font nhúng), `../tokens.*`, `../app-icon*.svg`, `../LINK.md` — Phương đặt,
giữ nguyên. Nguồn token cho theme RN: `tokens.json` ở thư mục này (trùng byte với `../tokens.json`).
