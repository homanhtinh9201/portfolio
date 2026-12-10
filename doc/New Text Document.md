# Kế hoạch Nâng cấp Portfolio: Định vị Senior Hardware R&D Engineer

## 1. Mục tiêu Định vị (Positioning Strategy)
* **Chức danh mới:** `Senior Hardware R&D Engineer` (Thay thế cho `Hardware Design Engineer`).
* **Thông điệp cốt lõi:** Chuyển dịch từ người chỉ thực thi thiết kế mạch (*Schematic/Layout execution*) sang người làm chủ vòng đời nghiên cứu & phát triển sản phẩm từ con số 0 (*0-to-1 Product R&D*): từ khảo sát tính khả thi (*Feasibility Study*), thiết kế kiến trúc hệ thống (*System Architecture*), làm mẫu thử nghiệm (*Rapid Prototyping / PoC*), đo kiểm đặc tính (*Lab Validation / Characterization*) cho đến bàn giao sản xuất hàng loạt (*Mass Production Handoff*).
* **Ngôn ngữ thể hiện:** Tiếng Việt tự nhiên, súc tích kết hợp thuật ngữ tiếng Anh chuyên ngành (không dịch cứng nhắc các từ chuyên môn như *Bring-up, Signal Integrity, EVT/DVT, Impedence Control, PoC...*).

---

## 2. Bản thảo Nội dung Mới (Copywriting theo từng Section)

### Section 1: Hero (Màn hình đầu tiên)
* **Role Tag:** `SENIOR HARDWARE R&D ENGINEER`
* **Headline:** `Tinh Ho`
* **Sub-headline:** 
  > Nghiên cứu & phát triển phần cứng từ 0-to-1: Thiết kế kiến trúc hệ thống, High-speed PCB, Power Electronics và tối ưu hóa thiết kế cho các hệ thống Embedded, SoM/FPGA, Industrial IoT và Automotive Test.
* **Quick Metrics (Bổ sung mới ngay dưới nút CTA):**
  * `6+ Năm` Kinh nghiệm R&D
  * `20+ Boards` Đã thiết kế & Bring-up thực tế
  * `Up to 12-Layer` High-Speed HDI PCB
  * `0-to-MP` Từ PoC đến Mass Production
* **Đề xuất UI/Visual:** Tách nền hoàn toàn (transparent `.webp`) cho ảnh bo mạch `HBQ-MP2-Core-MPU` ở Hero thay vì để trong khung trắng, giúp bo mạch hòa vào nền tối của web.

---

### Section 2: What I Build (Năng lực R&D Cốt lõi)
* **Section Subtitle:**
  > Làm chủ toàn diện quy trình R&D phần cứng: System Architecture, Feasibility Prototyping (PoC), High-Speed Layout, Lab Validation và tối ưu DFM/DFT cho sản xuất.

* **01 — SoM & FPGA Architecture**
  > Nghiên cứu và phát triển các module tính toán hiệu năng cao (MPU/FPGA SoM) và Carrier Board. Thiết kế giao tiếp tốc độ cao DDR3/LPDDR4, PCIe, MIPI CSI/DSI, USB 3.0 với kiểm soát chặt chẽ Signal & Power Integrity (SI/PI).

* **02 — Industrial IoT & Edge Systems**
  > Phát triển thiết bị Gateway và Sensor Node chuẩn công nghiệp (Cellular 4G/NB-IoT, LoRa, Zigbee, Wi-Fi/BLE). Tập trung vào độ tin cậy cao, chống nhiễu EMC/EMI, cách ly công nghiệp và tối ưu công suất tiêu thụ (Ultra-low Power).

* **03 — Automotive Test & Validation Fixtures**
  > Thiết kế kiến trúc hệ thống đo kiểm phần cứng (HIL/Loadbox, Breakout Box, Test Bench) phục vụ mô phỏng tải thực và xác thực hoạt động (Validation) cho các cụm điều khiển ECU ô tô.

