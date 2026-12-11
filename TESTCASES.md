# A002-henna — Test cases (Bước 4)

> **Chỉ tìm lỗi, không sửa code.** Phạm vi (Phương 10/12, qua điều phối): **chỉ (1) cái Bước 3 CHƯA thử và (2) chỗ nguy cơ sai cao** —
> lỗi đã sửa cần thử lại, vùng code đổi sau lượt máy, camera/quyền, mất dữ liệu, nền↔tiền cảnh, bộ nhớ, cỡ màn/chữ. Đã ✅ Bước 3 mà code
> không đổi → chỉ 1 dòng ở mục 0, không chạy. Mỗi case 1 dòng.
> Kết quả: ✅ đạt · ❌ lỗi (mã `B4-xx` ở `BUGS.md`) · ⚠ nghi vấn (đã hỏi điều phối) · ⏭ bỏ (lý do) · ⬜ chưa chạy.
> **Máy — mỗi case chạy 1 máy, 4 làn song song (Phương 10/12):** `T` = jest · `AVD-A` = P7_Weak_API30 (emulator-5556, 1080×2280,
> Android 11, 13 case) · `AVD-B` = Medium_Phone_API_37 (emulator-5560, 1080×2400, Android 17, 13 case) · `AVD-C` = Tablet_API_37
> (emulator-5554, 2560×1600, 9 case) · `A13` = Galaxy A13 R58TC12SRZW (Android 14, 32-bit, 6 case, chỉ khi điều phối báo "A13 rảnh") ·
> `iOS` = giả lập CI làn I (5 case, camera ⏭). Mốc thời gian / đổi giờ → **chỉ máy ảo**, không đổi giờ A13.
> Lỗi theo làn: AVD-A `B4-01…` · AVD-B `B4-20…` · AVD-C `B4-40…` · A13 `B4-60…` · iOS `B4-80…`. Chỉ phiên AVD-A sửa TESTCASES/BUGS; dữ liệu thử chung: `C:A002-step4-shared`. TalkBack: bỏ khỏi Bước 4 (Phương 10/12).

**Bản thử:** `dev` = `main` **ce9ee96** (đóng Bước 3). Android: APK release x86_64 (máy ảo) + armeabi-v7a (A13) dựng từ ce9ee96, ký debug.
Code app đổi sau bản A13 kiểm cuối 64ba729: S-05/S-06 "Couldn't open this design" (85e9d22, d4e4a78), đèn "superseded" (7283636),
`services/results.ts` sửa ngày khi sửa kết quả (e114c66) → các vùng này thử lại trên bản cuối.
**Nguồn chọn case:** `product.md` §2–§6 · `CHECKLIST.md` Bước 3 (commit + lỗi đã sửa) · ghi chú làn 2A–3D (vùng còn ngỏ) · `APP.md` dễ vấp ·
`memory/facts/mobile-bug-patterns.md`.

