# A002-henna — Test cases (Bước 4)

> **Chỉ tìm lỗi, không sửa code.** Chọn theo rủi ro, không cố định số lượng (Phương 10/12). Mỗi case 1 dòng.
> Kết quả: ✅ đạt · ❌ lỗi (mã `B4-xx` ở `BUGS.md`) · ⚠ nghi vấn (đã hỏi điều phối) · ⏭ bỏ (lý do) · ⬜ chưa chạy.
> **Máy:** `T` = jest (ghi file test) · `AVD30` = máy ảo P7_Weak_API30 (1080×2280, Android 11) · `AVD37` = Medium_Phone_API_37 (1080×2400,
> Android 17) · `Tab37` = Tablet_API_37 (2560×1600) · `A13` = Galaxy A13 R58TC12SRZW (Android 14, 32-bit, chỉ khi điều phối báo "A13 rảnh") ·
> `iOS` = giả lập CI làn I (camera ⏭). Mốc thời gian / đổi giờ → **chỉ máy ảo**, không đổi giờ A13.
> Lỗi: Android `B4-01…`, iOS `B4-80…` (do làn I ghi).

**Bản thử:** `dev` = `main` **ce9ee96** (đóng Bước 3). Android: APK release x86_64 (máy ảo) + armeabi-v7a (A13) dựng từ ce9ee96, ký debug.
Code app đổi sau bản A13 kiểm cuối 64ba729: S-05/S-06 "Couldn't open this design" (85e9d22, d4e4a78), đèn "superseded" (7283636),
`services/results.ts` sửa ngày khi sửa kết quả (e114c66) → các vùng này thử lại trên bản cuối.
**Nguồn chọn case:** `product.md` §2–§6 · `CHECKLIST.md` Bước 3 (commit + lỗi đã sửa) · ghi chú làn 2A–3D (vùng còn ngỏ) · `APP.md` dễ vấp ·
`memory/facts/mobile-bug-patterns.md`.

## 0. Đã đạt ở Bước 3, code không đổi — KHÔNG thử lại (1 dòng / nhóm)
- Kho 48 mẫu, số đếm vị trí/độ khó/dịp, lọc AND/OR, tìm tiền tố, sắp xếp (jest catalog + browse; 2B a965305, 3B) — chạy lại trong TC-000.
- Sáng/tối, chữ 200 %, màn 320 dp của S-01…S-19 (máy ảo API 37 e1352f4, API 30 38d38c3; A13 chữ 100/200 % 64ba729); chỉ màn mới "Couldn't open this design" thử ở TC-026.
- Hiệu năng Phương đã chốt giữ nguyên (10/12, A13 000f520): overlay 54–60 fps, cuộn Library p90 48 ms, S-04→S-05 0,74–1,3 s, chụp → S-08 khung xem trước 0,15 s, Take a photo phần Henna 14–62 ms, S-13 "Using" 0,1 s, 500 kết quả lọc < 1 ms. Chỉ đo lại mở nguội (TC-018) + PSS quay dài (TC-012).
- Quyền camera đủ nhánh (máy ảo a2799cb) · camera bận + lùi 1→30 s + Try again (A13 + máy ảo 509f923) · khoá AE/AF, chạm lấy nét, pinch/xoay/kéo, vẽ thật (Phương A13 e1352f4 10/12).
- Deep link khi chưa/đã onboard, route `dev/*` bị chặn ở release, Back ở Onboarding (API 37 1041d92 + A13 e1352f4; `devRoutes`/`notFound` không đổi).
- Giết app giữa "Replace" 8 mốc (61a620e) · giết app lúc lưu S-08 (3C) · Clear cache giữ thiết kế (1f92b12) · khôi phục 1.000 file / luồng 515 MB (jest).
- Khoá dịch thô (keys.test 3A + A13 64ba729 ~45 màn) · biên thời gian 69 test 6 múi giờ (2C e114c66) — chạy lại trong TC-000.
- 20–40 vòng vào/ra S-04 / S-05 / Lightbox / S-12 PSS đi ngang (release, máy ảo) · "Too short" khi Stop trước khung đầu + nhãn 0:01 (A13 b178f97).
- Favorites ♡ đồng bộ S-02/S-04/S-10, rỗng, Rename/Delete My design; S-08 form (lịch, chip, Discard, Retake); S-11 lọc + S-12 sửa/chia sẻ/xoá (máy ảo 3D, đủ luồng).