* **04 — Power Electronics & Motor Drives**
  > Thiết kế mạch nguồn đa tầng (Multi-rail Buck/Boost/Flyback) có kiểm soát Power Sequencing, bộ nguồn LED công suất và mạch điều khiển động cơ BLDC/PMSM mật độ cao ứng dụng linh kiện bán dẫn GaN.

---

### Section 3: Selected Case Studies (Viết lại theo tư duy Giải quyết Bài toán R&D)
*Thay vì chỉ liệt kê linh kiện, mỗi thẻ dự án ngoài trang chủ sẽ nêu bật **Thách thức kỹ thuật & Giải pháp R&D**:*

1. **SoM MPU MP2** (`SOM` · `0-to-1 Architecture`)
   > Nghiên cứu kiến trúc module xử lý biên (Edge Computing) tích hợp Dual-core Cortex-A35 + M33, LPDDR4 và eMMC. Giải quyết bài toán định tuyến mật độ cao (HDI) và tối ưu nguồn PMIC đa tầng cho hệ điều hành Linux.

2. **SoM FPGA ATX7** (`SOM` · `High-Speed Design`)
   > Phát triển module FPGA Artix-7 kèm DDR3 và QSPI hướng tới khả năng tái sử dụng trên nhiều Carrier Board khác nhau. Tối ưu hóa Length-matching và trở kháng đường truyền (Impedance Control) cho các bus tốc độ cao.

3. **PCIe FPGA Base Card** (`FPGA` · `System Integration`)
   > Thiết kế bo mạch mở rộng giao tiếp PCIe Gen2 ×4 và USB 3.0 FIFO băng thông lớn, tích hợp mạch điều khiển chuyển động (Motion I/O) và khối chuyển đổi tín hiệu tương tự độ chính xác cao (Precision ADC/DAC).

4. **ESP32-P4 7″ MIPI HMI Gateway** (`IOT` · `Edge HMI`)
   > Kiến trúc vi xử lý kép ESP32-P4 + ESP32-C6 kết hợp màn hình cảm ứng 7″ MIPI-DSI, Camera CSI, Ethernet RMII và chuẩn giao tiếp công nghiệp cách ly (RS-485/CAN), đáp ứng bài toán xử lý đồ họa mượt mà tại biên.

5. **GaN BLDC Servo Driver Ø50** (`MOTOR` · `Power & EMC R&D`)
   > Nghiên cứu mạch điều khiển động cơ BLDC/PMSM kích thước siêu nhỏ gọn (đường kính 50 mm) sử dụng 3 cầu bán dẫn GaN. Tối ưu layout mạch động lực để triệt tiêu xung nhiễu chuyển mạch (Ringing/EMI) bảo vệ cảm biến từ tính tích hợp trên board.

6. **BCM Loadbox** (`AUTOMOTIVE` · `Validation System`)
   > Phát triển hệ thống giả lập tải và đo lường đa kênh cho Body Control Module (BCM), giúp tự động hóa quy trình kiểm thử độ bền và bắt lỗi phần cứng ECU trong phòng Lab.

---

### Section 4: All Boards (Danh mục 21 Dự án)
* **Cải tiến UX:** Mặc định hiển thị 6–8 dự án tiêu biểu nhất kèm nút **"Xem tất cả 21 dự án (Show all)"** để tránh trang quá dài gây loãng sự tập trung.
* **Bổ sung Tag trạng thái R&D:** Gắn nhãn nhỏ trên từng card để thể hiện mức độ hoàn thiện: `Mass Production`, `DVT Verified`, hoặc `PoC / Prototype`.

---

### Section 5: Experience & R&D Workflow
* **Section Subtitle:**
  > Hơn 6 năm kinh nghiệm nghiên cứu, phát triển và đưa các sản phẩm phần cứng công nghiệp từ bản vẽ ý tưởng ra dây chuyền sản xuất.

