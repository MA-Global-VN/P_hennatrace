# PLAN — A002-henna — Henna Trace: AR Mehndi Drawing

## Context
Phương giao ý tưởng SC05 (`Downloads\Y-tuong-SC05-ve-henna-theo-mau-AR.md`): app vẽ henna/mehndi theo mẫu bằng camera
(mẫu mờ đè lên hình thật, người dùng tô theo). Ngách AR vẽ thắng 23% (Play 5,7%), henna gần như trống (3 app, 0 thắng).
Đích theo Playbook v1.7: app hoàn chỉnh Android + iOS → `.aab` + `.ipa` đã ký và kiểm (không làm store).
Yêu cầu của Phương: grill → kế hoạch theo phase có chia việc cho phiên con song song → `product.md` đủ cho Claude Design
vẽ Hi-Fi → sau khi có mockup thì làm trọn app.

## Đã chốt qua popup (8/12/2026)
| Mục | Chốt |
|---|---|
| Mã | **`A002-henna`** (cấp lại số cũ của A002-vigon đã xoá — ghi chú trong REGISTRY) |
| Tên / Bundle ID | **Henna Trace: AR Mehndi Drawing** · `com.mandaglobalvn.hennatrace` |
| Repo | `MA-Global-VN/P_hennatrace` |
| Công nghệ | React Native + Expo SDK 58 · SQLite trên máy (expo-sqlite + Drizzle, như A010) · không server, không tài khoản, offline |
| Kho mẫu | ~48 mẫu henna **SVG gốc Claude dựng bằng code** (ghi nguồn "original"), Phương duyệt đẹp/chưa · **cộng** nhập ảnh thư viện/chụp + chuyển ảnh thành nét. Không tìm ảnh trên mạng |
| AR | Đè mẫu **cố định** lên camera (như Artrace): kéo / zoom / xoay / lật / độ mờ / khoá màn / đèn flash. Không ARCore/ARKit |
| Thêm vào 1.0 | Quay **timelapse** · **tách mẫu theo bước** · **chế độ hộp đèn** (không camera) · **lưới đối xứng + lật gương** |
| Lưu trữ | Mục "My henna" trong app + nút Lưu vào ảnh / Chia sẻ · **có sao lưu/khôi phục** (chép khối A010) |
| Thu phí | **Miễn phí hết, không quảng cáo**, không dựng code Pro/billing |
| Phiên con | Claude tự chia theo bài toán (dưới đây) |
| Mặc định (từ ý tưởng, không hỏi lại) | Tiếng Anh (khoá i18n sẵn để dịch Hindi/Urdu/Ả Rập sau) · nhắc an toàn "henna tự nhiên, thử chấm nhỏ, tránh henna đen PPD", không tư vấn y tế · không bán/quảng cáo henna · không AI tạo mẫu |

## Thư viện chính (chốt ở khung, cài một lần trước khi chia phiên con)
`react-native-vision-camera` (camera, torch, snapshot) · `@shopify/react-native-skia` (vẽ mẫu SVG, shader chuyển ảnh → nét,
ghép khung hình) · `react-native-gesture-handler` + `reanimated` (pinch/xoay/kéo) · `expo-keep-awake`, `expo-brightness`
(hộp đèn) · `expo-image-picker` (chọn + cắt ảnh) · `expo-media-library` (lưu album) · `expo-video` (xem timelapse) ·
module native mới `modules/henna-timelapse` (Kotlin MediaCodec/MediaMuxer + Swift AVAssetWriter: ghép khung JPEG → MP4,
không cần ffmpeg) · chép từ app cũ theo `memory/facts/reusable-feature-modules.md`: DB/useLive/raw + sao lưu + crypto (A010),
form kit/sheet/lock-free UI (A009), startupGate/i18n (A010), `shareFile` (A010), system-bars (A006).

---

## Phase 1 — Bước 1: Grill & product.md ✅ (8/12, chờ Phương duyệt product.md)
- REGISTRY dòng A002-henna · thư mục + git `main`/`dev` · repo Private `MA-Global-VN/P_hennatrace` đã push · APP.md · CHECKLIST.md.
- Đối thủ (8/12): **Artrace** 760 đánh giá (1–3★ = 243): quảng cáo 128 · "hình/lựa chọn" 123 · tải ảnh lỗi 54 · chạm làm mẫu trôi /
  camera tự lấy nét lại 33 · đòi trả tiền 33 · nút che nét 21 · nhập ảnh khó tìm 23. **AR Mehndi Design: Sketch Art** (Space Friction,
  100K+, QC + IAP, mẫu ảnh mạng) = đối thủ trực tiếp duy nhất, yếu. **Henna Step-by-Step Tutorials** (1K+, video). Các app "Mehndi
  Design" = bộ ảnh xem. Tên "Henna Trace" không trùng trên Play + App Store.
- `product.md`: 21 tính năng F-01…F-21, 20 màn S-01…S-19 (+ S-02a), luật §3, dữ liệu §7, kiểm số §8, thiết kế §9.
- **Dừng:** Phương duyệt product.md (popup) → đem sang Claude Design.

## Luật chung cho mọi phiên con (dán vào brief, mẫu `playbook/templates/BRIEF-phien-con.md`)
- Worktree riêng `apps/A002-wt/<làn>` nhánh `wt/<làn>` từ `dev` + junction node_modules; **không npm install** (2A cài hết).
- Chỉ sửa vùng file của làn; cần file làn khác → hỏi điều phối. i18n: mỗi làn một file `src/i18n/en/<vùng>.json`.
- Một Gradle một lúc, một phiên giữ A13 một lúc (xin / trả lượt qua điều phối). iOS chạy trên GitHub Actions (không tính tải).
- Xong: `npm run check` xanh trên nhánh → SendMessage báo điều phối (đã làm / file / kiểm thế nào / dở). Điều phối kiểm `git log`,
  ghép thử (`git merge-tree`), chạy check trên bản ghép rồi mới vào `dev`. Không push `main`, không tag, không tạo khoá.

## iOS thử song song, không dồn cuối (Phương 8/12)
- **Nơi chạy: repo QA cá nhân `phamphuongphuongnd/A002-qa-ios` (Public) — KHÔNG chạy trên repo tổ chức MA-Global-VN (giới hạn phút/tháng; Phương 9/12).**
- Phần nào thử được trên Android (máy ảo trước, A13 sau) thì **chạy iOS luôn**: `git push https://github.com/phamphuongphuongnd/A002-qa-ios.git <commit>:refs/heads/qa-ios/<làn>` (vd `qa-ios/2d`,
  `qa-ios/3b`) → workflow QA iOS (build Release simulator + mở app + ảnh), mỗi làn một nhóm concurrency, không huỷ nhau.
- Bắt buộc chạy khi đổi native/Swift, font/icon/splash/theme, thêm màn; mỗi lần gộp vào `dev` chạy thêm 1 lượt trên bản gộp.
  Không chạy cho từng commit JS. Trước mỗi lần push repo QA: grep bí mật sạch, không force.
- Lỗi iOS sửa ngay trong làn đó (không gom sang Bước 5). Simulator không có camera → đường camera ⏭ iOS tới khi có máy.
- Bước 3B–3D: xong mỗi nhóm màn → Android máy ảo + iOS simulator (ảnh từng màn, sáng/tối, chữ lớn) rồi mới tick.

## Hiệu năng & ổn định (Phương 9/12) — làm đúng từ Bước 3, đo lại trên A13 bản release ở cuối
- **Mục tiêu:** thao tác thường < 1 s (mở màn, lọc/tìm, lưu kết quả, đổi bước, bật đèn…); mở nguội ≤ 2 s; overlay đè camera ≥ 55 fps,
  cử chỉ không giật; việc nặng (ghép timelapse, sao lưu/khôi phục, chuyển nét) có tiến độ và không chặn UI.
- **Không crash / treo / đứng / rò bộ nhớ / mất dữ liệu.** Kịch bản riêng của app:
  - Camera: vào/ra Trace 20 vòng, ra nền / khoá máy / cuộc gọi giữa lúc vẽ → meminfo không tăng mãi, camera mở lại được.
  - Timelapse: quay 60 phút (3.600 khung) → bộ nhớ ổn định (khung ghi đĩa, không giữ trong RAM), ghép xong dọn khung tạm; giết app giữa lúc
    quay / ghép → mở lại không mất ảnh đã lưu, khung mồ côi được dọn.
  - Dữ liệu lớn: 500 kết quả (ảnh + 20 video), 100 mẫu nhập → My henna / Favorites cuộn mượt (gfxinfo), lọc < 1 s; nạp qua file sao lưu.
  - Ảnh lớn: nhập ảnh 12 MP / 48 MP, cắt, chuyển nét → không OOM, xem trước ≤ 300 ms sau khi thả thanh trượt.
  - Giết app giữa lúc lưu kết quả / đổi tên / sao lưu / khôi phục → không hỏng DB, không mất dữ liệu cũ.
  - logcat không crash / ANR; monkey ×2 hạt trên A13 thật (Bước 6).
