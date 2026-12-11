# A002-henna · Henna Trace: AR Mehndi Drawing

> Brief tĩnh của app. **≤ 60 dòng, không ghi lịch sử** (lịch sử ở git + `memory/sessions/`).
> Tiến độ: `CHECKLIST.md` · Kế hoạch phase + phiên con: `PLAN.md` · Tính năng: `product.md` · Test: `TESTCASES.md` · Lỗi: `BUGS.md`.

**Đang ở:** Bước 5 (11/12) — sửa 10 lỗi Bước 4 (BUGS.md: 3C màn ngang/đèn, 3B B4-20 configChanges, 3D B4-21/44/45; B4-01 không sửa); iOS làn I chạy song song (còn 5 case Bước 4). Sau đó chạy lại case lỗi → gộp dev → main → Bước 6

## Brief
- **Mã app / thư mục:** `A002-henna` → `apps/A002-henna/` (dùng lại số A002 của A002-vigon đã xoá — Phương cho phép 8/12)
- **Repo:** https://github.com/MA-Global-VN/P_hennatrace (Private) · **Bundle ID** (không đổi sau phát hành): `com.mandaglobalvn.hennatrace`
- **Một câu mô tả:** chọn mẫu henna → đặt điện thoại trên cốc/giá đỡ → camera hiện mẫu mờ đè lên tay hoặc giấy → tô theo nét.
- **Người dùng mục tiêu:** phụ nữ trẻ Nam Á / Trung Đông / Bắc Phi (cả cộng đồng di cư Mỹ, Anh, Canada) tự vẽ henna cho mình,
  bạn bè, người nhà dịp cưới / Eid / Diwali / Karva Chauth; người mới tập vẽ henna trên giấy trước khi vẽ lên da.
- **Kiếm tiền:** 1.0 **miễn phí toàn bộ, không quảng cáo**, không dựng code Pro/billing; không hứa "free forever".
- **Nền tảng:** Android + iOS
- **Ngôn ngữ / vùng:** tiếng Anh (khoá i18n sẵn để dịch Hindi / Urdu / Ả Rập sau); không tiền tệ; phát hành toàn cầu.
- **Khác đối thủ ở đâu:** app AR vẽ lớn (Artrace 67 tr cài) có kho mẫu chung, không chuyên henna; app "Mehndi Design" chỉ là
  bộ ảnh để xem; "AR Mehndi Design: Sketch Art" (100K+, QC + IAP) dùng ảnh mạng. Henna Trace: kho mẫu henna **gốc** lọc theo
  vị trí tay / độ khó / phong cách / dịp, **tách bước** cho người mới, lật cho tay kia, lưới đối xứng, hộp đèn, không quảng cáo.
- **Thị trường:** Ấn Độ, Pakistan, Bangladesh, vùng Vịnh, Bắc Phi; di cư ở Mỹ / Anh / Canada.

## Quyết định đã chốt (grill 2026-12-08)
- Kho mẫu: ~48 mẫu **SVG gốc Claude dựng bằng code** (nguồn "Henna Trace original"), Phương duyệt đẹp/chưa; **cộng** nhập ảnh
  thư viện/chụp + chuyển ảnh thành nét. Không tìm ảnh trên mạng, không AI tạo mẫu.
- AR = **đè mẫu cố định** lên khung camera (như Artrace): kéo / zoom / xoay / lật / độ mờ / khoá màn / đèn. Không ARCore/ARKit.
- 1.0 có thêm: **timelapse**, **tách bước**, **hộp đèn** (không camera), **lưới đối xứng + lật gương**.
- Lưu trữ: mục "My henna" trong app + nút Lưu vào ảnh / Chia sẻ; **có sao lưu / khôi phục** (khối A010).
- Sức khoẻ: chỉ nhắc "dùng henna tự nhiên, thử một chấm nhỏ trước, tránh henna đen (PPD)"; không tư vấn y tế; không bán henna.

## Công nghệ
- **FE:** React Native + Expo SDK 58 (expo-router) · camera `react-native-vision-camera` · vẽ mẫu + shader nét `@shopify/react-native-skia`
  · cử chỉ `react-native-gesture-handler` + `reanimated` · module native `modules/henna-timelapse` (MediaCodec / AVAssetWriter)
- **BE:** không có · **DB:** SQLite trên máy (expo-sqlite + Drizzle, khối DB A010) · **Đăng nhập / đồng bộ:** không

## Lệnh hay dùng
- Test: `npm test` · Kiểm: `npm run check` (tsc + lint + jest) · Cài máy: `npx expo run:android` (dev) — chốt ở khung 2A

## Lưu ý dễ vấp của app (mỗi ý 1 dòng)
- Đổi app.json/plugin → prebuild lại `android/` (bị .gitignore); bản cũ thiếu splash/icon/font 1 ngày.
- `patches/` vá expo + expo-modules-core (S-07 phục hồi ảnh khi Android tắt app) — kiểm lại khi nâng Expo; dựng với "-Pkotlin.incremental=false" sau khi sửa Kotlin trong node_modules.
- Route `app/dev/*` chỉ khi __DEV__/EXPO_PUBLIC_DEV_BENCH; guard Stack.Protected redirectTo /onboarding.
- Thư mục chính `apps/A002-henna` đứng trên nhánh `dev` (Phương xem bằng SourceTree, 10/12); worktree integ để detached, điều phối push `HEAD:dev`. Dựng xong luôn trả `git checkout dev && git pull --ff-only origin dev`.
- Khoá upload Android: Phương tạo 10/12 tại `D:\Keys\hennatrace-upload.jks`, alias `hennatrace-upload` (mật khẩu Phương giữ, KHÔNG vào repo).
- Dựng bản bench (EXPO_PUBLIC_DEV_BENCH/PERF_MARKS) để lại bundle bench ở `android/app/build/generated/assets` — bản thường/store phải xoá thư mục đó trước (Gradle không thấy biến đổi).
- useFocusEffect cleanup phải deps ổn định (lỗi đèn tắt sau 50 ms).
- iOS QA chạy ở repo cá nhân `phamphuongphuongnd/A002-qa-ios` (nhánh `qa-ios/<làn>`), KHÔNG ở repo tổ chức; ảnh Maestro 2.x phải dùng `--test-output-dir`.
- expo-file-system 58: write/move/copy là async — luôn await (lint no-floating-promises đã bật).
- A13 là armeabi-v7a (32-bit); adb không dây hay rớt → Phương bật lại Wireless debugging.
- Máy Windows: nhiều máy ảo + Metro làm cạn bộ nhớ ảo → kiểm ≥ 8 GB trống trước Gradle; build `--no-daemon --max-workers=2`.
- Máy ảo Android có camera ảo (cảnh 3D) — đủ thử overlay/chụp/timelapse; iOS simulator KHÔNG có camera → phần camera iOS ⏭ tới khi có máy.
- Vẽ trên da (tay cong, ánh sáng) chỉ Phương thử thật được; ảnh store chỉ dùng kết quả thật.
- Mẫu SVG phải nhẹ (giới hạn số nét/điểm) để overlay 60 fps trên A13.

## Retro (điền khi dựng xong `.aab` + `.ipa`, 3 dòng)
- Chậm nhất ở đâu, vì sao:
- Thứ tái dùng được cho app sau:
- Cải tiến đề xuất cho Playbook:
