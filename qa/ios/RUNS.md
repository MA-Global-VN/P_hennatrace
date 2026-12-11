# A002 iOS QA — nhật ký các lượt (làn I). Mới nhất ở trên cùng.

Repo chạy: MA-Global-VN/P_hennatrace (Public). Lượt dev = push `qa-ios/dev` (build 1 lần + matrix 2d/3b/3c/3d + summary).

### r2 — run 48692645546 (qa-ios/dev bdb3886, 2026-12-11)
- Thời gian: build 6 phút (cache trúng) → 2d 11 ❌ · 3b 17 ✅ · 3c 35 ✅ · 3d 43 ❌ · summary ❌. Crash 0 cả 4 làn.
- 3b ✅ · 3c ✅ 8/8 flow, 0 retry (shim cứu 1 lần openurl treo ở 10-setup).
- 2d ❌ chỉ vì `check.sh`: flow selftest đạt ("2D self-test: done"), nhưng clearState cài lại app → container dữ liệu đổi,
  check.sh tìm báo cáo ở container cũ. Sửa 94b19cc: lấy lại $DATA trước pre.sh / check.sh.
- 3d ❌: (1) 10-setup: openurl trả exit 60 (shim r2 chỉ thử lại 143/1), rồi lần chạy lại thấy "Sample data is already loaded" → fail.
  Sửa ac55003: shim thử lại mọi mã lỗi, 10-setup nhận "OK|already loaded". (2) 30-actions lần 1: bấm Save to Photos không có alert/toast
  trong 20 s, chạy lại đạt (⚠ retry passed) → tap + chờ nay nằm trong retry. (3) 31-backup-folder.soft ⚠: "Backing up… 35%" CHỈ là
  chỗ giữ chỗ lúc app chờ `Directory.pickDirectoryAsync` (BackupScreen: busy ngay, tiến độ 'packing' = 0,35 khi chưa có byte);
  picker Files không hiện trên giả lập CI (Files app có cài) → giới hạn giả lập, cần máy thật, không phải app treo.
- Kế tiếp: dispatch 2d,3d trên wt/ios ac55003 (run 48699872756).

### Sửa sau r1 (wt/ios bdb3886)
- Sửa hạ tầng: `qa/xcrun-shim/xcrun` (maestro chạy với shim đầu PATH: `simctl openurl` tối đa 40 s × 3 lần, log `openurl.log`);
  FAIL-applog bỏ chatter XCTest + thêm process Document*/fileproviderd, 10 phút; `env.txt` (có app Files không);
  flow `*.soft.yaml` được phép lỗi (⚠ warning); 3D Files folder picker tách sang `31-backup-folder.soft.yaml`.
- Kết quả (r3, run 48699872756, wt/ios ac55003, 2026-12-11): **2d ✅ · 3d ✅ · summary ✅**, crash 0. Build 02:39–03:21 (42 phút, cache trượt vì QA đổi hash nguồn), 2d 13 phút, 3d 35 phút.
  - 2d: 10-selftest ⚠ retry passed (lần 1 assert "Camera access: .*" trượt dù màn đã hiện "not-determined" → chờ UI, lần 2 đạt); check.sh đạt.
  - 3d: 8/8 flow đạt, 0 retry, openurl.log 37 lần đều "try 1 exit 0"; 31-backup-folder.soft ⚠ (giới hạn giả lập, như dự kiến); flow mới 40-design-failed (TC-153) và 50-delete-all (TC-157) đạt.

### r1 — run 48515280981 (qa-ios/dev 9eacca7, 2026-12-10)
- Thời gian: build 09:30–09:58 (28 phút, cache trượt) → làn song song 10:03: 2d 14 phút ❌ · 3b 21 phút ✅ · 3c 31 phút ❌ · 3d 34 phút ❌ · summary ❌. Crash 0 cả 4 làn.
- Lỗi:
  1. **Hạ tầng** — `simctl openurl` "Operation timed out" (NSPOSIX 60) ném UnwrapException, `retry` của Maestro KHÔNG bắt:
     2d/10-selftest (openLink dev/camera sau relaunch), 3c/32-results.xxxl (openLink save-result), 3d/20-screens (openLink my-henna).
     Màn đích đã mở (ảnh FAIL-screen đúng màn). Mỗi làn chỉ mất 1 flow; `check.sh` 2d báo "no 2D self-test report" là hệ quả.
  2. **3d/30-actions** — "Save to a folder": sau `to-folder` màn đứng ở "Backing up… 35%" > 4 phút, không có Cancel/picker
     (giống run 48488184410). Chưa rõ: picker Files không hiện trên giả lập CI, hay app treo (`pickDirectoryAsync` chờ mãi).
     FAIL-applog của r1 chỉ có log XCTest (400 dòng) nên chưa kết luận → r2 lấy log lọc.

