# Portfolio V2 — Đánh giá mức Senior & Kế hoạch hoàn thiện

_Review ngày 2026-12-08 trên `v2/index.html` (chạy local), `v2/assets/js/projects.js`, CV PDF và `hardware-sources/`._

---

## 1. Kết luận nhanh

**Khung đã ra dáng Senior, nhưng bằng chứng (evidence) chưa đạt.** Ước lượng ~6/10 với góc nhìn hiring manager phần cứng.

| Hạng mục | Hiện trạng | Mức |
|---|---|---|
| Định vị / copy | Rõ: 0-to-1, SoM/FPGA, IoT, Automotive test, Power | ✅ Tốt |
| Cấu trúc case study 5 phần | Overview → Challenges → Decisions → Validation → Outcome | ✅ Đúng tư duy Senior |
| Bằng chứng kỹ thuật | Không có scope shot, stack-up, power tree, block diagram, số đo | ❌ Thiếu |
| Kết quả định lượng | Outcome chung chung ("giảm thời gian PoC → EVT") | ❌ Thiếu |
| Leadership / ownership | Không có: team size, mentoring, review, làm việc với nhà máy | ❌ Thiếu |
| Độ tin cậy hình ảnh | Ảnh AI/upscale, còn branding công ty | 🔴 Rủi ro cao |
| Nhất quán với CV | CV: "Hardware Design Engineer", "Tham gia…"; Web: "Senior", "Chủ trì…" | 🔴 Rủi ro cao |
| Ngôn ngữ | Chỉ tiếng Việt (`lang="vi"`) | ⚠️ Hạn chế với công ty nước ngoài |
| Kỹ thuật web | Chạy được, vài bug | ⚠️ Sửa nhanh |

Người tuyển Senior hardware không chấm điểm vì danh sách công nghệ — họ tìm **dấu hiệu phán đoán kỹ thuật**: vì sao chọn A thay vì B, đo được gì, sai ở đâu rồi sửa thế nào, và kết quả có số. V2 đã có chỗ cho những thứ đó nhưng nội dung còn ở mức "mô tả", chưa phải "chứng minh".

---

## 2. Vấn đề nghiêm trọng (phải xử lý trước khi public)

### 2.1 Ảnh hero MP2 — còn branding + dấu hiệu ảnh AI
- `v2/assets/images/mp2-hero.webp` vẫn hiện rõ **"HBQ-MP2-Core-MPU / Designed by HBQ TECHNOLOGY / Rev1.0"** (góc dưới phải). Ghi chú "đã scrub" trong `NEEDS.md` không đúng với file đang dùng.
- Silkscreen và mã chip bị méo kiểu AI-upscale (`R16755P5`, `3USLER`, `GUPU`, ký tự chip vô nghĩa). Kỹ sư phần cứng nhìn là nhận ra ngay → mất uy tín đúng ở ảnh đầu tiên.
- **Sửa:** export 3D từ Altium với silkscreen tắt (hoặc chỉ tắt lớp text công ty), render lại bằng pipeline Blender sẵn có (`_blender_render_white.py`). Tuyệt đối không dùng ảnh qua AI enhance cho board.

### 2.2 Ảnh ESP32-P4 HMI — render AI kiểu smart-home tiêu dùng
- `egw32-p4-thumb.webp` là màn hình nhà thông minh (Roborock, PlayStation 5, nhạc…) — trái ngược hẳn với "Industrial Edge HMI", và chứa tên thương hiệu bên thứ ba.
- **Sửa:** ảnh thật của board/enclosure, hoặc screenshot UI thật (LVGL dashboard công nghiệp: AI 4–20 mA, DI, relay, trạng thái RS-485/CAN). Nếu chỉ có render, ghi rõ "3D render".

### 2.3 GaN BLDC — chưa ghi nguồn moteus-c1 (Apache-2.0)
- `hardware-sources/slim/bldc-gan/DESIGN.md` ghi rõ thiết kế **derived from moteus-c1 (mjbots)**. Trên web không nhắc gì.
- Apache-2.0 yêu cầu giữ attribution; quan trọng hơn: người phỏng vấn biết moteus sẽ coi là nhận vơ.
- **Sửa — và biến thành điểm mạnh:** "Dựa trên moteus-c1 r1.2 (Apache-2.0). Phần tôi thiết kế lại: power stage DRV8323 + 6 FET → 3× LMG2100R044 GaN, current sense INA241, dead-time RC ngoài, gate-supply switch, outline tròn Ø50." Một bảng **design delta** như vậy thể hiện phán đoán Senior tốt hơn tự nhận 0-to-1.
- Kiểm tra lại nhãn `DVT Verified`: nếu rev1.0 mới gửi gerber / mới proto, ghi `Prototype — bring-up in progress`.

### 2.4 Lệch CV ↔ web
- CV (cả 2 bản): `Hardware Design Engineer`, "Tham gia thiết kế…", TOEIC 505.
- Web: `Senior Hardware R&D Engineer`, "Chủ trì Feasibility…", liệt kê VNA, 12-layer HDI.
- Recruiter sẽ mở CV ngay từ nút trên web → thấy lệch → nghi ngờ toàn bộ.
- **Sửa:** chọn một chức danh đúng sự thật và dùng giống nhau ở cả hai. Nếu chưa từng giữ title Senior: dùng `Hardware R&D Engineer · 6 yrs` và để nội dung chứng minh level. Mỗi con số trên hero (`20+ boards`, `12L`, `0→MP`) phải gắn được vào ít nhất một case cụ thể.

### 2.5 Nhãn trạng thái phóng đại
- `Mass Production` cho BCM Loadbox, Breakout Box, MHU Fixture… — fixture test thường làm vài bộ, không phải sản xuất hàng loạt.
- **Sửa:** dùng bộ nhãn chính xác: `Mass Production` · `Pilot run (N units)` · `Deployed in lab` · `DVT` · `EVT` · `Prototype`. Nếu được, thêm số lượng.

### 2.6 Bug web
- **Menu mobile luôn mở** (< 900 px): `.nav-mobile { display: grid }` đè thuộc tính `hidden`. Sửa: thêm `.nav-mobile[hidden] { display: none; }`.
- **Hộp "Assets còn thiếu (cần cung cấp)"** hiển thị công khai trong drawer mỗi case. Bỏ khỏi UI (giữ `needsAssets` chỉ cho nội bộ hoặc xóa hẳn).
- **Form** trỏ Formspree placeholder `xpwzgkqz` → gửi sẽ lỗi hoặc mất tin.
- `<ul data-project-grid>` chứa `<button>` trực tiếp, không có `<li>` (HTML không hợp lệ, ảnh hưởng screen reader).
- Drawer không có focus trap / trả focus, không có URL riêng cho từng case (không gửi link `…#case-mp2` cho recruiter được).
- V2 tham chiếu `../assets` và `../TinhHoResume.pdf` → khi đưa V2 lên root sẽ vỡ đường dẫn.

---

## 3. Những gì còn thiếu để đạt mức Senior

### 3.1 Mỗi case study cần "bằng chứng" (ít nhất 2/4)
| Loại | Ví dụ cụ thể |
|---|---|
| Diagram kiến trúc | Block diagram, power tree (rail, dòng, sequencing), stack-up với impedance |
| Ảnh lab | Scope: ripple, power-up sequence, switching node GaN; thermal camera; eye (nếu có) |
| Ảnh thật | PCBA trên bench, board trong enclosure, fixture đang dùng |
| Số liệu | Điện áp/dòng/ripple đo được, nhiệt độ ΔT, thời gian boot, throughput USB/PCIe |

Có thể vẽ diagram trực tiếp từ schematic trong `hardware-sources/` (không lộ thông tin khách), dùng SVG cùng style trang.

### 3.2 Outcome phải có số
Mẫu: _"Rev2 giảm ripple 3V3 từ 80 mV → 18 mV p-p; bring-up DDR pass ở lần spin đầu; 1.2k units đã ship; BOM giảm 14%."_ Nếu NDA, dùng khoảng ("1k+ units", "~15%").

### 3.3 Phần "My role" trong từng case
Một dòng: _Owner kiến trúc + schematic + layout; team 1 FW, 1 ME; tôi review layout của 1 junior._ Senior = ownership + nhân lực + quyết định, không chỉ kỹ năng vẽ mạch.

### 3.4 "Một lần sai và sửa" mỗi case
Errata/lesson learned (BLDC đã có sẵn errata r1.0 trong `DESIGN.md`). Đây là phần người phỏng vấn Senior hỏi nhiều nhất.

### 3.5 Experience có tiến triển + leadership
- Chia mốc thời gian (12/2019 → nay): giai đoạn engineer → phụ trách dự án → review/mentoring.
- CV có "quản lý đội nhóm", "làm việc với nhà máy", "quy trình kiểm tra, hướng dẫn QC" — web đang bỏ hết. Đưa lên: DFM với nhà máy PCBA, test procedure, checklist review.

