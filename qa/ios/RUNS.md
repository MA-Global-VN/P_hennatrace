# A002 iOS QA — nhật ký các lượt (làn I). Mới nhất ở trên cùng.

Repo chạy: MA-Global-VN/P_hennatrace (Public). Lượt dev = push `qa-ios/dev` (build 1 lần + matrix 2d/3b/3c/3d + summary).

### r2 — sửa từ r1 (wt/ios)
- Sửa hạ tầng: `qa/xcrun-shim/xcrun` (maestro chạy với shim đầu PATH: `simctl openurl` tối đa 40 s × 3 lần, log `openurl.log`);
  FAIL-applog bỏ chatter XCTest + thêm process Document*/fileproviderd, 10 phút; `env.txt` (có app Files không);
  flow `*.soft.yaml` được phép lỗi (⚠ warning); 3D Files folder picker tách sang `31-backup-folder.soft.yaml`.
- Kết quả: (điền khi chạy xong)

### r1 — run 48515280981 (qa-ios/dev 9eacca7, 2026-12-10)
- Thời gian: build 09:30–09:58 (28 phút, cache trượt) → làn song song 10:03: 2d 14 phút ❌ · 3b 21 phút ✅ · 3c 31 phút ❌ · 3d 34 phút ❌ · summary ❌. Crash 0 cả 4 làn.
- Lỗi:
  1. **Hạ tầng** — `simctl openurl` "Operation timed out" (NSPOSIX 60) ném UnwrapException, `retry` của Maestro KHÔNG bắt:
     2d/10-selftest (openLink dev/camera sau relaunch), 3c/32-results.xxxl (openLink save-result), 3d/20-screens (openLink my-henna).
     Màn đích đã mở (ảnh FAIL-screen đúng màn). Mỗi làn chỉ mất 1 flow; `check.sh` 2d báo "no 2D self-test report" là hệ quả.
  2. **3d/30-actions** — "Save to a folder": sau `to-folder` màn đứng ở "Backing up… 35%" > 4 phút, không có Cancel/picker
     (giống run 48488184410). Chưa rõ: picker Files không hiện trên giả lập CI, hay app treo (`pickDirectoryAsync` chờ mãi).
     FAIL-applog của r1 chỉ có log XCTest (400 dòng) nên chưa kết luận → r2 lấy log lọc.