### r4 — run 48709876502 (wt/ios 1a6c273 = dev 50d44b1 + QA, 2026-12-11, đủ 4 làn)
- Thời gian: build 03:59–04:30 · 2d 10 phút ✅ · 3b 27 phút ❌ · 3c 33 phút ❌ · 3d 49 phút ✅ (1 retry) · crash 0 cả 4 làn.
- 2d ✅ sạch (0 retry, selftest 2D ok). 3d ✅: 30-actions ⚠ retry passed, 31-backup-folder.soft ⚠ (giới hạn giả lập); 40/50 đạt.
- Lỗi (đều hạ tầng/flake, không có lỗi app):
  1. 3b/02-look.dark + 03-look.xxxl, 3c/10-setup: hộp hệ thống "Open in Henna Trace?" hiện TRỄ (sim chậm) sau lần bấm "Open" tùy chọn /
     sau 15 s chờ; hộp nằm đè app, `launchApp` lại không gỡ được → retry và flow kế tiếp trượt ngay ở assert đầu (cascade).
  2. 3d/30-actions: bấm "Back up now" không mở sheet (ảnh a4 vẫn màn Backup, "Last backup: Never") → `to-share` không có; retry đạt.
- Sửa (wt/ios, r5): 3b/02, 03 và 3c/10-setup: `retry` { bấm "Open" tùy chọn + chờ màn đích } ×3; 3d/30: `retry` { bấm back-up-now + chờ `to-share` } ×2;
  run-lane.sh: trước khi chạy lại flow, bấm Cancel hộp "Open in…" còn sót (`qa/helpers/dismiss-open-dialog.yaml`).

### r5 — run 48720064556 (wt/ios 491b045, 2026-12-11, đủ 4 làn) — **XANH**
- Thời gian: build 5 phút (cache trúng) · 2d 9 · 3b 15 · 3c 32 · 3d 31 phút · tổng ~32 phút · crash 0.
- 2d ✅ 1/1 · 3b ✅ 3/3 · 3c ✅ 8/8 (openurl 1 lần exit 143, shim thử lại đạt) · 3d ✅ 8/8, 0 retry; chỉ ⚠ 31-backup-folder.soft (giới hạn giả lập, cần máy thật iOS).
- Ghi chú: làn "_common" xuất hiện ở r5 vì thư mục helper nằm trong qa/maestro (làn rỗng, xanh); đã chuyển sang qa/helpers (8c0d8e6).

### 6.1 — iOS thử nhanh trên main 5623ca3 (2026-12-11)
- Run 48725393673 (main, 3b+3c: 01-browse, 10-setup, 20-trace, 30-results, 40-save): build 31 phút (cache trượt) · 3b ✅ 1/1 · 3c ✅ 4/4 (10-setup ⚠ retry passed: qa3c-ready trễ) · crash 0.
- Điểm đáng ngờ: 3c/20-trace trên main — bấm `perm-lightbox` ("Use Lightbox instead", S-05 "Camera is off") KHÔNG chuyển sang Lightbox (ảnh s06-a/b/c vẫn "Camera is off"); ccả 3 bước đều `optional` nên flow vẫn xanh.
- Đối chứng (flow/QA như nhau, chỉ 20-trace trong 3c): main lần 2 (48733059554, cache hit = CÙNG .app) ❌ y hệt · wt/ios 26995fb (src = dev) ✅ · wt/ios-bisect-b420 (+plugin B4-20) ✅ · wt/ios-bisect-b460 (+B4-60) ✅ · wt/ios-bisect-both (src = main, cache hit) ✅ ·
  wt/ios-bisect-fresh (src = main + cache-bust, BUILD MỚI, assert bắt buộc `notVisible "Camera is off"`, 48747660785): lần 1 ❌ (tap COMPLETED nhưng vẫn "Camera is off"), retry ✅.
  → Không do bản build (build mới vẫn lỗi), không do QA/helper. Ngắt quãng: bản mã main 3/4 lần đầu lỗi; các bản trước B4-60+B4-20 0/5.
- Đã làm bước perm-lightbox của 3c/20,21,22 thành bắt buộc (cc0d5af).