## 0. Đã đạt ở Bước 3, code không đổi — KHÔNG thử lại (1 dòng / nhóm)
- Kho 48 mẫu, số đếm vị trí/độ khó/dịp, lọc AND/OR, tìm tiền tố, sắp xếp (jest catalog + browse; 2B a965305, 3B) — chạy lại trong TC-000.
- Sáng/tối, chữ 200 %, màn 320 dp của S-01…S-19 (máy ảo API 37 e1352f4, API 30 38d38c3; A13 chữ 100/200 % 64ba729); panel "Couldn't open this design" (file hỏng/xoá, S-05 Hand/Paper + S-06) máy ảo ec75a3e+ ✅ — chỉ thử thêm ở 320 dp + 200 % (TC-120).
- Hiệu năng Phương đã chốt giữ nguyên (10/12, A13 000f520): overlay 54–60 fps, cuộn Library p90 48 ms, S-04→S-05 0,74–1,3 s, chụp → S-08 khung xem trước 0,15 s, Take a photo phần Henna 14–62 ms, S-13 "Using" 0,1 s, 500 kết quả lọc < 1 ms. Splash/mở nguội (A13 000f520). Chỉ đo PSS quay dài (TC-012).
- Quyền camera đủ nhánh (máy ảo a2799cb) · camera bận + lùi 1→30 s + Try again (A13 + máy ảo 509f923) · khoá AE/AF, chạm lấy nét, pinch/xoay/kéo, vẽ thật (Phương A13 e1352f4 10/12).
- Deep link khi chưa/đã onboard, route `dev/*` bị chặn ở release, Back ở Onboarding (API 37 1041d92 + A13 e1352f4; `devRoutes`/`notFound` không đổi).
- Giết app giữa "Replace" 8 mốc (61a620e) · giết app lúc lưu S-08 (3C) · Clear cache giữ thiết kế (1f92b12) · khôi phục 1.000 file / luồng 515 MB (jest).
- Khoá dịch thô (keys.test 3A + A13 64ba729 ~45 màn) · biên thời gian 69 test 6 múi giờ (2C e114c66) — chạy lại trong TC-000.
- 20–40 vòng vào/ra S-04 / S-05 / Lightbox / S-12 PSS đi ngang (release, máy ảo) · "Too short" khi Stop trước khung đầu + nhãn 0:01 (A13 b178f97).
- Cài mới → Onboarding + quét ~45 màn 0 lỗi JS (A13 64ba729; patch UIManager RN không đổi) · thẻ đen sau tìm/xoá, lệch cột sau sắp xếp (API 37 1041d92) · S-07 phục hồi ảnh khi bị tắt 8 ô (máy ảo, patches/) · quyền S-07 Take a photo từ chối 2 lần (máy ảo) · thumbnail video có mẫu (A13 f116b39) · ghép dần Pause/nền/Resume + "Too short" (A13 b178f97).
- Luồng chính F-01…F-21 (onboarding, Library/lọc/tìm/sort/dịp, S-04, S-05 cử chỉ/độ mờ/màu/Hand⇄Paper/nhớ trạng thái, bước, lưới/lật, ghim/khoá màn, chụp → S-08, timelapse → S-09, Lightbox, Import, Favorites/My designs, My henna/S-12, Settings, sao lưu/khôi phục có mật khẩu, S-15–S-18, Delete all) — máy ảo API 30/37 + A13 Bước 3; jest (snap 92°/95°, chạm đúp, 60 phút tự dừng, ghép lỗi/Cancel, file sao lưu sai/cắt cụt/bản mới hơn) chạy lại trong TC-000.
- Favorites ♡ đồng bộ S-02/S-04/S-10, rỗng, Rename/Delete My design; S-08 form (lịch, chip, Discard, Retake); S-11 lọc + S-12 sửa/chia sẻ/xoá (máy ảo 3D, đủ luồng).

- Lượt rà 2 (Phương 10/12 "Bước 3 đạt rồi không test lại"): ghép dần 1 & 5 phút, 300 khung, UI p99 31 ms (A13 b178f97) + PSS 25 phút có quay (A13 38d38c3, máy ảo) → bỏ quay 10 phút đo PSS và lượt dùng 40 phút · biên thời gian gồm nửa đêm/sửa ngày/dịp theo ngày (jest e114c66 69 test, chạy lại trong TC-000) · Include design trong ảnh + timelapse, nhịp 0,5 s (A13 b375ba7/f116b39) · quyền camera đủ nhánh (máy ảo a2799cb) · ra nền khi quay → Paused + Resume (máy ảo + A13; cuộc gọi / tắt màn cùng đường vòng đời) · nhớ trạng thái overlay qua thoát–mở (máy ảo 3C) · sao lưu cũ (định dạng 2, jest oldBackup; định dạng 1 chấp nhận không mở).

