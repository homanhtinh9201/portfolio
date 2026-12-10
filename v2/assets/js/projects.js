/** Portfolio v2 — Senior Hardware R&D case studies (VI + EN terms)
 *  thumb: ảnh bìa (thumbAI: true → ảnh minh họa AI, có nhãn trên card).
 *  images: ảnh thật / render CAD; logo công ty trên render 2D-3D đã che.
 *  Status: Production · In service (đã giao, đang dùng) · Prototype · Design (chưa đặt PCB)
 */
const IMG = './assets/images/';

window.PORTFOLIO_PROJECTS = [
  /* ================= FEATURED ================= */
  {
    id: 'bcm',
    title: 'BCM Loadbox',
    category: 'automotive',
    featured: true,
    status: 'In service',
    tags: ['AUTOMOTIVE', 'Test System'],
    thumb: IMG + 'th-bcm.webp',
    thumbAI: true,
    card:
      'Hệ thống rack giả lập tải và đo lường cho Body Control Module ô tô: card main STM32H563 + card relay LP32 / HP18, hơn 400 relay, điều khiển bằng Python API. Hai thế hệ, đã giao khách hàng OEM.',
    overview:
      'Khách hàng cần test BCM ngoài xe: mỗi chân I/O của BCM phải nối được tới tải thật hoặc tải giả lập, và đo được áp/dòng bằng một DMM duy nhất. Tôi làm phần cứng từ đề xuất kiến trúc đến từng card, qua 2 thế hệ: thế hệ 1 cho 1 dòng xe, thế hệ 2 dùng chung cho 3 dòng xe.',
    credit:
      'Phạm vi của tôi: kiến trúc hệ thống, schematic + layout card main và các card relay, bring-up, và tài liệu API mô tả giao thức giữa PC và loadbox.',
    challenges: [
      'Mỗi I/O cần 4 relay (nối BCM ↔ tải thật / tải giả lập, và ra DMM áp hoặc dòng) — toàn hệ thống hơn 400 relay, phải chuyển mạch đúng trình tự để không ngắn mạch DUT.',
      'Đo tuần tự mọi chân bằng 1 DMM/oscilloscope: chân–GND, chân–chân, dòng ra từng chân, dòng giữa 2 chân.',
      'Tải giả lập đa dạng: đèn 4 Ω / 50 W đến LED 1 kΩ, motor gạt mưa có tín hiệu park, motor gương ở chế độ chạy/kẹt, khóa cửa có phản hồi trạng thái.',
      'Pin map của 3 dòng xe khác nhau trên cùng phần cứng thế hệ 2, và dòng tải tới 20 A trên card công suất cao.'
    ],
    decisions: [
      'Kiến trúc rack + card: card main (STM32H563, giao tiếp PC) và các card relay theo công suất — LP32 (32 kênh, 2 A) và HP18 (18 kênh, 20 A) — mỗi card có địa chỉ riêng trên backplane, thêm card là mở rộng kênh.',
      'Thế hệ 1 là board load simulation + main card tích hợp cho 1 dòng xe; thế hệ 2 chuẩn hóa thành card để dùng lại cho 3 dòng xe, pin map quản lý bằng bảng mapping thay vì làm PCB riêng.',
      'Nguồn loadbox (220 VAC) tách khỏi nguồn DUT (12 V); tải công suất lớn đặt ngoài, có giám sát nhiệt; card HP18 ra tải qua connector công suất DB36W4.',
      'Giao thức nhị phân qua COM 115200 (Type / CMD / Length / Data / checksum 2 byte), thế hệ 2 thêm Ethernet; Python library + app PC để khách hàng tự viết test script.'
    ],
    validation:
      'Card relay công suất thấp đi qua 8 revision (Rev0.2 → Rev1.0B), card main 5 revision. Mỗi card được test bằng script Python theo API (33 trang, v0.5) trước khi lắp rack; cả hệ được chạy thử với harness và BCM thật trên bench trước khi giao.',
    outcome:
      'Đã giao và đang được khách hàng OEM dùng để test BCM. Thế hệ 2 tái sử dụng kiến trúc cho 3 dòng xe — đây là dự án automotive lớn nhất tôi phụ trách phần cứng.',
    specs: [
      ['Kiến trúc', 'Rack + card main + card relay LP32 (32 kênh, 2 A) / HP18 (18 kênh, 20 A)'],
      ['Quy mô', '> 400 relay, 4 relay mỗi I/O'],
      ['MCU', 'STM32H563 (card main + card relay)'],
      ['Điều khiển', 'COM 115200, Ethernet (thế hệ 2), Python API + app PC'],
      ['Nguồn', '220 VAC cho loadbox, 12 V riêng cho DUT'],
      ['Tool', 'Altium Designer'],
      ['Status', 'In service — đã giao khách hàng']
    ],
    images: [
      { src: IMG + 'bcm-rack.webp', cap: 'Ảnh thật — rack card, mỗi card một địa chỉ bus' },
      { src: IMG + 'bcm-engineer.webp', cap: 'Ảnh thật — đo kiểm hệ thống trên bench trước khi giao' },
      { src: IMG + 'bcm-lp32.webp', cap: 'Altium 3D — card relay LP32 (32 kênh, 2 A)' },
      { src: IMG + 'bcm-hp18.webp', cap: 'Altium 3D — card relay HP18 (18 kênh, 20 A)' },
      { src: IMG + 'bcm-main.webp', cap: 'Altium 3D — board loadbox dùng chung 3 dòng xe (tên dòng xe đã che)' },
      { src: IMG + 'bcm-gen1.webp', cap: 'Altium 3D — thế hệ 1: load simulation + main card tích hợp' },
      { src: IMG + 'bcm-layout.webp', cap: 'Layout — card relay ma trận' },
      { src: IMG + 'bcm-card-wired.webp', cap: 'Ảnh thật — card đi dây chạy thử' },
      { src: IMG + 'bcm-scope.webp', cap: 'Ảnh thật — rack + oscilloscope khi debug' },
      { src: IMG + 'bcm-harness.webp', cap: 'Ảnh thật — harness nối BCM' }
    ]
  },
  {
    id: 'lte-node',
    title: 'IP67 Cellular Logger 2G → 4G',
    category: 'iot',
    featured: true,
    status: 'Production',
    tags: ['IOT', 'Low-power'],
    thumb: IMG + 'th-lte-node.webp',
    thumbAI: true,
    card:
      'Data logger IP67 chạy pin cho trạm đo nước / khí: STM32L476, 4–20 mA, xung lưu lượng, RS-485. Tôi thiết kế 3 bản nâng cấp từ 2G lên 4G LTE Cat.1. Hơn 1000 bộ cho 5 khách hàng.',
    overview:
      'Sản phẩm chủ lực của công ty các năm trước: logger gắn tại trạm đo áp lực / lưu lượng nước ngoài hiện trường, đọc cảm biến và gửi dữ liệu về server qua mạng di động. Tôi gắn với sản phẩm này từ khâu hàn và test sản xuất (2019–2021) đến thiết kế lại phần cứng khi chuyển từ 2G sang 4G.',
    credit:
      'Phạm vi của tôi: thiết kế 3 revision nâng cấp (schematic + layout) để chuyển modem 2G sang 4G LTE Cat.1, cùng tài liệu test sản xuất.',
    challenges: [
      'Mạng 2G ngừng hoạt động: phải thay modem trong khi giữ nguyên vỏ IP67, connector và cách lắp đặt ngoài hiện trường để khách hàng thay thế dễ dàng.',
      'Chạy pin: modem 4G có dòng đỉnh khi phát cao, nguồn phải chịu được mà không reset MCU, dòng chờ phải đủ thấp để pin dùng lâu.',
      'Ngõ vào hiện trường: 4–20 mA, đếm xung thuận/nghịch của đồng hồ nước, RS-485 — chịu được dây dài và nhiễu.',
      'Sản xuất hàng trăm bộ mỗi đợt với team nhỏ: cần quy trình test đơn giản, lặp lại được.'
    ],
    decisions: [
      'MCU STM32L476 (Cortex-M4 low-power) điều khiển nguồn cảm biến và modem theo chu kỳ: chỉ bật nguồn cảm biến 12 V và modem khi đo/gửi.',
      'Thay modem 2G bằng module LTE Cat.1 (họ Cinterion ELS61/ELS62); rail 4V2 riêng cho modem, có tụ dự trữ cho dòng đỉnh khi phát.',
      'ADC MAX1300 cho kênh analog, flash SPI lưu dữ liệu khi mất sóng, SD card, RTC; RS-232 cho console cấu hình, RS-485 cho cảm biến số.',
      'Đặt test point cho mọi rail (4V2, 3V3, VBAT, VIN sense, nguồn cảm biến) để test sau hàn chỉ cần đồng hồ đo, không cần fixture phức tạp.',
      'Bản 4.3 bổ sung GPS và Bluetooth, vẫn giữ vỏ và cách lắp đặt cũ.'
    ],
    validation:
      'Mỗi board đi qua test report 3 phần: test sau hàn (đo rail tại test point theo ngưỡng), test chức năng sau nạp firmware (flash, ADC với máy phát dòng 4 / 20 mA ±0.2 mA, nguồn cảm biến, ngõ vào xung, RS-485, modem) và kiểm tra sau đóng hộp. Có script Python tự động hóa test và quy trình sản xuất viết theo biểu mẫu ISO 9001.',
    outcome:
      'Hơn 1000 bộ đã xuất xưởng cho 5 khách hàng ngành nước và gas. Sản phẩm nay đã ngừng sản xuất, nhưng là nơi tôi học trọn vòng đời phần cứng: hàn → test sản xuất → thiết kế lại → lắp đặt hiện trường.',
    specs: [
      ['MCU', 'STM32L476 — Cortex-M4 low-power'],
      ['Cellular', '2G → LTE Cat.1 (Cinterion ELS61/ELS62)'],
      ['Inputs', '4–20 mA / 0–5 V qua MAX1300, 2 ngõ xung lưu lượng, DI/DO'],
      ['Bus', 'RS-485, RS-232 console'],
      ['Storage', 'SPI flash, SD card, RTC'],
      ['Power', 'DC ngoài + pin, nguồn cảm biến 12 V có điều khiển'],
      ['Enclosure', 'IP67'],
      ['Status', 'Production — > 1000 bộ, đã ngừng sản xuất']
    ],
    images: [
      { src: IMG + 'logger-3d.webp', cap: 'Altium 3D — Rev 4.2H (bản 4G)' },
      { src: IMG + 'logger-pcba.webp', cap: 'Ảnh thật — PCBA trong vỏ IP67' },
      { src: IMG + 'logger-batch.webp', cap: 'Ảnh thật — một lô logger trước khi giao' },
      { src: IMG + 'logger-layout.webp', cap: 'Layout — modem LTE, MCU và khối nguồn' },
      { src: IMG + 'logger-cabinet.webp', cap: 'Ảnh thật — lắp trong tủ tại trạm' },
      { src: IMG + 'logger-field1.webp', cap: 'Ảnh thật — lắp đặt và cấu hình ngoài hiện trường' },
      { src: IMG + 'logger-field2.webp', cap: 'Ảnh thật — lắp tại điểm đo trên tuyến ống' }
    ]
  },
  {
    id: 'egw32-p4',
    title: 'ESP32-P4 7″ MIPI HMI Gateway',
    category: 'iot',
    featured: true,
    status: 'Prototype',
    tags: ['IOT', 'Edge HMI'],
    thumb: IMG + 'th-egw32-p4.webp',
    thumbAI: true,
    card:
      'Gateway HMI công nghiệp 9–36 V: ESP32-P4 + C6, màn 7″ MIPI-DSI, camera CSI, Ethernet RMII, 6 AI 24-bit, DI cách ly, relay, RS-485/CAN — PCB 2 lớp 156 × 78 mm.',
    overview:
      'Board điều khiển trung tâm cho gateway + hiển thị công nghiệp: đồ họa cảm ứng, kết nối có dây/không dây và I/O nhà máy trên một PCB 2 lớp. Nền tảng là module ESP32-P4 (P4NRW32 + C6 trong module). Tôi làm toàn bộ phần cứng: kiến trúc, schematic, layout và tài liệu bring-up.',
    challenges: [
      'Panel 7″ EK79007 cần bias 4 rail có trình tự (AVDD 9.6 V → VGL −6 V → VGH +18 V → VCOM 3.2 V) và logic 1.8 V, trong khi MCU chạy 3.3 V.',
      'GPIO39–48 thuộc miền LDO VO4 của P4: khi firmware chưa bật VO4, mọi pull-up lên 3V3 sẽ cấp ngược qua diode ESD.',
      'MIPI-DSI 2-lane (≤ 500 Mbps/lane) và RMII 50 MHz trên PCB chỉ 2 lớp.',
      'Một board phải phục vụ nhiều SKU: RS-485 hoặc CAN, AI 4–20 mA hoặc 0–10 V, 2 loại pinout touch panel.'
    ],
    decisions: [
      'TPS65150 tạo bias có trình tự + load switch TPS22918 trước nó — cắt nguồn là cách duy nhất thoát fault latch của TPS65150.',
      'LCD_RST qua MOSFET hở máng kéo lên 1V8 thay vì nối thẳng GPIO 3.3 V; LDO 1V8 riêng cho logic panel (max 1.89 V).',
      'Toàn bộ tải nguy hiểm (relay, LCD, camera, audio) đặt trên miền VO4 → mặc định an toàn khi chưa có firmware; cấm pull-up trên miền này.',
      'Biến thể bằng BOM, không bằng PCB: RS-485 (ADM3065E + TBU/SM712) hoặc CAN (SN65HVD230 + CMC/NUP2105) chung chân, chọn bằng 0 Ω; AI chọn shunt 100 Ω 0.1 % hoặc chia áp.',
      'MCP3564R 24-bit + TLV2333 đệm, AGND nối 1 điểm dưới ADC; giám sát cả VIN và nguồn cảm biến VSEN.',
      'J_DSI đảo thứ tự chân so với panel — xử lý bằng symbol đảo trong schematic để dùng cáp FPC chuẩn.'
    ],
    validation:
      'Đã viết tài liệu bring-up 18 hạng mục (nguồn, console, I2C, Ethernet, LCD + bias, backlight, touch, camera, DI, relay, AI 4/20 mA, RS-485/CAN, USB HS…) với tiêu chí đạt cho từng khối và trình tự bật/tắt panel cho firmware. Kết quả đo đang cập nhật.',
    outcome:
      'Prototype Rev1.0 — nền tảng HMI Edge chung với dòng gateway ESP32-S3, cùng triết lý I/O công nghiệp và chọn biến thể bằng BOM.',
    specs: [
      ['Platform', 'ESP32-P4 module (P4NRW32 + ESP32-C6), RISC-V 2× 360 MHz, 32 MB PSRAM'],
      ['HMI', '7″ 1024×600 MIPI-DSI 2-lane + GT911'],
      ['Camera', 'MIPI-CSI 2-lane'],
      ['Wired', 'Ethernet 10/100 (LAN8742A RMII), RS-485 hoặc CAN'],
      ['Wireless', 'Wi-Fi 6, BLE 5, Zigbee / Thread (C6)'],
      ['Field I/O', '6× AI 24-bit (4–20 mA / 0–10 V), 4× DI opto, 2× relay, 12 V sensor supply'],
      ['Power', '9–36 VDC, MAX20077 5 V / 2.5 A, 7 rail'],
      ['PCB', '2 lớp, 156 × 78 mm, KiCad'],
      ['Status', 'Prototype']
    ],
    images: [
      { src: IMG + 'p4-iso.webp', cap: 'KiCad 3D render' },
      { src: IMG + 'p4-top.webp', cap: 'KiCad 3D — top' },
      { src: IMG + 'p4-bot.webp', cap: 'KiCad 3D — bottom: connector MIPI-DSI' },
      { src: IMG + 'p4-layout.webp', cap: 'Layout 2 lớp — F.Cu + B.Cu' },
      { src: IMG + 'p4-enclosure.webp', cap: 'Concept render — enclosure + UI mockup' }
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
      'SoM STM32MP257F (2× Cortex-A35 + M33): LPDDR4, eMMC, 2× GbE, MIPI CSI/DSI, LVDS, USB 3.0/PCIe — PCB 6 lớp 1.6 mm với 4 impedance profile.',
    overview:
      'Mục tiêu R&D: một SoM Linux dùng lại cho nhiều Carrier Board, rút ngắn thời gian làm sản phẩm Edge/HMI mà vẫn giữ đủ I/O băng thông cao. Thiết kế Rev1.0 đã hoàn tất (schematic 20 sheet, layout, gerber, BOM) — chưa đặt PCB.',
    credit:
      'Schematic tham chiếu reference design của ST: STM32MP257F-DK (MB1605) và STM32MP257F-EV1 (MB1936). Phần của tôi: chọn và rút gọn khối chức năng cho form-factor SoM, power tree, pinout board-to-board, stack-up và toàn bộ layout.',
    challenges: [
      'Gói 14 × 14 mm của MP257 + LPDDR4 trên PCB 6 lớp (không HDI) — fan-out BGA và length-matching bus DDR trong diện tích SoM.',
      'Nhiều chuẩn tín hiệu cùng lúc: 50/55 Ω single-ended, 90 Ω (USB) và 100 Ω (Ethernet, MIPI, LVDS, PCIe) vi sai.',
      'Pinout B2B phải ổn định qua nhiều revision Carrier mà không gãy tương thích.'
    ],
    decisions: [
      'Stack-up 6 lớp đối xứng: Sig / GND / Sig / PWR / GND / Sig — mỗi lớp tín hiệu kề một mặt phẳng GND, lớp trong làm stripline cho bus nhạy.',
      'Định nghĩa 4 impedance profile ngay trong Layer Stack Manager trước khi route, dùng stack-up chuẩn của nhà gia công để không phải đặt stack-up riêng.',
      'PMIC riêng cho MPU + DDR (sheet Power_PMIC / Power_MPU) theo sequencing của ST; STLINK-V3EC on-board để debug không cần probe ngoài.',
      'Hai connector board-to-board thay vì edge-connector: chắc cơ khí hơn và đủ chân cho các nhóm high-speed.'
    ],
    validation:
      'Chưa có board. Kế hoạch bring-up: đo rail theo trình tự PMIC, DDR training, boot từ eMMC, sau đó kiểm tra từng giao tiếp GbE / USB / MIPI trên Carrier.',
    outcome:
      'Rev1.0 hoàn tất thiết kế, sẵn sàng đặt PCB/PCBA. Đây là case tôi dùng để thể hiện năng lực layout high-speed trên PCB 6 lớp.',
    specs: [
      ['MPU', 'STM32MP257F — 2× Cortex-A35 + Cortex-M33'],
      ['Memory', 'LPDDR4, eMMC 5.1'],
      ['High-speed I/O', '2× GbE, MIPI CSI-2 / DSI, LVDS, HDMI, USB 3.0 / PCIe'],
      ['PCB', '6 lớp, ~1.6 mm, FR-4'],
      ['Impedance', '50 / 55 Ω SE · 90 / 100 Ω diff'],
      ['Tool', 'Altium Designer'],
      ['Status', 'Design — chưa đặt PCB']
    ],
    images: [
      { src: IMG + 'mp2-top.webp', cap: 'Altium 3D — top' },
      { src: IMG + 'mp2-stackup.svg', cap: 'Stack-up 6 lớp + impedance profile (trích từ file Altium)' },
      { src: IMG + 'mp2-bot.webp', cap: 'Altium 3D — bottom, 2× board-to-board' },
      { src: IMG + 'mp2-layout.webp', cap: 'Layout — LPDDR4 / MPU fan-out' }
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
    card:
      'Driver BLDC/PMSM Ø50 mm, 10–51 V, 30 A peak: thay DRV8323 + 6 MOSFET Si của moteus-c1 bằng 3× GaN half-bridge, đo dòng pha inline và dead-time RC ngoài.',
    overview:
      'Driver gắn trực tiếp sau stator (khớp robot / bánh xe). Phần điều khiển (MCU, CAN-FD, encoder, AUX) kế thừa moteus-c1; tầng công suất, đo dòng, nguồn gate driver và cơ khí được thiết kế lại cho GaN và form-factor tròn.',
    credit:
      'Dựa trên thiết kế mã nguồn mở <a href="https://github.com/mjbots/moteus" target="_blank" rel="noopener">moteus-c1 r1.2</a> của mjbots Robotic Systems (Apache-2.0). Không phải sản phẩm chính thức của mjbots. Phần thiết kế của tôi là các thay đổi trong bảng Design delta.',
    deltaHead: ['moteus-c1 r1.x', 'G50 Rev1.0'],
    delta: [
      ['Kích thước', '38 × 38 mm vuông', 'Ø50 mm tròn + 3 tai pha'],
      ['Tầng công suất', 'DRV8323 + 6× MOSFET Si', '3× GaN half-bridge (LMG2100R044 / DRV7163A cùng footprint)'],
      ['Dòng pha peak', '20 A', '30 A (mục tiêu)'],
      ['PWM / dead-time', '6 kênh, dead-time trong DRV8323', '3 kênh single-PWM, dead-time RC + Schmitt ngoài ~17–25 ns'],
      ['Đo dòng', 'CSA trong DRV8323, low-side', 'INA241A1 inline từng pha, shunt 2 mΩ, ±82 A'],
      ['Gate driver', 'Cấu hình qua SPI, nFAULT', 'Không SPI; EN/FLT wired-AND, nguồn 5VDRV qua load switch SiP32431'],
      ['Kết nối', 'JST-ZH/GH, pad hàn', 'XT30, JST-GH 6P + 7P, pad pha M2.5']
    ],
    challenges: [
      'GaN chuyển mạch rất nhanh → ringing/EMI dễ couple vào encoder từ tính AS5047P đặt ngay tâm board.',
      'LMG2100 không có interlock: an toàn shoot-through phụ thuộc hoàn toàn vào mạch dead-time ngoài.',
      'Đo dòng pha chính xác dưới di/dt cao, trên board Ø50 mm 4 lớp.'
    ],
    decisions: [
      'Single-PWM mỗi pha, INH/INL tạo bằng RC 150 Ω/100 pF + Schmitt (LVC3G14/LVC2G14): INH trễ cạnh lên, INL trễ cạnh xuống → hai khóa không bao giờ cùng ON.',
      'Hai option GaN trên cùng footprint (LMG2100R044 production / DRV7163A có interlock), chọn bằng BOM, chung firmware.',
      'INA241A1 inline thay CSA low-side để đo dòng pha thật; shunt 2 mΩ 2512 cho dải ±82 A.',
      'Gate-driver supply cắt bằng load switch theo MOTOR_ENABLE; NTC sát tầng GaN + đầu vào NTC motor.'
    ],
    validation:
      'Chưa có board. Kế hoạch bring-up: đo dead-time thực tế trên scope, switching node / ringing, nhiệt tầng GaN dưới tải, nhiễu encoder khi quay; port firmware từ moteus-c1 (family 2) sang tầng công suất mới.',
    outcome: 'Rev1.0 hoàn tất thiết kế: schematic, layout 4 lớp, gerber, spec và bring-up guide — chưa đặt PCB.',
    specs: [
      ['Input', '10–51 VDC (TVS 48 V standoff, GaN 100 V)'],
      ['Phase current', '≤ 30 A peak, 10–20 A rms tùy tản nhiệt'],
      ['Power stage', '3× GaN half-bridge'],
      ['MCU', 'STM32G474, 170 MHz'],
      ['Sense', '3× INA241A1, VBUS, NTC; encoder AS5047P 14-bit'],
      ['Bus', 'CAN-FD 5 Mbps'],
      ['PCB', 'Ø50 mm, 4 lớp, 1.6 mm, KiCad'],
      ['Status', 'Design — chưa đặt PCB']
    ],
    images: [
      { src: IMG + 'bldc-top.webp', cap: 'KiCad 3D — top: GaN U13–U15, shunt, dead-time' },
      { src: IMG + 'bldc-bot.webp', cap: 'KiCad 3D — bottom: MCU, encoder tâm board, INA241' },
      { src: IMG + 'bldc-housing.webp', cap: 'CAD — board trong vỏ motor' },
      { src: IMG + 'bldc-wheel.webp', cap: 'CAD — cụm motor + bánh xe' }
    ]
  },

  /* ================= OTHER PROJECTS ================= */
  {
    id: 'pcie-fpga',
    title: 'PCIe FPGA Base Card',
    category: 'fpga',
    status: 'Prototype',
    tags: ['FPGA', 'PCIe'],
    thumb: IMG + 'th-pcie-fpga.webp',
    thumbAI: true,
    card: 'Card PCIe ×4 + USB 3.0 FIFO mang module FPGA Artix-7 thương mại, kèm Motion I/O và ADC/DAC chính xác. PCIe và USB đã chạy trên board thật.',
    overview:
      'Base card cắm PC cho lab và điều khiển máy: đưa PCIe, USB SuperSpeed và I/O motion/analog quanh một module FPGA Artix-7 mua sẵn. Đây cũng là board tham chiếu cho SoM FPGA tự thiết kế ở dưới.',
    decisions: [
      'PCIe ×4 làm đường chính tới host; USB 3.0 FIFO cho streaming phụ / debug.',
      'Tách plane và lọc nguồn riêng cho khối analog, điểm nối GND hình sao có chủ đích.',
      'Chuẩn hóa connector và cơ khí để fixture test lặp lại được.'
    ],
    validation:
      'Host nhận card qua PCIe và truyền dữ liệu qua USB 3.0 FIFO. Chưa đo throughput, eye diagram hay noise floor ADC — con số trong bảng là băng thông lý thuyết của chuẩn.',
    specs: [
      ['FPGA', 'Module Artix-7 thương mại'],
      ['Host', 'PCIe Gen2 ×4 — lý thuyết ~2 GB/s mỗi chiều'],
      ['Data', 'USB 3.0 FIFO — lý thuyết 5 Gbps'],
      ['I/O', 'Encoder / motor channels, ADC/DAC nhiều kênh'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'pcie-photo.webp', cap: 'Ảnh thật — PCBA trên bench, module FPGA lắp trên card' },
      { src: IMG + 'pcie-bench.webp', cap: 'Ảnh thật — chạy thử trên PC' },
      { src: IMG + 'pcie-2d.webp', cap: 'Layout — PCIe edge + analog / motion I/O' }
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
    card: 'SoM Artix-7 + DDR3 32-bit + QSPI, thiết kế lại để thay module FPGA thương mại trên PCIe Base Card. PCB 6 lớp, 50 Ω / 100 Ω.',
    overview:
      'Tự làm module FPGA thay cho module Artix-7 mua sẵn — chủ động nguồn cung, chi phí và pinout. Tham chiếu module thương mại đang chạy trên PCIe Base Card; schematic, power tree, stack-up và layout là của tôi.',
    decisions: [
      'Stack-up 6 lớp Sig / GND / Sig / GND / PWR / Sig: lớp tín hiệu trong (DDR3) nằm giữa hai mặt GND.',
      'Impedance 50 Ω SE / 100 Ω diff định nghĩa trước khi route; ưu tiên DDR3 và transceiver trước GPIO.',
      'Footprint dùng chung XC7A35T / 100T / 200T; QSPI boot nằm trên SoM.'
    ],
    validation: 'Chưa có board. Kế hoạch: đo rail, nạp bitstream QSPI, DDR3 calibration (MIG), PCIe link-up trên Base Card.',
    specs: [
      ['FPGA', 'Artix-7 XC7A35T / 100T / 200T'],
      ['Memory', 'DDR3 32-bit, QSPI flash'],
      ['PCB', '6 lớp, ~1.55 mm, 50 Ω SE / 100 Ω diff'],
      ['Tool', 'Altium Designer'],
      ['Status', 'Design — chưa đặt PCB']
    ],
    images: [
      { src: IMG + 'fpga-som-top.webp', cap: 'Altium 3D — top' },
      { src: IMG + 'fpga-som-stackup.svg', cap: 'Stack-up 6 lớp + impedance profile' },
      { src: IMG + 'fpga-som-layout.webp', cap: 'Layout — FPGA BGA fan-out + DDR3' },
      { src: IMG + 'fpga-som-bot.webp', cap: 'Altium 3D — bottom, board-to-board' }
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
    card: 'Gateway DIN-rail: ESP32-S3 + C6 mesh co-processor, Ethernet, I/O công nghiệp, khe module 4G / LoRa theo SKU. Cùng nền tảng với gateway P4.',
    overview:
      'Gateway cho nhà máy / tòa nhà: S3 chạy ứng dụng chính, C6 làm co-processor cho Zigbee/Thread mesh; uplink qua Ethernet, Wi-Fi, 4G hoặc LoRa tùy SKU. Một PCB, nhiều cấu hình bằng BOM.',
    decisions: [
      'Hai radio tách vai trò: S3 cho ứng dụng + Wi-Fi/BLE, C6 cho mesh.',
      'Module 4G (EG915N) và LoRa chọn theo SKU; 5 đầu SMA ra cạnh board.',
      'I/O công nghiệp giống dòng P4 (DI cách ly, relay, AI, RS-485/CAN) để dùng lại firmware driver.'
    ],
    specs: [
      ['MCU', 'ESP32-S3 + ESP32-C6'],
      ['Uplink', 'Ethernet, Wi-Fi, 4G (EG915N) hoặc LoRa'],
      ['I/O', 'DI cách ly, relay, AI, RS-485 / CAN, RS-232'],
      ['PCB', '2 lớp, KiCad (port từ Altium)']
    ],
    images: [
      { src: IMG + 'egw32-s3-iso.webp', cap: 'KiCad 3D render' },
      { src: IMG + 'egw32-s3-top.webp', cap: 'KiCad 3D — top: S3, C6, module 4G / LoRa, 5× SMA' },
      { src: IMG + 'egw32-s3-layout.webp', cap: 'Layout 2 lớp' },
      { src: IMG + 'egw32-s3-bot.webp', cap: 'KiCad 3D — bottom' }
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
    card: 'Node cảm biến không dây: nền I/O chung (4 AI, 2 PT100, DI/DO, relay, RS-485), chọn radio LoRaWAN hoặc Zigbee theo SKU, màn LCD 4″ hoặc LED 7 đoạn.',
    overview:
      'Đo nhiệt độ, độ ẩm, đất, áp suất… ở nhà kính và nhà máy, gửi về gateway qua LoRaWAN hoặc Zigbee. Thiết kế theo kiểu “một board I/O, đổi radio” để không phải làm lại PCB cho mỗi dự án.',
    decisions: [
      'Radio LoRa hoặc Zigbee chọn theo SKU trên cùng nền I/O.',
      'Ngõ vào PT100 và 4–20 mA, RS-485 cho cảm biến số.',
      'Hai tùy chọn hiển thị (LCD 4″ / LED 7 đoạn).'
    ],
    specs: [
      ['Radio', 'LoRaWAN hoặc Zigbee'],
      ['Inputs', '4× AI, 2× PT100, 2× DI'],
      ['Outputs', '2× DO, 2× relay'],
      ['Bus', 'RS-485']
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
    card: 'Cùng khung I/O với dòng node không dây, thêm Fast Ethernet cho nhà máy cần LAN, Wi-Fi làm đường dự phòng; có bản màn hình hiển thị.',
    overview:
      'Một số nơi lắp đặt (tủ rack, nhà máy) yêu cầu mạng có dây. Board giữ nguyên khung I/O của node không dây để dùng lại firmware và vỏ, thêm Ethernet.',
    specs: [
      ['Network', 'Ethernet 10/100 + Wi-Fi 802.11 b/g/n'],
      ['Inputs', '4× AI, 2× PT100'],
      ['I/O', '2× DI, 2× DO, 2× relay, RS-485']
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
    card: 'Node Wi-Fi + BLE 5 chạy nguồn 5–30 VDC hoặc pin 2000 mAh, ngõ vào 4–20 mA, relay, RS-485 — cho các điểm đo cần lắp nhanh, không đi dây mạng.',
    overview:
      'Biến thể nhỏ gọn của dòng node: thêm pin để lắp ở nơi không có nguồn ổn định, dữ liệu gửi qua Wi-Fi, BLE cho kết nối gần. Board hình chữ thập khớp vỏ có tai bắt vít.',
    specs: [
      ['Radio', 'Wi-Fi 802.11 b/g/n + BLE 5'],
      ['Power', '5–30 VDC + pin 2000 mAh'],
      ['I/O', '4× AI, 2× DI, 2× DO, 2× relay, RS-485']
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
    card: 'Cảm biến chuyển động không dây: từ kế 3 trục ±50 gauss, gyro, rung 0–6 kHz, nghiêng ±90°, pin dự phòng — giám sát rung và tư thế thiết bị.',
    overview:
      'Gắn lên máy móc hoặc nền di động để theo dõi rung, nghiêng và hướng; gửi dữ liệu qua Wi-Fi / BLE. Nguồn 5 V kèm pin coin 1000 mAh dự phòng.',
    specs: [
      ['Radio', 'Wi-Fi + BLE 5'],
      ['Sensors', 'Từ kế ±50 gauss, gyro, rung 0–6 kHz, nghiêng ±90°'],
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
    card: 'Gateway DIN-rail ESP32-C5: Wi-Fi 2.4/5 GHz, Ethernet chống sét 2 kV, RS-485 cách ly — đưa thiết bị Modbus cũ lên MQTT/HTTP.',
    overview:
      'Cầu nối giữa thiết bị Modbus RTU trong tủ điện và hệ thống cloud. Thiết kế cho vỏ DIN-rail nhỏ, có bảo vệ ở các cổng ra ngoài.',
    decisions: [
      'RS-485 cách ly để tránh vòng đất giữa các tủ.',
      'Ethernet có bảo vệ surge 2 kV; DI dùng opto; AI 4–20 mA / 0–10 V.',
      'USB-C cho nạp và debug, nguồn 5–30 VDC.'
    ],
    specs: [
      ['MCU', 'ESP32-C5 — Wi-Fi dual-band 2.4 / 5 GHz'],
      ['Wired', '10/100 Ethernet (surge 2 kV), RS-485 cách ly'],
      ['I/O', '4× DI opto, 2× AI 4–20 mA / 0–10 V'],
      ['Power', '5–30 VDC, USB-C debug']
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
    card: 'Board điều khiển màn hình LVDS 10.4″ bằng Altera Cyclone IV EP4CE115 (BGA 484) — tự tạo timing và đồ họa, không phụ thuộc SoC có sẵn bộ hiển thị.',
    overview:
      'HMI cần đưa hình ra panel LVDS công nghiệp với timing tùy biến. Dùng FPGA để tạo pipeline hiển thị riêng, giao tiếp với MCU/host qua header mở rộng.',
    decisions: [
      'Cyclone IV EP4CE115 gói FBGA-484.',
      'Khối nguồn nhiều rail cho FPGA, LED báo INIT_DONE và nút RECONFIG / USER_RESET.',
      'JTAG + chế độ cấu hình chọn bằng jumper để debug nhanh.'
    ],
    specs: [
      ['FPGA', 'Altera Cyclone IV EP4CE115F23'],
      ['Display', 'Panel LVDS 10.4″'],
      ['Debug', 'JTAG, USER_RESET, RECONFIG'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'fpga-lcd.webp', cap: 'Ảnh thật — PCBA' },
      { src: IMG + 'fpga-lcd-pcba.webp', cap: 'Ảnh thật — PCBA khi bring-up' },
      { src: IMG + 'fpga-lcd-layout.webp', cap: 'Layout — FPGA BGA fan-out' }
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
    card: '90–265 VAC → 12 V / 5 A cách ly, InnoSwitch3-EP + chỉnh lưu đồng bộ, 65 kHz, đủ bảo vệ OCP / OVP / OTP / SCP. Có ảnh đo e-load và camera nhiệt.',
    overview:
      'Nguồn cho dải LED công suất cao: AC đầu vào toàn dải, cách ly, chỉnh lưu đồng bộ phía thứ cấp để giảm nhiệt ở 5 A.',
    decisions: [
      'InnoSwitch3-EP: điều khiển phía thứ cấp qua FluxLink, không cần opto.',
      'Chỉnh lưu đồng bộ thay diode Schottky.',
      'Lọc EMI đầu vào bằng cuộn common-mode + tụ X.'
    ],
    validation:
      'Thử quá tải có chủ đích trên e-load: 12.26 V · 5.80 A · 71.1 W (~118 % công suất định mức); camera nhiệt 46.9 °C tại điểm đo khi chạy tải.',
    specs: [
      ['Input', '90–265 VAC'],
      ['Output', '12 V / 5 A, 60 W, cách ly'],
      ['Controller', 'InnoSwitch3-EP + SR, 65 kHz'],
      ['Protection', 'OCP, OLP, OTP, OVP, SCP']
    ],
    images: [
      { src: IMG + 'arc-led.webp', cap: 'Ảnh thật — PCBA' },
      { src: IMG + 'arc-led-eload.webp', cap: 'Thử quá tải có chủ đích trên e-load: 12.26 V · 5.80 A · 71.1 W' },
      { src: IMG + 'arc-led-thermal.webp', cap: 'Camera nhiệt khi chạy tải — 46.9 °C tại điểm đo' }
    ]
  },
  {
    id: 'ccu',
    title: 'CCU Loadbox',
    category: 'automotive',
    status: 'In service',
    tags: ['AUTOMOTIVE', 'Test System'],
    thumb: IMG + 'th-ccu.webp',
    thumbAI: true,
    card: 'Rack 19″ giả lập tải và cảm biến cho Climate Control Unit: actuator CW/CCW, blower, cảm biến nhiệt, cổng DAQ và CAN/LIN. Đã giao khách hàng.',
    overview:
      'Test phần cứng/phần mềm điều hòa ô tô ngoài xe: loadbox thay các actuator, quạt và cảm biến thật bằng tải giả lập điều khiển được, đưa tín hiệu ra cổng đo.',
    decisions: [
      'Card trong rack 19″, mặt trước có LED trạng thái từng tải và hiển thị nguồn.',
      'Cổng DAQ OUT và CAN IN để nối thẳng với hệ đo của khách hàng.'
    ],
    specs: [
      ['DUT', 'Climate Control Unit'],
      ['Loads', 'Actuator CW/CCW, blower, cảm biến nhiệt'],
      ['Interfaces', 'DAQ, CAN / LIN'],
      ['Form', 'Rack 19″']
    ],
    images: [
      { src: IMG + 'arc-ccu.webp', cap: 'Ảnh thật — loadbox rack 19″' },
      { src: IMG + 'ccu-card.webp', cap: 'Ảnh thật — card trong rack' },
      { src: IMG + 'ccu-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'mhu',
    title: 'MHU Loadbox',
    category: 'automotive',
    status: 'In service',
    tags: ['AUTOMOTIVE', 'Test System'],
    thumb: IMG + 'th-mhu.webp',
    thumbAI: true,
    card: 'Board giả lập tải ngoại vi cho Multimedia Head Unit khi bring-up: nhiều kênh tải có tản nhiệt, không cần harness xe. Đã giao khách hàng.',
    overview:
      'Team phát triển MHU cần chạy thử head unit trên bàn với tải giống xe thật mà không có xe hoặc harness đầy đủ. Board đặt trong hộp nhôm, dãy kênh tải dùng chung tản nhiệt.',
    specs: [
      ['DUT', 'Multimedia Head Unit'],
      ['Function', 'Giả lập tải ngoại vi, điểm đo'],
      ['Form', 'Hộp nhôm để bàn']
    ],
    images: [
      { src: IMG + 'arc-mhu.webp', cap: 'Ảnh thật — PCBA với tản nhiệt' },
      { src: IMG + 'mhu-enclosure.webp', cap: 'Ảnh thật — board lắp trong hộp' },
      { src: IMG + 'mhu-units.webp', cap: 'Ảnh thật — lô hộp trước khi giao' },
      { src: IMG + 'mhu-layout.webp', cap: 'Layout' }
    ]
  },
  {
    id: 'testbench',
    title: 'MHU Test Bench',
    category: 'automotive',
    status: 'In service',
    tags: ['AUTOMOTIVE', 'System Integration'],
    thumb: IMG + 'th-testbench.webp',
    thumbAI: true,
    card: 'Bench mô phỏng khoang lái cho test tích hợp MHU: cụm đồng hồ, màn trung tâm, nút vô-lăng, cần số, loa — đi dây và nguồn trong khung thép.',
    overview:
      'Test tích hợp hệ thống infotainment cần môi trường giống xe trên bàn lab: các module lắp đúng vị trí như trong xe, harness và nguồn đi bên trong khung.',
    specs: [
      ['Modules', 'Cụm đồng hồ, màn trung tâm, nút vô-lăng, cần số, loa'],
      ['Scope', 'Nguồn, harness, cơ khí lắp đặt']
    ],
    images: [
      { src: IMG + 'tb-cockpit.webp', cap: 'Ảnh thật — mặt bench với các module' },
      { src: IMG + 'tb-box.webp', cap: 'Ảnh thật — khung bench' },
      { src: IMG + 'tb-wiring.webp', cap: 'Ảnh thật — đi dây bên trong' }
    ]
  },
  {
    id: 'xgw',
    title: 'XGW Loadbox',
    category: 'automotive',
    status: 'In service',
    tags: ['AUTOMOTIVE', 'Test System'],
    thumb: IMG + 'th-xgw.webp',
    thumbAI: true,
    card: 'Loadbox cho Gateway ECU: 6 kênh CAN, 2 LIN, FlexRay, giả lập cảm biến, mọi tín hiệu ra jack 4 mm để đo và bơm tín hiệu.',
    overview:
      'Gateway ECU nối nhiều mạng trên xe; để test cần truy cập từng bus và từng chân nguồn/cảm biến. Loadbox đưa tất cả ra mặt panel chia vùng theo bus, jack màu theo loại tín hiệu.',
    specs: [
      ['DUT', 'Gateway ECU'],
      ['Bus', '6× CAN, 2× LIN, FlexRay'],
      ['Access', 'Jack 4 mm cho từng tín hiệu']
    ],
    images: [
      { src: IMG + 'arc-xgw.webp', cap: 'Ảnh thật — mặt panel' },
      { src: IMG + 'xgw-open.webp', cap: 'Ảnh thật — đi dây phía sau panel' }
    ]
  },
  {
    id: 'bob',
    title: 'Breakout Box',
    category: 'automotive',
    status: 'In service',
    tags: ['AUTOMOTIVE', 'Test System'],
    thumb: IMG + 'th-bob.webp',
    thumbAI: true,
    card: 'Chen giữa harness và ECU: mỗi dây ra cặp jack vào/ra có jumper, để đo, bơm tín hiệu hoặc gắn tải mà không cắt dây xe.',
    overview:
      'Công cụ chuẩn cho lab ECU: đo không phá hủy, chèn lỗi (hở mạch có kiểm soát bằng cách tháo jumper) và gắn tải tại từng dây.',
    specs: [
      ['Function', 'Đo / bơm tín hiệu / gắn tải từng dây'],
      ['Form', 'Hộp nhôm, jack 4 mm + jumper']
    ],
    images: [
      { src: IMG + 'arc-bob.webp', cap: 'Ảnh thật' },
      { src: IMG + 'bob-box.webp', cap: 'Ảnh thật — mặt jack' },
      { src: IMG + 'bob-harness.webp', cap: 'Ảnh thật — harness đi kèm' }
    ]
  },
  {
    id: 'wheel',
    title: 'Wheel Speed Translation Box',
    category: 'automotive',
    status: 'In service',
    tags: ['AUTOMOTIVE', 'CAN'],
    thumb: IMG + 'th-wheel.webp',
    thumbAI: true,
    card: 'Chuyển xung cảm biến tốc độ bánh xe thành bản tin CAN cho ứng dụng taximeter trên MHU.',
    overview:
      'Ứng dụng tính cước taxi trên head unit cần tốc độ bánh xe dạng bản tin CAN, thay vì xung thô từ cảm biến. Hộp này đọc xung, tính tốc độ và phát lên CAN; thử nghiệm bằng máy phát xung trên bench.',
    specs: [
      ['Input', 'Xung cảm biến tốc độ bánh xe'],
      ['Output', 'Bản tin CAN'],
      ['Ứng dụng', 'Taximeter trên MHU']
    ],
    images: [
      { src: IMG + 'arc-wheel.webp', cap: 'Ảnh thật — PCBA cạnh layout Altium' },
      { src: IMG + 'wheel-test.webp', cap: 'Ảnh thật — test với máy phát xung' },
      { src: IMG + 'wheel-box.webp', cap: 'Ảnh thật — hộp hoàn thiện' },
      { src: IMG + 'wheel-layout.webp', cap: 'Layout' }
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
  { id: 'automotive', label: 'Automotive' }
];
