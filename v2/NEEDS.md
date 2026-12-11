# V2: việc cần bổ sung (cập nhật 2026-12-08, vòng 2)

Web mới ở `v2/index.html`; web cũ `index.html` giữ nguyên. Đánh giá đầy đủ ở `doc/v2-senior-review-plan.md`.

---

## A. Đã làm ở vòng 2 (theo câu trả lời của bạn)

**Định vị và số liệu**
- Chức danh **Senior Hardware R&D Engineer** dùng thống nhất trên toàn web (hero, experience, footer, OG).
- Hero metrics bỏ `12L HDI` và `0→MP`. Thay bằng:
  - `6+ năm (2019–nay)`
  - `20+ boards thiết kế`
  - `6L stack-up impedance control`
  - `1000+ Logger đã xuất xưởng`
- Gỡ toàn bộ chữ "HDI", "Mass Production" và "DVT" không có bằng chứng.
- Form liên hệ giữ phương án mở ứng dụng email; không public repo BLDC.

**Status mới**, theo bộ nhãn Production / Prototype / Design (chưa đặt PCB) / In service (đã giao, đang dùng):

| Board | Status | Ghi chú |
|---|---|---|
| MP2 | Design | Thêm ô ghi nguồn reference design ST: STM32MP257F-DK (MB1605) và EV1 (MB1936) |
| FPGA SoM | Design | Rev1.0A |
| PCIe Base Card | Prototype | "PCIe, USB đã chạy". Số băng thông ghi rõ là **lý thuyết** (Gen2 ×4 ≈ 2 GB/s mỗi chiều, USB 3.0 5 Gbps) |
| BLDC | Design | Chưa có board |
| BCM | In service | Viết lại từ `E:\18.VF_BCM_LoadBox` (xem bên dưới) |
| Logger | Production | 5 khách hàng, hơn 1000 bộ, đã ngừng sản xuất |
| Các node, gateway IoT, LED driver, FPGA LCD | Prototype | |
| Các fixture automotive | In service | |

**Stack-up thật**: trích trực tiếp từ file `.PcbDoc` của MP2 và FPGA, vẽ thành sơ đồ SVG trong case.
- **MP2**: 6 lớp Top / GND1 / Sig2 / PWR / GND2 / Bot, ≈ 1.6 mm. Impedance profile 50 / 55 Ω SE, 90 / 100 Ω diff.
- **FPGA SoM**: 6 lớp Top / GND1 / Sig / GND / PWR / Bot. Impedance profile 50 Ω SE, 100 Ω diff.

**BCM Loadbox**: viết lại từ proposal, SOR, API v0.5 và các thư mục PCB.
- Kiến trúc rack + card: card main dùng STM32H563, card relay LP32 và HP.
- Hơn 400 relay, mỗi I/O dùng 4 relay; đo tuần tự bằng 1 DMM.
- Giao thức COM 115200 có Python API. Có 2 thế hệ: 1 dòng xe → 3 dòng xe.
- Số revision: card LP 8 rev, card main 5 rev.
- **Không nêu tên khách hàng và tên dòng xe.** Chữ "VF3-E34-VF5" trên silkscreen trong ảnh đã che.

**Experience**
- Timeline 3 giai đoạn:
  - 2019–2021: hàn mạch và kiểm tra sản xuất.
  - 2021–2023: thiết kế mạch và PCB.
  - 2023–nay: R&D.
- Vai trò: team 3 người, hướng dẫn 2 người.
- Automotive là nhóm dự án tới tay khách hàng nhiều nhất; IoT và high-speed là R&D nội bộ.
- **Checklist review rút ra từ lỗi thường gặp**: 6 mục. Các mục đã thật sự gặp (J_DSI, VO4, fault latch) ghi rõ là đã gặp.

**Ảnh thật từ V1**: 14 ảnh, đã che logo/chữ HBQ bằng inpaint. Nhãn trên vỏ Logger thì làm mờ.
- **Archive**: Logger (cả lô), LoRa node, Ethernet node, IMU, LED driver (gồm **ảnh đo e-load + camera nhiệt**), CCU, MHU, XGW, Breakout Box, Wheel Speed Box.
- **BCM**: thêm ảnh rack và card thế hệ 2.
- Không dùng ảnh có mặt người. Ảnh CCU đã cắt bỏ người ngồi phía sau.

---