---
## A. Bản cuối: tự động, cài đặt, manifest, mặc định
| Mã | Tính năng | Trường hợp (vì sao chọn) | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-000 | Toàn bộ | `npm run check` (lint --no-cache + tsc + jest) trên ce9ee96 | 0 lỗi lint/tsc, jest xanh (≥ 859) | T | ✅ 10/12 ce9ee96: lint --no-cache 0, tsc 0, jest 68 bộ / 859 xanh (2 skip có sẵn), 85 s |
| TC-002 | Cài đè | Bản cũ đang có dữ liệu (bản Bước 3 đang cài trên máy ảo) → `install -r` bản cuối | Giữ nguyên kết quả, ảnh/video, My designs, ♡, cài đặt, trạng thái overlay; không vào Onboarding; 0 crash | AVD-A | ✅ AVD-A (P7_Drive_API30, 550c82b): bản cũ 14:05 10/12 có Left/Red/2 s, ♡ ×2, 3 kết quả, My design 6–8, overlay Paper Red 79 % bước 2 → `install -r` → tất cả còn nguyên, vào Library (không Onboarding), mở lại Lotus Paper đúng 79 %/bước 2/Red, 0 FATAL/ANR (A13 chưa) |
| TC-003 | Quyền | `aapt dump permissions` APK + `dumpsys package` | Chỉ CAMERA (+ quyền thư viện tự thêm vô hại); **không** INTERNET, RECORD_AUDIO, READ_MEDIA_*, READ/MANAGE_EXTERNAL_STORAGE | AVD-A | ✅ requested: CAMERA, VIBRATE, ACCESS_NETWORK_STATE, WAKE_LOCK (+DYNAMIC_RECEIVER); không INTERNET/RECORD_AUDIO/READ_MEDIA/STORAGE. Ghi chú Bước 6: ACCESS_NETWORK_STATE do thư viện, app không dùng mạng |
| TC-004 | Manifest | `dumpsys package`: allowBackup, debuggable, versionName/Code, targetSdk, `screenOrientation` | allowBackup=false, không DEBUGGABLE, 1.0.0 (1), dọc | AVD-A | ✅ versionName 1.0.0 / code 1 / targetSdk 36; aapt: allowBackup=false, screenOrientation=portrait; pkgFlags không DEBUGGABLE/ALLOW_BACKUP; run-as bị từ chối |
| TC-005 | Mặc định | Cài mới → Settings | Drawing hand Right · line colour Auto · Keep screen on BẬT · Include design photos/timelapse TẮT · Timelapse 1 s · Auto-save TẮT · Shutter BẬT · "Last backup: Never" · "Henna Trace 1.0.0 (1)" | AVD-A | ✅ pm clear → Onboarding → Skip: Mode Hand · Hand Right · colour Auto by mode · Keep screen on BẬT · Include photos/timelapse TẮT · Every 1 s · Auto-save TẮT · Shutter BẬT · Last backup: Never · Using 0 B · Henna Trace 1.0.0 (1) |