* **Senior Hardware R&D Engineer** — *HBQ Technology · 2019 — Hiện tại*
  * **0-to-1 R&D Ownership:** Chủ trì nghiên cứu tính khả thi (Feasibility Study), lựa chọn kiến trúc vi xử lý/linh kiện cốt lõi và làm mẫu thử nghiệm (PoC) cho các dòng sản phẩm IoT, SoM/FPGA và thiết bị đo kiểm.
  * **High-Speed & HDI PCB Design:** Thiết kế schematic và layout các bo mạch đa lớp mật độ cao (HDI) cho hệ thống MPU/FPGA với các giao thức DDR, PCIe, USB 3.0, MIPI CSI/DSI, HDMI và GbE.
  * **Power & Signal Integrity:** Thiết kế hệ thống nguồn đa tầng (LDO, Buck, Boost, Flyback) đảm bảo Power Sequencing, hiệu suất nhiệt và tuân thủ các tiêu chuẩn chống nhiễu EMC/EMI.
  * **Lab Bring-up & Validation:** Trực tiếp đo kiểm, debug phần cứng bằng thiết bị phòng Lab (Oscilloscope, Logic Analyzer, VNA, Thermal Camera) qua các giai đoạn EVT/DVT và phối hợp cùng team Firmware/Software tối ưu hiệu năng trước khi chuyển giao Mass Production (DFM/DFT).

* **Cập nhật nhãn dải Logo đối tác:** Đổi tên nhóm logo (*ST, TI, ADI, Xilinx...*) thành **`Silicon & Ecosystem Experience`** để tránh gây nhầm lẫn là danh sách công ty từng làm việc.

---

## 3. Cấu trúc Chuẩn cho Trang Chi tiết Case Study (Template)
Khi người xem bấm vào `View case study`, mỗi trang chi tiết nên trình bày theo 5 phần chuẩn R&D sau:
1. **Tổng quan & Mục tiêu R&D (Overview & Specs):** Bảng thông số tóm tắt, số lớp PCB, kích thước, trạng thái sản phẩm.
2. **Thách thức Kỹ thuật (Engineering Challenges):** Những bài toán khó nhất của dự án (ví dụ: giới hạn kích thước cơ khí, nhiễu chuyển mạch GaN, suy hao tín hiệu tốc độ cao).
3. **Quyết định Kiến trúc & Thiết kế (Architecture & Design Decisions):** Giải thích *tại sao* chọn phương án này thay vì phương án khác (Component selection, Stack-up, Power tree, Isolation strategy).
4. **Đo kiểm & Tối ưu thực tế (Lab Bring-up & Validation):** Đính kèm ảnh chụp **bo mạch thực tế (PCBA)**, ảnh **layout PCB** và hình chụp **sóng đo trên Oscilloscope** (ripple nguồn, dạng sóng chuyển mạch, eye-diagram).
5. **Kết quả đạt được (Outcome):** Đạt chuẩn test, giảm chi phí BOM hoặc đã đi vào sản xuất hàng loạt.

---

## 4. Checklist Kỹ thuật Trước khi Publish
- [ ] **Xử lý hình ảnh:** Chuyển toàn bộ ảnh sang định dạng `.webp` để tối ưu tốc độ tải; tách nền trắng cho ảnh bo mạch ở phần Hero.
- [ ] **Form liên hệ:** Tích hợp **Web3Forms** hoặc **Formspree** để form gửi tin nhắn hoạt động thực tế trên host tĩnh (GitHub Pages / Vercel).
- [ ] **Tiện ích liên hệ:** Thêm nút **Copy Email** (1-click) bên cạnh `homanhtinh9201@gmail.com` và nút tải **CV (PDF)**.
- [ ] **Kiểm tra NDA:** Rà soát lại tên dự án/logo trên silkscreen của các bo mạch thực tế để đảm bảo không vi phạm bảo mật khách hàng.