---
## A. Bản cuối: tự động, cài đặt, manifest, mặc định
| Mã | Tính năng | Trường hợp (vì sao chọn) | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-000 | Toàn bộ | `npm run check` (lint --no-cache + tsc + jest) trên ce9ee96 | 0 lỗi lint/tsc, jest xanh (≥ 859) | T | ⬜ |
| TC-001 | Cài mới | Gỡ → cài APK release cuối → mở; force-stop → mở lại. Chọn: lỗi chặn "màn trắng dev/qa3c" Bước 3 | S-01 trang 1 đúng chữ, không khoá dịch thô, không trắng; mở lại vẫn S-01 tới khi xong onboarding | AVD30, A13 | ⬜ |
| TC-002 | Cài đè | Bản cũ đang có dữ liệu (AVD30: bản Bước 3; A13: 64ba729) → `install -r` bản cuối | Giữ nguyên kết quả, ảnh/video, My designs, ♡, cài đặt, trạng thái overlay; không vào Onboarding; 0 crash | AVD30, A13 | ⬜ |
| TC-003 | Quyền | `aapt dump permissions` APK + `dumpsys package` | Chỉ CAMERA (+ quyền thư viện tự thêm vô hại); **không** INTERNET, RECORD_AUDIO, READ_MEDIA_*, READ/MANAGE_EXTERNAL_STORAGE | AVD30 | ⬜ |
| TC-004 | Manifest | `dumpsys package`: allowBackup, debuggable, versionName/Code, targetSdk, `screenOrientation` | allowBackup=false, không DEBUGGABLE, 1.0.0 (1), dọc | AVD30 | ⬜ |
| TC-005 | Mặc định | Cài mới → Settings | Drawing hand Right · line colour Auto · Keep screen on BẬT · Include design photos/timelapse TẮT · Timelapse 1 s · Auto-save TẮT · Shutter BẬT · "Last backup: Never" · "Henna Trace 1.0.0 (1)" | AVD30 | ⬜ |
| TC-006 | Patch UIManager | Bản cuối đi qua mọi màn có view native (Skia, camera, FlashList, video S-09/S-12, slider, switch, date picker, sheet, ZoomableImage) + logcat `ReactNativeJS`/`AndroidRuntime`. Chọn: patch RN cấu hình view lười (2A) | Không "requireNativeComponent … not found", 0 lỗi JS, 0 FATAL | AVD30, A13 | ⬜ |

## B. Lỗi đã sửa ở Bước 3 — thử lại trên BẢN CUỐI
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-010 | F-11 đèn | Bật/tắt đèn ×3 ở S-05, **tiết kiệm pin TẮT rồi BẬT** (code đổi 7283636 "superseded") | Đèn sáng thật mỗi lần bật, không tự tắt sau 50 ms; nút khớp trạng thái; tiết kiệm pin chặn → "Flash isn't available right now", camera vẫn chạy | A13 | ⬜ |
| TC-011 | F-11 đèn | Đèn bật → Back / Home / chụp sang S-08 / khoá màn | Rời màn → đèn tắt; về S-05 không tự bật lại sai; khoá màn giữ đèn | A13 | ⬜ |
| TC-012 | F-13 ghép dần | Quay 10 phút nhịp 0,5 s có mẫu, theo dõi PSS mỗi phút → Stop | Stop → S-09 ≤ 1 s; video đủ khung (`mp4info`), mẫu đè đúng; PSS phẳng (không tăng theo phút); UI không giật | A13 | ⬜ |
| TC-013 | F-13 ghép dần | Quay → Pause → Resume → Home (tự tạm dừng) → về → Resume → Stop | Banner "Recording paused" + Resume; video liền, không khung đen/trùng/lệch thứ tự; đồng hồ không đếm lúc dừng | AVD30, A13 | ⬜ |
| TC-014 | F-13 no-frames | Bấm quay rồi Stop ngay (< 1 khung); lặp 3 lần rồi quay thật 20 s | "Too short — record at least a second", ở lại S-05; lần quay sau ra video bình thường (encoder không kẹt) | AVD30 | ⬜ |
| TC-015 | F-13 giết app | `am kill`/force-stop lúc đang quay (MP4 đang ghi dần) và lúc ở S-09 chưa lưu → mở lại | Không kết quả hỏng trong My henna, không file mồ côi `timelapse-tmp`/mp4 dở (`du` thư mục app qua bản debug hoặc dung lượng App info), quay mới được | AVD30 | ⬜ |
| TC-016 | F-15 S-07 phục hồi | "Don't keep activities" BẬT: Choose from photos / Take a photo → chọn/chụp → về app | Mở thẳng Crop có ảnh (bản vá patches/ expo + expo-modules-core); tắt cờ → bình thường | AVD30, AVD37 | ⬜ |
| TC-017 | F-02 thẻ đen | Tìm "lot" / "dot" / "paisley" → xoá × → cuộn | Không thẻ đĩa đen, ảnh thẻ đúng mẫu | AVD37 | ⬜ |
| TC-018 | Splash / mở nguội | Mở nguội ×5 (force-stop), quay màn | Nâu + icon từ khung đầu, không trắng/trống; A13 ≤ ~2,2 s tới Library | AVD30, A13 | ⬜ |
| TC-019 | F-02 lệch cột | Sort Quickest → Easiest → Featured, lọc, cuộn xuống/lên, Clear all | Luôn 2 cột thẳng, không tràn phải | AVD37 | ⬜ |
| TC-020 | F-15 lưu nền | Make lines → **Save** → mở ngay thiết kế ở My designs → Trace on hand (trong < 1 s) | S-04b + S-05 hiện nét đúng, không "Couldn't open this design" / ảnh trống do file chưa ghi xong | A13, AVD30 | ⬜ |
| TC-021 | F-15 lưu nền | **Save & trace** trên ảnh 48 MP | Vào S-05 On paper có mẫu ngay hoặc chờ có vòng quay, không lỗi | A13 | ⬜ |
| TC-022 | F-15 lưu nền + giết | Save thiết kế → force-stop trong 0,5 s → mở lại | Thiết kế hoặc có đủ (mở được) hoặc không có; không thẻ hỏng/"failed" mồ côi | AVD30 | ⬜ |
| TC-023 | F-17 thumbnail | Quay timelapse với "Include design in timelapse" BẬT và TẮT | Ô My henna: có mẫu khi bật, không mẫu khi tắt; ▶ + thời lượng đúng | AVD30 | ⬜ |
| TC-024 | F-17 S-12 ảnh | Mở kết quả ảnh (giải mã thu nhỏ) → chụm phóng to 4× → vuốt sang kết quả kề | Ảnh nét khi phóng (đổi sang ảnh đầy đủ), vuốt đúng thứ tự, không nháy ảnh của kết quả khác | AVD30, A13 | ⬜ |
| TC-025 | Prewarm camera | S-04 → Back (không vào Trace) → mở app Camera của máy; S-04 ở lâu 2 phút | Henna không giữ camera khi không ở S-05 (app Camera mở được); không đèn/LED camera ở S-04 | A13 | ⬜ |
| TC-026 | Design `failed` | Mẫu nhập có file hỏng / file mất (dựng bằng bản sao lưu tự chế: DB trỏ file không có, file 0 byte) → S-05 Hand, Paper, S-06; chữ 200 % | "Couldn't open this design" + Go back, không kẹt vòng quay > 10 s; panel không vỡ ở 200 % | T, AVD30 | ⬜ |
| TC-027 | Sửa ngày kết quả | S-12 Edit đổi Date / Note → Save (services/results.ts đổi e114c66) | Ngày lưu đúng, nhóm tháng ở S-11 đổi theo, không lùi 1 ngày | AVD30 | ⬜ |

