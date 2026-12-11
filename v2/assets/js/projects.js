/** Portfolio v2 — dữ liệu dự án
 *  thumb: ảnh bìa (thumbAI: true → ảnh minh họa AI, có nhãn trên card).
 *  images: ảnh thật / render CAD; logo công ty trên render 2D-3D đã che.
 *  status: Production · In service · Prototype · Design (hiển thị tiếng Việt trong script.js)
 */
const IMG = './assets/images/';

window.PORTFOLIO_PROJECTS = [
  /* ================= DỰ ÁN TIÊU BIỂU ================= */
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
      'Hệ thống rack giả lập tải và đo lường để test phần cứng Body Control Module: card main STM32H563, card relay LP32 / HP18, hơn 400 relay, điều khiển từ PC qua Python API. 2 thế hệ, đã bàn giao khách hàng OEM.',
    overview:
      'Test BCM ngoài xe: mỗi chân I/O của BCM nối được tới tải thật hoặc tải giả lập, đo áp và dòng bằng một DMM. Thế hệ 1 phục vụ 1 dòng xe; thế hệ 2 chuẩn hóa thành card, dùng chung phần cứng cho 3 dòng xe.',
    credit:
      'Kiến trúc hệ thống; schematic và layout card main cùng các card relay; bring-up; tài liệu API giao tiếp PC – loadbox.',
    challenges: [
      'Mỗi I/O cần 4 relay (BCM ↔ tải thật / tải giả lập, ra DMM đo áp hoặc dòng) — toàn hệ thống hơn 400 relay, phải chuyển mạch đúng trình tự để không ngắn mạch DUT.',
      'Đo tuần tự mọi chân bằng 1 DMM / oscilloscope: chân – GND, chân – chân, dòng ra từng chân, dòng giữa 2 chân.',
      'Tải giả lập đa dạng: đèn 4 Ω / 50 W đến LED 1 kΩ, motor gạt mưa có tín hiệu park, motor gương ở chế độ chạy và kẹt, khóa cửa có phản hồi trạng thái.',
      'Pin map của 3 dòng xe khác nhau trên cùng phần cứng thế hệ 2; dòng tải tới 20 A trên card công suất cao.'
    ],
    decisions: [
      'Kiến trúc rack + card: card main (STM32H563, giao tiếp PC) và card relay chia theo công suất — LP32 (32 kênh, 2 A) và HP18 (18 kênh, 20 A); mỗi card có địa chỉ riêng trên backplane, mở rộng kênh bằng cách thêm card.',
      'Thế hệ 1: board load simulation + main card tích hợp cho 1 dòng xe. Thế hệ 2: tách thành card để dùng lại cho 3 dòng xe, pin map quản lý bằng bảng mapping thay vì làm PCB riêng.',
      'Nguồn loadbox (220 VAC) tách khỏi nguồn DUT (12 V); tải công suất lớn đặt ngoài, có giám sát nhiệt; card HP18 ra tải qua connector công suất DB36W4.',
      'Giao thức nhị phân qua COM 115200 (Type / CMD / Length / Data / checksum 2 byte), thế hệ 2 bổ sung Ethernet; Python library + app PC để khách hàng tự viết test script.'
    ],
    validation:
      'Card relay công suất thấp qua 8 revision (Rev0.2 → Rev1.0B), card main 5 revision. Mỗi card được test bằng script Python theo tài liệu API (33 trang, v0.5) trước khi lắp rack; toàn hệ thống chạy thử với harness và BCM thật trên bench trước khi bàn giao.',
    outcome:
      'Đã bàn giao, khách hàng OEM đang dùng để test BCM. Thế hệ 2 dùng chung phần cứng cho 3 dòng xe.',
    specs: [
      ['Kiến trúc', 'Rack + card main + card relay LP32 (32 kênh, 2 A) / HP18 (18 kênh, 20 A)'],
      ['Quy mô', '> 400 relay, 4 relay mỗi I/O'],
      ['MCU', 'STM32H563 (card main và card relay)'],
      ['Điều khiển', 'COM 115200, Ethernet (thế hệ 2), Python API + phần mềm PC'],
      ['Nguồn', '220 VAC cho loadbox, 12 V riêng cho DUT'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'bcm-rack.webp', cap: 'Ảnh thật — rack card, mỗi card một địa chỉ bus' },
      { src: IMG + 'bcm-engineer.webp', cap: 'Ảnh thật — đo kiểm hệ thống trên bench trước khi bàn giao' },
      { src: IMG + 'bcm-lp32.webp', cap: 'Altium 3D — card relay LP32 (32 kênh, 2 A)' },
      { src: IMG + 'bcm-hp18.webp', cap: 'Altium 3D — card relay HP18 (18 kênh, 20 A)' },
      { src: IMG + 'bcm-main.webp', cap: 'Altium 3D — board loadbox dùng chung 3 dòng xe' },
      { src: IMG + 'bcm-gen1.webp', cap: 'Altium 3D — thế hệ 1: load simulation + main card tích hợp' },
      { src: IMG + 'bcm-layout.webp', cap: 'Layout — card relay ma trận' },
      { src: IMG + 'bcm-card-wired.webp', cap: 'Ảnh thật — card đi dây chạy thử' },
      { src: IMG + 'bcm-scope.webp', cap: 'Ảnh thật — rack và oscilloscope khi debug' },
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
      'Data logger IP67 chạy pin cho trạm đo nước / khí: STM32L476, 4–20 mA, đếm xung lưu lượng, RS-485. 3 revision nâng cấp modem 2G lên 4G LTE Cat.1. Hơn 500 bộ cho 5 khách hàng.',
    overview:
      'Logger lắp tại trạm đo áp lực và lưu lượng nước ngoài hiện trường: đọc cảm biến, lưu dữ liệu, gửi về server qua mạng di động. Tham gia từ khâu hàn và test sản xuất (2019–2021) đến thiết kế lại phần cứng khi chuyển modem từ 2G sang 4G.',
    credit:
      'Thiết kế 3 revision nâng cấp (schematic + layout) chuyển modem 2G sang 4G LTE Cat.1 trong 2021–2022; tài liệu test sản xuất.',
    challenges: [
      'Mạng 2G ngừng hoạt động: thay modem nhưng giữ nguyên vỏ IP67, connector và cách lắp đặt để thay thế tại hiện trường.',
      'Chạy pin: modem 4G có dòng đỉnh lớn khi phát; nguồn phải giữ ổn định để MCU không reset, dòng chờ đủ thấp để kéo dài thời gian dùng pin.',
      'Ngõ vào hiện trường: 4–20 mA, đếm xung thuận / nghịch của đồng hồ nước, RS-485 — dây dài, nhiễu lớn.',
      'Sản xuất hàng trăm bộ mỗi đợt với nhóm nhỏ: quy trình test phải đơn giản và lặp lại được.'
    ],
    decisions: [
      'STM32L476 (Cortex-M4 công suất thấp) cấp nguồn cảm biến và modem theo chu kỳ: nguồn cảm biến 12 V và modem chỉ bật khi đo / gửi.',
      'Modem LTE Cat.1 (Cinterion ELS61 / ELS62) thay modem 2G; rail 4V2 riêng cho modem, tụ dự trữ cho dòng đỉnh khi phát.',
      'ADC MAX1300 cho kênh analog; SPI flash lưu dữ liệu khi mất sóng; thẻ SD; RTC; RS-232 cho cấu hình, RS-485 cho cảm biến số.',
      'Test point trên mọi rail (4V2, 3V3, VBAT, VIN sense, nguồn cảm biến): test sau hàn chỉ cần đồng hồ đo, không cần fixture.',
      'Revision 4.3 bổ sung GPS và Bluetooth, giữ nguyên vỏ và cách lắp đặt.'
    ],
    validation:
      'Mỗi board đi qua test report 3 phần: test sau hàn (đo rail tại test point theo ngưỡng), test chức năng test chức năng sau nạp firmware (flash, ADC với máy phát dòng 4 / 20 mA ±0.2 mA, nguồn cảm biến, ngõ vào xung, RS-485, modem) và sau đóng vỏ. Script Python tự động hóa test; quy trình sản xuất theo biểu mẫu ISO 9001.',
    outcome:
      'Hơn 500 bộ đã sản xuất cho 5 khách hàng ngành nước và gas. Trọn vòng đời phần cứng: hàn → test sản xuất → thiết kế lại → lắp đặt hiện trường.',
    specs: [
      ['MCU', 'STM32L476 — Cortex-M4 công suất thấp'],
      ['Cellular', '2G → LTE Cat.1 (Cinterion ELS61 / ELS62)'],
      ['Inputs', '4–20 mA / 0–5 V qua MAX1300, 2 ngõ xung lưu lượng, DI / DO'],
      ['Bus', 'RS-485, RS-232 cấu hình'],
      ['Storage', 'SPI flash, thẻ SD, RTC'],
      ['Power', 'DC ngoài + pin, nguồn cảm biến 12 V có điều khiển'],
      ['Enclosure', 'IP67']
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
      'Gateway HMI công nghiệp 9–36 V: ESP32-P4 + C6, màn 7″ MIPI-DSI, camera CSI, Ethernet RMII, 6 AI 24-bit, DI cách ly, relay, RS-485 / CAN — PCB 2 lớp 156 × 78 mm.',
    overview:
      'Board điều khiển cho gateway có màn hình cảm ứng: đồ họa, kết nối có dây / không dây và I/O công nghiệp trên một PCB 2 lớp. Nền tảng là module ESP32-P4 (P4NRW32 + C6 trong module).',
    credit: 'Toàn bộ phần cứng: kiến trúc, schematic, layout, tài liệu bring-up.',
    challenges: [
      'Panel 7″ EK79007 cần bias 4 rail có trình tự (AVDD 9.6 V → VGL −6 V → VGH +18 V → VCOM 3.2 V) và logic 1.8 V, trong khi MCU chạy 3.3 V.',
      'GPIO39–48 thuộc miền LDO VO4 của P4: khi firmware chưa bật VO4, mọi pull-up lên 3V3 cấp ngược qua diode ESD.',
      'MIPI-DSI 2 lane (≤ 500 Mbps/lane) và RMII 50 MHz trên PCB chỉ 2 lớp.',
      'Một board cho nhiều cấu hình: RS-485 hoặc CAN, AI 4–20 mA hoặc 0–10 V, 2 loại pinout touch panel.'
    ],
    decisions: [
      'TPS65150 tạo bias có trình tự, load switch TPS22918 phía trước — cắt nguồn là cách duy nhất thoát trạng thái fault latch của TPS65150.',
      'LCD_RST qua MOSFET hở máng kéo lên 1V8 thay vì nối thẳng GPIO 3.3 V; LDO 1V8 riêng cho logic panel (tối đa 1.89 V).',
      'Toàn bộ tải nguy hiểm (relay, LCD, camera, audio) đặt trên miền VO4 → mặc định an toàn khi chưa có firmware; không đặt pull-up trên miền này.',
      'Biến thể chọn bằng BOM: RS-485 (ADM3065E + TBU / SM712) hoặc CAN (SN65HVD230 + CMC / NUP2105) chung chân, chọn bằng điện trở 0 Ω; AI chọn shunt 100 Ω 0.1 % hoặc cầu chia áp.',
      'MCP3564R 24-bit + đệm TLV2333, AGND nối 1 điểm dưới ADC; giám sát cả VIN và nguồn cảm biến.',
      'J_DSI đảo thứ tự chân so với panel — xử lý bằng symbol đảo trong schematic để dùng cáp FPC chuẩn.'
    ],
    validation:
      'Tài liệu bring-up 18 hạng mục (nguồn, console, I2C, Ethernet, LCD + bias, backlight, touch, camera, DI, relay, AI 4 / 20 mA, RS-485 / CAN, USB HS…), có tiêu chí đạt cho từng khối và trình tự bật / tắt panel cho firmware. Kết quả đo đang cập nhật.',
    outcome:
      'Prototype Rev1.0. Dùng chung khối I/O công nghiệp và cách chọn biến thể bằng BOM với gateway ESP32-S3.',
    specs: [
      ['Platform', 'Module ESP32-P4 (P4NRW32 + ESP32-C6), RISC-V 2× 360 MHz, PSRAM 32 MB'],
      ['HMI', '7″ 1024 × 600 MIPI-DSI 2 lane + cảm ứng GT911'],
      ['Camera', 'MIPI-CSI 2 lane'],
      ['Wired', 'Ethernet 10/100 (LAN8742A RMII), RS-485 hoặc CAN'],
      ['Wireless', 'Wi-Fi 6, BLE 5, Zigbee / Thread (C6)'],
      ['I/O', '6 AI 24-bit (4–20 mA / 0–10 V), 4 DI opto, 2 relay, nguồn cảm biến 12 V'],
      ['Power', '9–36 VDC, MAX20077 5 V / 2.5 A, 7 rail'],
      ['PCB', '2 lớp, 156 × 78 mm, KiCad']
    ],
    images: [
      { src: IMG + 'p4-iso.webp', cap: 'KiCad 3D' },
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
      'SoM STM32MP257F (2× Cortex-A35 + M33): LPDDR4, eMMC, 2× GbE, MIPI CSI / DSI, LVDS, USB 3.0 / PCIe — PCB 6 lớp 1.6 mm, 4 impedance profile.',
    overview:
      'Module Linux dùng lại cho nhiều carrier board, rút ngắn thời gian làm sản phẩm Edge / HMI mà vẫn đủ I/O tốc độ cao. Rev1.0 đã hoàn tất thiết kế (schematic 20 sheet, layout, Gerber, BOM), chưa đặt PCB.',
    credit:
      'Schematic tham chiếu reference design của ST: STM32MP257F-DK (MB1605) và STM32MP257F-EV1 (MB1936). Phần thiết kế: chọn và rút gọn khối chức năng cho kích thước SoM, power tree, pinout board-to-board, stack-up, toàn bộ layout.',
    challenges: [
      'MP257 gói 14 × 14 mm + LPDDR4 trên PCB 6 lớp không HDI — fan-out BGA và length-matching bus DDR trong diện tích SoM.',
      'Nhiều chuẩn tín hiệu cùng lúc: 50 / 55 Ω single-ended, 90 Ω (USB) và 100 Ω (Ethernet, MIPI, LVDS, PCIe) vi sai.',
      'Pinout board-to-board phải giữ ổn định qua nhiều revision carrier.'
    ],
    decisions: [
      'Stack-up 6 lớp đối xứng Sig / GND / Sig / PWR / GND / Sig — mỗi lớp tín hiệu kề một mặt GND, lớp trong làm stripline cho bus nhạy.',
      'Định nghĩa 4 impedance profile trong Layer Stack Manager trước khi route; dùng stack-up chuẩn của nhà gia công.',
      'PMIC riêng cho MPU + DDR theo sequencing của ST; STLINK-V3EC on-board để debug không cần probe ngoài.',
      'Hai connector board-to-board thay cho edge connector: chắc cơ khí hơn, đủ chân cho các nhóm tốc độ cao.'
    ],
    validation:
      'Chưa có board. Kế hoạch bring-up: đo rail theo trình tự PMIC, DDR training, boot từ eMMC, sau đó kiểm tra từng giao tiếp GbE / USB / MIPI trên carrier.',
    outcome: 'Rev1.0 hoàn tất thiết kế, sẵn sàng đặt PCB / PCBA.',
    specs: [
      ['MPU', 'STM32MP257F — 2× Cortex-A35 + Cortex-M33'],
      ['Memory', 'LPDDR4, eMMC 5.1'],
      ['High-speed I/O', '2× GbE, MIPI CSI-2 / DSI, LVDS, HDMI, USB 3.0 / PCIe'],
      ['PCB', '6 lớp, ~1.6 mm, FR-4'],
      ['Impedance', '50 / 55 Ω SE · 90 / 100 Ω diff'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'mp2-top.webp', cap: 'Altium 3D — top' },
      { src: IMG + 'mp2-stackup.svg', cap: 'Stack-up 6 lớp + impedance profile (trích từ file Altium)' },
      { src: IMG + 'mp2-bot.webp', cap: 'Altium 3D — bottom, 2 connector board-to-board' },
      { src: IMG + 'mp2-layout.webp', cap: 'Layout — fan-out MPU và LPDDR4' }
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
      'Driver BLDC / PMSM Ø50 mm, 10–51 V, 30 A peak: thay DRV8323 + 6 MOSFET Si của moteus-c1 bằng 3 half-bridge GaN, đo dòng pha inline, dead-time tạo bằng mạch RC ngoài.',
    overview:
      'Driver gắn trực tiếp sau stator (khớp robot, bánh xe). Phần điều khiển (MCU, CAN-FD, encoder, AUX) kế thừa moteus-c1; tầng công suất, đo dòng, nguồn gate driver và cơ khí thiết kế lại cho GaN và dạng board tròn.',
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
      'GaN chuyển mạch rất nhanh → ringing / EMI dễ ghép vào encoder từ AS5047P đặt ngay tâm board.',
      'LMG2100 không có interlock: an toàn shoot-through phụ thuộc hoàn toàn vào mạch dead-time ngoài.',
      'Đo dòng pha chính xác dưới di/dt cao trên board Ø50 mm 4 lớp.'
    ],
    decisions: [
      'Single-PWM mỗi pha, INH / INL tạo bằng RC 150 Ω / 100 pF + Schmitt (LVC3G14 / LVC2G14): INH trễ cạnh lên, INL trễ cạnh xuống → hai khóa không bao giờ cùng ON.',
      'Hai lựa chọn GaN trên cùng footprint (LMG2100R044 / DRV7163A có interlock), chọn bằng BOM, chung firmware.',
      'INA241A1 inline thay CSA low-side để đo dòng pha thật; shunt 2 mΩ 2512 cho dải ±82 A.',
      'Nguồn gate driver cắt bằng load switch theo MOTOR_ENABLE; NTC sát tầng GaN và ngõ vào NTC motor.'
    ],
    validation:
      'Chưa có board. Kế hoạch bring-up: đo dead-time thực tế trên oscilloscope, switching node và ringing, nhiệt tầng GaN khi tải, nhiễu encoder khi quay; port firmware moteus-c1 sang tầng công suất mới.',
    outcome: 'Rev1.0 hoàn tất thiết kế: schematic, layout 4 lớp, Gerber, spec và hướng dẫn bring-up — chưa đặt PCB.',
    specs: [
      ['Inputs', '10–51 VDC (TVS 48 V, GaN 100 V)'],
      ['Phase current', '≤ 30 A peak, 10–20 A rms tùy tản nhiệt'],
      ['Power stage', '3 half-bridge GaN'],
      ['MCU', 'STM32G474, 170 MHz'],
      ['Sense', '3× INA241A1, VBUS, NTC; encoder AS5047P 14-bit'],
      ['Bus', 'CAN-FD 5 Mbps'],
      ['PCB', 'Ø50 mm, 4 lớp, 1.6 mm, KiCad']
    ],
    images: [
      { src: IMG + 'bldc-top.webp', cap: 'KiCad 3D — top: GaN U13–U15, shunt, mạch dead-time' },
      { src: IMG + 'bldc-bot.webp', cap: 'KiCad 3D — bottom: MCU, encoder tâm board, INA241' },
      { src: IMG + 'bldc-housing.webp', cap: 'CAD — board trong vỏ motor' },
      { src: IMG + 'bldc-wheel.webp', cap: 'CAD — cụm motor + bánh xe' }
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
    card: 'Card cắm PC mang module FPGA Artix-7: PCIe ×4, USB 3.0 FIFO, ADC 8 kênh đồng thời, DAC 4 kênh 16-bit, encoder vi sai, I/O cách ly. PCIe và USB đã chạy trên board thật.',
    overview:
      'Card thu thập dữ liệu và điều khiển chuyển động cho PC công nghiệp. Module FPGA Artix-7 thương mại gắn lên card qua connector board-to-board; card cung cấp giao tiếp host, khối analog chính xác và I/O cho motor / encoder. Đây cũng là board tham chiếu cho SoM FPGA tự thiết kế.',
    credit: 'Schematic, layout, bring-up phần cứng.',
    decisions: [
      'Đường chính tới host qua PCIe ×4 (transceiver của Artix-7); USB 3.0 qua FT601Q (FIFO 32-bit) cho truyền dữ liệu phụ và debug.',
      'ADC AD7606C (8 kênh lấy mẫu đồng thời) và DAC DAC81404 (4 kênh 16-bit) dùng chung reference MCP1525; đệm ra bằng NCV20072.',
      'Encoder và tín hiệu điều khiển motor qua bộ thu / phát vi sai AM26LV31 / AM26LV32; ngõ vào / ra cách ly bằng ISO7740.',
      'CAN (SN65HVD230) và RS-485 (ADM3065E) có bảo vệ NUP2105 / SM712; STM32H743 + PSRAM APS6404 cho cấu hình và giám sát (có trên thiết kế, chưa test).',
      'Tách plane và lọc nguồn riêng cho khối analog; điểm nối GND hình sao đặt có chủ đích.'
    ],
    validation:
      'Host nhận card qua PCIe và truyền dữ liệu qua USB 3.0 FIFO. Khối STM32H743 chưa test. Chưa đo throughput, eye diagram hay noise floor ADC — số liệu trong bảng là băng thông lý thuyết của chuẩn.',
    specs: [
      ['FPGA', 'Module Artix-7 thương mại (XC7A35T)'],
      ['Host', 'PCIe Gen2 ×4 — lý thuyết ~2 GB/s mỗi chiều'],
      ['USB', 'USB 3.0 qua FT601Q — lý thuyết 5 Gbps'],
      ['Analog', 'AD7606C 8 kênh, DAC81404 4 kênh 16-bit'],
      ['Motion I/O', 'Encoder vi sai AM26LV31 / 32, I/O cách ly ISO7740'],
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
    card: 'SoM Artix-7 + DDR3 32-bit + QSPI, thiết kế để thay module FPGA thương mại trên card PCIe. PCB 6 lớp, 50 Ω / 100 Ω.',
    overview:
      'Module FPGA tự thiết kế thay cho module Artix-7 mua sẵn — chủ động nguồn cung, chi phí và pinout. Tham chiếu module đang chạy trên card PCIe.',
    credit: 'Schematic, power tree, stack-up, layout.',
    decisions: [
      'Stack-up 6 lớp Sig / GND / Sig / GND / PWR / Sig: lớp tín hiệu trong (DDR3) nằm giữa hai mặt GND.',
      'Impedance 50 Ω SE / 100 Ω diff khai báo trước khi route; ưu tiên DDR3 và transceiver trước GPIO.',
      'Footprint dùng chung XC7A35T / 100T / 200T; flash QSPI để boot đặt trên SoM.'
    ],
    validation: 'Chưa có board. Kế hoạch: đo rail, nạp bitstream qua QSPI, hiệu chỉnh DDR3 (MIG), PCIe link-up trên card PCIe.',
    outcome: 'Hoàn tất thiết kế, chưa đặt PCB.',
    specs: [
      ['FPGA', 'Artix-7 XC7A35T / 100T / 200T'],
      ['Memory', 'DDR3 32-bit, flash QSPI'],
      ['PCB', '6 lớp, ~1.55 mm, 50 Ω SE / 100 Ω diff'],
      ['Tool', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'fpga-som-top.webp', cap: 'Altium 3D — top' },
      { src: IMG + 'fpga-som-stackup.svg', cap: 'Stack-up 6 lớp + impedance profile' },
      { src: IMG + 'fpga-som-layout.webp', cap: 'Layout — fan-out BGA FPGA và DDR3' },
      { src: IMG + 'fpga-som-bot.webp', cap: 'Altium 3D — bottom, connector board-to-board' }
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
    card: 'Gateway DIN-rail: ESP32-S3 + C6 cho mạng mesh, Ethernet, LoRa (RAK3172) hoặc 4G theo cấu hình, AI 24-bit, DI cách ly, relay, RS-485 cách ly, CAN.',
    overview:
      'Gateway cho nhà máy và tòa nhà: S3 chạy ứng dụng chính và Wi-Fi / BLE, C6 xử lý Zigbee / Thread; kết nối lên server qua Ethernet, Wi-Fi, 4G hoặc LoRa tùy cấu hình. Một PCB, nhiều cấu hình chọn bằng BOM.',
    credit: 'Schematic, layout, chuyển thiết kế từ Altium sang KiCad.',
    decisions: [
      'Hai radio tách vai trò: S3 cho ứng dụng + Wi-Fi / BLE, C6 cho mesh.',
      'Module LoRa RAK3172 hoặc 4G chọn theo cấu hình; 5 đầu SMA ra cạnh board.',
      'AI qua ADC 24-bit MCP3564R + đệm TLV4333; DI opto TLP290-4; mở rộng I/O bằng PI4IOE5V6416.',
      'RS-485 cách ly MAX22028 + SM712; CAN SN65HVD230 + NUP2105; I2C vi sai PCA9615 cho cảm biến đặt xa.',
      'Nguồn MAX20077 (buck) + LMR64010 (boost cho nguồn cảm biến), chọn nguồn bằng TPS2117. Khối I/O dùng chung với gateway P4 để dùng lại driver firmware.'
    ],
    specs: [
      ['MCU', 'ESP32-S3 + ESP32-C6'],
      ['Uplink', 'Ethernet, Wi-Fi, BLE, Zigbee / Thread, LoRa (RAK3172) hoặc 4G'],
      ['I/O', 'AI 24-bit (MCP3564R), DI cách ly, relay, RS-485 cách ly, CAN, RS-232'],
      ['Power', 'MAX20077 buck, LMR64010 boost, TPS2117 chọn nguồn'],
      ['PCB', '2 lớp, KiCad (chuyển từ Altium)']
    ],
    images: [
      { src: IMG + 'egw32-s3-iso.webp', cap: 'KiCad 3D' },
      { src: IMG + 'egw32-s3-top.webp', cap: 'KiCad 3D — top: S3, C6, module LoRa / 4G, 5 đầu SMA' },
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
    card: 'Node cảm biến không dây: cùng khối I/O (4 AI, 2 PT100, DI / DO, relay, RS-485), radio LoRaWAN (RAK3172) hoặc Zigbee (MGM240P) chọn theo cấu hình.',
    overview:
      'Đo nhiệt độ, độ ẩm, độ ẩm đất, áp suất… tại nhà kính và nhà máy, gửi về gateway qua LoRaWAN hoặc Zigbee. Một board I/O, đổi radio theo dự án, không phải làm lại PCB.',
    credit: 'Schematic, layout, bring-up.',
    decisions: [
      'Radio LoRaWAN RAK3172 hoặc Zigbee MGM240P trên cùng footprint vùng radio.',
      'Ngõ vào PT100 và 4–20 mA qua op-amp AD8608, reference MCP1525 2.5 V.',
      'RS-485 ADM3065E cho cảm biến số; USB-UART CP2102N để cấu hình.',
      'Nguồn MAX20077 + TPS628438, TPS2117 chọn giữa nguồn ngoài và pin.',
      'Hai lựa chọn hiển thị: LCD 4″ hoặc LED 7 đoạn.'
    ],
    specs: [
      ['Radio', 'LoRaWAN (RAK3172) hoặc Zigbee (MGM240P)'],
      ['Inputs', '4 AI, 2 PT100, 2 DI'],
      ['Outputs', '2 DO, 2 relay'],
      ['Bus', 'RS-485, USB-UART'],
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
    card: 'Cùng khối I/O với node không dây, thêm Ethernet 10/100 (LAN8742 RMII) cho nơi cần mạng có dây, Wi-Fi làm đường dự phòng; có bản gắn màn hình.',
    overview:
      'Một số nơi lắp đặt (tủ rack, nhà máy) yêu cầu mạng có dây. Board giữ khối I/O của node không dây để dùng lại firmware và vỏ, bổ sung Ethernet.',
    credit: 'Schematic, layout, bring-up.',
    decisions: [
      'ESP32-WROVER-E + PHY LAN8742 qua RMII; Wi-Fi giữ làm đường dự phòng.',
      'Khối I/O và nguồn kế thừa node không dây; thêm connector màn hình.'
    ],
    specs: [
      ['MCU', 'ESP32-WROVER-E'],
      ['Network', 'Ethernet 10/100 (LAN8742 RMII) + Wi-Fi 802.11 b/g/n'],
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
    card: 'Node Wi-Fi + BLE 5, nguồn 5–30 VDC hoặc pin 2000 mAh; nhiều biến thể cảm biến (4–20 mA, PT100, RS-485, I2C, nhiệt ẩm, siêu âm) trên cùng nền board.',
    overview:
      'Dòng node nhỏ gọn cho điểm đo cần lắp nhanh, không đi dây mạng: dữ liệu gửi qua Wi-Fi, BLE cho kết nối gần, pin cho nơi không có nguồn ổn định. 4 revision (Gen1 → Rev1.3); board hình chữ thập khớp vỏ có tai bắt vít.',
    credit: 'Schematic, layout các revision và biến thể, bring-up.',
    decisions: [
      'Gen1 dùng ESP32-C3 / S2 + sạc pin MCP73871; từ Rev1.1 chuyển sang ESP32-S3 hoặc C6 chọn theo cấu hình.',
      'Mỗi loại cảm biến là một biến thể của cùng board: 4–20 mA (có bản opto HCPL0534), PT100, RS-485, I2C, nhiệt ẩm, siêu âm.',
      'Op-amp NCV20072 cho ngõ vào analog; RS-485 MAX485.',
      'Nguồn MAX20077 + TPS628438, boost LMR64010 cấp nguồn cảm biến, TPS2117 chọn giữa nguồn ngoài và pin.'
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
    card: 'Cảm biến chuyển động không dây cho giám sát máy: rung băng rộng IIS3DWB (đến 6 kHz), IMU BMI088, từ kế IIS2MDC ±50 gauss; ESP32-C6, pin dự phòng.',
    overview:
      'Gắn lên máy móc hoặc thiết bị di động để theo dõi rung, nghiêng và hướng; dữ liệu gửi qua Wi-Fi / BLE. Nguồn 5 V kèm pin dự phòng.',
    credit: 'Schematic, layout, bring-up.',
    decisions: [
      'Ba cảm biến tách chức năng: IIS3DWB cho rung băng rộng, BMI088 (gia tốc + gyro) cho tư thế, IIS2MDC cho hướng.',
      'Mỗi cảm biến một chân chọn SPI riêng để đọc đồng thời tốc độ cao.',
      'Sạc pin MCP73871, buck-boost TPS63900 công suất thấp, TPS2117 chọn nguồn.'
    ],
    specs: [
      ['MCU', 'ESP32-C6 — Wi-Fi 6, BLE 5'],
      ['Sensors', 'IIS3DWB (rung 0–6 kHz), BMI088, IIS2MDC (±50 gauss)'],
      ['Power', '5 VDC + pin, MCP73871, TPS63900']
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
    card: 'Gateway gắn tủ điện: ESP32-C5 Wi-Fi 2.4 / 5 GHz, Ethernet W5500, RS-485 cách ly 2.5 kV, DI opto, AI 4–20 mA — đưa thiết bị Modbus RTU lên MQTT / HTTP.',
    overview:
      'Cầu nối giữa thiết bị Modbus RTU trong tủ điện và hệ thống cloud. Rev1.0 dùng ESP32-C5; spec v3 (đang soạn) nâng lên 4 AI, bổ sung phân tích FMEA và lớp bảo vệ cho từng ngõ vào.',
    credit: 'Spec, schematic, layout, phân tích FMEA.',
    decisions: [
      'RS-485 cách ly MAX22028 (2.5 kVrms) + nguồn cách ly B0505LS, bảo vệ SM712 + 510 Ω — tránh vòng đất giữa các tủ.',
      'Ethernet qua W5500 (SPI) để giải phóng chân RMII; Wi-Fi làm đường dự phòng.',
      'DI opto TLP281-4; AI 4–20 mA đo qua shunt 0.1 % và op-amp đệm.',
      'Spec v3: bảo vệ 2 lớp cho AI (TVS + PTC, rồi 10 kΩ + Zener 3.3 V trước op-amp), 3 lớp cho DI (TVS, diode ngược, Zener); CAN để footprint DNP, chỉ lắp khi có yêu cầu.',
      'Quyết định không dùng GDT trên board cho RS-485 trong nhà: cách ly 2.5 kV + TVS đủ mức IEC 61000-4-5 cấp 2; cáp ra ngoài trời > 100 m lắp GDT tại tủ.'
    ],
    specs: [
      ['MCU', 'ESP32-C5 — Wi-Fi 2.4 / 5 GHz'],
      ['Wired', 'Ethernet 10/100 (W5500), RS-485 cách ly (MAX22028)'],
      ['I/O', '4 DI opto, 2 AI 4–20 mA (spec v3: 4 AI, chọn 4–20 mA / 0–10 V)'],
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
    card: 'Board điều khiển panel LVDS 10.4″ bằng Altera Cyclone IV EP4CE115 (BGA 484): tự tạo timing và đồ họa, không phụ thuộc SoC có sẵn bộ hiển thị.',
    overview:
      'HMI cần xuất hình ra panel LVDS công nghiệp với timing tùy biến. FPGA tạo đường xử lý hiển thị riêng, giao tiếp với MCU / host qua header mở rộng.',
    credit: 'Schematic, layout, bring-up.',
    decisions: [
      'Cyclone IV EP4CE115 gói FBGA-484, fan-out trên PCB nhiều lớp.',
      'Khối nguồn nhiều rail cho FPGA; LED báo INIT_DONE, nút RECONFIG / USER_RESET.',
      'JTAG và chế độ cấu hình chọn bằng jumper để debug nhanh.'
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
    card: '90–265 VAC → 12 V / 5 A cách ly, InnoSwitch3-EP + chỉnh lưu đồng bộ, 65 kHz, bảo vệ OCP / OVP / OTP / SCP. Có kết quả đo trên e-load và camera nhiệt.',
    overview:
      'Nguồn cho dải LED công suất cao: ngõ vào AC toàn dải, cách ly, chỉnh lưu đồng bộ phía thứ cấp để giảm nhiệt ở 5 A. Thiết kế tham chiếu DER-537 của Power Integrations.',
    credit: 'Schematic, layout, đo kiểm.',
    decisions: [
      'InnoSwitch3-EP: điều khiển phía thứ cấp qua FluxLink, không cần opto.',
      'Chỉnh lưu đồng bộ thay diode Schottky để giảm tổn hao ở 5 A.',
      'Lọc EMI ngõ vào bằng cuộn common-mode + tụ X.'
    ],
    validation:
      'Đo trên e-load ở các mức 3 A → 6 A. Thử quá tải có chủ đích: 12.26 V · 5.80 A · 71.1 W (~118 % công suất định mức); camera nhiệt 46.9 °C tại điểm đo khi chạy tải.',
    specs: [
      ['Inputs', '90–265 VAC'],
      ['Outputs', '12 V / 5 A, 60 W, cách ly'],
      ['Controller', 'InnoSwitch3-EP + chỉnh lưu đồng bộ, 65 kHz'],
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
    card: 'Loadbox test phần cứng Climate Control Unit (CCU): giả lập cảm biến nhiệt NTC, actuator servo có phản hồi vị trí, blower, cảm biến chất lượng không khí; điều khiển qua Ethernet. Dùng chung cho nhiều dòng xe.',
    overview:
      'Test CCU ngoài xe: loadbox thay actuator, quạt và cảm biến thật bằng tải giả lập điều khiển được từ PC, chọn tải thật / tải giả lập theo từng kênh, đưa tín hiệu ra cổng đo. Bàn giao 08/2024 kèm bộ cáp chính và cáp DAQ cho các dòng xe.',
    credit: 'Phần cứng loadbox theo yêu cầu kỹ thuật của khách hàng; tài liệu API.',
    challenges: [
      'Giả lập cảm biến nhiệt NTC theo bảng R-T: cảm biến dàn bay hơi −40 ~ 85 °C, cảm biến ống gió −30 ~ 100 °C, mỗi dòng xe một đường đặc tính.',
      'Actuator servo (nhiệt độ trái / phải, chế độ, lấy gió): loadbox đọc điện áp điều khiển motor CW / CCW và tự cập nhật điện áp phản hồi vị trí như motor thật.',
      'Một loadbox cho nhiều biến thể CCU với pin map khác nhau.',
      'Thời hạn 60 ngày từ đơn hàng đến bàn giao, gồm cả thiết kế, sản xuất và kiểm tra.'
    ],
    decisions: [
      'Cảm biến NTC và phản hồi vị trí servo giả lập bằng digipot (digipot), giá trị đặt theo điện trở hoặc theo bảng tra.',
      'Bộ phát PWM chỉnh được tần số và duty cho cảm biến chất lượng không khí; nguồn chỉnh 0–12 V bước 0.01 V có đọc ngược cho ionizer; 0–5 V cho cảm biến ánh sáng.',
      'Relay chọn tải thật / tải giả lập theo từng kênh; switch biến thể chọn pin map theo dòng xe.',
      'Nguồn loadbox 220 VAC tách khỏi nguồn DUT; điều khiển qua Ethernet TCP, giao thức nhị phân Type / CMD / Length / Data / checksum, đọc điện áp I/O và đặt PWM / digipot qua lệnh.',
      'Mặt trước có LED trạng thái từng tải; cổng DAQ OUT và CAN / LIN IN nối thẳng với hệ đo của khách hàng.'
    ],
    outcome: 'Bàn giao 08/2024: loadbox, cáp chính cho 3 nhóm dòng xe, cáp DAQ.',
    specs: [
      ['DUT', 'Climate Control Unit'],
      ['Simulation', 'NTC −40 ~ 85 °C, servo có phản hồi vị trí, PWM, 0–12 V / 0–5 V'],
      ['Điều khiển', 'Ethernet TCP, giao thức nhị phân, API v1.4'],
      ['Interfaces', 'DAQ, CAN / LIN'],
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
    overview:
      'Gateway ECU nối nhiều mạng trên xe; test cần truy cập từng bus và từng chân nguồn / cảm biến. Loadbox đưa toàn bộ ra mặt panel, chia vùng theo chức năng, jack màu theo loại tín hiệu.',
    credit: 'Schematic, layout, harness, theo yêu cầu kỹ thuật của khách hàng.',
    decisions: [
      'Mỗi bus CAN có điểm kết cuối tách đôi 2 × 60.4 Ω + 4.7 nF, FlexRay 2 × 47 Ω; dây bus đi xoắn đôi từ connector tới jack.',
      'Cảm biến chiều cao trước / sau giả lập bằng biến trở; công tắc ACC / IGN, ngõ vào số, LED báo ngõ ra high-side.',
      'Bố trí 3 vùng theo yêu cầu: linh kiện tải mô phỏng + connector DUT; khối thao tác (biến trở, công tắc, LED); connector chuẩn cho nguồn và tải thật.',
      'Lớp dưới PCB là GND liền, mở phủ xanh viền 2 cm để bắt vít nối mass vỏ; nguồn 12 V có chống ngược cực và ngắn mạch.'
    ],
    outcome: '9 bộ loadbox kèm cáp chính 1 m và cáp giao tiếp, đã bàn giao.',
    specs: [
      ['DUT', 'Gateway ECU'],
      ['Bus', '6× CAN / CAN-FD, 2× LIN, FlexRay'],
      ['Access', 'Jack 4 mm, BNC 50 Ω, DB9, DB25'],
      ['Power', '12 V, tối đa 2 A, chống ngược cực / ngắn mạch'],
      ['Quantity', '9 bộ']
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
    card: 'Đọc xung cảm biến tốc độ bánh xe, tính tốc độ và quãng đường, phát bản tin CAN 500 kbps cho ứng dụng taximeter trên MHU. Sai số quãng đường < 0.53 % khi test.',
    overview:
      'Ứng dụng taximeter trên MHU cần tốc độ và quãng đường dạng bản tin CAN thay vì xung thô từ cảm biến. Hộp đọc 4 kênh xung, tính tốc độ theo bán kính bánh và số xung mỗi vòng, cộng dồn quãng đường mỗi 10 ms và gửi lên CAN.',
    credit: 'Phần cứng, test, tài liệu hướng dẫn sử dụng và harness.',
    decisions: [
      '4 ngõ vào xung 1.5 Hz – 2 kHz; kiểm tra độ rộng xung và duty để loại xung lỗi, bộ đếm lỗi đưa vào công thức quãng đường.',
      'Hệ số hiệu chỉnh Kv chỉnh bằng biến trở trên hộp, lưu khi tắt chế độ hiệu chỉnh; quãng đường lưu qua các lần mất nguồn.',
      'Bản tin CAN 0x20C, chu kỳ 100 ms, có Alive Counter và CRC-8; 2 cổng DB9 CAN, jumper bật điện trở kết cuối.',
      'USB virtual COM (CY7C65213) cho shell cấu hình và nạp firmware không cần mở hộp.'
    ],
    validation:
      'Test report: bộ đếm lỗi khi duty ngoài ngưỡng, hiệu chỉnh bằng biến trở, bus CAN, và quãng đường với máy phát xung NI USB-6221 ở 6 trường hợp 225 Hz – 1.7 kHz, thời gian 60 s – 87 phút: sai số 0.01 – 0.52 %.',
    outcome: 'Đã bàn giao; firmware cập nhật đến v1.0.8 (05/2024) theo công thức tốc độ mới của khách hàng.',
    specs: [
      ['Inputs', '4 kênh xung 1.5 Hz – 2 kHz, duty 47–53 %, độ rộng ≥ 130 µs'],
      ['Outputs', 'CAN 500 kbps, ID 0x20C, chu kỳ 100 ms, CRC-8'],
      ['Power', '9–16 VDC, < 600 mA'],
      ['PC', 'USB virtual COM (CY7C65213)'],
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
    card: 'Loadbox test phần cứng Multimedia Head Unit (MHU): 10 kênh loa tải 4 Ω / 30 W có đo áp và dòng, giả lập IGN / ACC / SOS, núm xoay, cảm biến nhiên liệu và nhiệt độ; điều khiển từ PC qua USB, test script bằng Python.',
    overview:
      'Test MHU trên bàn khi chưa có xe hoặc harness đầy đủ: loadbox thay loa, công tắc, núm xoay và cảm biến bằng tải giả lập điều khiển được, đo điện áp và dòng từng ngõ ra, chuyển qua lại giữa tín hiệu giả lập và thiết bị thật. 2 phiên bản phần cứng (V4, V5 tách board CPU và board chính), 2021.',
    credit: 'Thiết kế phần cứng, quản lý sản xuất và BOM; phần cơ khí hộp nhôm do bộ phận khác thực hiện.',
    challenges: [
      'Ngõ ra loa của MHU cần tải thật 4 Ω công suất lớn, đồng thời đo được áp và dòng từng kênh để kiểm tra bộ khuếch đại.',
      'Nguồn VBAT cấp cho MHU tới 30 A: cần đóng / cắt có bảo vệ và đo dòng tiêu thụ.',
      'Giả lập nhiều loại tín hiệu xe: công tắc IGN / ACC / SOS, núm xoay (nhấn + xoay), cảm biến nhiên liệu 2 kênh, nhiệt độ môi trường, nhiệt độ nước làm mát, tín hiệu cụm đồng hồ.',
      'Chuyển giữa tín hiệu giả lập và thiết bị thật (núm xoay, micro, công tắc) mà không đổi dây.'
    ],
    decisions: [
      'STM32G484 (Cortex-M4) điều khiển toàn bộ; giao tiếp PC qua USB-UART CY7C65213, hub USB 4 cổng TUSB2046 + công tắc nguồn TPS2042 đưa cổng USB của MHU ra ngoài.',
      '10 kênh loa: điện trở tải 4 Ω / 30 W, đo dòng từng kênh bằng INA186, đo áp qua mạch đệm chia áp; giám sát nhiệt tải.',
      'VBAT qua smart high-side switch BTS500151 (33 A), đo áp và dòng bằng INA226 với shunt 2 mΩ / 3 W.',
      'Cảm biến điện trở (nhiên liệu, nhiệt độ, núm xoay) giả lập bằng digipot AD5254 (4 kênh 100 kΩ) và AD5252 (2 kênh 1 kΩ), 256 mức, qua I2C.',
      'Khối relay (ULN2003) chọn giữa tín hiệu giả lập và thiết bị thật; connector D-sub 25 chân và 62 chân mật độ cao tới harness MHU; CAN qua DB9.',
      'Phần mềm PC "Loadbox Control" có script editor Python (IronPython): API cho IGN / ACC / SOS / KNOB / Speaker, callback khi trạng thái thay đổi.'
    ],
    validation:
      'Bộ test script theo khối: nguồn, I/O, loa, I/O + loa, chạy toàn bộ — đảo trạng thái IGN / ACC / SOS / núm xoay, đọc lại xác nhận, đo áp và dòng 10 kênh loa; lỗi phần cứng báo qua callback.',
    outcome: 'Đã bàn giao theo lô (ảnh lô hộp trước khi giao).',
    specs: [
      ['DUT', 'Multimedia Head Unit'],
      ['MCU', 'STM32G484 (Cortex-M4)'],
      ['Speaker load', '10 kênh 4 Ω / 30 W, đo dòng INA186, đo áp'],
      ['DUT power', 'VBAT qua BTS500151 (33 A), đo INA226'],
      ['Simulation', 'IGN / ACC / SOS, núm xoay, nhiên liệu 2 kênh, nhiệt độ môi trường, nước làm mát — AD5254 / AD5252'],
      ['Interfaces', 'USB (CY7C65213 + hub TUSB2046), CAN, D-sub 25 / 62 chân'],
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