## B. Lỗi đã sửa ở Bước 3 — thử lại trên BẢN CUỐI
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-010 | F-11 đèn | Bật/tắt đèn ×3 ở S-05, **tiết kiệm pin TẮT rồi BẬT** (code đổi 7283636 "superseded") | Đèn sáng thật mỗi lần bật, không tự tắt sau 50 ms; nút khớp trạng thái; tiết kiệm pin chặn → "Flash isn't available right now", camera vẫn chạy | A13 | ✅ A13 (550c82b armv7, máy đặt cố định): tiết kiệm pin TẮT ×3 → đèn sáng thật mỗi lần, nút vàng khớp, giữ sau 3 s, tắt đúng; tiết kiệm pin BẬT (low_power=1, mSettingBatterySaverEnabled=true) → cùng kết quả, đèn vẫn bật (logcat setTorchOn), độ sáng khung on−off ≈ +1,5…2,5 ở cả hai mức, KHÔNG toast "Flash isn't available", camera chạy suốt, ×3 ổn — A13 (pin 35–37 %) không chặn đèn nên nhánh "chặn → toast" không có dịp chạy (đã ✅ ở Bước 3 bằng nhánh isTorchError) |
| TC-011 | F-11 đèn | Đèn bật → Back / Home / chụp sang S-08 / khoá màn | Rời màn → đèn tắt; về S-05 không tự bật lại sai; khoá màn giữ đèn | A13 | ⚠ 4/5 ✅, 1 nghi B4-60 — A13 (550c82b armv7): Home → camera nhả (Active Clients=[]), đèn tắt, về app camera + đèn khôi phục, nút ON khớp · Back (deep link) → camera nhả, vào lại nút đèn TẮT · khoá màn bằng nút nguồn → nhả, mở khoá khôi phục khớp · khoá màn TRONG app → không có setTorchOff, camera vẫn active, mở khoá nút vẫn ON · chụp → S-08: ⚠ B4-60 đèn KHÔNG tắt (S-08 là sheet trên S-05, log không có torch=0) |
| TC-015 | F-13 giết app | `am kill`/force-stop lúc đang quay (MP4 đang ghi dần) và lúc ở S-09 chưa lưu → mở lại | Không kết quả hỏng trong My henna, không file mồ côi `timelapse-tmp`/mp4 dở (`du` thư mục app qua bản debug hoặc dung lượng App info), quay mới được | A13 | ✅ A13 (550c82b armv7): (A) quay tới 00:27 → force-stop → camera nhả → mở lại: Library bình thường, My henna rỗng, logcat sạch; (B) quay 9 s → Stop → S-09 (0:01 phát được) chưa lưu → force-stop → mở lại: My henna rỗng, quay mới → S-09 bình thường. ⚠ không đo được file mồ côi (release không run-as) — kiểm theo hành vi |
| TC-020 | F-15 lưu nền | Make lines → **Save** → mở ngay thiết kế ở My designs → Trace on hand (trong < 1 s) | S-04b + S-05 hiện nét đúng, không "Couldn't open this design" / ảnh trống do file chưa ghi xong | A13 | AVD ✅ (AVD-A P7_Drive_API30): Save rồi mở ngay S-04b → Trace Paper trong < 3 s → nét hiện đúng, không "Couldn\'t open"; **A13 ✅ (làn A13, 6 lần: nhập r1.jpg → Make lines → Save)**: thiết kế mới có thumbnail + toast "Saved to My designs", S-04b đúng ảnh, Trace on hand hiện nét, không "Couldn't open this design"/ảnh trống. ⚠ giới hạn đo: chạm bằng adb trong ~0,7 s đầu sau Save không được app nhận (lần thành công đầu ≤ ~2,4 s) — chưa chắc lỗi (chuyển màn chặn chạm); AVD-A chạm ở 0,45 s vẫn mở được; tay người chạm sau ≥ 1 s |
| TC-022 | F-15 lưu nền + giết | Save thiết kế → force-stop trong 0,5 s → mở lại | Thiết kế hoặc có đủ (mở được) hoặc không có; không thẻ hỏng/"failed" mồ côi | AVD-A | ✅ Save rồi force-stop ngay (≈50 ms, 2 lần) → mở lại: thiết kế có đủ (My design 1, 3), mở Trace Paper có nét, không thẻ hỏng, 0 FATAL (cửa sổ ghi nền quá ngắn để tạo mất file) |
| TC-024 | F-17 S-12 ảnh | Mở kết quả ảnh (giải mã thu nhỏ) → chụm phóng to 4× → vuốt sang kết quả kề | Ảnh nét khi phóng (đổi sang ảnh đầy đủ), vuốt đúng thứ tự, không nháy ảnh của kết quả khác | AVD-B | ⚠ một phần — AVD-B (emulator-5572 API 37): chạm đúp phóng ~2,6× ✅, vuốt 1→2→3→2→1 đúng thứ tự, "n of 3" đúng, không nháy ảnh khác; **chụm 4× ⏭ máy ảo không đa chạm → làn A13 làm** (ảnh nguồn lớn + chụm thật) |
| TC-025 | Prewarm camera | S-04 → Back (không vào Trace) → mở app Camera của máy; S-04 ở lâu 2 phút | Henna không giữ camera khi không ở S-05 (app Camera mở được); không đèn/LED camera ở S-04 | A13 | ✅ A13: ở S-04 (không vào Trace) `dumpsys media.camera` Active Clients=[] tại 3/33/63/93/123 s, Back vẫn []; mở app Camera Samsung được (client camera 0 = com.sec.android.app.camera) |

## C. Camera A13 chưa thử ở Bước 3
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-039 | F-11 | Zoom camera 1× / 2× (0.5× nếu có góc rộng) — chạm lấy nét / khoá AE/AF đã ✅ Bước 3 | Nút zoom theo khả năng máy, đổi khung thật | A13 | ✅ A13: nút zoom vòng 1× → 2× → 1× (5 lần chạm, nhãn đổi đúng), mỗi lần khung camera đổi thật (vân gỗ to gấp đôi ở 2×), không crash. ⚠ ghi nhận: chỉ có 1×/2×, KHÔNG có 0.5× dù máy có ống góc rộng — A13 chỉ lộ logical camera 0; không coi là lỗi (spec: "0.5× nếu máy có ống góc rộng") |