## C. Luồng chính mỗi tính năng (bản cuối)
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-030 | F-01 | Cài mới: Next ×2 → "More safety tips" → S-16 → Back → "Start browsing designs"; lần 2 dùng Skip | Tới Library; mở lại app không hiện Onboarding | AVD30 | ⬜ |
| TC-031 | F-02 | Tìm "lot", "LOT", "paisley vine"; sắp xếp 3 kiểu; ♡ một thẻ | Ra mẫu lotus/khớp tiền tố; thứ tự sort đúng; toast "Added to Favorites" | AVD30 | ⬜ |
| TC-032 | F-03 | Filters palm + wrist + easy → "Show N designs" (N = jest catalog); badge số bộ lọc; 0 kết quả → rỗng + Clear all | N khớp, badge đúng, trạng thái rỗng đúng chữ | AVD30 | ⬜ |
| TC-033 | F-04 | Hôm nay 2026-12 → thẻ dịp + 4 thẻ Collections | "Wedding season is here"; S-02a chỉ mẫu có dịp đó, có tab bar, Back đúng | AVD30 | ⬜ |
| TC-034 | F-05 | S-04: Steps chấm/vuốt, chip, Drawing on Right/Left, link S-17, "Your results (n)" → S-12 | Đúng số bước, nhớ Drawing on, link mở đúng màn | AVD30 | ⬜ |
| TC-035 | F-06/07 | S-05 Hand: mặc định opacity 55 % White; Paper: 75 % Black; kéo + đổi opacity/màu → thoát → mở lại cùng mẫu cùng chế độ | Mặc định đúng §3.4; khôi phục đúng biến đổi/độ mờ/màu/bước theo **mẫu + chế độ** (Hand khác Paper) | AVD30 | ⬜ |
| TC-036 | F-08 | ‹ › qua các bước, All | "Step n of m · <tên>"; bước trước mờ 50 %; All hiện hết | AVD30 | ⬜ |
| TC-037 | F-09 | Lưới + lật ở S-05 và S-06; Drawing on Left → mở Hand lần đầu | Lưới theo mẫu/màu nét; Left → mẫu lật sẵn | AVD30 | ⬜ |
| TC-038 | F-10 | Ghim → kéo không trôi; khoá màn → chạm/Back → "Hold the lock to unlock"; giữ 2 s mở | Đúng §3.5 | AVD30 | ⬜ |
| TC-039 | F-11 | Zoom camera 1× / 2× (0.5× nếu có góc rộng), chạm lấy nét, giữ 1 s khoá AE/AF | Nút zoom theo khả năng máy, đổi khung thật; "AE/AF LOCK" | A13 | ⬜ |
| TC-040 | F-12 | Chụp → S-08 (For, Occasion, Drawn on mặc định theo chế độ, Date hôm nay) → Save | Toast "Saved to My henna", về S-05 mẫu nguyên chỗ; kết quả ở S-11 | AVD30, A13 | ⬜ |
| TC-041 | F-13 | Quay 30 s → S-09: phát/dừng, thời lượng, Save / Share / Discard (hỏi lại) | Đúng §5 S-09; Discard xoá file | AVD30 | ⬜ |
| TC-042 | F-14 | Lightbox: hướng dẫn lần đầu, sáng tối đa, bước, lật, lưới, Thin/Normal/Bold, khoá màn; thoát | Độ sáng trả lại mức cũ khi thoát | AVD30 | ⬜ |
| TC-043 | F-15 | Choose from photos → Crop (Square / 3:4 / Free / Rotate) → Make lines (Detail, Invert, Keep photo) → tên → Save | Thiết kế vào My designs đúng tỉ lệ/hướng; Keep photo = ảnh gốc làm mẫu | AVD30 | ⬜ |
| TC-044 | F-16 | Favorites ↔ My designs; ⋯ Rename (trùng tên → " (2)"), Delete (hỏi lại) | Đúng §3.9 | AVD30 | ⬜ |
| TC-045 | F-17 | S-11 lọc Occasion + "For"; S-12 Share, Save to Photos → "Saved ✓", Trace again, Delete | Đúng §3.10; xoá không đụng bản trong Ảnh | AVD30 | ⬜ |
| TC-046 | F-18 | Mỗi công tắc Settings có tác dụng thật — xem D (TC-070…TC-077) | — | AVD30 | ⬜ |
| TC-047 | F-19 | Back up now (mật khẩu + Include videos) → Save to a folder → Delete all → Restore (sai rồi đúng mật khẩu) | Đủ kết quả/video/thiết kế/♡/cài đặt; "Last backup: <hôm nay>" | AVD30 | ⬜ |
| TC-048 | F-20 | Settings → S-15 (Replay onboarding), S-16, S-17, S-18 | Mở đúng, Replay → S-01 → xong về S-15 | AVD30 | ⬜ |
| TC-049 | F-21 | Gõ "delete" (thường), "DELETE " (dấu cách), "DELETE" → Delete everything | Chỉ "DELETE" đúng bật nút; xoá → Onboarding; S-11/S-10 trống | AVD30 | ⬜ |

