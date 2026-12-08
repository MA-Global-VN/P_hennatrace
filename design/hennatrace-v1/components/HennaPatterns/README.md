# HennaPatterns

Mẫu henna gốc vẽ bằng nét (SVG stroke, không tô đặc lớn), chia bước luỹ tiến: bước N chứa mọi nét của bước 1…N. Gọi `HennaTrace.pattern(id, {step, color, width, height, stroke, prevOpacity})`.

- Khung `viewBox` 300×400 (bàn tay, chân) hoặc 300×300 (ngón, cổ tay).
- Trong thẻ và chi tiết: nét `pattern-ink` trên `paper-sunken`.
- Khi xem theo bước: nét bước hiện tại đủ độ mờ, các bước trước 50 % (`prevOpacity: 0.5`).
- Đây là 12 mẫu dùng cho mockup (tên theo §8 product.md); kho 1.0 có 48 mẫu cùng ngôn ngữ nét.
- Không dùng ảnh henna lấy từ mạng hay tạo bằng AI.
