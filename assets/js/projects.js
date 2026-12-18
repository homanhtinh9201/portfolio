/** Portfolio v2 — dữ liệu dự án
 *  thumb: ảnh bìa (thumbAI: true → ảnh minh họa AI, có nhãn trên card).
 *  images: ảnh thật / render CAD; logo công ty trên render 2D-3D đã che.
 *  status: Production · In service · Prototype · Design (hiển thị tiếng Việt trong script.js)
 */
const IMG = './assets/images/';

window.PORTFOLIO_PROJECTS = [
  /* ================= DỰ ÁN TIÊU BIỂU ================= */
  {
    id: 'egw32-p4',
    title: 'ESP32-P4 7″ MIPI HMI Gateway',
    category: 'iot',
    featured: true,
    status: 'Prototype',
    tags: ['IOT', 'Edge HMI'],
    thumb: IMG + 'th-egw32-p4.webp',
    thumbAI: true,
    card: 'Gateway HMI công nghiệp / SmartHome màn 7″ cảm ứng: ESP32-P4, camera, Ethernet, Wi-Fi 6 / BLE / Zigbee, AI 24-bit, DI cách ly, relay, RS-485 hoặc CAN.',
    overview: 'Board điều khiển trung tâm cho gateway HMI công nghiệp, SmartHome, tích hợp hiển thị, điều khiển, thu thập tín hiệu I/O công nghiệp và kết nối có dây / không dây.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      'Quản lý rail nguồn và trình tự bật / tắt panel MIPI: panel cần 4 rail bias bật đúng thứ tự với logic giao tiếp 1.8 V, trong khi MCU chạy logic 3.3 V. Dùng IC bias có sequencer tích hợp kết hợp load switch phía đầu vào để cô lập và reset khi fault latch; reset panel đi qua mạch dịch mức open-drain.',
      'Toàn vẹn tín hiệu tốc độ cao: MIPI-DSI / MIPI-CSI 2 lane và Ethernet RMII 50 MHz đi dây ngắn, giữ return path chặt trên mặt phẳng GND liên tục bên dưới.',
      'Phân vùng nguồn và an toàn khi khởi động: tải dòng lớn hoặc đóng cắt (relay, LCD, camera) đặt trên các miền nguồn do firmware điều khiển, mặc định an toàn trong quá trình cấp nguồn và khởi động.'
    ],
    validation: [
      'Kiểm tra nguồn và logic: đo trở kháng các rail trước khi cấp nguồn, cấp nguồn qua bench supply giới hạn dòng; kiểm tra sụt áp và gợn sóng các rail buck / LDO nuôi ESP32-P4 / C6 trước khi bật panel và tải.',
      'Trình tự điều khiển panel: chuẩn bị sẵn sequence bật / tắt nguồn và tín hiệu điều khiển panel cho lớp firmware. Số liệu đo thực tế đang cập nhật trên board mẫu.',
      'Kiểm tra chức năng bằng IoT HW Verifier (phần mềm PC tự viết, PyQt): firmware verify trên board giao tiếp JSONL qua USB, chạy đủ các test kết nối: Wi-Fi scan / connect, BLE và Zigbee trên ESP32-C6, Ethernet link + DHCP.'
    ],
    outcome: [
      'Hoàn thiện prototype Rev1.0, đạt mục tiêu gom gọn HMI + kết nối + I/O công nghiệp trên một board.',
      'Đang chạy thực tế làm gateway SmartHome: firmware ESPHome + LVGL trên màn 7″; C6 cấp Wi-Fi + BLE qua ESP-Hosted SDIO, điều khiển 3 node BLE (đèn tường, đèn bể cá, ổ cắm đo điện), nhận sự kiện từ camera qua HTTP, điều khiển điều hòa và đèn ngủ qua IR.',
      'Kết nối Home Assistant qua ESPHome API (128 entity). Lịch và logic tự động chạy ngay trên gateway, vẫn hoạt động khi mất Home Assistant hoặc Wi-Fi.'
    ],
    specs: [
      ['Platform', 'ESP32-P4 + ESP32-C6, RISC-V 2× 360 MHz, PSRAM 32 MB'],
      ['HMI', '7″ 1024 × 600 MIPI-DSI (JD9165), cảm ứng điện dung GT911'],
      ['Camera', 'MIPI-CSI 2 lane'],
      ['Wired', 'Ethernet 10/100, RS-485 hoặc CAN'],
      ['Wireless', 'Wi-Fi 6, BLE 5, Zigbee / Thread'],
      ['I/O', '6 AI 24-bit (4–20 mA / 0–10 V), 4 DI cách ly, 2 relay, nguồn cảm biến 12 V'],
      ['Power', '9–36 VDC'],
      ['Phần mềm', 'KiCad']
    ],
    images: [
      { src: IMG + 'p4-iso.webp', cap: '3D render' },
      { src: IMG + 'p4-top.webp', cap: '3D render — top: module ESP32-P4' },
      { src: IMG + 'p4-bot.webp', cap: '3D render — bottom: connector MIPI-DSI' },
      { src: IMG + 'p4-enclosure.webp', cap: '3D render — hộp treo tường tách chi tiết: đế, nắp lưng, PCB, nắp màn hình' }
    ]
  },
  {
    id: 'lte-node',
    title: 'Data Logger 4G',
    category: 'iot',
    featured: true,
    status: 'Production',
    tags: ['IOT', 'Low-power'],
    thumb: IMG + 'th-lte-node.webp',
    thumbAI: true,
    card:
      'Data logger IP67 chạy pin cho trạm đo nước / khí: STM32L476, 4–20 mA, đếm xung lưu lượng, RS-485. 3 revision nâng cấp modem 2G lên 4G LTE Cat.1. Hơn 500 bộ cho 5 khách hàng.',
    overview:
      'Thiết bị thu thập dữ liệu (data logger) công nghiệp tiêu thụ điện năng thấp, thiết kế cho các trạm quan trắc áp lực và lưu lượng nước / khí ngoài hiện trường. Đọc tín hiệu từ nhiều loại cảm biến công nghiệp, lưu đệm dữ liệu tại chỗ và truyền định kỳ về máy chủ qua mạng di động.',
    credit:
      'Thiết kế nâng cấp từ bản 2G lên 4G: schematic, layout, bring-up, tài liệu, quản lý sản xuất.',
    challenges: [
      'Tối ưu dòng chờ khi chạy pin: chọn linh kiện có dòng tĩnh thấp, điều khiển bật / tắt nguồn từng khối (cảm biến, modem, khối analog), chỉ cấp điện theo chu kỳ thức dậy để đo và gửi dữ liệu.',
      'Chống nhiễu và bảo vệ tín hiệu hiện trường: trạm bơm và đường ống có dây kéo dài, nhiễu điện từ lớn. Ngõ vào analog dùng điện trở shunt sai số 0.1 % kết hợp bảo vệ TVS nhiều tầng; có các biến thể phần cứng cách ly quang (Opto) hoặc đệm tín hiệu (Buffer) tùy mức khắc nghiệt của trạm.'
    ],
    validation: [
      'Kiểm tra tĩnh và cấp nguồn an toàn: kiểm tra ngắn mạch các rail trước khi cấp nguồn, cấp nguồn có giới hạn dòng, đo điện áp tại test point theo ngưỡng.',
      'Xác minh ngoại vi và hiệu chuẩn đo lường: sau khi nạp firmware, kiểm tra flash, thẻ SD, RS-485, modem, ngõ vào xung; hiệu chuẩn kênh analog bằng máy phát dòng 4 / 20 mA (sai số ±0.2 mA).',
      'Kiểm thử tải nặng và năng lượng tiêu thụ: modem phát ở dòng đỉnh mà nguồn không sụt làm reset MCU; đo dòng từng chế độ (ngủ, đo, gửi) để ước tính thời gian dùng pin.',
      'Tự động hóa sản xuất: script Python chạy test chức năng theo test report 3 phần (sau hàn, sau nạp firmware, sau đóng vỏ); quy trình theo biểu mẫu ISO 9001.'
    ],
    outcome:
      'Hơn 500 bộ đã sản xuất cho 5 khách hàng ngành nước và gas. Trọn vòng đời phần cứng: hàn → test sản xuất → thiết kế lại → lắp đặt hiện trường.',
    specs: [
      ['MCU', 'STM32L476 — Cortex-M4 công suất thấp'],
      ['Cellular', 'LTE Cat.1 / NB-IoT, nhiều module dùng chung footprint'],
      ['Inputs', '4–20 mA / 0–24 V, 2 ngõ xung lưu lượng, DI / DO'],
      ['Bus', 'RS-485, RS-232 cấu hình'],
      ['Storage', 'SPI flash, thẻ SD, RTC'],
      ['Power', 'DC 5–30 V, pin dự phòng 2000 mAh, solar, nguồn cảm biến 12 V có điều khiển'],
      ['Enclosure', 'IP67']
    ],
    images: [
      { src: IMG + 'logger-3d.webp', cap: '3D render — mặt linh kiện: MCU, modem, khối nguồn' },
      { src: IMG + 'logger-3d-bot.webp', cap: '3D render — mặt connector: terminal, SIM, thẻ SD, BLE, anten' },
      { src: IMG + 'logger-layout.webp', cap: 'Layout — modem LTE, MCU và khối nguồn' },
      { src: IMG + 'logger-pcba.webp', cap: 'Ảnh thật — PCBA trong vỏ IP67' },
      { src: IMG + 'logger-batch.webp', cap: 'Ảnh thật — một lô logger trước khi giao' },
      { src: IMG + 'logger-field1.webp', cap: 'Ảnh thật — lắp đặt và cấu hình ngoài hiện trường' },
      { src: IMG + 'logger-field2.webp', cap: 'Ảnh thật — lắp tại điểm đo trên tuyến ống' }
    ]
  },
  {
    id: 'bcm',
    title: 'BCM Loadbox',
    category: 'automotive',
    featured: true,
    status: 'In service',
    tags: ['ECU VALIDATION', 'Test System'],
    thumb: IMG + 'th-bcm.webp',
    thumbAI: true,
    card:
      'Hệ thống rack giả lập tải và Fault Insertion kiểm thử phần cứng BCM: card main giao tiếp PC, card relay 32 kênh 2 A / 18 kênh 20 A, hơn 600 relay. 2 phiên bản, tùy biến cho nhiều dòng xe bằng bộ cáp và pin map.',
    overview:
      'Hệ thống rack giả lập tải và Fault Insertion kiểm thử phần cứng BCM (Body Control Module). Kiến trúc module gồm card main giao tiếp PC và các card relay công suất (32 kênh 2 A và 18 kênh 20 A), quy mô hơn 600 relay. Cung cấp 2 phiên bản: giả lập tải tiêu chuẩn và tích hợp Fault Insertion; tùy biến cho nhiều dòng xe chỉ bằng việc thay bộ cáp và pin map.',
    credit:
      'Kiến trúc hệ thống; schematic và layout card main cùng các card relay; bring-up; tài liệu API giao tiếp PC – loadbox.',
    challenges: [
      'Layout mật độ relay cao: tích hợp hơn 600 relay trên cấu trúc rack dạng module (3 card 32 kênh 2 A và 2 card 18 kênh 20 A).',
      'Dòng tải công suất lớn (tới 20 A): tính tiết diện đồng, tối ưu mặt phẳng nguồn / mass và tản nhiệt cho các kênh công suất cao.',
      'Điều phối số lượng I/O lớn và chuyển mạch an toàn: hàng trăm kênh I/O định tuyến linh hoạt giữa tải thật, tải giả lập, kênh tạo lỗi (Fault Insertion) và bus đo DMM. Mỗi card có MCU riêng, giao tiếp qua bus backplane vi sai chống nhiễu; chuyển mạch tuần tự (break-before-make) kết hợp cầu chì và giám sát dòng để không ngắn mạch làm hỏng DUT.',
      'Giả lập tải đa dạng: kết hợp trở giả tải công suất, driver low-side / high-side, DIG POT và PWM để mô phỏng sát đặc tính tải thực tế trên xe.'
    ],
    validation: [
      'Kiểm tra tĩnh và cấp nguồn phân tầng: đo cách ly giữa miền nguồn công suất và miền logic 3.3 V / 5 V; cấp nguồn, kiểm tra dòng không tải từng rail trước khi đóng các relay công suất lớn.',
      'Xác minh truyền thông backplane và định địa chỉ card: kiểm tra tín hiệu trên bus vi sai backplane khi cắm đầy các slot; cơ chế nhận địa chỉ phần cứng từng card hoạt động ổn định, không xung đột gói tin.',
      'Kiểm tra ma trận chuyển mạch và bảo vệ quá dòng: script Python điều khiển tự động từng kênh, kiểm tra độ trễ đóng / ngắt để tránh xung đột trạng thái; thử tác động ngắt mạch khi ép lỗi (chạm nguồn / mass, quá tải 20 A).'
    ],
    outcome:
      'Đã bàn giao, khách hàng OEM đang dùng để test BCM. Phần cứng dùng chung cho nhiều dòng xe qua bộ cáp riêng.',
    specs: [
      ['Kiến trúc', 'Rack + card main + card relay 32 kênh (2 A) / 18 kênh (20 A)'],
      ['Quy mô', '> 600 relay, mỗi card một địa chỉ bus'],
      ['Giả lập', 'Trở giả tải, DIG POT, driver low-side / high-side, PWM mức VBAT'],
      ['Fault Insertion', 'Open load, ép feedback GND / VBAT, trạng thái lỗi tải'],
      ['Đo lường', 'Bus DMM áp / dòng từng chân; giám sát áp, dòng, nhiệt trên card'],
      ['Điều khiển', 'USB-COM, Ethernet TCP / UDP, Python API + phần mềm PC'],
      ['Nguồn', '220 VAC cho loadbox, 12 V riêng cho DUT'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'bcm-rack.webp', cap: 'Ảnh thật — rack card, mỗi card một địa chỉ bus' },
      { src: IMG + 'bcm-engineer.webp', cap: 'Ảnh thật — đo kiểm hệ thống trên bench trước khi bàn giao' },
      { src: IMG + 'bcm-lp32.webp', cap: '3D render — card relay 32 kênh, 2 A' },
      { src: IMG + 'bcm-hp18.webp', cap: '3D render — card relay công suất cao 18 kênh, 20 A' },
      { src: IMG + 'bcm-main.webp', cap: '3D render — card main tích hợp giả lập tải, relay và Ethernet' },
      { src: IMG + 'bcm-gen1.webp', cap: '3D render — card main + khối giả lập tải' },
      { src: IMG + 'bcm-layout.webp', cap: 'Layout — card relay ma trận' },
      { src: IMG + 'bcm-card-wired.webp', cap: 'Ảnh thật — card đi dây chạy thử' },
      { src: IMG + 'bcm-scope.webp', cap: 'Ảnh thật — rack và oscilloscope khi debug' },
      { src: IMG + 'bcm-bench-ai.webp', cap: 'Ảnh minh họa — loadbox nối BCM thật trên bench test' }
    ]
  },
  {
    id: 'mp2',
    title: 'SoM MPU MP2',
    category: 'som',
    featured: true,
    status: 'Design',
    tags: ['SOM', 'High-Speed Design'],
    thumb: IMG + 'th-mp2.webp',
    thumbAI: true,
    card:
      'SoM Embedded Linux STM32MP257F tích hợp NPU / GPU: LPDDR4, eMMC, 2× GbE, MIPI CSI / DSI, LVDS, USB 3.0 / PCIe. 341 linh kiện trên 92 × 64 mm, PCB 6 lớp, 4 impedance profile.',
    overview:
      'System-on-Module (SoM) chạy Embedded Linux hiệu năng cao tích hợp NPU / GPU, đóng gói toàn bộ khối xử lý cốt lõi và ngoại vi tốc độ cao trên PCB 92 × 64 mm, tương thích CM5. Kiến trúc modular với 2 connector board-to-board mật độ cao ở mặt đáy, tái sử dụng trên nhiều carrier board (Edge AI, HMI công nghiệp, Gateway), rút ngắn thời gian phát triển sản phẩm mới.',
    credit:
      'Đánh giá khả thi và tinh gọn kiến trúc từ kit tham chiếu của ST (STM32MP257F-DK, STM32MP257F-EV1) để tối ưu diện tích; thiết kế power tree với PMIC chuyên dụng; quy hoạch pinout 2 connector board-to-board; stack-up 6 lớp kiểm soát trở kháng; schematic (20 sheet) và layout mật độ cao.',
    challenges: [
      'Fan-out mật độ cao trên PCB 6 lớp tiêu chuẩn: 341 linh kiện gồm MPU BGA 14 × 14 mm pitch nhỏ, LPDDR4, eMMC 5.1 và PMIC trong 92 × 64 mm, không dùng micro-via / blind-buried via để tối ưu chi phí gia công. Thoát chân BGA và đi bus DDR trên các lớp trong (stripline), kẹp giữa hai mặt GND liên tục.',
      'Toàn vẹn tín hiệu đa chuẩn trở kháng: 50 / 55 Ω single-ended (LPDDR4, QSPI, clock) và 90 / 100 Ω vi sai (USB 3.0, PCIe, 2× GbE, MIPI CSI-2 / DSI, LVDS, HDMI). Thiết lập 4 impedance profile theo stack-up nhà máy trước khi đi dây; length-matching từng nhóm byte LPDDR4 và các cặp vi sai tốc độ cao.',
      'Toàn vẹn nguồn và trình tự cấp nguồn: mạng phân phối nguồn cho nhân Cortex-A35, khối GPU / NPU và LPDDR4 với dòng tức thời lớn, độ gợn thấp; trình tự bật / tắt nguồn qua PMIC chuyên dụng để tránh latch-up hoặc lỗi khởi động.'
    ],
    validation: [
      'Trạng thái: hoàn tất thiết kế Rev1.0, chưa đặt gia công PCB. Kế hoạch bring-up theo quy trình chuẩn cho hệ MPU Linux:',
      'Kiểm tra tĩnh và trình tự nguồn PMIC: đo trở kháng các rail trước khi cấp điện; đo dạng sóng khởi động bằng oscilloscope, xác nhận thứ tự lên nguồn và tín hiệu Power Good cấp cho MPU và LPDDR4.',
      'DDR training và nạp bootloader: dùng debugger tích hợp trên board, chạy DDR Test Suite (STM32CubeMX) hiệu chỉnh timing LPDDR4, sau đó nạp TF-A, U-Boot và OpenSTLinux vào eMMC.',
      'Ngoại vi tốc độ cao trên carrier board: đo thông lượng và độ ổn định 2× GbE, USB 3.0 / PCIe; xuất hình MIPI-DSI / LVDS / HDMI và thu ảnh MIPI CSI-2.'
    ],
    outcome: [
      'Hồ sơ thiết kế Rev1.0 hoàn chỉnh: schematic 20 sheet phân cấp, layout 6 lớp đã qua DRC, kiểm soát trở kháng và length-matching.',
      'Sẵn sàng sản xuất (DFM): Gerber, file khoan, BOM tối ưu nguồn cung, Pick & Place — đưa vào gia công PCB / PCBA ngay khi khởi động dự án thương mại.'
    ],
    specs: [
      ['MPU', 'STM32MP257F — 2× Cortex-A35 + Cortex-M33'],
      ['Memory', 'LPDDR4, eMMC 5.1'],
      ['High-speed I/O', '2× GbE, MIPI CSI-2 / DSI, LVDS, HDMI, USB 3.0 / PCIe'],
      ['Debug', 'Debugger on-board'],
      ['PCB', '6 lớp, 1.6 mm, 92 × 64 mm, 341 linh kiện'],
      ['Impedance', '50 / 55 Ω SE · 90 / 100 Ω diff'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'mp2-top.webp', cap: '3D render — top' },
      { src: IMG + 'mp2-bot.webp', cap: '3D render — bottom, 2 connector board-to-board' },
      { src: IMG + 'mp2-layout.webp', cap: 'Layout — fan-out MPU và LPDDR4' },
      { src: IMG + 'mp2-stackup.svg', cap: 'Stack-up 6 lớp + impedance profile (trích từ file Altium)' }
    ]
  },
  {
    id: 'bldc-gan',
    title: 'GaN BLDC Servo Driver Ø50',
    category: 'motor',
    featured: true,
    status: 'Design',
    tags: ['MOTOR', 'Power R&D'],
    thumb: IMG + 'th-bldc-gan.webp',
    card: 'Driver BLDC / PMSM Ø50 mm, 10–51 V, 30 A peak: tầng công suất 3 half-bridge GaN, đo dòng pha inline, dead-time bằng mạch RC ngoài. Phát triển từ moteus-c1.',
    overview:
      'Driver gắn trực tiếp sau stator (khớp robot, bánh xe). Phần điều khiển (MCU, CAN-FD, encoder, AUX) kế thừa moteus-c1; tầng công suất, đo dòng, nguồn gate driver và cơ khí thiết kế lại cho GaN và dạng board tròn. Chọn GaN thay MOSFET Si vì gần như không có Qrr và tổn hao chuyển mạch thấp: chạy được PWM tần số cao cho động cơ có điện cảm nhỏ, ít phát nhiệt trong không gian Ø50 mm không có tản nhiệt rời.',
    credit:
      'Dựa trên thiết kế mã nguồn mở <a href="https://github.com/mjbots/moteus" target="_blank" rel="noopener">moteus-c1 r1.2</a> của mjbots Robotic Systems (Apache-2.0), không phải sản phẩm chính thức của mjbots. Phần thiết kế mới liệt kê trong bảng so sánh.',
    deltaHead: ['moteus-c1 r1.x', 'G50 Rev1.0'],
    delta: [
      ['Kích thước', '38 × 38 mm vuông', 'Ø50 mm tròn + 3 tai pha'],
      ['Power stage', 'DRV8323 + 6 MOSFET Si', '3 half-bridge GaN (LMG2100R044 / DRV7163A cùng footprint)'],
      ['Dòng pha peak', '20 A', '30 A (mục tiêu)'],
      ['PWM / dead-time', '6 kênh, dead-time trong DRV8323', '3 kênh single-PWM, dead-time RC + Schmitt ngoài ~17–25 ns'],
      ['Đo dòng', 'CSA trong DRV8323, low-side', 'INA241A1 inline từng pha, shunt 2 mΩ, ±82 A'],
      ['Gate driver', 'Cấu hình qua SPI, nFAULT', 'Không SPI; EN / FLT wired-AND, nguồn 5VDRV qua load switch SiP32431'],
      ['Uplink', 'JST-ZH / GH, pad hàn', 'XT30, JST-GH 6P + 7P, pad pha M2.5']
    ],
    challenges: [
      'Tầng công suất GaN và tối ưu power loop: half-bridge GaN giảm tổn hao chuyển mạch (Qrr ≈ 0), hỗ trợ PWM tần số cao cho động cơ điện cảm thấp; tụ bypass đặt sát chân nguồn để triệt vọt áp và nhiễu dv/dt.',
      'Chống trùng dẫn bằng phần cứng: mạch logic tạo dead-time mức nanosecond độc lập với STM32, bảo vệ cầu 3 pha khỏi ngắn mạch nhánh khi MCU khởi động hoặc lỗi phần mềm.',
      'Đo dòng shunt và tách nhiễu analog / power: đi dây Kelvin cho shunt 3 pha, phân vùng AGND / PGND nghiêm ngặt để tín hiệu hồi tiếp dòng chính xác cho vòng điều khiển FOC.',
      'Đóng gói Ø50 mm và tản nhiệt trực tiếp: khối công suất, nguồn buck và cảm biến vị trí đồng trục trên board tròn 50 mm gắn sau động cơ; tản nhiệt qua thermal via và lớp đồng dày, không cần heatsink rời.'
    ],
    validation: [
      'Chưa có board. Kế hoạch bring-up:',
      'Kiểm tra nguồn phụ và logic độc lập: cấp nguồn qua bench supply giới hạn dòng, kiểm tra sụt áp và gợn sóng các rail buck / LDO nuôi STM32 và gate driver trước khi cấp áp cao cho cầu 3 pha.',
      'Xác minh dead-time phần cứng và dạng sóng gate: nạp firmware phát PWM thử (chưa cấp VBUS công suất), đo dead-time do mạch logic tạo trên oscilloscope, loại bỏ nguy cơ shoot-through; kiểm tra vọt áp / ringing trên chân gate GaN.',
      'Hiệu chỉnh đo dòng và encoder: cấp dòng DC tĩnh qua shunt từng pha để hiệu chỉnh gain và offset bộ khuếch đại dòng; xác minh tín hiệu vị trí từ cảm biến góc đồng trục.',
      'Chạy vòng hở và tinh chỉnh FOC với động cơ MN5008: gắn driver lên mặt sau động cơ, chạy V/f vòng hở kiểm tra cân bằng 3 pha và phát nhiệt; sau đó đóng vòng dòng – vận tốc – vị trí, đo step response và độ ổn định khi hãm tái sinh.'
    ],
    outcome: 'Rev1.0 hoàn tất thiết kế: schematic, layout 4 lớp, Gerber, spec và hướng dẫn bring-up — chưa đặt PCB.',
    specs: [
      ['Inputs', '10–51 VDC'],
      ['Phase current', '≤ 30 A peak, 10–20 A rms tùy tản nhiệt'],
      ['Power stage', '3 half-bridge GaN'],
      ['MCU', 'STM32G474, 170 MHz'],
      ['Sense', 'Dòng 3 pha inline, VBUS, NTC; encoder từ 14-bit'],
      ['Bus', 'CAN-FD 5 Mbps'],
      ['PCB', 'Ø50 mm, 4 lớp, 1.6 mm, KiCad']
    ],
    images: [
      { src: IMG + 'bldc-top.webp', cap: '3D render — top: tầng GaN, shunt, mạch dead-time' },
      { src: IMG + 'bldc-bot.webp', cap: '3D render — bottom: MCU, encoder tâm board, khuếch đại dòng' },
      { src: IMG + 'bldc-motor-back.webp', cap: '3D render — driver trong vỏ sau động cơ MN5008' },
      { src: IMG + 'bldc-motor-side.webp', cap: '3D render — cụm driver + động cơ MN5008' },
      { src: IMG + 'bldc-cover.webp', cap: '3D render — có nắp sau, lộ XT30 và 2 cổng AUX' },
      { src: IMG + 'bldc-l1.webp', cap: 'Layout — L1 F.Cu: tầng công suất GaN, đường pha' },
      { src: IMG + 'bldc-l2.webp', cap: 'Layout — L2 In1.Cu: mặt phẳng GND / GNDPWR tách vùng' },
      { src: IMG + 'bldc-l3.webp', cap: 'Layout — L3 In2.Cu: chia vùng nguồn V+, 5 V, 3.3 V' },
      { src: IMG + 'bldc-l4.webp', cap: 'Layout — L4 B.Cu: MCU, encoder, đo dòng' }
    ]
  },

  /* ================= DỰ ÁN KHÁC ================= */
  {
    id: 'pcie-fpga',
    title: 'PCIe FPGA Base Card',
    category: 'fpga',
    status: 'Prototype',
    tags: ['FPGA', 'PCIe'],
    thumb: IMG + 'th-pcie-fpga.webp',
    thumbAI: true,
    card: 'Card PCIe mang module FPGA Artix-7 cho PC công nghiệp: PCIe ×4, USB 3.0, ADC 8 kênh đồng thời, DAC 4 kênh 16-bit, encoder vi sai, I/O cách ly. PCIe và USB đã chạy trên board thật.',
    overview: 'Card thu thập dữ liệu và điều khiển chuyển động cắm vào PC công nghiệp. Module FPGA gắn qua connector board-to-board; card cung cấp giao tiếp host, khối analog chính xác và I/O cho motor / encoder. Đây cũng là board tham chiếu cho SoM FPGA tự thiết kế.',
    credit: 'Schematic, layout, bring-up.',
    challenges: [
      'Khối analog chính xác cạnh FPGA và PCIe: ADC / DAC dùng chung điện áp tham chiếu, plane và lọc nguồn riêng, điểm nối GND hình sao đặt có chủ đích.',
      'I/O hiện trường cho motor: encoder và tín hiệu điều khiển qua bộ thu / phát vi sai, ngõ vào / ra cách ly; CAN và RS-485 có bảo vệ.'
    ],
    validation: [
      'Host nhận card qua PCIe, truyền dữ liệu qua USB 3.0 FIFO.',
      'Chưa test khối MCU giám sát; chưa đo throughput, eye diagram hay noise floor ADC. Băng thông trong bảng là số lý thuyết của chuẩn.'
    ],
    specs: [
      ['FPGA', 'Module Artix-7 (XC7A35T)'],
      ['Host', 'PCIe Gen2 ×4 — lý thuyết ~2 GB/s mỗi chiều'],
      ['USB', 'USB 3.0 FIFO 32-bit — lý thuyết 5 Gbps'],
      ['Analog', 'ADC 8 kênh lấy mẫu đồng thời, DAC 4 kênh 16-bit'],
      ['Motion I/O', 'Encoder vi sai, I/O cách ly'],
      ['Bus', 'CAN, RS-485'],
      ['Tool', 'Altium Designer, chuyển sang KiCad ở Rev2.1']
    ],
    images: [
      { src: IMG + 'pcie-photo.webp', cap: 'Ảnh thật — PCBA, module FPGA lắp trên card' },
      { src: IMG + 'pcie-bench.webp', cap: 'Ảnh thật — chạy thử trên PC' },
      { src: IMG + 'pcie-2d.webp', cap: 'Layout — cạnh PCIe, khối analog và I/O chuyển động' }
    ]
  },
  {
    id: 'fpga-som',
    title: 'SoM FPGA ATX7',
    category: 'fpga',
    status: 'Design',
    tags: ['FPGA', 'SOM'],
    thumb: IMG + 'th-fpga-som.webp',
    thumbAI: true,
    card: 'SoM Artix-7 + DDR3 32-bit + QSPI, thay module FPGA thương mại trên card PCIe. PCB 6 lớp, 50 Ω / 100 Ω.',
    overview: 'Module FPGA tự thiết kế thay cho module Artix-7 mua sẵn, chủ động nguồn cung, chi phí và pinout. Tham chiếu module đang chạy trên card PCIe.',
    credit: 'Schematic, power tree, stack-up, layout.',
    challenges: [
      'Bus DDR3 32-bit và transceiver: stack-up 6 lớp, lớp tín hiệu trong nằm giữa hai mặt GND; impedance 50 Ω SE / 100 Ω diff khai báo trước khi route, ưu tiên DDR3 và transceiver trước GPIO.',
      'Một footprint cho nhiều dung lượng FPGA: dùng chung XC7A35T / 100T / 200T, flash QSPI boot đặt trên SoM, pinout tương thích card PCIe.'
    ],
    validation: [
      'Chưa có board. Kế hoạch: đo rail, nạp bitstream qua QSPI, hiệu chỉnh DDR3, PCIe link-up trên card PCIe.'
    ],
    outcome: 'Hoàn tất thiết kế, chưa đặt PCB.',
    specs: [
      ['FPGA', 'Artix-7 XC7A35T / 100T / 200T'],
      ['Memory', 'DDR3 32-bit, flash QSPI'],
      ['PCB', '6 lớp, ~1.55 mm, 50 Ω SE / 100 Ω diff'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'fpga-som-top.webp', cap: '3D render — top' },
      { src: IMG + 'fpga-som-bot.webp', cap: '3D render — bottom, connector board-to-board' },
      { src: IMG + 'fpga-som-layout.webp', cap: 'Layout — fan-out BGA FPGA và DDR3' },
      { src: IMG + 'fpga-som-stackup.svg', cap: 'Stack-up 6 lớp + impedance profile' }
    ]
  },
  {
    id: 'egw32-s3',
    title: 'ESP32-S3 Dual-Radio Edge Gateway',
    category: 'iot',
    status: 'Prototype',
    tags: ['IOT', 'Gateway'],
    thumb: IMG + 'th-egw32-s3.webp',
    thumbAI: true,
    card: 'Gateway DIN-rail cho nhà máy và tòa nhà: ESP32-S3 + C6, Ethernet, Wi-Fi / BLE / Zigbee, LoRa hoặc 4G theo cấu hình; AI 24-bit, DI cách ly, relay, RS-485 cách ly, CAN.',
    overview: 'Gateway thu thập dữ liệu thiết bị và cảm biến tại hiện trường, đẩy lên server qua Ethernet, Wi-Fi, 4G hoặc LoRa. S3 chạy ứng dụng chính, C6 xử lý mạng mesh. Một PCB, nhiều cấu hình chọn bằng BOM.',
    credit: 'Schematic, layout, chuyển thiết kế từ Altium sang KiCad.',
    challenges: [
      'Nhiều đường kết nối trên một board: hai radio tách vai trò (S3 cho ứng dụng + Wi-Fi / BLE, C6 cho Zigbee / Thread), module LoRa hoặc 4G chọn theo cấu hình, 5 đầu anten SMA ra cạnh board.',
      'I/O công nghiệp bền với hiện trường: RS-485 cách ly có TVS, CAN có bảo vệ, I2C vi sai cho cảm biến đặt xa, DI cách ly quang. Khối I/O dùng chung với gateway P4 để tái sử dụng firmware.'
    ],
    outcome: 'Prototype. Dùng chung khối I/O với gateway ESP32-P4.',
    specs: [
      ['MCU', 'ESP32-S3 + ESP32-C6'],
      ['Uplink', 'Ethernet, Wi-Fi, BLE, Zigbee / Thread, LoRa hoặc 4G'],
      ['I/O', 'AI 24-bit, DI cách ly, relay, RS-485 cách ly, CAN, RS-232'],
      ['Power', 'DC ngoài, nguồn cảm biến tăng áp, tự chuyển nguồn'],
      ['PCB', '2 lớp, KiCad (chuyển từ Altium)']
    ],
    images: [
      { src: IMG + 'egw32-s3-iso.webp', cap: '3D render' },
      { src: IMG + 'egw32-s3-top.webp', cap: '3D render — top: S3, C6, module LoRa / 4G, 5 đầu SMA' },
      { src: IMG + 'egw32-s3-bot.webp', cap: '3D render — bottom' },
      { src: IMG + 'egw32-s3-layout.webp', cap: 'Layout 2 lớp' }
    ]
  },
  {
    id: 'lora-node',
    title: 'LoRa / Zigbee Sensor Node',
    category: 'iot',
    status: 'Prototype',
    tags: ['IOT', 'Wireless'],
    thumb: IMG + 'th-lora-node.webp',
    thumbAI: true,
    card: 'Node cảm biến không dây cho nhà kính và nhà máy: 4 AI, 2 PT100, DI / DO, relay, RS-485; radio LoRaWAN hoặc Zigbee chọn theo cấu hình.',
    overview: 'Đo nhiệt độ, độ ẩm, độ ẩm đất, áp suất… và gửi về gateway qua LoRaWAN hoặc Zigbee. Một board I/O, đổi radio theo dự án mà không làm lại PCB.',
    credit: 'Schematic, layout, bring-up.',
    challenges: [
      'Một PCB cho hai chuẩn radio: module LoRaWAN và Zigbee dùng chung vùng footprint radio; khối I/O và firmware đo giữ nguyên.',
      'Đo analog chính xác: PT100 và 4–20 mA qua op-amp chính xác với điện áp tham chiếu 2.5 V riêng; tự chuyển giữa nguồn ngoài và pin.'
    ],
    validation: [
      'Bring-up trên PCBA: nguồn, cấu hình qua USB-UART, đọc PT100 / 4–20 mA, kết nối radio; chạy thử trong vỏ với cảm biến đất.'
    ],
    specs: [
      ['Radio', 'LoRaWAN hoặc Zigbee'],
      ['Inputs', '4 AI, 2 PT100, 2 DI'],
      ['Outputs', '2 DO, 2 relay'],
      ['Bus', 'RS-485, USB-UART cấu hình'],
      ['Display', 'LCD 4″ hoặc LED 7 đoạn'],
      ['Power', 'Nguồn ngoài hoặc pin, tự chuyển'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'arc-lora-node.webp', cap: 'Ảnh thật — PCBA' },
      { src: IMG + 'lora-product.webp', cap: 'Ảnh thật — node trong vỏ với cảm biến đất' },
      { src: IMG + 'lora-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'eth-node',
    title: 'Wi-Fi / Ethernet Sensor Node',
    category: 'iot',
    status: 'Prototype',
    tags: ['IOT', 'Ethernet'],
    thumb: IMG + 'th-eth-node.webp',
    thumbAI: true,
    card: 'Biến thể có dây của node cảm biến: giữ khối I/O, thêm Ethernet 10/100, Wi-Fi làm đường dự phòng; có bản gắn màn hình.',
    overview: 'Dành cho nơi lắp đặt yêu cầu mạng có dây (tủ rack, nhà máy). Board giữ khối I/O và nguồn của node không dây để dùng lại firmware và vỏ, bổ sung Ethernet.',
    credit: 'Schematic, layout, bring-up.',
    challenges: [
      'Thêm Ethernet mà không đổi khối I/O: PHY 10/100 qua RMII trên module ESP32, Wi-Fi giữ làm đường dự phòng khi mất mạng dây; thêm connector màn hình.'
    ],
    validation: [
      'Bring-up trên PCBA: nguồn, link Ethernet, Wi-Fi, đọc các kênh I/O; chạy thử bản có màn hình.'
    ],
    specs: [
      ['MCU', 'ESP32-WROVER-E'],
      ['Network', 'Ethernet 10/100 + Wi-Fi 802.11 b/g/n'],
      ['Inputs', '4 AI, 2 PT100'],
      ['I/O', '2 DI, 2 DO, 2 relay, RS-485']
    ],
    images: [
      { src: IMG + 'arc-eth-node.webp', cap: 'Ảnh thật — PCBA' },
      { src: IMG + 'eth-product.webp', cap: 'Ảnh thật — bản có màn hình' },
      { src: IMG + 'eth-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'ble-node',
    title: 'Wi-Fi / BLE Sensor Node',
    category: 'iot',
    status: 'Prototype',
    tags: ['IOT', 'BLE'],
    thumb: IMG + 'th-ble-node.webp',
    thumbAI: true,
    card: 'Dòng node Wi-Fi + BLE nhỏ gọn, nguồn 5–30 VDC hoặc pin 2000 mAh; nhiều biến thể cảm biến trên cùng nền board. 4 revision.',
    overview: 'Node cho điểm đo cần lắp nhanh, không đi dây mạng: gửi dữ liệu qua Wi-Fi, BLE cho kết nối gần, pin cho nơi không có nguồn ổn định. Board hình chữ thập khớp vỏ có tai bắt vít.',
    credit: 'Schematic, layout các revision và biến thể, bring-up.',
    challenges: [
      'Một nền board cho nhiều loại cảm biến: 4–20 mA (có bản cách ly quang), PT100, RS-485, I2C, nhiệt ẩm, siêu âm là các biến thể trên cùng PCB.',
      'Chạy pin và nguồn ngoài: tự chuyển giữa DC 5–30 V và pin, nguồn cảm biến tăng áp có điều khiển. Từ Rev1.1 chuyển MCU sang ESP32-S3 / C6.'
    ],
    validation: [
      'Bring-up qua 4 revision (Gen1 → Rev1.3); lắp thử nhiều node trên bảng để kiểm tra kết nối và đo.'
    ],
    specs: [
      ['MCU', 'ESP32-S3 hoặc ESP32-C6 (Gen1: C3 / S2)'],
      ['Radio', 'Wi-Fi 802.11 b/g/n + BLE 5'],
      ['Power', '5–30 VDC + pin 2000 mAh'],
      ['I/O', '4 AI, 2 DI, 2 DO, 2 relay, RS-485'],
      ['Variants', '4–20 mA, 4–20 mA cách ly, PT100, RS-485, I2C, nhiệt ẩm, siêu âm']
    ],
    images: [
      { src: IMG + 'ble-product.webp', cap: 'Ảnh thật — cảm biến nhiệt ẩm trong vỏ' },
      { src: IMG + 'ble-install.webp', cap: 'Ảnh thật — các node lắp thử trên bảng' },
      { src: IMG + 'ble-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'imu',
    title: 'Wi-Fi / BLE IMU Sensor',
    category: 'iot',
    status: 'Prototype',
    tags: ['IOT', 'Sensor'],
    thumb: IMG + 'th-imu.webp',
    thumbAI: true,
    card: 'Cảm biến chuyển động không dây cho giám sát máy: rung băng rộng đến 6 kHz, IMU 6 trục, từ kế; ESP32-C6, pin dự phòng.',
    overview: 'Gắn lên máy móc hoặc thiết bị di động để theo dõi rung, nghiêng và hướng; dữ liệu gửi qua Wi-Fi / BLE. Nguồn 5 V kèm pin dự phòng.',
    credit: 'Schematic, layout, bring-up.',
    challenges: [
      'Ba cảm biến cho ba nhu cầu: cảm biến rung băng rộng 0–6 kHz, IMU gia tốc + gyro cho tư thế, từ kế cho hướng; mỗi cảm biến một chân chọn SPI riêng để đọc tốc độ cao.',
      'Nguồn công suất thấp: sạc pin, buck-boost dòng tĩnh thấp, tự chuyển giữa nguồn 5 V và pin.'
    ],
    validation: [
      'Bring-up trên PCBA: nguồn và sạc pin, đọc 3 cảm biến qua SPI, gửi dữ liệu qua Wi-Fi / BLE.'
    ],
    specs: [
      ['MCU', 'ESP32-C6 — Wi-Fi 6, BLE 5'],
      ['Sensors', 'Rung 3 trục 0–6 kHz, IMU 6 trục, từ kế ±50 gauss'],
      ['Power', '5 VDC + pin dự phòng']
    ],
    images: [
      { src: IMG + 'arc-imu.webp', cap: 'Ảnh thật — PCBA' },
      { src: IMG + 'imu-product.webp', cap: 'Ảnh thật — trong vỏ' },
      { src: IMG + 'imu-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'modbus-gw',
    title: 'Modbus IoT Gateway',
    category: 'iot',
    status: 'Prototype',
    tags: ['IOT', 'Modbus'],
    thumb: IMG + 'th-modbus-gw.webp',
    thumbAI: true,
    card: 'Gateway gắn tủ điện đưa thiết bị Modbus RTU lên MQTT / HTTP: ESP32-C5 Wi-Fi 2.4 / 5 GHz, Ethernet, RS-485 cách ly 2.5 kV, DI cách ly, AI 4–20 mA.',
    overview: 'Cầu nối giữa thiết bị Modbus RTU trong tủ điện và hệ thống cloud. Rev1.0 dùng ESP32-C5; spec v3 (đang soạn) nâng lên 4 AI và bổ sung phân tích FMEA cho từng ngõ vào.',
    credit: 'Spec, schematic, layout, phân tích FMEA.',
    challenges: [
      'Vòng đất giữa các tủ: RS-485 cách ly 2.5 kVrms với nguồn cách ly riêng, TVS + điện trở hạn dòng. Cáp ngoài trời > 100 m lắp GDT tại tủ thay vì trên board.',
      'Bảo vệ ngõ vào theo FMEA (spec v3): AI hai lớp (TVS + PTC, rồi trở hạn dòng + Zener trước op-amp), DI ba lớp; CAN để sẵn footprint, chỉ lắp khi có yêu cầu.'
    ],
    specs: [
      ['MCU', 'ESP32-C5 — Wi-Fi 2.4 / 5 GHz'],
      ['Wired', 'Ethernet 10/100, RS-485 cách ly'],
      ['I/O', '4 DI cách ly, 2 AI 4–20 mA (spec v3: 4 AI, chọn 4–20 mA / 0–10 V)'],
      ['Power', '12–24 VDC']
    ],
    images: [{ src: IMG + 'modbus-layout.webp', cap: 'Layout' }]
  },
  {
    id: 'fpga-lcd',
    title: 'FPGA Display Controller',
    category: 'fpga',
    status: 'Prototype',
    tags: ['FPGA', 'LVDS'],
    thumb: IMG + 'th-fpga-lcd.webp',
    thumbAI: true,
    card: 'Board FPGA Cyclone IV điều khiển panel LVDS 10.4″: nhận tín hiệu LCD từ host, xử lý timing / đồ họa trên FPGA và xuất LVDS ra panel.',
    overview: 'HMI cần xuất hình ra panel LVDS công nghiệp với timing tùy biến. FPGA đứng giữa host và panel: nhận tín hiệu LCD, xử lý hiển thị riêng, xuất qua bộ chuyển RGB → LVDS; header mở rộng cho I/O.',
    credit: 'Schematic, layout, bring-up.',
    challenges: [
      'FPGA BGA 484 chân: fan-out trên PCB nhiều lớp; nguồn 3 rail 1.2 V / 2.5 V / 3.3 V từ 5 V, rail PLL và analog lọc riêng.',
      'Debug nhanh khi bring-up: cấu hình từ flash hoặc JTAG chọn bằng jumper, LED INIT_DONE, nút RECONFIG / USER_RESET.'
    ],
    validation: [
      'Bring-up trên PCBA: rail nguồn, nạp cấu hình qua JTAG / flash, xuất hình ra panel LVDS.'
    ],
    specs: [
      ['FPGA', 'Cyclone IV EP4CE115 (FBGA-484), flash cấu hình 64 Mbit'],
      ['Display', 'Ngõ vào LCD từ host, ngõ ra LVDS cho panel 10.4″'],
      ['I/O', '22 IN, 26 OUT, header mở rộng 20 I/O'],
      ['Power', '5 V → 3.3 V / 2.5 V / 1.2 V'],
      ['Debug', 'JTAG, USER_RESET, RECONFIG'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'fpga-lcd.webp', cap: 'Ảnh thật — PCBA' },
      { src: IMG + 'fpga-lcd-pcba.webp', cap: 'Ảnh thật — PCBA khi bring-up' },
      { src: IMG + 'fpga-lcd-layout.webp', cap: 'Layout — fan-out BGA FPGA' }
    ]
  },
  {
    id: 'led-driver',
    title: '60 W Flyback LED Driver',
    category: 'power',
    status: 'Prototype',
    tags: ['POWER', 'AC-DC'],
    thumb: IMG + 'th-led-driver.webp',
    thumbAI: true,
    card: 'Nguồn LED AC-DC 90–265 VAC → 12 V / 5 A cách ly: flyback điều khiển phía thứ cấp, chỉnh lưu đồng bộ. Đã đo trên e-load và camera nhiệt.',
    overview: 'Nguồn cho dải LED công suất cao: ngõ vào AC toàn dải, cách ly, chỉnh lưu đồng bộ phía thứ cấp để giảm nhiệt ở 5 A. Thiết kế tham chiếu DER-537 của Power Integrations.',
    credit: 'Schematic, layout, đo kiểm.',
    challenges: [
      'Hiệu suất và nhiệt ở 5 A: chỉnh lưu đồng bộ thay diode Schottky; điều khiển phía thứ cấp qua liên kết cách ly tích hợp, không cần opto.',
      'EMI và bảo vệ: lọc ngõ vào AC bằng cuộn common-mode và tụ X; bảo vệ OCP / OVP / OTP / SCP.'
    ],
    validation: [
      'Đo trên e-load các mức 3 A → 6 A.',
      'Thử quá tải có chủ đích: 12.26 V · 5.80 A · 71.1 W (~118 % công suất định mức).',
      'Camera nhiệt: 46.9 °C tại điểm đo khi chạy tải.'
    ],
    specs: [
      ['Inputs', '90–265 VAC'],
      ['Outputs', '12 V / 5 A, 60 W, cách ly'],
      ['Controller', 'InnoSwitch3-EP, chỉnh lưu đồng bộ, 65 kHz'],
      ['Protection', 'OCP, OLP, OTP, OVP, SCP']
    ],
    images: [
      { src: IMG + 'arc-led.webp', cap: 'Ảnh thật — PCBA' },
      { src: IMG + 'arc-led-eload.webp', cap: 'Thử quá tải trên e-load: 12.26 V · 5.80 A · 71.1 W' },
      { src: IMG + 'arc-led-thermal.webp', cap: 'Camera nhiệt khi chạy tải — 46.9 °C tại điểm đo' }
    ]
  },
  {
    id: 'ccu',
    title: 'CCU Loadbox',
    category: 'automotive',
    status: 'In service',
    tags: ['ECU VALIDATION', 'Test System'],
    thumb: IMG + 'th-ccu.webp',
    thumbAI: true,
    card: 'Loadbox test phần cứng Climate Control Unit: giả lập cảm biến nhiệt NTC, actuator servo có phản hồi vị trí, blower, cảm biến chất lượng không khí; điều khiển qua Ethernet. Hỗ trợ nhiều dòng xe.',
    overview: 'Test CCU ngoài xe: loadbox thay actuator, quạt và cảm biến thật bằng tải giả lập điều khiển từ PC, chọn tải thật / tải giả lập theo từng kênh, đưa tín hiệu ra cổng đo. Mỗi dòng xe dùng bộ cáp riêng.',
    credit: 'Phần cứng loadbox theo yêu cầu kỹ thuật của khách hàng; tài liệu API.',
    challenges: [
      'Giả lập cảm biến và actuator như thật: NTC theo bảng R-T từng dòng xe bằng DIG POT; với actuator servo, loadbox đọc lệnh motor CW / CCW và tự cập nhật điện áp phản hồi vị trí; bộ phát PWM cho cảm biến chất lượng không khí, nguồn chỉnh 0–12 V cho ionizer.',
      'Nhiều biến thể CCU trong 60 ngày: relay chọn tải thật / giả lập từng kênh, switch chọn pin map theo dòng xe; thiết kế, sản xuất và kiểm tra hoàn tất trong 60 ngày.'
    ],
    outcome: 'Bàn giao 08/2024: loadbox, cáp chính cho 3 nhóm dòng xe, cáp DAQ.',
    specs: [
      ['DUT', 'Climate Control Unit'],
      ['Giả lập', 'NTC, servo có phản hồi vị trí, PWM, nguồn chỉnh 0–12 V / 0–5 V'],
      ['Điều khiển', 'Ethernet TCP, API v1.4'],
      ['Interfaces', 'DAQ OUT, CAN / LIN IN'],
      ['Power', '220 VAC, tách nguồn DUT'],
      ['Form', 'Rack 19″']
    ],
    images: [
      { src: IMG + 'arc-ccu.webp', cap: 'Ảnh thật — loadbox rack 19″' },
      { src: IMG + 'ccu-card.webp', cap: 'Ảnh thật — card trong rack' },
      { src: IMG + 'ccu-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'xgw',
    title: 'XGW Loadbox',
    category: 'automotive',
    status: 'In service',
    tags: ['ECU VALIDATION', 'Test System'],
    thumb: IMG + 'th-xgw.webp',
    thumbAI: true,
    card: 'Loadbox test Gateway ECU: 6 kênh CAN / CAN-FD, 2 LIN, FlexRay, giả lập cảm biến chiều cao; mọi tín hiệu ra jack 4 mm, BNC, DB9 để đo và bơm tín hiệu. 9 bộ.',
    overview: 'Gateway ECU nối nhiều mạng trên xe; test cần truy cập từng bus và từng chân nguồn / cảm biến. Loadbox đưa toàn bộ ra mặt panel, chia vùng theo chức năng, jack màu theo loại tín hiệu.',
    credit: 'Schematic, layout, harness, theo yêu cầu kỹ thuật của khách hàng.',
    challenges: [
      'Giữ chất lượng bus khi đưa ra panel: kết cuối tách đôi cho CAN (2 × 60.4 Ω + 4.7 nF) và FlexRay (2 × 47 Ω), dây bus xoắn đôi từ connector tới jack.',
      'Bố trí theo chức năng và an toàn nguồn: 3 vùng (tải mô phỏng + connector DUT, khối thao tác, connector nguồn / tải thật); lớp dưới GND liền nối mass vỏ; nguồn 12 V chống ngược cực và ngắn mạch.'
    ],
    outcome: '9 bộ loadbox kèm cáp chính và cáp giao tiếp, đã bàn giao.',
    specs: [
      ['DUT', 'Gateway ECU'],
      ['Bus', '6× CAN / CAN-FD, 2× LIN, FlexRay'],
      ['Giả lập', 'Cảm biến chiều cao trước / sau, ACC / IGN, ngõ vào số'],
      ['Access', 'Jack 4 mm, BNC 50 Ω, DB9, DB25'],
      ['Power', '12 V, tối đa 2 A, chống ngược cực / ngắn mạch']
    ],
    images: [
      { src: IMG + 'arc-xgw.webp', cap: 'Ảnh thật — mặt panel' },
      { src: IMG + 'xgw-open.webp', cap: 'Ảnh thật — đi dây phía sau panel' }
    ]
  },
  {
    id: 'wheel',
    title: 'Wheel Speed Translation Box',
    category: 'automotive',
    status: 'In service',
    tags: ['ECU VALIDATION', 'CAN'],
    thumb: IMG + 'th-wheel.webp',
    thumbAI: true,
    card: 'Hộp đọc xung cảm biến tốc độ bánh xe, tính tốc độ và quãng đường, phát bản tin CAN cho ứng dụng taximeter. Sai số quãng đường < 0.53 % khi test.',
    overview: 'Ứng dụng taximeter trên head unit cần tốc độ và quãng đường dạng bản tin CAN thay vì xung thô. Hộp đọc 4 kênh xung, tính tốc độ theo bán kính bánh và số xung mỗi vòng, cộng dồn quãng đường mỗi 10 ms và gửi lên CAN.',
    credit: 'Phần cứng, test, tài liệu hướng dẫn sử dụng và harness.',
    challenges: [
      'Loại xung lỗi từ cảm biến: kiểm tra độ rộng và duty từng xung; xung ngoài ngưỡng vào bộ đếm lỗi và được bù trong công thức quãng đường.',
      'Hiệu chỉnh và lưu dữ liệu trên hộp kín: hệ số Kv chỉnh bằng biến trở, quãng đường lưu qua các lần mất nguồn; USB virtual COM cho shell cấu hình và nạp firmware không cần mở hộp.'
    ],
    validation: [
      'Kiểm tra bộ đếm lỗi khi duty ngoài ngưỡng, hiệu chỉnh bằng biến trở, bus CAN.',
      'Quãng đường với máy phát xung NI USB-6221: 6 trường hợp 225 Hz – 1.7 kHz, 60 s – 87 phút, sai số 0.01 – 0.52 %.'
    ],
    outcome: 'Đã bàn giao; firmware cập nhật đến v1.0.8 (05/2024) theo công thức tốc độ mới của khách hàng.',
    specs: [
      ['Inputs', '4 kênh xung 1.5 Hz – 2 kHz, lọc theo duty và độ rộng xung'],
      ['Outputs', 'CAN 500 kbps, chu kỳ 100 ms, Alive Counter + CRC-8'],
      ['Power', '9–16 VDC, < 600 mA'],
      ['PC', 'USB virtual COM'],
      ['ODO error', '0.01 – 0.52 % (6 trường hợp đo)']
    ],
    images: [
      { src: IMG + 'arc-wheel.webp', cap: 'Ảnh thật — PCBA cạnh layout Altium' },
      { src: IMG + 'wheel-test.webp', cap: 'Ảnh thật — test với máy phát xung' },
      { src: IMG + 'wheel-box.webp', cap: 'Ảnh thật — hộp hoàn thiện' },
      { src: IMG + 'wheel-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'mhu',
    title: 'MHU Loadbox',
    category: 'automotive',
    status: 'In service',
    tags: ['ECU VALIDATION', 'Test System'],
    thumb: IMG + 'th-mhu.webp',
    thumbAI: true,
    card: 'Loadbox test phần cứng Multimedia Head Unit: 10 kênh tải loa 4 Ω / 30 W có đo áp và dòng, giả lập IGN / ACC / SOS, núm xoay, cảm biến nhiên liệu và nhiệt độ; điều khiển từ PC, test script Python.',
    overview: 'Test head unit trên bàn khi chưa có xe hoặc harness đầy đủ: loadbox thay loa, công tắc, núm xoay và cảm biến bằng tải giả lập điều khiển được, đo áp và dòng từng ngõ ra. 2 phiên bản phần cứng (V4, V5 tách board CPU và board chính).',
    credit: 'Thiết kế phần cứng, quản lý sản xuất và BOM; phần cơ khí hộp nhôm do bộ phận khác thực hiện.',
    challenges: [
      'Tải loa và nguồn công suất lớn: 10 kênh tải 4 Ω / 30 W có đo dòng, áp và giám sát nhiệt; VBAT tới 30 A qua smart high-side switch có đo áp / dòng.',
      'Giả lập tín hiệu xe và chuyển sang thiết bị thật: công tắc, núm xoay, cảm biến nhiên liệu / nhiệt độ giả lập bằng DIG POT; relay chuyển giữa giả lập và thiết bị thật mà không đổi dây.'
    ],
    validation: [
      'Test script theo khối: nguồn, I/O, loa, I/O + loa, chạy toàn bộ.',
      'Đảo trạng thái IGN / ACC / SOS / núm xoay và đọc lại xác nhận; đo áp và dòng 10 kênh loa; lỗi phần cứng báo qua callback.'
    ],
    outcome: 'Đã bàn giao theo lô.',
    specs: [
      ['DUT', 'Multimedia Head Unit'],
      ['MCU', 'STM32G484 (Cortex-M4)'],
      ['Speaker load', '10 kênh 4 Ω / 30 W, đo áp / dòng, giám sát nhiệt'],
      ['DUT power', 'VBAT tới 30 A, đo áp / dòng'],
      ['Giả lập', 'IGN / ACC / SOS, núm xoay, nhiên liệu 2 kênh, nhiệt độ — DIG POT'],
      ['Interfaces', 'USB (hub 4 cổng), CAN, D-sub 25 / 62 chân'],
      ['Software', 'Loadbox Control v1.5.3, Python script'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'arc-mhu.webp', cap: 'Ảnh thật — PCBA với tải loa và tản nhiệt' },
      { src: IMG + 'mhu-enclosure.webp', cap: 'Ảnh thật — board lắp trong hộp' },
      { src: IMG + 'mhu-units.webp', cap: 'Ảnh thật — lô hộp trước khi bàn giao' },
      { src: IMG + 'mhu-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'testbench',
    title: 'MHU Test Bench',
    category: 'automotive',
    status: 'In service',
    tags: ['ECU VALIDATION', 'System Integration'],
    thumb: IMG + 'th-testbench.webp',
    thumbAI: true,
    card: 'Bench mô phỏng khoang lái cho test tích hợp MHU: cụm đồng hồ, màn trung tâm, nút vô-lăng, cần số, loa; harness và nguồn đi trong khung. Gần 30 bộ cho 5 dòng xe (09/2023 – 11/2024).',
    overview:
      'Test tích hợp hệ thống thông tin giải trí cần môi trường giống xe trên bàn lab: các module lắp đúng vị trí như trong xe, harness và nguồn đi bên trong khung. Mỗi dòng xe một bộ harness riêng; một số bộ đi kèm cáp cho cả thế hệ head unit cũ và mới.',
    credit: 'Thiết kế, quản lý sản xuất và BOM; phần cơ khí do bộ phận khác thực hiện.',
    specs: [
      ['Modules', 'Cụm đồng hồ, màn trung tâm, nút vô-lăng, cần số, loa'],
      ['Scope', 'Nguồn, harness, cơ khí lắp đặt'],
      ['Quantity', 'Gần 30 bộ bench, 5 dòng xe, kèm cáp bổ sung']
    ],
    images: [
      { src: IMG + 'tb-cockpit.webp', cap: 'Ảnh thật — mặt bench với các module' },
      { src: IMG + 'tb-box.webp', cap: 'Ảnh thật — khung bench' },
      { src: IMG + 'tb-wiring.webp', cap: 'Ảnh thật — đi dây bên trong' }
    ]
  },
  {
    id: 'bob',
    title: 'Breakout Box',
    category: 'automotive',
    status: 'In service',
    tags: ['ECU VALIDATION', 'Test System'],
    thumb: IMG + 'th-bob.webp',
    thumbAI: true,
    card: 'Chèn giữa harness và ECU: mỗi dây ra cặp jack vào / ra có jumper để đo, bơm tín hiệu hoặc gắn tải mà không cắt dây xe. Bản 91 / 105 chân và cáp riêng cho nhiều loại ECU.',
    overview:
      'Công cụ test ECU trong lab: đo không phá hủy, tạo lỗi hở mạch có kiểm soát bằng cách tháo jumper, gắn tải tại từng dây. Hộp dùng chung 91 / 105 chân; cáp chuyển đổi làm riêng cho từng ECU (BCM, ADAS, VCU, radar, cảm biến ghế…).',
    credit: 'Thiết kế, quản lý sản xuất và BOM; phần cơ khí hộp nhôm do bộ phận khác thực hiện.',
    specs: [
      ['Function', 'Đo, bơm tín hiệu, gắn tải, hở mạch có kiểm soát từng dây'],
      ['Form', 'Hộp nhôm, jack 4 mm + jumper, 91 / 105 chân'],
      ['Cable', 'Cáp chuyển đổi riêng cho từng ECU, dây xoắn đôi cho bus']
    ],
    images: [
      { src: IMG + 'arc-bob.webp', cap: 'Ảnh thật' },
      { src: IMG + 'bob-box.webp', cap: 'Ảnh thật — mặt jack' },
      { src: IMG + 'bob-harness.webp', cap: 'Ảnh thật — harness đi kèm' }
    ]
  }
];

window.PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'som', label: 'SoM' },
  { id: 'fpga', label: 'FPGA' },
  { id: 'iot', label: 'IoT' },
  { id: 'motor', label: 'Motor' },
  { id: 'power', label: 'Power' },
  { id: 'automotive', label: 'ECU Validation' }
];