### 3.6 Section "How I work" (thay khối Method 1 dòng)
Design review checklist, bring-up plan template, DFM/DFT rules, quy tắc đặt tên / versioning. Có thể cho tải 1 PDF mẫu đã ẩn thông tin → tín hiệu Senior rất mạnh.

### 3.7 Bản tiếng Anh
Toggle VI/EN (dữ liệu tách theo key trong `projects.js`). Công ty nước ngoài/remote sẽ đọc bản EN; cân nhắc bỏ TOEIC 505 khỏi CV hoặc thay bằng mô tả thực tế ("đọc datasheet, viết tài liệu kỹ thuật bằng tiếng Anh").

### 3.8 Open hardware (lợi thế khác biệt)
BLDC là Apache-2.0 → có thể public repo (schematic PDF, gerber, DESIGN.md, errata, ảnh đo). Một repo phần cứng công khai, có quá trình chỉnh sửa, đáng giá hơn nhiều dòng copy.

---

## 4. Kế hoạch thực hiện

### Phase 0 — An toàn & sửa lỗi (1–2 ngày) — chặn public
- [ ] Thay `mp2-hero.webp` bằng render thật, không branding, không AI-upscale
- [ ] Thay `egw32-p4-thumb.webp` bằng ảnh/UI thật mang tính công nghiệp
- [ ] Rà toàn bộ ảnh v2 + ảnh `../assets/images` được dùng: logo khách, QR, URL, tên công ty, ảnh AI
- [ ] Thêm attribution moteus-c1 + bảng design delta cho BLDC; chỉnh status
- [ ] Chuẩn hóa nhãn status (bỏ `Mass Production` cho fixture)
- [ ] Thống nhất chức danh + số liệu giữa web và CV; cập nhật CV PDF
- [ ] Sửa menu mobile, gỡ hộp "Assets còn thiếu", gắn Formspree ID thật (hoặc bỏ form, chỉ để email)
- [ ] Xóa `v2/assets/images/_backup/mp2-hero-with-brand.png` và `_verify/` khỏi nội dung sẽ deploy

### Phase 1 — Nội dung Senior (1–2 tuần, theo thứ tự ưu tiên case)
1. **MP2 SoM** — power tree + stack-up + 1 scope power-up sequence + role + số lượng ship
2. **GaN BLDC** — design delta, scope switching node, thermal, errata/lesson
3. **ESP32-P4 HMI** — block diagram dual-SoC, ảnh thật, quyết định RMII vs SPI-ETH có số
4. **FPGA SoM / PCIe card** — constraint/length-match screenshot (ẩn tên), PCIe link-up/throughput
5. **BCM Loadbox** — block diagram kênh tải, ảnh fixture đã che, số kênh / thời gian setup tiết kiệm
- [ ] Viết lại Experience theo mốc + leadership + làm việc với nhà máy
- [ ] Section "How I work" + 1 file mẫu tải được
- [ ] Mỗi Outcome có ít nhất 1 con số

### Phase 2 — Kỹ thuật & phát hành (2–3 ngày)
- [ ] Deep-link từng case (`#case/mp2` hoặc trang riêng `/case/mp2.html` — tốt hơn cho SEO và chia sẻ)
- [ ] Toggle VI/EN
- [ ] Focus trap drawer, `<li>` cho grid, alt text thật cho ảnh
- [ ] Open Graph / Twitter meta + ảnh preview khi share LinkedIn
- [ ] Gom asset vào `v2/` (bỏ phụ thuộc `../`), đưa V2 lên root, chuyển bản cũ sang `/v1/`
- [ ] Lighthouse ≥ 90 (performance, a11y, SEO); kiểm tra mobile thật

### Phase 3 — Khác biệt (tùy chọn)
- [ ] Public repo BLDC GaN (Apache-2.0) với errata, ảnh đo
- [ ] 2–3 bài ghi chú kỹ thuật ngắn (vd: "GaN layout: giảm ringing trên board Ø50", "Power sequencing cho MP2")
- [ ] Cập nhật LinkedIn khớp với web và CV

---

## 5. Cần bạn cung cấp / quyết định
1. Chức danh thực tế hiện tại (có phải Senior / Lead chưa?) để thống nhất web ↔ CV.
2. Ảnh thật / scope / thermal nào đang có (liệt kê theo case), phần nào bị NDA.
3. Số liệu được phép công bố: số lượng ship, team size, % giảm BOM/thời gian.
4. Formspree ID thật, hay bỏ form.
5. Đồng ý public repo BLDC không.