## D. Case mới / chưa thử ở Bước 3
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-060 | F-06 coach marks | Lần đầu S-05: 3 gợi ý; thoát vào lại; Settings "Show tips again" → S-05 | Hiện 1 lần; "Show tips again" làm hiện lại | AVD30 | ⬜ |
| TC-061 | §3.12 thẻ an toàn | Lần đầu On hand (không ở Paper) → "Got it" → mở lại Hand | Thẻ chỉ lần đầu Hand, không chặn thao tác | AVD30 | ⬜ |
| TC-062 | F-06 Hide controls | Hide controls → kéo mẫu, chụp không được (ẩn) → Show | Chỉ còn mẫu + "Show"; vẫn kéo mẫu được (≠ khoá màn) | AVD30 | ⬜ |
| TC-063 | F-06 chạm đúp / hít | Chạm đúp mẫu; xoay ~92° / ~95° (T: overlay snap) | Về vừa khít 80 % giữa; 92° → 90°, 95° giữ | T, A13 | ⬜ |
| TC-064 | F-13 khoá khi quay | Đang quay: chạm Hand\|Paper, Lật, Zoom camera; ghim | Mờ + toast "Stop recording to change this"; ghim tự bật | AVD30 | ⬜ |
| TC-065 | §4 Back khi quay | Back / ← khi đang quay → hộp "Stop recording and leave?" → huỷ → tiếp; lần 2 đồng ý | Huỷ: vẫn quay; đồng ý: rời màn, video theo luật (giữ/bỏ có thông báo), không file mồ côi | AVD30 | ⬜ |
| TC-066 | §3.8 bộ nhớ < 300 MB | Lấp đầy bộ nhớ máy ảo (`fallocate` trong /sdcard) còn < 300 MB → bấm quay | Hộp "Not enough storage", không bắt đầu; dọn → quay được | AVD30 | ⬜ |
| TC-067 | §3.8 giới hạn 60 phút | Plan timelapse 60 phút tự dừng + báo (T); máy: không chạy 60 phút | Tự dừng đúng 60:00, có thông báo | T | ⬜ |
| TC-068 | §3.8 ghép lỗi / Cancel | Đang "Making your timelapse…" bấm Cancel (hỏi lại); ghép lỗi → "Try again" (T nếu máy không tạo được lỗi) | Cancel bỏ cả video, dọn khung; Try again giữ khung | T, AVD30 | ⬜ |
| TC-070 | F-18 Include design in photos | BẬT → chụp; TẮT → chụp | Ảnh có/không có mẫu đè | AVD30 | ⬜ |
| TC-071 | F-18 Auto-save to Photos | BẬT → chụp → Save | Ảnh có trong Ảnh máy (MediaStore Pictures), toast "+ and Photos" | AVD30 | ⬜ |
| TC-072 | F-18 Keep screen on | TẮT, `screen_off_timeout` 15 s, ở S-05 / S-06 | Màn tắt sau 15 s; BẬT → không tắt (`dumpsys power` wake lock) | AVD30 | ⬜ |
| TC-073 | F-18 Timelapse speed | 2 s → quay 20 s | ~10 khung, nhãn nhịp đúng | AVD30 | ⬜ |
| TC-074 | F-18 Default line colour | Red → mẫu chưa mở bao giờ ở Hand + Paper; mẫu đã nhớ màu | Mẫu mới Red; mẫu đã nhớ giữ màu riêng | AVD30 | ⬜ |
| TC-075 | F-18 Default mode / Drawing hand | Đổi Default mode Paper, Drawing hand Left → chỗ dùng (S-04 Drawing on, Save & trace, Trace again) | Dùng đúng mặc định mới; S-04 và Settings đồng bộ | AVD30 | ⬜ |
| TC-076 | F-18 Shutter sound | TẮT → chụp (T: capturePreview; máy không nghe được) | Không phát âm chụp | T | ⬜ |
| TC-077 | F-03 lọc giữ | Đặt lọc + tìm → đổi tab → force-stop → mở lại | Lọc giữ (§3.2); tìm theo thiết kế app | AVD30 | ⬜ |
| TC-078 | F-04 dịp theo ngày | Đổi ngày máy ảo: 2027-10-17, 2027-10-20, 2027-07-01, 2029-11-05 (hết bảng) | "Karva Chauth · in 1 day", "Diwali · in 9 days", "Wedding", hết bảng → chỉ tên dịp/mùa cưới, không "in N days" sai | AVD37 | ⬜ |
| TC-079 | F-12 Date biên | S-08 mở 23:59:30 → lưu sau 00:00 (máy ảo); chọn ngày tương lai | Không chọn quá hôm nay; ngày lưu hợp lý (ghi chú 2C: sheet giữ "hôm nay" cũ) | AVD37 | ⬜ |
| TC-080 | F-15 ảnh nhỏ | Ảnh 200×150 px | "This image is too small to trace clearly" | AVD30 | ⬜ |
| TC-081 | F-15 ảnh hỏng | File .jpg cắt cụt / đổi đuôi | "Couldn't open this image", không crash | AVD30 | ⬜ |
| TC-082 | F-15 ảnh lạ | HEIC, PNG trong suốt, ảnh toàn cảnh 12000×1500, ảnh EXIF xoay 90° | Mở được hoặc báo lỗi đúng; hướng đúng EXIF; không OOM | AVD30 | ⬜ |
| TC-083 | F-16 xoá thiết kế có kết quả | Xoá My design đang được kết quả trỏ tới | Kết quả giữ ảnh, nhãn "Deleted design"; S-12 Trace again xử lý êm | AVD30 | ⬜ |
| TC-084 | F-10 khoá + Home | Khoá màn (S-05 và S-06) → Home → về | Vẫn khoá, mẫu đúng chỗ (§3.5) | AVD30 | ⬜ |
| TC-085 | F-14 độ sáng + Home | Lightbox → Home → về → Back | Ra ngoài trả độ sáng; về lại tối đa; thoát trả mức cũ | AVD30 | ⬜ |
| TC-086 | F-12 S-08 + nền | Chụp → S-08 có chữ → Home 1 phút → về; lặp với "Don't keep activities" | Sheet + ảnh còn; bị tắt tiến trình → không kết quả hỏng/ảnh mồ côi (ghi hành vi) | AVD30 | ⬜ |
| TC-087 | Truy cập (TalkBack) | `uiautomator dump` S-02, S-04, S-05, S-06, S-11, S-12, S-14: nút chỉ có icon | Mọi nút bấm được có text hoặc content-desc đọc được (♡, công cụ cột phải, ổ khoá, Steps) | AVD30 | ⬜ |

## E. Vùng hay lỗi (quyền, mất dữ liệu, sao lưu, nền↔tiền cảnh, bộ nhớ, xoay/cỡ màn)
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-100 | Quyền camera | Từ chối hẳn → "Camera is off" → Open settings → cấp → về app | S-05 có camera ngay, không cần khởi động lại | AVD30 | ⬜ |
| TC-101 | Quyền camera | Đang ở S-05 (hoặc đang quay) → `pm revoke` CAMERA (Android giết tiến trình) → mở lại | Không mất kết quả cũ; khung tạm dọn; S-05 hỏi quyền lại | AVD30 | ⬜ |
| TC-102 | Quyền camera S-07 | Take a photo: từ chối 2 lần → chỉ còn Choose; cấp lại ở Settings → nút hiện lại | Đúng §6 | AVD37 | ⬜ |
| TC-103 | Cuộc gọi | Đang quay → `adb emu gsm call` → nghe máy → cúp → về | Tự tạm dừng, banner Resume, video liền | AVD30 | ⬜ |
| TC-104 | Tắt màn | Đang quay → KEYCODE_SLEEP → WAKEUP (máy ảo, không A13) | Tự tạm dừng; về S-05 có Resume, camera chạy lại | AVD30 | ⬜ |
| TC-105 | Khởi động + quay sớm | Mở nguội vào S-05 (deep link mẫu) và bấm quay trong ~2 s đầu (ghi chú 2C: dọn khung tạm lúc khởi động có thể xoá khung đang dùng) | Video đủ khung, không lỗi ghép | AVD30 | ⬜ |
| TC-110 | Sao lưu: file sai | Restore một .jpg / .zip lạ / .hennabackup cắt cụt / bản "newer version" (T backupFlow) | Đúng chữ lỗi §S-14; dữ liệu hiện có nguyên | T, AVD30 | ⬜ |
| TC-111 | Sao lưu: hết chỗ | Bộ nhớ máy ảo gần đầy → Back up now; Restore khi gần đầy | "Not enough storage to create the backup"; Restore thất bại **không** mất dữ liệu cũ | AVD30 | ⬜ |
| TC-112 | Sao lưu: rời màn | Đang sao lưu 43 MB → Back; Home | Back → "Backup in progress"; Home rồi về vẫn chạy / xong | AVD30 | ⬜ |
| TC-113 | Sao lưu: giết app | Force-stop giữa Back up now → mở lại | Không file .hennabackup dở bị coi là đã xong; "Last backup" không đổi; dữ liệu nguyên | AVD30 | ⬜ |
| TC-114 | Khôi phục đè (⚠ 3D) | Bộ 7 kết quả khôi phục đè bộ 500 (cùng tên file) ×5 lần; đếm DB vs file | Mỗi lần: đúng 7 kết quả, **đủ 14 file** (3D từng thấy 3/14, chưa tái hiện) | AVD30 | ⬜ |
| TC-115 | Sao lưu cũ | Bản sao lưu tạo bởi build Bước 3 (38d38c3/e1352f4) → Restore vào bản cuối | Đủ dữ liệu, mặc định khoá mới = hành vi cũ | AVD30 | ⬜ |
| TC-116 | Delete all lớn | 500 kết quả + video → Delete all; force-stop giữa chừng → mở lại | Xoá hết (không file sót); bị giết → mở lại ở trạng thái nhất quán (hoặc đủ hoặc trống + Onboarding) | AVD30 | ⬜ |
| TC-117 | Tiến trình bị giết ở S-05 | "Don't keep activities": S-05 kéo mẫu → Home → về | Mẫu đúng chỗ (đã tự lưu), camera chạy | AVD30 | ⬜ |
| TC-118 | Bộ nhớ | 40 phút dùng xen kẽ (S-05 quay 5 phút, S-07 nhập 48 MP, S-12 vuốt 30 kết quả, Lightbox) — PSS mỗi 5 phút | Không tăng không dừng, 0 OOM/ANR | AVD30 | ⬜ |
| TC-119 | Màn lớn / xoay | Tablet_API_37 (Android 16+ bỏ khoá dọc ở màn ≥ 600 dp): xoay ngang S-02, S-04, S-05 camera, S-06, S-07 Crop | App dùng được (không cắt/méo mẫu, camera không lệch); ghi lại nếu bị ngang | Tab37 | ⬜ |
| TC-120 | Màn hẹp + chữ | 320 dp × chữ 200 %: S-05 cột công cụ + thanh dưới + banner "Recording paused"; hộp "Not enough storage" | Đủ nút, không đè | AVD37 | ⬜ |
| TC-121 | Đổi chữ khi app mở | Đang ở S-05 / S-08 đổi cỡ chữ 100 → 200 % | Không crash, không mất ảnh S-08, bố cục cập nhật | AVD37 | ⬜ |

## F. iOS (giả lập CI, làn I — kết quả do làn I ghi)
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-150 | F-01 cài mới | Cài mới bản dev ce9ee96 → S-01 → Library | Không khoá dịch thô, không màn trắng | iOS | ⬜ |
| TC-151 | F-02–F-05 | Duyệt (3b/01-browse) sáng / tối / chữ XXXL | 0 lỗi, không cắt chữ | iOS | ⬜ |
| TC-152 | F-06–F-10, F-14 | S-05 quyền → "Camera is off" → Lightbox (3c/20-22) | Đúng; camera ⏭ (simulator không có) | iOS | ⬜ |
| TC-153 | S-05/S-06 failed | Mẫu nhập file mất → "Couldn't open this design" (code mới 85e9d22) | Panel + Go back | iOS | ⬜ |
| TC-154 | F-12/F-13 | S-08 + S-09 với ảnh/clip mẫu (3c/30-40) | Lưu, phát, Save & add to Photos | iOS | ⬜ |
| TC-155 | F-15 | PHPicker chọn ảnh → Crop → lines → Save (3d/30) | Vào My designs; Take a photo ⏭ (không camera) | iOS | ⬜ |
| TC-156 | F-17 | S-11/S-12 (3d/20-22): Edit, Share, Save to Photos (add-only), xoá | Đúng §3.10; từ chối quyền Ảnh → toast + Settings | iOS | ⬜ |
| TC-157 | F-18–F-21 | Settings, Backup (Files) có mật khẩu → Restore, S-15–S-18, Delete all | Đủ luồng | iOS | ⬜ |
| TC-158 | Màn nhỏ | iPhone SE + Pro Max, chữ lớn AX | Không cắt/đè | iOS | ⬜ |
