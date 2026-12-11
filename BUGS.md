# A002-henna — Lỗi (Bước 4–6)

> Bước 4 chỉ ghi, Bước 5 sửa từ nặng tới nhẹ. Sửa xong + test hồi quy → tick `[x]` và ghi commit.
> Mức: 🔴 chặn/sai dữ liệu · 🟠 sai chức năng · 🟡 giao diện/chữ.
> Mã theo làn: AVD-A `B4-01…` · AVD-B `B4-20…` · AVD-C `B4-40…` · A13 `B4-60…` · iOS `B4-80…`. Chỉ phiên AVD-A sửa file này (làn khác gửi qua SendMessage). Bản thử: ce9ee96 (`dev` = `main`). Case: `TESTCASES.md`.

- [ ] **B4-01** 🟡 Mở S-05 lúc app vừa khởi động nguội → hiện sai "Camera is off — This device has no camera on the back…" ~6 s rồi mới ra camera — case TC-105 — tái hiện (máy ảo P7_Drive_API30, camera sau ảo): force-stop → `am start -a android.intent.action.VIEW -d "hennatrace://trace?design=catalog:palm-lotus-01&mode=paper" com.mandaglobalvn.hennatrace` → từ ~2,7 s tới ~9 s hiện panel "Camera is off / no camera on the back" + nút "Use Lightbox instead", sau đó tự ra camera (giữ `Camera is off` đúng chỗ chỉ khi từ chối quyền). Đi đường thường (Library → S-04 → Trace on hand) KHÔNG bị (camera lên < 1 s). Gốc nghi: danh sách camera VisionCamera chưa nạp xong bị coi là "không có camera". Đường tới S-05 đầu tiên sau khởi động nguội chỉ có deep link (1.0 không có UI vào thẳng) nên nhẹ; cần xác nhận trên A13 — ảnh: scratchpad AVD-A `a/ff.png` — commit: 