- **Mỗi làn tự đo phần của mình** (jest perf test cho logic, máy ảo cho UI) trước khi coi là xong; số đo ghi trong báo cáo. Không đạt → đo rồi mới sửa.

## Phase 2 — Bước 2: Mockup (Phương) ∥ phần không giao diện (phiên con)
Phiên này làm **điều phối**: mở phiên con, kiểm commit, ghép, báo Phương. Phiên con mỗi phiên một worktree
(`apps/A002-wt/<tên>` + junction node_modules, `memory/facts/app-repo-worktree-sessions.md`), không npm install.

| Phiên | Việc | Vùng file | Phụ thuộc | Xong khi |
|---|---|---|---|---|
| **2A Khung** (chạy trước, ngắn) | Expo SDK 58 + **cài đủ mọi thư viện** trên; router khai đủ route trống; i18n; jest; ESLint; metro `cacheStores` riêng; iOS CI (GitHub Actions); chép hạ tầng A010/A009 | toàn khung | — | `npm run check` xanh, build dev Android + iOS CI xanh |
| **2B Kho mẫu SVG** | Bộ sinh mẫu TypeScript `tools/patterns/` (motif: paisley, sen, hồng, mandala, dây leo, lá, chấm, lưới jaal, đầu ngón, vòng cổ tay, chevron) → 48 mẫu × các bước luỹ tiến `assets/patterns/<id>/step-N.svg` + `catalog.json` (id, tên, vị trí, độ khó, phong cách, dịp, số bước, nguồn) + trang xem trước HTML để Phương duyệt; test: SVG hợp lệ, viewBox, số nét giới hạn hiệu năng, bước luỹ tiến, phủ đủ vị trí/độ khó (≥ 20 mẫu dễ) | `tools/patterns`, `assets/patterns`, `src/catalog` | 2A | Phương duyệt trang xem trước |
| **2C Dữ liệu & logic** | Schema SQLite (favorites, user_patterns, results, settings) + repos + useLive; logic lọc/tìm catalog; toán biến đổi overlay (thuần, có test); sao lưu/khôi phục (chép A010, gồm file ảnh/video); dữ liệu mẫu §8 | `src/db`, `src/domain`, `src/backup`, `src/sample` | 2A | jest xanh, phủ mọi luật §3 |
| **2D Lõi camera** (rủi ro cao nhất → làm sớm) | Module `henna-timelapse` (Kotlin + Swift) + test; shader Skia ảnh → nét (+ test ảnh mẫu); vision-camera + Skia overlay + snapshot ở route `__DEV__` không theme; thử trên máy ảo Android (camera ảo) + iOS CI build | `modules/henna-timelapse`, `src/camera`, `src/lineart` | 2A | MP4 ra đúng trên máy ảo; shader ra nét rõ ảnh mẫu |

2B ∥ 2C ∥ 2D chạy cùng lúc (≤ 3 phiên, chỉ 2D dùng Gradle/giả lập nặng). Không dựng màn/theme/icon trước mockup.

## Phase 3 — Bước 3: Ghép mockup & làm màn
- **3A (một phiên, trước):** nhận mockup → `design/<tên>/` (offline + tokens + logo), đối chiếu đủ màn product.md, ghi chỗ lệch;
  theme từ token, icon/splash, UI kit chung (chép A009/A010, đổi token). Khoá i18n chia file theo vùng để 3B–3D không đụng nhau.