## D. Case mới / chưa thử ở Bước 3
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-060 | F-06 coach marks | Lần đầu S-05: 3 gợi ý; thoát vào lại; Settings "Show tips again" → S-05 | Hiện 1 lần; "Show tips again" làm hiện lại | AVD-A | ✅ lần đầu Hand: thẻ an toàn → "Got it" → coach marks 3 gợi ý, chạm 1 lần đóng hết; vào lại không hiện; Settings → "Show tips again" (toast "Tips will show again") → vào lại hiện thẻ an toàn + coach marks |
| TC-061 | §3.12 thẻ an toàn | Lần đầu On hand (không ở Paper) → "Got it" → mở lại Hand | Thẻ chỉ lần đầu Hand, không chặn thao tác | AVD-A | ✅ thẻ "Natural henna only · Patch test first" chỉ lần đầu On hand, đóng bằng Got it, không chặn thao tác, không lặp ở lần sau |
| TC-062 | F-06 Hide controls | Hide controls → kéo mẫu, chụp không được (ẩn) → Show | Chỉ còn mẫu + "Show"; vẫn kéo mẫu được (≠ khoá màn) | AVD-A | ✅ Hide controls: chỉ còn mẫu + nút "Show controls"; kéo mẫu vẫn dịch (ảnh trước/sau khác); Show → đủ nút |
| TC-064 | F-13 khoá khi quay | Đang quay: chạm Hand\|Paper, Lật, Zoom camera; ghim | Mờ + toast "Stop recording to change this"; ghim tự bật | AVD-A | ✅ đang quay: ghim tự bật (vàng), Hand|Paper, Zoom, Lật mờ; chạm → toast "Stop recording to change this", chế độ không đổi |
| TC-065 | §4 Back khi quay | Back / ← khi đang quay → hộp "Stop recording and leave?" → huỷ → tiếp; lần 2 đồng ý | Huỷ: vẫn quay; đồng ý: rời màn, video theo luật (giữ/bỏ có thông báo), không file mồ côi | AVD-A | ✅ Back khi quay → "Stop recording and leave?" (Keep recording / Stop & leave); Keep → vẫn quay (01:21); Stop & leave → S-09 video 0:03 từ phần đã quay (đúng lời hộp "make your timelapse from what you recorded"); Discard hỏi lại → xoá; Library "Using 0 B" |
| TC-066 | §3.8 bộ nhớ < 300 MB | Lấp đầy bộ nhớ máy ảo (`fallocate` trong /sdcard) còn < 300 MB → bấm quay | Hộp "Not enough storage", không bắt đầu; dọn → quay được | AVD-A | ✅ còn ~225 MB (dd lấp) → quay → hộp "Not enough storage — at least 300 MB free" (OK); dọn → quay được (lần chạm đầu sau khi dọn không bắt, chạm lại quay 00:03 — không coi là lỗi) |
| TC-071 | F-18 Auto-save to Photos | BẬT → chụp → Save | Ảnh có trong Ảnh máy (MediaStore Pictures), toast "+ and Photos" | AVD-B | ✅ AVD-B: BẬT → toast "Saved to My henna and Photos", MediaStore có r-….jpg (relative_path DCIM/, không phải Pictures/); TẮT → không dòng MediaStore |
| TC-072 | F-18 Keep screen on | TẮT, `screen_off_timeout` 15 s, ở S-05 / S-06 | Màn tắt sau 15 s; BẬT → không tắt (`dumpsys power` wake lock) | AVD-B | ✅ AVD-B: TẮT + timeout 15 s → Asleep ở S-05 và S-06; BẬT → sau 25 s vẫn Awake (KEEP_SCREEN_ON) |
| TC-074 | F-18 Default line colour | Red → mẫu chưa mở bao giờ ở Hand + Paper; mẫu đã nhớ màu | Mẫu mới Red; mẫu đã nhớ giữ màu riêng | AVD-B | ✅ AVD-B: Default Red → mẫu mới (Royal Bridal Mandala) Red ở Hand + Paper, Save & trace mẫu import → Red; mẫu Lotus đã nhớ (Hand=Henna, Paper=White) giữ nguyên |
| TC-075 | F-18 Default mode / Drawing hand | Đổi Default mode Paper, Drawing hand Left → chỗ dùng (S-04 Drawing on, Save & trace, Trace again) | Dùng đúng mặc định mới; S-04 và Settings đồng bộ | AVD-B | ✅ AVD-B: Paper + Left → S-04 "Left hand", Trace again / Save & trace / menu My design đều mở Paper, S-04 ↔ Settings đồng bộ (Lotus gần đối xứng nên không thấy lật bằng mắt) |
| TC-076 | F-18 Shutter sound | TẮT → chụp; BẬT → chụp; đọc `dumpsys audio` (lịch sử player) vì không nghe được | TẮT: không có player âm chụp; BẬT: có | AVD-B | ✅ AVD-B: `dumpsys audio` BẬT có "player started" sau chụp, TẮT không |
| TC-077 | F-03 lọc giữ | Đặt lọc + tìm → đổi tab → force-stop → mở lại | Lọc giữ (§3.2); tìm theo thiết kế app | AVD-B | ✅ AVD-B: lọc Palm+Wrist+Easy (3 nhóm, 8 mẫu) giữ qua đổi tab + force-stop; ô tìm trống sau khởi động lại (đúng §3.2: chỉ lưu lọc), còn khi đổi tab |
| TC-080 | F-15 ảnh nhỏ | Ảnh 200×150 px | "This image is too small to trace clearly" | AVD-B | ✅ AVD-B: 200×150 → "This image is too small to trace clearly", không vào Crop |
| TC-081 | F-15 ảnh hỏng | File .jpg cắt cụt / đổi đuôi | "Couldn't open this image", không crash | AVD-B | ❌ B4-21 — AVD-B: file đổi đuôi (qa_not_image.jpg) → "Couldn't open this image" ✅; JPEG cắt cụt (qa_truncated.jpg) KHÔNG báo lỗi, vào Crop ảnh nửa đen, Next ra nét sai, vẫn Save được |
| TC-082 | F-15 ảnh lạ | HEIC, PNG trong suốt, ảnh toàn cảnh 12000×1500, ảnh EXIF xoay 90° | Mở được hoặc báo lỗi đúng; hướng đúng EXIF; không OOM | AVD-B | ✅ AVD-B (HEIC ⏭ không có file mẫu): PNG trong suốt mở được (nền hiện đen ở Crop, nét tốt), toàn cảnh 12000×1500 không OOM, EXIF xoay 90° hiện dọc đúng |
| TC-083 | F-16 xoá thiết kế có kết quả | Xoá My design đang được kết quả trỏ tới | Kết quả giữ ảnh, nhãn "Deleted design"; S-12 Trace again xử lý êm | AVD-B | ✅ AVD-B: xoá My design có kết quả → kết quả giữ ảnh, thẻ "Deleted design", Trace again mờ, không crash |
| TC-084 | F-10 khoá + Home | Khoá màn (S-05 và S-06) → Home → về | Vẫn khoá, mẫu đúng chỗ (§3.5) | AVD-C | ⬜ |
| TC-085 | F-14 độ sáng + Home | Lightbox → Home → về → Back | Ra ngoài trả độ sáng; về lại tối đa; thoát trả mức cũ | AVD-C | ⬜ |
| TC-086 | F-12 S-08 + nền | Chụp → S-08 có chữ → Home 1 phút → về; lặp với "Don't keep activities" | Sheet + ảnh còn; bị tắt tiến trình → không kết quả hỏng/ảnh mồ côi (ghi hành vi) | AVD-C | ⬜ |