## A2. Đã làm ở vòng 3
- FPGA: module trên PCIe card ghi là **module Artix-7 thương mại**; SoM ATX7 ghi rõ là thiết kế lại có tham chiếu module đó.
- BCM: card HP18 ghi **18 kênh, 20 A**.
- Timeline 2019–2021: **hàn và test lắp ráp Logger**.
- LED driver: chú thích ảnh e-load ghi là thử quá tải có chủ đích (~118 % công suất định mức).
- **CV mới, viết lại từ đầu**: nguồn ở `v2/cv/index.html`, xuất PDF bằng `v2/cv/build.ps1` (Edge headless) ra `v2/TinhHoResume.pdf`. CV cũ lưu ở `assets/images/_backup/TinhHoResume-old.pdf`.

## A3. Đã làm ở vòng 4
- **Thumbnail AI từ V1** cho mọi dự án (`th-*.webp`, 4:3), có nhãn "Ảnh minh họa" trên card. Che chữ HBQ trên MP2, PCIe; che tên khách hàng trên thumbnail MHU.
- **Render lại P4 và S3 bằng `kicad-cli`** (KiCad 10): top / bottom / iso + layout 2D, màu xanh chuẩn, đã bỏ chữ HBQ khỏi bản copy tạm của file PCB (file gốc không đụng tới).
- **Case nổi bật còn 5**: BCM → Logger → P4 → MP2 → BLDC. PCIe và FPGA SoM chuyển xuống danh sách dưới.
- **BCM**: thêm 4 render Altium (LP32, HP18, board 3 dòng xe, thế hệ 1) đã che chữ HBQ + tên dòng xe, cùng ảnh thật bench/rack/harness.
- **Logger**: case mới — STM32L476, 2G → LTE Cat.1 (ELS61/ELS62), 3 revision nâng cấp, test report 3 phần, > 1000 bộ. Ảnh: render 4.2H (đã che chữ), PCBA, lô hàng, ảnh hiện trường.
- **Danh sách dưới** thành lưới thẻ có thumbnail; mỗi dự án có overview + thông số + ảnh thật/layout từ V1. Ảnh chụp góc nghiêng giữ nguyên, chỉ che logo rõ trên 2D/3D.

## A4. Đã làm ở vòng 5
- Rà toàn bộ web + CV: bỏ giọng trò chuyện và ngôi "tôi", viết kỹ thuật ngắn gọn, giảm thuật ngữ tiếng Anh; nhãn trạng thái và tiêu đề mục chuyển sang tiếng Việt.
- "Automotive Test" → "Kiểm thử phần cứng ECU". Logger: "hơn 500 bộ", bỏ ý ngừng sản xuất.
- Bổ sung nội dung dự án trong lưới từ tài liệu gốc: PCIe (E:/22.PCIe), CCU (SOR + API), XGW (SOR, 9 bộ), hộp tốc độ bánh xe (manual, test report, release note), Modbus gateway (spec v3 + FMEA), node IoT (schematic), test bench (biên bản bàn giao), breakout box.
- CV rút gọn còn 1 trang.

## B. Còn cần bạn xác nhận / cung cấp

### B1. CV
- Đã chốt: chức danh theo giai đoạn OK; ghi tên **HBQ Technology** trên cả CV lẫn web (ảnh vẫn che logo/chữ trên board như quy tắc ban đầu).
- Bản tiếng Anh (CV + web): làm khi nội dung VI đã hoàn chỉnh.

### B2. Ảnh (gửi khi có)
| # | Cần | Ghi chú |
|---|---|---|
| 1 | P4: ảnh PCBA thật + màn hình chạy UI | Bạn nói đang triển khai |
| 2 | PCIe card: ảnh host nhận card (lspci / Device Manager) hoặc ảnh tool truyền USB | Một ảnh chụp màn hình là đủ làm bằng chứng "đã chạy" |
| 3 | MP2 / FPGA / BLDC: ảnh PCBA khi đặt mạch | |
| 4 | Bất kỳ số đo nào: ripple, nhiệt, throughput | |

### B3. Để sau
- Bản tiếng Anh của web: làm khi nội dung VI đã chốt.

---

## C. Việc còn lại phía mình
- Diagram power tree P4 (đã đủ dữ liệu), block diagram BLDC.
- Toggle VI/EN; đưa V2 lên root, chuyển bản cũ sang `/v1/`.