- **Sau 3A, song song theo vùng màn (worktree riêng):**
  - **3B Duyệt mẫu:** S-01 Onboarding, S-02 Library, S-02a Collection, S-03 Filters, S-04 Pattern detail, S-10 Favorites/My designs,
    S-15 How to trace, S-16 Safety.
  - **3C Vẽ:** S-05 Trace, S-06 Lightbox, bước mẫu, khoá màn, chụp → S-08, timelapse → S-09 (dùng lõi 2D).
  - **3D Kết quả & hệ thống:** S-07 Import, S-11 My henna, S-12 Result detail, S-13 Settings, S-14 Backup, S-17 Credits,
    S-18 Privacy, S-19 Delete all.
- Mỗi dòng: code → test → lint → rà `memory/facts/mobile-bug-patterns.md` → tick khi đã thử máy (máy ảo nhiều cỡ màn; camera
  trên máy ảo) → commit `dev`. Điều phối ghép 3B/3C/3D (dry-run `git merge-tree`, rồi `npm run check`).
- **Đóng Bước 3:** cài mới bản release trên **A13** một lượt (camera thật, overlay, timelapse, hộp đèn, khoá màn, chữ 100–200 %);
  **Phương thử vẽ thật trên tay và trên giấy** (rủi ro "tay cong, ánh sáng" của ý tưởng); nhắc Phương tạo khoá upload Android.

## Phase 4 — Bước 4: Test toàn bộ (chỉ ghi lỗi)
- Một phiên viết `TESTCASES.md` theo rủi ro (camera/quyền từ chối, timelapse dài + đầy bộ nhớ, ảnh lớn, xoay máy, nền ↔ tiền
  cảnh giữa lúc quay, sao lưu/khôi phục, 320 dp, chữ 200 %, TalkBack, cài mới vs cài đè).
- Song song: **4A** test tự động + máy ảo nhiều cỡ màn · **4B** A13 thật (case camera/hiệu năng; báo lượt máy) · iOS CI
  (giả lập không có camera → ghi ⏭ phần camera). Chia trước dải mã lỗi (4A B-01+, 4B B-40+, iOS B-80+).

## Phase 5 — Bước 5: Sửa lỗi
- 2 phiên sửa theo vùng file (vẽ/camera · còn lại), nhánh `fix/<vùng>`, ghép thử trước khi vào `dev`; thử lại chỉ case lỗi.
  Lỗi iOS phần lớn đã sửa trong Bước 3 (iOS thử song song); còn sót thì sửa cùng lượt.

## Phase 6 — Bước 6: Kiểm cuối & dựng file
- Giả lập người dùng thật trên bản cuối (A13 chữ 100 % + iOS CI) → dọn cờ `__DEV__`, quyền (CAMERA; không INTERNET, không
  micro), `PrivacyInfo.xcprivacy`, chuỗi xin quyền camera/ảnh.
- **Dừng trước ký:** báo Phương → Phương tạo khoá → `scripts/build-aab.ps1` (chép A009) → Claude kiểm `.aab`.
  `.ipa` chờ chứng chỉ + provisioning do người khác cấp (TASKS cấp xưởng) → dựng cloud → Claude kiểm.
- Retro 3 dòng APP.md + 1 dòng METRICS.md.

## Rủi ro chính
- **Mẫu SVG đẹp như thợ?** — Phương duyệt trang xem trước ở 2B; chưa đạt thì sửa bộ sinh hoặc thay mẫu mua trước khi dựng `.aab`.
- **Timelapse native** — làm sớm ở 2D; hỏng thì hạ xuống "quay video thường" (báo Phương).
- **iOS camera không thử được** (không Mac, không iPhone) — chỉ build + test không camera; ghi rõ ⏭.
- **Vẽ trên da** — chỉ Phương thử thật được; ảnh store chỉ dùng kết quả thật.

## Kiểm (end-to-end)
- Mỗi phase: `npm run check` (tsc + lint + jest) trên bản ghép; iOS CI xanh khi đổi `package.json`.
- 2B: trang xem trước 48 mẫu, Phương duyệt. 2D: MP4 mở được, đúng số khung/fps.
- Bước 3/6: cài bản release mới trên A13 qua adb, đi hết luồng: chọn mẫu → Trace (đè, cử chỉ, bước, khoá, chụp, timelapse)
  → lưu My henna → sao lưu → xoá dữ liệu → khôi phục → dữ liệu về đủ; hộp đèn; nhập ảnh → nét.
- Bước 6: kiểm `.aab` (chứng chỉ không debug, bundle, 4 ABI, quyền, 16 KB) theo `memory/facts/android-aab-own-signing.md`.