## E. Vùng hay lỗi (quyền, mất dữ liệu, sao lưu, nền↔tiền cảnh, bộ nhớ, xoay/cỡ màn)
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-101 | Quyền camera | Đang ở S-05 (hoặc đang quay) → `pm revoke` CAMERA (Android giết tiến trình) → mở lại | Không mất kết quả cũ; khung tạm dọn; S-05 hỏi quyền lại | AVD-A | ✅ pm revoke CAMERA lúc đang quay → hệ thống giết app ("permissions revoked"), không FATAL; mở lại: My henna trống (không kết quả hỏng), Using 0 B, vào Trace → màn "Allow camera" |
| TC-105 | Khởi động + quay sớm | Mở nguội vào S-05 (deep link mẫu) và bấm quay trong ~2 s đầu (ghi chú 2C: dọn khung tạm lúc khởi động có thể xoá khung đang dùng) | Video đủ khung, không lỗi ghép | AVD-A | ✅* cold start vào thẳng Trace (deep link) → bấm quay ngay khi có camera (9,8 s sau lệnh mở, máy ảo chậm) 30 s ở nhịp 0,5 s → S-09 0:02 (≈60 khung đủ). *Không thử được "trong 2 s đầu" vì camera chưa lên — xem B4-01 |
| TC-111 | Sao lưu: hết chỗ | Bộ nhớ máy ảo gần đầy → Back up now; Restore khi gần đầy | "Not enough storage to create the backup"; Restore thất bại **không** mất dữ liệu cũ | AVD-C | ⬜ |
| TC-112 | Sao lưu: rời màn | Đang sao lưu 43 MB → Back; Home | Back → "Backup in progress"; Home rồi về vẫn chạy / xong | AVD-C | ⬜ |
| TC-113 | Sao lưu: giết app | Force-stop giữa Back up now → mở lại | Không file .hennabackup dở bị coi là đã xong; "Last backup" không đổi; dữ liệu nguyên | AVD-C | ⬜ |
| TC-114 | Khôi phục đè (⚠ 3D) | Bộ 7 kết quả khôi phục đè bộ 500 (cùng tên file) ×5 lần; đếm DB vs file | Mỗi lần: đúng 7 kết quả, **đủ 14 file** (3D từng thấy 3/14, chưa tái hiện) | AVD-C | ⬜ |
| TC-116 | Delete all lớn | 500 kết quả + video → Delete all; force-stop giữa chừng → mở lại | Xoá hết (không file sót); bị giết → mở lại ở trạng thái nhất quán (hoặc đủ hoặc trống + Onboarding) | AVD-C | ⬜ |
| TC-119 | Màn lớn / xoay | Tablet_API_37 (Android 16+ bỏ khoá dọc ở màn ≥ 600 dp): xoay ngang S-02, S-04, S-05 camera, S-06, S-07 Crop | App dùng được (không cắt/méo mẫu, camera không lệch); ghi lại nếu bị ngang | AVD-C | ⬜ |
| TC-120 | Màn hẹp + chữ | 320 dp × chữ 200 %: S-05 cột công cụ + thanh dưới + banner "Recording paused"; hộp "Not enough storage"; panel "Couldn't open this design" | Đủ nút, không đè | AVD-B | ✅ AVD-B (panel "Couldn't open this design" ⏭: release không root, không xoá được tệp thiết kế): 840×1800@420dpi (=320 dp) × chữ 200 % → cột công cụ, thanh dưới, hộp "Not enough storage", S-09 + hộp Discard đều vừa; nhẹ B4-22 (banner "Recording paused" ngắt giữa từ) |
| TC-121 | Đổi chữ khi app mở | Đang ở S-05 / S-08 đổi cỡ chữ 100 → 200 % | Không crash, không mất ảnh S-08, bố cục cập nhật | AVD-B | ❌ B4-20 — AVD-B: font_scale 1.0→2.0 khi app đang mở (S-05, S-08, S-04, các tab) → không crash nhưng nhảy về Library gốc; ở S-08 mất ảnh vừa chụp + ghi chú chưa lưu |

## F. iOS (giả lập CI, làn I — kết quả do làn I ghi)
| Mã | Tính năng | Trường hợp | Kết quả mong đợi | Máy | Kết quả |
|---|---|---|---|---|---|
| TC-150 | F-01 cài mới | Cài mới bản dev ce9ee96 → S-01 → Library | Không khoá dịch thô, không màn trắng | iOS | ⬜ |
| TC-153 | S-05/S-06 failed | Mẫu nhập file mất → "Couldn't open this design" (code mới 85e9d22) | Panel + Go back | iOS | ⬜ |
| TC-155 | F-15 | PHPicker chọn ảnh → Crop → lines → Save (3d/30) | Vào My designs; Take a photo ⏭ (không camera) | iOS | ⬜ |
| TC-156 | F-17 | S-11/S-12 (3d/20-22): Edit, Share, Save to Photos (add-only), xoá | Đúng §3.10; từ chối quyền Ảnh → toast + Settings | iOS | ⬜ |
| TC-157 | F-18–F-21 | Settings, Backup (Files) có mật khẩu → Restore, S-15–S-18, Delete all | Đủ luồng | iOS | ⬜ |
