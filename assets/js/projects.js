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
      { src: IMG + 'p4-run.webp', cap: 'Gateway chạy giao diện SmartHome "MT Home" (LVGL 1024 × 600), kết nối Home Assistant' },
      { src: IMG + 'p4-iso.webp', cap: '3D render' },
      { src: IMG + 'p4-top.webp', cap: '3D render — top: module ESP32-P4' },
      { src: IMG + 'p4-bot.webp', cap: '3D render — bottom: connector MIPI-DSI' },
      { src: IMG + 'p4-enclosure.webp', cap: '3D render — hộp treo tường tách chi tiết: đế, nắp lưng, PCB, nắp màn hình' }
    ]
  },
  {
    id: 'hw-verifier',
    title: 'IoT HW Verifier',
    category: 'software',
    status: 'Dùng nội bộ',
    tags: ['PC App', 'Firmware', 'Test Tool'],
    thumb: IMG + 'th-verifier.webp',
    stack: ['Python', 'PyQt6', 'C', 'ESP-IDF', 'STM32 HAL'],
    points: [
      'Một phần mềm cho nhiều board, khai báo bằng YAML',
      'Test GPIO, ADC, RS-485, Ethernet, Wi-Fi, BLE, Zigbee, 4G',
      'Firmware verify trên ESP32-S3, C5, C6, P4 và STM32U575'
    ],
    card: 'Bộ công cụ kiểm tra phần cứng IoT: phần mềm PC viết bằng Python / PyQt6 và firmware verify viết bằng C trên board, test GPIO, ADC, RS-485, Ethernet, Wi-Fi, BLE, Zigbee, LoRa, 4G.',
    overview: 'Công cụ kiểm tra phần cứng ngay trên board sản phẩm, không cần jig chuyên dụng: PC gửi lệnh qua cổng COM, firmware verify trên board thực hiện và trả kết quả. RS-485 được kiểm tra chéo bằng module USB-RS485 phổ thông. Dùng khi bring-up board mới và kiểm tra board sau lắp ráp, cho các gateway ESP32-P4, ESP32-S3, gateway Modbus ESP32-C5, gateway STM32U575 và các node cảm biến ESP32-C6.',
    credit: 'Phần mềm PC, giao thức, firmware verify trên từng board.',
    challenges: [
      '<strong>Một phần mềm cho nhiều board:</strong> mỗi board khai báo bằng một file YAML gồm danh sách chân, số kênh, kết nối và bài test. Giao diện tự tạo theo file này, board mới dùng các chức năng sẵn có thì chỉ cần thêm file cấu hình.',
      '<strong>Test RS-485 hai chiều:</strong> PC làm Modbus master qua USB-RS485, đồng thời đọc trạng thái slave qua cổng COM của board để đối chiếu dữ liệu hai đầu.'
    ],
    firmware: [
      '<strong>ESP32:</strong> C trên ESP-IDF và FreeRTOS cho ESP32-S3, C5, C6 và P4.',
      '<strong>STM32:</strong> C trên STM32 HAL cho STM32U575, chạy vòng lặp hợp tác không chặn, gồm GPIO, UART, USB CDC, modem 4G và module LoRa qua lệnh AT.',
      '<strong>Giao thức:</strong> mỗi bản tin là một dòng JSON. Board báo tên và phiên bản firmware khi kết nối, trả trạng thái và kết quả của từng lệnh.',
      '<strong>Xử lý lệnh (ESP32):</strong> task nhận và task thực thi tách riêng qua queue, lệnh dài như quét Wi-Fi không chặn đường truyền.'
    ],
    validationTitle: 'Bài test',
    validation: [
      'GPIO: đọc DI, điều khiển DO và relay, đọc lại trạng thái, PWM, đếm xung.',
      'ADC: đọc từng kênh, vẽ đồ thị theo thời gian, hiệu chuẩn; uGW và eNode32 lưu hệ số vào board.',
      'RS-485: ghi FC06 và FC16 rồi đọc lại bằng FC03, đọc FC04.',
      'Kết nối: Ethernet link và DHCP, Wi-Fi scan và kết nối, MQTT, 4G, LoRa (STM32U575), Zigbee, BLE và Thread (ESP32-C6).'
    ],
    outcome: [
      'Dùng để bring-up và kiểm tra các board ESP32-P4, ESP32-S3, ESP32-C5, ESP32-C6 và STM32U575.',
      'Cấu hình Wi-Fi, MQTT và hiệu chuẩn analog trên cùng một giao diện.'
    ],
    specs: [
      ['PC', 'Python, PyQt6, pyserial'],
      ['Firmware', 'C, ESP-IDF, FreeRTOS, STM32 HAL'],
      ['MCU', 'ESP32-S3, C5, C6, P4, STM32U575'],
      ['Giao tiếp', 'COM 115200, JSON Lines'],
      ['Cấu hình board', 'YAML, có kế thừa'],
      ['Modbus', 'RTU; PC làm master, board làm slave']
    ],
    images: [
      { src: IMG + 'verifier-connect.webp', cap: 'Ethernet, Wi-Fi, 4G và MQTT (dữ liệu mô phỏng)' },
      { src: IMG + 'verifier-dio.webp', cap: 'Digital Input và Output / Relay (dữ liệu mô phỏng)' },
      { src: IMG + 'verifier-ai.webp', cap: 'Analog Input 4–20 mA, đồ thị theo thời gian (dữ liệu mô phỏng)' },
      { src: IMG + 'verifier-rs485.webp', cap: 'RS-485 Modbus, test hai chiều (dữ liệu mô phỏng)' },
      { src: IMG + 'verifier-zigbee.webp', cap: 'Zigbee coordinator trên ESP32-C6 (dữ liệu mô phỏng)' }
    ]
  },
  {
    id: 'cable-test',
    title: 'Cable Harness Tester',
    category: 'software',
    status: 'Dùng nội bộ',
    tags: ['PC App', 'Test Tool'],
    thumb: IMG + 'ct-map-fail.webp',
    stack: ['Python', 'PyQt6', 'FT232H', 'MCP23017', 'CAN-FD', 'LIN'],
    points: [
      'Quét thông mạch tối đa 128 chân qua FT232H + 8× MCP23017',
      'Chỉ ra sai vị trí, chập net, kết nối thừa trên sơ đồ harness',
      'Test CAN, CAN-FD, LIN hai chiều với board DUT'
    ],
    card: 'Phần mềm PC kiểm tra bộ dây: quét thông mạch, so với netlist và chỉ ra chân lỗi trên sơ đồ; kiểm tra CAN, CAN-FD, LIN tới board DUT.',
    overview: 'Bench kiểm tra bộ dây trước khi lắp: PC điều khiển ma trận tối đa 128 chân qua một cổng USB, kéo LOW lần lượt từng chân có trong file mapping để tìm kết nối, so với netlist của harness và báo PASS / FAIL theo từng net. Cùng giao diện kiểm tra đường CAN, CAN-FD và LIN tới board DUT gắn ở đầu dây.',
    credit: 'Phần mềm PC, firmware DUT ESP32 / Nano, quy trình test.',
    challenges: [
      '<strong>An toàn cho fixture:</strong> chân quét chỉ kéo LOW, mức HIGH là thả về input có pull-up. Khi chập GND, dòng mỗi chân khoảng 33 µA thay vì tới 25 mA nếu drive HIGH.',
      '<strong>Chặn kết quả sai:</strong> trước khi quét đọc trạng thái nghỉ, quá 75% chân ở mức LOW thì dừng vì bench đang chập hoặc cáp sai. Run Auto chỉ chạy với phần cứng thật, không chạy ở chế độ mô phỏng.',
      '<strong>Self Test khi tháo cáp:</strong> 4 bước gồm dò I2C, kiểm tra pull-up lúc nghỉ, ghi LOW rồi đọc lại, quét cách ly phải ra 0 kết nối.'
    ],
    firmwareTitle: 'Tính năng',
    firmware: [
      '<strong>Quét thông mạch:</strong> lần lượt kéo LOW từng chân, các chân còn lại là input pull-up; các cặp nối được gom thành net bằng Union-Find. Generate Auto sinh file mapping từ một bộ dây mẫu, Run Auto quét đúng các chân trong file và so với netlist.',
      '<strong>Dữ liệu harness:</strong> thư viện chân ECU (connector, chân, màu dây, tên net) → IO mapping với fixture → file CSV harness; có DRC cho mapping và hoàn tác.',
      '<strong>Harness Map:</strong> sơ đồ connector và dây, net lỗi tô đỏ, danh sách lỗi và log theo thời gian thực.',
      '<strong>CAN / CAN-FD:</strong> MCP2518FD qua SPI của FT232H hoặc CANable. Run Auto gửi và nhận hai chiều với DUT, chỉ PASS khi đủ 100% frame đúng.',
      '<strong>LIN:</strong> bench làm slave tự trả lời, DUT ESP32 làm master qua TLE7259, 19200 baud, kiểm tra cả hai chiều.'
    ],
    validationTitle: 'Kiểm thử phần mềm',
    validation: [
      'Unittest cho logic quét, mapping, CAN, LIN và giao diện Qt chạy headless.',
      'Script audit logic phần cứng chạy lại sau mỗi thay đổi về quét hoặc self-test; git hook chạy test trước khi commit.'
    ],
    specs: [
      ['PC', 'Python, PyQt6, PyQt6-WebEngine'],
      ['Phần cứng', 'FT232H USB → I2C / SPI / UART, 8× MCP23017'],
      ['Số chân', 'Tối đa 128'],
      ['Bus', 'CAN, CAN-FD (MCP2518FD, CANable), LIN (TLE7259)'],
      ['DUT', 'ESP32 (ESP-IDF) hoặc Arduino Nano + MCP2515'],
      ['Dữ liệu', 'CSV harness, thư viện chân ECU, project JSON']
    ],
    images: [
      { src: IMG + 'ct-map-fail.webp', cap: 'Harness Map, net lỗi' },
      { src: IMG + 'ct-map-pass.webp', cap: 'Harness Map, PASS' },
      { src: IMG + 'ct-map-log.webp', cap: 'Log và danh sách lỗi' },
      { src: IMG + 'ct-csv.webp', cap: 'File mapping harness' },
      { src: IMG + 'ct-io-mapping.webp', cap: 'IO mapping với fixture' },
      { src: IMG + 'ct-pin-lib.webp', cap: 'Thư viện chân ECU' },
      { src: IMG + 'ct-manual.webp', cap: 'Test thủ công MCP23017' },
      { src: IMG + 'ct-canfd.webp', cap: 'CAN-FD' },
      { src: IMG + 'ct-lin.webp', cap: 'LIN' }
    ]
  },
  {
    id: 'work-manager',
    title: 'Work Manager',
    category: 'software',
    status: 'Dùng nội bộ',
    tags: ['Web App', 'Internal Tool'],
    thumb: IMG + 'wm-bom.webp',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'SQLite', 'Tailwind'],
    points: [
      'Import BOM từ KiCad, gắn BOM vào dự án',
      'Cần mua = cần SX − tồn − hàng đang về',
      'Đơn mua: tạo từ kho, chốt, nhận hàng, xuất PDF'
    ],
    card: 'Web nội bộ quản lý BOM, tồn kho, đơn mua và thiết kế harness cho các dự án phần cứng; tính linh kiện cần mua theo số bộ sản xuất.',
    overview: 'Công cụ chạy local cho nhóm phần cứng: gom BOM của các board, theo dõi tồn kho, tính số linh kiện cần mua theo số bộ dự kiến sản xuất và quản lý đơn mua đến khi nhận hàng. Phần harness quản lý thư viện connector, mapping dây, cut list và sinh BOM cho bộ dây.',
    credit: 'Thiết kế dữ liệu, giao diện, API, công cụ import và đồng bộ.',
    challenges: [
      '<strong>Dùng trên nhiều máy, không cần server:</strong> SQLite làm dữ liệu local, xuất ra JSON và ảnh dạng file để đồng bộ qua Git; máy mới pull rồi import là đủ dữ liệu. SQLite chạy WAL nên export được khi app đang mở.',
      '<strong>Không đặt trùng:</strong> tạo đơn xong thì xóa số lượng đặt trên kho; hàng của đơn đã chốt và đang về được trừ khỏi số cần mua.',
      '<strong>Số lượng harness:</strong> BOM harness tính theo một bộ dây, không nhân thêm số bộ của dự án để tránh đếm hai lần.'
    ],
    firmwareTitle: 'Tính năng',
    firmware: [
      '<strong>BOM:</strong> import CSV xuất từ KiCad, chuẩn hóa giá trị, bộ lọc ẩn dòng không lắp; một BOM gắn được cho nhiều dự án. Ba loại BOM: trên board, đóng hộp, harness.',
      '<strong>Dự án và nhu cầu:</strong> mỗi dự án có số bộ sản xuất và trạng thái, chỉ dự án đang làm hoặc đang sản xuất được cộng vào nhu cầu. Xác nhận sản xuất xong thì trừ kho theo BOM.',
      '<strong>Kho và mua hàng:</strong> đơn mua tạo từ kho theo dự án, chốt rồi nhận hàng từng phần, tồn kho cộng tự động; xuất PDF có ảnh linh kiện.',
      '<strong>Harness:</strong> thư viện connector với alias, P/N, số chân, ảnh; mapping dây, sơ đồ, cut list, sinh BOM bộ dây và xuất CSV.'
    ],
    specs: [
      ['Frontend', 'Next.js 15 App Router, React 19, Tailwind CSS 4'],
      ['Backend', 'API route Next.js, TypeScript'],
      ['Dữ liệu', 'SQLite (node:sqlite, Node 22), WAL'],
      ['Đồng bộ', 'Export JSON + ảnh, Git'],
      ['Nhập', 'KiCad BOM CSV, sheet harness'],
      ['Xuất', 'PDF đơn mua, CSV harness']
    ],
    images: [
      { src: IMG + 'wm-dashboard.webp', cap: 'Tổng quan' },
      { src: IMG + 'wm-bom.webp', cap: 'BOM' },
      { src: IMG + 'wm-kho.webp', cap: 'Kho và nhu cầu theo dự án' },
      { src: IMG + 'wm-purchase.webp', cap: 'Đơn mua' },
      { src: IMG + 'wm-cnt.webp', cap: 'Thư viện connector' }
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
      { src: IMG + 'logger-pcba.webp', cap: 'PCBA trong vỏ IP67' },
      { src: IMG + 'logger-batch.webp', cap: 'Một lô logger trước khi giao' },
      { src: IMG + 'logger-field1.webp', cap: 'Lắp đặt và cấu hình ngoài hiện trường' },
      { src: IMG + 'logger-field2.webp', cap: 'Lắp tại điểm đo trên tuyến ống' }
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
      { src: IMG + 'bcm-rack.webp', cap: 'Rack card, mỗi card một địa chỉ bus' },
      { src: IMG + 'bcm-engineer.webp', cap: 'Đo kiểm hệ thống trên bench trước khi bàn giao' },
      { src: IMG + 'bcm-lp32.webp', cap: '3D render — card relay 32 kênh, 2 A' },
      { src: IMG + 'bcm-hp18.webp', cap: '3D render — card relay công suất cao 18 kênh, 20 A' },
      { src: IMG + 'bcm-main.webp', cap: '3D render — card main tích hợp giả lập tải, relay và Ethernet' },
      { src: IMG + 'bcm-gen1.webp', cap: '3D render — card main + khối giả lập tải' },
      { src: IMG + 'bcm-layout.webp', cap: 'Layout — card relay ma trận' },
      { src: IMG + 'bcm-card-wired.webp', cap: 'Card main chạy thử với phần mềm điều khiển trên PC' },
      { src: IMG + 'bcm-scope.webp', cap: 'Rack và oscilloscope khi debug' },
      { src: IMG + 'bcm-bench-ai.webp', cap: 'Loadbox nối BCM trên bench test' }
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
    card: 'SoM Embedded Linux STM32MP257F 55 × 40 mm, pinout theo Raspberry Pi CM5: LPDDR4, eMMC, 2 cổng GbE, MIPI CSI / DSI, USB 3.0 hoặc PCIe. PCB 6 lớp, 341 linh kiện.',
    overview: 'SoM chạy Embedded Linux dùng STM32MP257F, tích hợp NPU và GPU, gồm LPDDR4, eMMC, PMIC và 2 PHY Gigabit Ethernet trên PCB 55 × 40 mm. Kích thước và pinout theo Raspberry Pi CM5, lắp lên carrier board qua 2 connector 100 chân. Cổng GbE thứ hai đặt tại vị trí HDMI1 của CM5. Ứng dụng: Edge AI, HMI công nghiệp, gateway.',
    credit: 'Kiến trúc, schematic, layout.',
    challenges: [
      '<strong>Layout mật độ cao trên PCB 6 lớp:</strong> 341 linh kiện hai mặt trên 55 × 40 mm. MPU BGA 424 chân bước 0.5 mm, LPDDR4 BGA 200 chân và eMMC BGA 153 chân fan-out bằng 844 via xuyên lỗ, lỗ khoan nhỏ nhất 0.2 mm, dây nhỏ nhất 3.5 mil.',
      '<strong>LPDDR4 hai kênh 16-bit:</strong> 4 byte lane và DQS đi trọn trên L1, không đổi lớp. CA, CS, CKE và clock đi trên L6, 2 via mỗi đường. Hai nhóm tham chiếu hai lớp GND L2 và L5.',
      '<strong>Trở kháng:</strong> 4 impedance profile 50 Ω và 55 Ω single-ended, 90 Ω và 100 Ω vi sai, dung sai 10%, tính theo stackup trong Altium Layer Stack Manager.',
      '<strong>Matching high-speed:</strong> 8 cặp MIPI CSI / DSI đi trên L3 cùng số via, lệch P / N tối đa 0.29 mm. USB 3.0 và PCIe dùng chung một lane SerDes, chọn bằng jumper hàn.',
      '<strong>Nguồn:</strong> PMIC STPMIC25 cấp riêng VDDCORE, VDDCPU, VDDGPU, VDD2_DDR và các rail I/O, trình tự nguồn do PMIC điều khiển. Tụ decoupling 0201 đặt ngay dưới BGA.'
    ],
    si: {
      intro: 'Stackup 6 lớp: Top / GND / Signal / Power / GND / Bottom. Prepreg 3.91 mil Dk 3.8 giữa L1–L2 và L5–L6, 4.58 mil Dk 4.3 giữa L3–L4, core 21.65 mil.',
      tables: [
        {
          title: 'Trở kháng, tính theo stackup',
          head: ['Nhóm tín hiệu', 'Lớp đi dây, lớp tham chiếu', 'W / S (mil)', 'Z tính', 'Mục tiêu'],
          rows: [
            ['eMMC, RGMII2', 'L1 / L6, GND L2 / L5', '6.65', '50 Ω', '50 Ω ±10%'],
            ['RGMII1, SDMMC1', 'L3, GND L2', '4.33', '55 Ω', '50 Ω ±10%'],
            ['LPDDR4 DQ / CA', 'L1 / L6, GND L2 / L5', '5.42', '55 Ω', '55 Ω ±10%'],
            ['USB 3.0, USB 2.0', 'L1 / L6, GND L2 / L5', '5.47 / 5', '90 Ω', '90 Ω ±10%'],
            ['PCIe, GbE, DQS, DDR CLK', 'L1 / L6, GND L2 / L5', '4.12 / 5', '100 Ω', '100 Ω ±10%'],
            ['MIPI CSI / DSI', 'L3, GND L2', '3.5 / 5', '97 Ω', '100 Ω ±10%']
          ]
        },
        {
          title: 'Matching length LPDDR4',
          head: ['Nhóm', 'Lớp', 'DQ / CA (mm)', 'DQS / CLK P / N (mm)'],
          rows: [
            ['Byte 0, kênh A', 'L1', '28.2–30.3', '29.02 / 28.52'],
            ['Byte 1, kênh A', 'L1', '20.1–23.7', '20.05 / 20.15'],
            ['Byte 0, kênh B', 'L1', '25.7–29.6', '28.63 / 28.92'],
            ['Byte 1, kênh B', 'L1', '23.0–25.7', '23.87 / 23.53'],
            ['CA / CS / CKE, kênh A', 'L6', '20.9–25.7', '22.84 / 22.72'],
            ['CA / CS / CKE, kênh B', 'L6', '19.8–23.8', '19.50 / 19.29']
          ]
        },
        {
          title: 'Matching length cặp vi sai',
          head: ['Cặp', 'Đường đi', 'P / N (mm)', 'Lệch', 'Via'],
          rows: [
            ['USB 3.0 TX', 'MPU → connector', '39.61 / 39.49', '0.12 mm', '3'],
            ['USB 3.0 RX', 'connector → MPU', '35.44 / 35.47', '0.03 mm', '3'],
            ['PCIe TX', 'MPU → tụ AC → connector', '31.03 / 31.84', '0.81 mm', '1'],
            ['PCIe RX', 'connector → MPU', '28.34 / 29.19', '0.85 mm', '1'],
            ['PCIe REFCLK', 'MPU → connector', '26.61 / 26.80', '0.19 mm', '1'],
            ['USB 2.0 DRD', 'MPU ↔ connector', '13.67 / 13.53', '0.14 mm', '1'],
            ['USB 2.0 Host', 'MPU ↔ connector', '10.50 / 10.41', '0.09 mm', '1'],
            ['CSI CK', 'connector → MPU', '39.32 / 39.31', '0.01 mm', '2'],
            ['CSI D0', 'connector → MPU', '39.34 / 39.44', '0.10 mm', '2'],
            ['CSI D1', 'connector → MPU', '40.05 / 39.82', '0.23 mm', '2'],
            ['DSI CLK', 'MPU → connector', '40.15 / 40.25', '0.10 mm', '2'],
            ['DSI D0', 'MPU → connector', '37.66 / 37.84', '0.18 mm', '2'],
            ['DSI D1', 'MPU → connector', '38.83 / 38.88', '0.05 mm', '2'],
            ['DSI D2', 'MPU → connector', '37.63 / 37.92', '0.29 mm', '2'],
            ['DSI D3', 'MPU → connector', '37.87 / 37.67', '0.20 mm', '2'],
            ['GbE1 D0', 'PHY1 ↔ connector', '26.68 / 25.85', '0.83 mm', '1'],
            ['GbE1 D1', 'PHY1 ↔ connector', '20.30 / 20.06', '0.24 mm', '1'],
            ['GbE1 D2', 'PHY1 ↔ connector', '22.76 / 21.93', '0.83 mm', '1'],
            ['GbE1 D3', 'PHY1 ↔ connector', '17.50 / 17.34', '0.16 mm', '1'],
            ['GbE2 D0', 'PHY2 ↔ connector', '20.43 / 20.16', '0.27 mm', '1'],
            ['GbE2 D1', 'PHY2 ↔ connector', '20.98 / 20.25', '0.73 mm', '1'],
            ['GbE2 D2', 'PHY2 ↔ connector', '23.19 / 22.71', '0.48 mm', '1'],
            ['GbE2 D3', 'PHY2 ↔ connector', '22.21 / 21.51', '0.70 mm', '1']
          ]
        },
        {
          title: 'Matching length bus song song',
          head: ['Nhóm', 'Đường đi', 'Data / CTL (mm)', 'Clock (mm)'],
          rows: [
            ['RGMII1 TX', 'MPU → PHY1', '70.1–71.6', '69.39'],
            ['RGMII1 RX', 'PHY1 → MPU', '70.0–73.8', '77.21'],
            ['RGMII2 TX', 'MPU → PHY2', '20.0–24.1', '16.93'],
            ['RGMII2 RX', 'PHY2 → MPU', '18.6–25.7', '21.21'],
            ['eMMC 8-bit', 'MPU ↔ eMMC', '13.2–16.2', '18.58'],
            ['SDMMC1 4-bit', 'MPU ↔ connector', '30.3–34.6', '32.43']
          ]
        }
      ]
    },
    validationTitle: 'Kiểm tra thiết kế',
    validation: [
      '<strong>Pinout:</strong> đối chiếu vị trí GbE, PCIe, USB, CSI, DSI, SD và nguồn trên 2 connector với pinout Raspberry Pi CM5.',
      '<strong>Trở kháng:</strong> tính W / S cho từng profile theo stackup 6 lớp.',
      '<strong>Length:</strong> đo từ pad tới pad cho LPDDR4, RGMII, eMMC, SDMMC và toàn bộ cặp vi sai.',
      '<strong>BOM:</strong> xuất từ Altium theo mã nhà sản xuất cho 341 linh kiện.'
    ],
    outcome: [
      'Layout 6 lớp Rev1.0 hoàn chỉnh, đã xuất Gerber, NC drill, BOM và Pick & Place.',
      'Toàn bộ MPU, RAM, eMMC, PMIC và 2 PHY GbE nằm trong kích thước 55 × 40 mm của CM5.'
    ],
    specs: [
      ['MPU', 'STM32MP257FAK3, 2 nhân Cortex-A35 và 1 nhân Cortex-M33, NPU, GPU'],
      ['RAM', 'LPDDR4 MT53E256M16D1, layout 2 kênh 16-bit'],
      ['eMMC', '4 GB, bus 8-bit'],
      ['Ethernet', '2 cổng GbE, PHY RTL8211F, RGMII'],
      ['Camera', '1 cổng MIPI CSI-2, 2 lane'],
      ['Display', '1 cổng MIPI DSI, 4 lane'],
      ['USB / PCIe', '1 lane USB 3.0 hoặc PCIe, 2 cổng USB 2.0'],
      ['SD', '1 cổng SDMMC 4-bit'],
      ['Nguồn', '5 V vào, PMIC STPMIC25A'],
      ['Debug', 'Connector 8 chân: JTAG / SWD và UART'],
      ['Connector', '2 × 100 chân, Amphenol 10164228-1001A1RLF'],
      ['PCB', '6 lớp, 55 × 40 mm, dày 1.6 mm, 341 linh kiện'],
      ['Tool', 'Altium Designer, KiCad']
    ],
    images: [
      { src: IMG + 'mp2-top.webp', cap: '3D top' },
      { src: IMG + 'mp2-bot.webp', cap: '3D bottom' },
      { src: IMG + 'mp2-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'mp2-l2.webp', cap: 'Layout 2D L2 GND' },
      { src: IMG + 'mp2-l3.webp', cap: 'Layout 2D L3 Signal' },
      { src: IMG + 'mp2-l4.webp', cap: 'Layout 2D L4 Power' },
      { src: IMG + 'mp2-l5.webp', cap: 'Layout 2D L5 GND' },
      { src: IMG + 'mp2-l6.webp', cap: 'Layout 2D L6 Bottom' },
      { src: IMG + 'mp2-stackup.svg', cap: 'Stackup 6 lớp' }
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
    card: 'Carrier board cho module FPGA Artix-7, lắp vào PC công nghiệp: PCIe Gen2 ×2, USB 3.0, ADC 8 kênh 16-bit, DAC 4 kênh 16-bit, 6 encoder, 4 trục PWM / DIR, I/O cách ly.',
    overview: 'Carrier board dạng card PCIe cho module FPGA Artix-7, lắp qua 4 connector board-to-board 80 chân. Tương thích chân với ALINX AC7A035 (XC7A35T), AC7A200 (XC7A200T) và SoM FPGA ATX7 tự thiết kế. Card cắm vào slot PCIe của PC công nghiệp hoặc backplane PXIe, dùng cho thu thập dữ liệu đồng bộ nhiều kênh, điều khiển chuyển động và thiết bị test tự động.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Layout high-speed trên PCB 4 lớp:</strong> 4 lane GTP của FPGA chia hai hướng, 2 lane ra slot PCIe và 2 lane ra backplane PXIe, chọn bằng jumper. Đường PCIe dài 94–96 mm tới slot và 184–186 mm tới backplane, đi trên lớp Bottom, tham chiếu vùng GND riêng ở lớp In2.',
      '<strong>Trở kháng:</strong> tính W / S từ stackup với prepreg 10 mil, εr 4.4. Cặp 6 / 5 mil đạt 100 Ω cho PCIe và USB SuperSpeed, cặp 8 / 5 mil đạt 92 Ω cho USB 2.0.',
      '<strong>Matching high-speed:</strong> bù chiều dài P / N trên toàn tuyến qua tụ AC và jumper. Bốn cặp PCIe ra slot lệch tối đa 0.16 mm. Bus FIFO 32-bit 100 MHz từ FT601 về FPGA dài 75–80 mm, có điện trở nối tiếp trên từng đường.',
      '<strong>Chống nhiễu:</strong> tách AGND, PCIE_GND và BP_GND khỏi GND số, nối qua điện trở 0 Ω tại các điểm xác định. GND của I/O cách ly tách hoàn toàn. ADC và DAC nằm trong vùng AGND riêng, nguồn 5 V analog tách khỏi nguồn số. Encoder và PWM / DIR truyền vi sai, I/O số cách ly, cổng USB có TVS.'
    ],
    si: {
      intro: 'Stackup 4 lớp: Top / prepreg 10 mil / GND / core / Power / prepreg 10 mil / Bottom. Gap cặp vi sai 5 mil.',
      tables: [
        {
          title: 'Trở kháng vi sai, tính bằng field solver 2D',
          head: ['Giao tiếp', 'Lớp đi dây', 'W / S (mil)', 'Zdiff tính', 'Mục tiêu'],
          rows: [
            ['PCIe Gen2 TX / RX / REFCLK', 'B.Cu, đoạn ngắn F.Cu', '6 / 5', '≈ 100 Ω', '85–100 Ω'],
            ['USB 3.0 SSTX / SSRX', 'F.Cu', '6 / 5', '≈ 100 Ω', '90 Ω ±15%'],
            ['USB 3.0 SSTX sau tụ AC', 'F.Cu', '8 / 5', '≈ 92 Ω', '90 Ω ±15%'],
            ['USB 2.0 D+ / D−', 'F.Cu', '8 / 5', '≈ 92 Ω', '90 Ω ±15%']
          ]
        },
        {
          title: 'Matching length toàn tuyến',
          head: ['Cặp', 'Đường đi', 'P / N (mm)', 'Lệch', 'Via'],
          rows: [
            ['PCIe L0 TX', 'FPGA → tụ AC → slot J1', '96.00 / 96.00', '0.00 mm', '1'],
            ['PCIe L1 TX', 'FPGA → tụ AC → slot J1', '96.42 / 96.45', '0.03 mm', '1'],
            ['PCIe L0 RX', 'slot J1 → FPGA', '94.29 / 94.36', '0.07 mm', '2'],
            ['PCIe L1 RX', 'slot J1 → FPGA', '95.19 / 95.03', '0.16 mm', '2'],
            ['PXIe L0 TX', 'FPGA → tụ AC → backplane CN6', '185.83 / 186.23', '0.40 mm (2.3 ps)', '2'],
            ['PXIe L1 TX', 'FPGA → tụ AC → backplane CN6', '184.25 / 184.61', '0.36 mm (2.1 ps)', '2'],
            ['PXIe L0 RX', 'backplane CN6 → FPGA', '183.97 / 184.08', '0.11 mm', '1'],
            ['PXIe L1 RX', 'backplane CN6 → FPGA', '184.54 / 184.64', '0.10 mm', '2'],
            ['REFCLK 100 MHz', 'backplane CN6 → FPGA', '184.67 / 184.34', '0.33 mm', '1'],
            ['USB 3.0 SSTX', 'FT601 → tụ AC → Type-B', '53.31 / 53.84', '0.53 mm (3.1 ps)', '1'],
            ['USB 3.0 SSRX', 'Type-B → FT601', '50.21 / 49.31', '0.90 mm (5.3 ps)', '1'],
            ['USB 2.0 D+ / D−', 'Type-B → ESD → FT601', '63.37 / 63.05', '0.32 mm', '0']
          ]
        }
      ]
    },
    validation: [
      '<strong>Kiểm tra tĩnh:</strong> soi mối hàn FT601 và connector board-to-board, đo trở kháng từng rail về GND, kiểm tra cực tính và vị trí jumper chọn lane, chọn clock.',
      '<strong>Cấp nguồn:</strong> chưa lắp module, cấp 12 V qua nguồn giới hạn dòng, đo lần lượt 5 V, 3.3 V, 2.5 V, 1.8 V và 1.5 V, kiểm tra dòng tĩnh và nhiệt độ IC nguồn.',
      '<strong>Lắp module FPGA:</strong> kiểm tra nguồn 5 V tại connector, lắp AC7A035, nhận XC7A35T qua JTAG, nạp bitstream bằng Vivado.',
      '<strong>USB 3.0:</strong> PC nhận FT601, FPGA chạy FSM đọc / ghi FIFO 32-bit, kiểm tra TXE_N, RXF_N, OE_N, WR_N và dữ liệu bằng ILA, điều khiển test bằng VIO.',
      '<strong>PCIe:</strong> đặt jumper về slot, kiểm tra REFCLK 100 MHz và PERST#, cắm card vào PC, xác nhận link-up và host nhận card.'
    ],
    outcome: [
      'PCIe: link-up qua slot, host nhận card. Cấu hình Gen2 ×2, 5 GT/s mỗi lane, băng thông thiết kế 800 MB/s mỗi chiều.',
      'USB 3.0: truyền dữ liệu giữa PC và FPGA qua FT601. Bus FIFO 32-bit 100 MHz, băng thông thiết kế 400 MB/s.',
      'ADC: thang ±10 V, sai số tính toán tối đa ±100.5 mV, còn ±12.5 mV sau hiệu chuẩn 2 điểm.',
      'DAC: thang 0–10 V, sai số tính toán tối đa ±100.3 mV, còn ±12.6 mV sau hiệu chuẩn 2 điểm.',
      'Tiến độ: board Rev2.0 đã lắp ráp và bring-up, thiết kế đã chuyển sang KiCad ở Rev2.1.'
    ],
    outcomeTables: [
      {
        title: 'Sai số tính toán ADC, AD7606C-16, thang ±10 V, 0–50 °C',
        head: ['Thành phần', 'Thông số', 'Trước hiệu chuẩn', 'Sau hiệu chuẩn 2 điểm'],
        rows: [
          ['Reference MCP1525', '±1%, 50 ppm/°C', '±100 mV', '±12.5 mV'],
          ['ADC', 'TUE 0.05% FSR, drift 0.5 ppm/°C', '±10 mV', '±0.3 mV'],
          ['Lượng tử', '1 LSB = 0.305 mV', '±0.15 mV', '±0.15 mV'],
          ['Tổng RSS', 'tại +10 V', '±100.5 mV (0.50% FSR)', '±12.5 mV (0.06% FSR)']
        ]
      },
      {
        title: 'Sai số tính toán DAC, DAC81404, thang 0–10 V, 0–50 °C',
        head: ['Thành phần', 'Thông số', 'Trước hiệu chuẩn', 'Sau hiệu chuẩn 2 điểm'],
        rows: [
          ['Reference MCP1525', '±1%, 50 ppm/°C', '±100 mV', '±12.5 mV'],
          ['DAC', 'TUE 0.07% FSR, drift 2 ppm/°C, INL ±1 LSB', '±7 mV', '±0.7 mV'],
          ['Buffer NCV20072', 'Offset 4 mV, drift 2 µV/°C', '±4 mV', '±0.05 mV'],
          ['Tổng RSS', 'tại 10 V', '±100.3 mV (1.0% FSR)', '±12.6 mV (0.13% FSR)']
        ]
      }
    ],
    specs: [
      ['Module FPGA', 'AC7A035, AC7A200, SoM FPGA ATX7'],
      ['PCIe', 'Gen2, 2 lane ra slot ×4 và 2 lane ra backplane PXIe'],
      ['USB', '1 cổng USB 3.0 Type-B, FT601, FIFO 32-bit 100 MHz'],
      ['ADC', '8 kênh vi sai, 16-bit, ±10 V / ±5 V, lấy mẫu đồng thời, AD7606C-16'],
      ['DAC', '4 kênh, 16-bit, 0–10 V, có buffer, DAC81404'],
      ['Encoder', '6 kênh A / B / Z vi sai'],
      ['Motor', '4 trục, PWM / DIR vi sai'],
      ['Digital I/O', '2 ngõ vào và 8 ngõ ra cách ly'],
      ['CAN', '2 kênh'],
      ['RS-485', '2 kênh'],
      ['PCB', '4 lớp, connector I/O 100 chân'],
      ['Tool', 'Altium Designer, KiCad, Vivado']
    ],
    images: [
      { src: IMG + 'pcie-photo.webp', cap: 'PCBA Rev2.0 với module AC7A035' },
      { src: IMG + 'pcie-2d.webp', cap: 'Layout 2D toàn board' },
      { src: IMG + 'pcie-route-pcie.webp', cap: 'Layout 2D PCIe' },
      { src: IMG + 'pcie-route-usb3.webp', cap: 'Layout 2D USB 3.0' }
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
    card: 'SoM FPGA Artix-7 60 × 60 mm, PCB 6 lớp: DDR3 512 MB 32-bit, QSPI Flash 128 Mbit, 4 lane GTP, 195 I/O, trùng chân với module AC7A035.',
    overview: 'SoM FPGA Artix-7 kích thước 60 × 60 mm, tích hợp FPGA, DDR3, QSPI Flash, clock và toàn bộ nguồn. Lắp lên carrier board qua 4 connector board-to-board 80 chân, trùng chân tín hiệu với ALINX AC7A035, dùng trực tiếp trên PCIe FPGA Base Card. Ứng dụng: thu thập dữ liệu tốc độ cao qua PCIe, điều khiển chuyển động, xử lý tín hiệu và giao tiếp công nghiệp.',
    credit: 'Kiến trúc, schematic, layout.',
    challenges: [
      '<strong>Layout BGA trên PCB 6 lớp:</strong> fan-out FPGA BGA 484 chân bước 1.0 mm và 2 chip DDR3 BGA 96 chân bước 0.8 mm bằng via xuyên lỗ. Toàn bộ DDR3, 4 lane GTP và 195 I/O đi trong diện tích 60 × 60 mm.',
      '<strong>DDR3 32-bit:</strong> địa chỉ và clock đi fly-by từ FPGA qua U3 tới U2. Địa chỉ kết thúc bằng 49.9 Ω về VTT, clock kết thúc bằng 100 Ω vi sai. Mỗi byte lane đi cùng cặp DQS riêng.',
      '<strong>Trở kháng:</strong> khai báo hai profile 50 Ω single-ended và 100 Ω vi sai, dung sai 10%, áp vào rule độ rộng dây cho từng lớp trước khi route.',
      '<strong>Matching high-speed:</strong> 8 cặp GTP TX / RX và cặp REFCLK cùng dài 24.8–25.1 mm, lệch P / N tối đa 0.14 mm.',
      '<strong>Nguồn và chống nhiễu:</strong> 1.0 V → 1.8 V → 1.5 V và 3.3 V, đóng theo chuỗi Power Good. Nguồn GTP 1.0 V và 1.2 V dùng LDO riêng. Hai lớp GND L2 và L4 kẹp lớp tín hiệu L3.'
    ],
    si: {
      intro: 'Stackup 6 lớp: Top / GND / Signal / GND / Power / Bottom. Prepreg 3.91 mil giữa L1–L2 và L5–L6, 4.28 mil giữa L3–L4, core 21 mil.',
      tables: [
        {
          title: 'Trở kháng, tính bằng field solver 2D',
          head: ['Nhóm tín hiệu', 'Lớp đi dây', 'W / S (mil)', 'Z tính', 'Mục tiêu'],
          rows: [
            ['DDR3 DQ / ADDR', 'L1 Top', '6.1', '50 Ω', '50 Ω ±10%'],
            ['DDR3 DQ / ADDR', 'L3 Signal', '5.5', '49 Ω', '50 Ω ±10%'],
            ['DDR3 DQS / CLK', 'L1 Top', '4 / 5', '100 Ω', '100 Ω ±10%'],
            ['DDR3 DQS / CLK', 'L3 Signal', '4 / 5', '92 Ω', '100 Ω ±10%'],
            ['GTP TX / RX', 'L1 Top, L6 Bottom', '4 / 5', '100 Ω', '100 Ω ±10%'],
            ['GTP TX / RX / REFCLK', 'L3 Signal', '4 / 5', '92 Ω', '100 Ω ±10%']
          ]
        },
        {
          title: 'Matching length GTP',
          head: ['Cặp', 'Đường đi', 'P / N (mm)', 'Lệch', 'Via'],
          rows: [
            ['GTP TX0', 'FPGA → CN4', '25.02 / 24.94', '0.08 mm', '1'],
            ['GTP TX1', 'FPGA → CN4', '25.02 / 25.05', '0.03 mm', '1'],
            ['GTP TX2', 'FPGA → CN4', '24.80 / 24.83', '0.03 mm', '1'],
            ['GTP TX3', 'FPGA → CN4', '24.93 / 24.84', '0.09 mm', '2'],
            ['GTP RX0', 'CN4 → FPGA', '24.91 / 25.03', '0.12 mm', '2'],
            ['GTP RX1', 'CN4 → FPGA', '25.08 / 24.94', '0.14 mm', '1'],
            ['GTP RX2', 'CN4 → FPGA', '25.05 / 24.99', '0.06 mm', '1'],
            ['GTP RX3', 'CN4 → FPGA', '25.13 / 25.03', '0.10 mm', '2'],
            ['REFCLK', 'CN4 → FPGA', '25.03 / 25.07', '0.04 mm', '2']
          ]
        },
        {
          title: 'Matching length DDR3',
          head: ['Nhóm', 'Đường đi', 'DQ / ADDR (mm)', 'DQS / CLK P / N (mm)'],
          rows: [
            ['Byte 0', 'FPGA ↔ U2', '16.1–17.7', '16.60 / 16.45'],
            ['Byte 1', 'FPGA ↔ U2', '15.6–18.0', '16.17 / 16.12'],
            ['Byte 2', 'FPGA ↔ U3', '23.1–25.0', '24.76 / 24.85'],
            ['Byte 3', 'FPGA ↔ U3', '23.0–25.1', '23.54 / 23.46'],
            ['ADDR / CMD', 'FPGA → U3', '30.0–31.0', '30.60 / 30.52'],
            ['ADDR / CMD', 'FPGA → U2', '64.3–65.3', '65.46 / 65.20']
          ]
        }
      ]
    },
    validationTitle: 'Kiểm tra thiết kế',
    validation: [
      '<strong>Pinout:</strong> đối chiếu 4 connector với bảng chân AC7A035 và PCIe FPGA Base Card, trùng toàn bộ chân tín hiệu, nguồn vào và GND.',
      '<strong>Trở kháng:</strong> tính trên từng lớp theo stackup, đối chiếu độ rộng dây thực tế với mục tiêu ±10%.',
      '<strong>Length:</strong> đo từ pad FPGA tới từng chip DDR3 và tới connector cho các nhóm DQ, ADDR / CMD, CLK và GTP.',
      '<strong>BOM:</strong> đối chiếu linh kiện với kho PCBA, chốt mã XC7A35T-2FGG484I và MT41J128M16JT.'
    ],
    outcome: [
      'Layout 6 lớp Rev1.0A hoàn chỉnh, đã xuất Gerber, NC drill và BOM.',
      'DDR3 32-bit, thiết kế cho 800 MT/s, băng thông thiết kế 3.2 GB/s.',
      'GTP 4 lane, thiết kế cho PCIe Gen2, 5 GT/s mỗi lane.'
    ],
    specs: [
      ['FPGA', 'Artix-7 XC7A35T-2FGG484I, chung footprint XC7A100T / 200T'],
      ['DDR3', '2 chip MT41J128M16, 32-bit, 512 MB'],
      ['Flash', 'QSPI 128 Mbit, W25Q128'],
      ['GTP', '4 lane TX / RX, 1 cặp REFCLK từ carrier board'],
      ['I/O', '195 chân ra connector, 160 chân dùng được với XC7A35T'],
      ['Clock', '200 MHz hệ thống, 125 MHz GTP, LVDS'],
      ['Nguồn', '5 V vào, 4 kênh buck, 2 LDO cho GTP, 1 nguồn VTT DDR3'],
      ['Connector', '4 × 80 chân, bước 0.5 mm, AXK580147YG'],
      ['Debug', 'JTAG 6 chân, 3 LED, 1 nút nhấn'],
      ['PCB', '6 lớp, 60 × 60 mm, dày 1.55 mm'],
      ['Tool', 'Altium Designer, KiCad']
    ],
    images: [
      { src: IMG + 'fpga-som-top.webp', cap: '3D top' },
      { src: IMG + 'fpga-som-bot.webp', cap: '3D bottom' },
      { src: IMG + 'fpga-som-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'fpga-som-l2.webp', cap: 'Layout 2D L2 GND' },
      { src: IMG + 'fpga-som-l3.webp', cap: 'Layout 2D L3 Signal' },
      { src: IMG + 'fpga-som-l4.webp', cap: 'Layout 2D L4 GND' },
      { src: IMG + 'fpga-som-l5.webp', cap: 'Layout 2D L5 Power' },
      { src: IMG + 'fpga-som-l6.webp', cap: 'Layout 2D L6 Bottom' },
      { src: IMG + 'fpga-som-stackup.svg', cap: 'Stackup 6 lớp' }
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
    card: 'Gateway công nghiệp ESP32-S3 + ESP32-C6: Ethernet, Wi-Fi / BLE, Zigbee / Thread, LoRa, 4G; 4 AI 24-bit, 6 DI + 6 DO cách ly, 2 relay, RS-485 cách ly, CAN.',
    overview: 'Gateway thu thập và điều khiển I/O tại tủ điện nhà máy, tòa nhà: đọc cảm biến 4–20 mA, thiết bị Modbus RTU và node không dây, đẩy dữ liệu lên server qua Ethernet, Wi-Fi hoặc 4G. ESP32-S3 chạy ứng dụng chính, ESP32-C6 xử lý Zigbee / Thread. Ghép với HMI 3.5″ để giám sát và điều khiển tại chỗ.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Năm đường RF trên PCB 2 lớp:</strong> 5 đầu SMA gom về một cạnh board, module LoRa và 4G đặt sát connector, trace anten dài 13–16 mm đi hoàn toàn trên lớp Top, via GND khâu hai bên. Vùng anten của module S3 và C6 bỏ đồng cả hai lớp.',
      '<strong>Phân vùng và cách ly trên 2 lớp:</strong> tách GND số, AGND và GND_ISO. RS-485, DI và DO nằm trên miền cách ly có nguồn riêng, vùng tiếp điểm relay bỏ đồng cả hai lớp. Khối analog đặt cạnh terminal AI, cách xa khối buck và relay.'
    ],
    validation: [
      'Kiểm tra nguồn: đo trở kháng các rail trước khi cấp điện, cấp qua bench supply giới hạn dòng, lần lượt kiểm tra buck đầu vào, 3.3 V, boost 12 V cho cảm biến, 5 V cách ly và chuyển nguồn tự động VIN / USB-C.',
      'Nạp firmware S3 qua USB-C, C6 qua cổng USB debug riêng; kiểm tra I2C expander, EEPROM, Ethernet và ADC.',
      'Kiểm tra kết nối: Ethernet link + DHCP, Wi-Fi, BLE, Zigbee trên C6, LoRa, 4G gồm nhận SIM và đăng ký mạng, MQTT.',
      'Kiểm tra I/O: 4 kênh AI 4–20 mA, 6 DI, 6 DO, đóng cắt 2 relay và đọc phản hồi tiếp điểm, RS-485 Modbus, CAN, I2C vi sai.',
      'Kiểm tra HMI: hiển thị trạng thái I/O và kết nối, điều khiển DO / relay bằng cảm ứng, danh sách sự kiện, chỉnh độ sáng.'
    ],
    outcome: [
      'Prototype Rev1.0 lắp hoàn chỉnh trong hộp DIN rail, chạy đủ toàn bộ chức năng: kết nối có dây, không dây, I/O công nghiệp và HMI.',
      'Cấu hình Wi-Fi và MQTT qua IoT HW Verifier, phần mềm PC tự viết, dùng chung với gateway ESP32-P4.',
      'Một PCB cho nhiều cấu hình: 4G, LoRa, RS-485 cách ly hoặc không cách ly, CAN, HMI chọn bằng BOM.'
    ],
    specs: [
      ['MCU', 'ESP32-S3-WROOM-1U + ESP32-C6-WROOM-1U'],
      ['Ethernet', '1 cổng 10/100 RJ45'],
      ['Wireless', 'Wi-Fi 2.4 GHz, BLE, Zigbee / Thread'],
      ['LoRa', 'Module RAK3172'],
      ['4G', 'Quectel EG915N Cat.1, nano SIM, anten GNSS'],
      ['Anten', '5 SMA: S3, C6, LoRa, LTE, GNSS'],
      ['AI', '4 kênh 4–20 mA, ADC 24-bit, shunt 100 Ω 0.1%'],
      ['Giám sát nguồn', '4 kênh ADC: VIN, 5 V, nguồn cảm biến, nguồn 4G'],
      ['DI', '6 kênh cách ly quang'],
      ['DO', '6 kênh cách ly quang, giới hạn dòng'],
      ['Relay', '2 kênh SPDT, có phản hồi tiếp điểm'],
      ['Fieldbus', '1 RS-485 cách ly hoặc 1 CAN, chung cổng DB9'],
      ['I2C vi sai', '1 cổng cho cảm biến đặt xa'],
      ['HMI', 'Màn 3.5″ 480 × 320 cảm ứng qua UART, cổng FFC cho LCD SPI'],
      ['Power', '7–36 VDC hoặc USB-C, nguồn cảm biến 12 V'],
      ['PCB', '2 lớp, 172 × 93 mm'],
      ['Phần mềm', 'Altium Designer, KiCad']
    ],
    images: [
      { src: IMG + 'egw32-s3-run.webp', cap: 'Gateway lắp hộp DIN rail' },
      { src: IMG + 'egw32-s3-board.webp', cap: 'Board Rev1.0' },
      { src: IMG + 'egw32-s3-iso.webp', cap: '3D render' },
      { src: IMG + 'egw32-s3-top.webp', cap: '3D top' },
      { src: IMG + 'egw32-s3-bot.webp', cap: '3D bottom' },
      { src: IMG + 'egw32-s3-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'egw32-s3-l2.webp', cap: 'Layout 2D L2 Bottom' }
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
    card: 'Node cảm biến không dây cho nhà kính và nhà máy: 4 AI 4–20 mA, 2 PT100, 2 DI, 2 DO, 2 relay, RS-485; radio LoRaWAN hoặc Zigbee trên cùng một PCB.',
    overview: 'Node thu thập cảm biến cho nhà kính, trang trại và nhà máy: đọc cảm biến 4–20 mA, PT100 và cảm biến đất Modbus qua RS-485, gửi dữ liệu về gateway qua LoRaWAN hoặc Zigbee. Tương thích gateway ESP32-P4 và ESP32-S3. Một PCB lắp được module RAK3172 hoặc MGM240P, giữ nguyên toàn bộ khối I/O.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Đo PT100 và 4–20 mA cạnh radio và relay:</strong> mạch PT100 3 dây dùng op-amp chính xác và điện áp tham chiếu 2.5 V riêng, tách PT_GND và AGND khỏi GND số. Khối analog đặt một góc board cạnh connector cảm biến, khối nguồn xung đặt ở góc đối diện, vùng tiếp điểm relay bỏ đồng cả hai lớp.',
      '<strong>Hai radio trên một PCB:</strong> RAK3172 và MGM240P có đường RF và đầu U.FL riêng, đầu nối đặt sát module để trace anten ngắn nhất.'
    ],
    validation: [
      'Kiểm tra nguồn: buck 5 V, 3.3 V, boost cấp cảm biến, tự chuyển giữa nguồn ngoài và pin.',
      'Cấu hình qua USB-UART, đọc PT100 và 4–20 mA, kết nối radio.',
      'Chạy trong vỏ với cảm biến đất RS-485 đo độ ẩm và EC.'
    ],
    outcome: [
      'Hoàn thiện node LoRa đo độ ẩm đất và EC, lắp hộp chống nước với anten ngoài.',
      'Thiết kế cập nhật đến Rev1.3: thêm lựa chọn Zigbee, header cho màn LED và cổng FFC cho LCD cảm ứng.'
    ],
    specs: [
      ['Radio', 'RAK3172 LoRaWAN hoặc MGM240P Zigbee'],
      ['Anten', '2 đầu U.FL, 1 cho mỗi module'],
      ['AI', '4 kênh 4–20 mA'],
      ['PT100', '2 kênh 3 dây, tham chiếu 2.5 V riêng'],
      ['DI', '2 kênh cách ly quang'],
      ['DO', '2 kênh'],
      ['Relay', '2 kênh'],
      ['Fieldbus', '1 RS-485'],
      ['Mở rộng', '1 cổng I2C, 1 cổng SPI'],
      ['HMI', 'LCD SPI cảm ứng qua FFC 20 chân hoặc LED 7 đoạn, buzzer'],
      ['Power', 'VIN đến 36 VDC hoặc pin, tự chuyển; nguồn cảm biến đóng cắt được'],
      ['PCB', '2 lớp, 80 × 74 mm'],
      ['Phần mềm', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'arc-lora-node.webp', cap: 'PCBA' },
      { src: IMG + 'lora-product.webp', cap: 'Node LoRa và cảm biến đất' },
      { src: IMG + 'lora-node-iso.webp', cap: '3D render Rev1.3' },
      { src: IMG + 'lora-node-top.webp', cap: '3D top' },
      { src: IMG + 'lora-node-bot.webp', cap: '3D bottom' },
      { src: IMG + 'lora-node-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'lora-node-l2.webp', cap: 'Layout 2D L2 Bottom' }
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
    card: 'Node cảm biến ESP32-S3 cho tủ điện và phòng máy: Ethernet 10/100, Wi-Fi / BLE, 2 AI 4–20 mA, 4 DI cách ly, 2 relay, RS-485, cổng LCD cảm ứng.',
    overview: 'Node đọc cảm biến và điều khiển relay tại tủ điện, phòng máy, nhà kính: kết nối server qua Ethernet hoặc Wi-Fi, đọc cảm biến 4–20 mA và thiết bị Modbus RTU, hiển thị tại chỗ trên LCD cảm ứng. Rev3.0 chuyển từ ESP32-WROVER sang ESP32-S3 và gom toàn bộ I/O về một hàng terminal rút được.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Ethernet trên PCB 2 lớp:</strong> biến áp cách ly nằm trên board, jack RJ45 đặt rời. Cặp RX dài 12.5 / 13.9 mm, cặp TX 32.9 / 34.6 mm, đi hoàn toàn trên lớp Top.',
      '<strong>I/O ra dây dài:</strong> mỗi kênh AI có cầu chì và TVS, DI cách ly quang, RS-485 có TVS và bộ ngắt dòng TBU. Linh kiện bảo vệ đặt ngay sau terminal.'
    ],
    validation: [
      'Kiểm tra nguồn: buck 5 V, 3.3 V, boost 12 V cho cảm biến, tự chuyển VIN / USB.',
      'Kiểm tra kết nối: Ethernet link + DHCP, Wi-Fi, MQTT.',
      'Kiểm tra I/O: AI 4–20 mA, DI, đóng cắt relay, RS-485 Modbus với cảm biến đất.',
      'Kiểm tra LCD: hiển thị giá trị đo, trạng thái mạng và MQTT.'
    ],
    outcome: [
      'Rev1.1 chạy đủ Ethernet, Wi-Fi và I/O; bản có màn hình đọc cảm biến đất 7 thông số và đẩy dữ liệu lên MQTT.',
      'Rev3.0 hoàn thành thiết kế: ESP32-S3, 4 DI cách ly, terminal rút được 24 chân.'
    ],
    specs: [
      ['MCU', 'ESP32-S3-WROOM-1U'],
      ['Ethernet', '1 cổng 10/100, RJ45 rời'],
      ['Wireless', 'Wi-Fi 2.4 GHz, BLE, anten ngoài U.FL'],
      ['AI', '2 kênh 4–20 mA, shunt 100 Ω'],
      ['DI', '4 kênh cách ly quang, dry contact'],
      ['Relay', '2 kênh NO'],
      ['Fieldbus', '1 RS-485, tự chuyển hướng, trở 120 Ω chọn bằng jumper'],
      ['Mở rộng', '1 cổng I2C'],
      ['HMI', 'LCD SPI cảm ứng qua FFC 20 chân, buzzer'],
      ['Power', 'VIN đến 36 VDC hoặc USB, tự chuyển; nguồn cảm biến 12 V'],
      ['PCB', '2 lớp, 82 × 78 mm'],
      ['Phần mềm', 'KiCad']
    ],
    images: [
      { src: IMG + 'seg7-device.webp', cap: 'Thiết bị nhiệt ẩm, module LED 7 đoạn' },
      { src: IMG + 'enode3-pcba.webp', cap: 'PCBA Rev3.0' },
      { src: IMG + 'enode3-iso.webp', cap: '3D render Rev3.0' },
      { src: IMG + 'enode3-top.webp', cap: '3D top' },
      { src: IMG + 'enode3-bot.webp', cap: '3D bottom' },
      { src: IMG + 'enode3-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'enode3-l2.webp', cap: 'Layout 2D L2 Bottom' },
      { src: IMG + 'seg7-iso.webp', cap: '3D render module LED 7 đoạn' },
      { src: IMG + 'seg7-top.webp', cap: 'Module LED 7 đoạn top' },
      { src: IMG + 'seg7-bot.webp', cap: 'Module LED 7 đoạn bottom' }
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
      { src: IMG + 'bsen-devices.webp', cap: 'Các biến thể: nhiệt ẩm, Zigbee, CO2' },
      { src: IMG + 'ble-install.webp', cap: 'Các node lắp thử trên bảng' },
      { src: IMG + 'bsen-case.webp', cap: '3D render hộp' },
      { src: IMG + 'bsen-enclosure.webp', cap: '3D render hộp tách chi tiết' },
      { src: IMG + 'bsen-pcba.webp', cap: 'PCBA Rev2.0' },
      { src: IMG + 'bsen-iso.webp', cap: '3D render Rev2.0' },
      { src: IMG + 'bsen-top.webp', cap: '3D top' },
      { src: IMG + 'bsen-bot.webp', cap: '3D bottom' },
      { src: IMG + 'bsen-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'bsen-l2.webp', cap: 'Layout 2D L2 Bottom' }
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
    card: 'Cảm biến rung và chuyển động cho giám sát máy: rung 3 trục băng rộng 6 kHz, đo nghiêng, 2 IMU 6 trục, từ kế; ESP32-C6 Wi-Fi 6 / BLE, board 44 × 44 mm.',
    overview: 'Cảm biến gắn trực tiếp lên động cơ, bơm, quạt để theo dõi rung, góc nghiêng và hướng; dữ liệu gửi qua Wi-Fi hoặc BLE. Năm cảm biến dùng chung một PCB, lắp theo ứng dụng: giám sát rung, đo nghiêng hoặc theo dõi chuyển động.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Năm cảm biến trên board 44 × 44 mm:</strong> 4 cảm biến dùng chung bus SPI với chân CS riêng, từ kế đi I2C riêng. Cảm biến đặt về một phía, khối nguồn và cuộn cảm đặt ở mặt đối diện. Vùng anten ESP32-C6 cắt bỏ PCB phía dưới.'
    ],
    validation: [
      'Kiểm tra nguồn 5 V và buck-boost 3.3 V, nạp firmware qua USB.',
      'Đọc 3 cảm biến trên bus SPI, gửi dữ liệu qua Wi-Fi / BLE.'
    ],
    outcome: [
      'Prototype chạy trong vỏ nhựa có tai bắt vít, cấp nguồn qua cáp.'
    ],
    specs: [
      ['MCU', 'ESP32-C6-WROOM-1'],
      ['Wireless', 'Wi-Fi 6 2.4 GHz, BLE 5'],
      ['Rung', '1 cảm biến 3 trục, băng thông 6 kHz'],
      ['Nghiêng', '1 inclinometer 3 trục'],
      ['IMU', '2 cảm biến 6 trục: gia tốc + gyro'],
      ['Từ kế', '1 cảm biến 3 trục, ±50 gauss'],
      ['Bus', 'SPI cho 4 cảm biến, I2C cho từ kế'],
      ['Kết nối', 'USB, header mở rộng 10 chân'],
      ['Power', '5 VDC'],
      ['PCB', '2 lớp, 44 × 44 mm'],
      ['Phần mềm', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'arc-imu.webp', cap: 'PCBA' },
      { src: IMG + 'imu-product.webp', cap: 'Cảm biến trong vỏ' },
      { src: IMG + 'imu-iso.webp', cap: '3D render' },
      { src: IMG + 'imu-top.webp', cap: '3D top' },
      { src: IMG + 'imu-bot.webp', cap: '3D bottom' },
      { src: IMG + 'imu-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'imu-l2.webp', cap: 'Layout 2D L2 Bottom' }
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
    card: 'Gateway Modbus RTU sang MQTT cho tủ điện: ESP32-C5 Wi-Fi 6 2.4 / 5 GHz, Ethernet, RS-485, 4 DI, 2 DO, 2 AI 4–20 mA, hộp DIN rail.',
    overview: 'Gateway đưa thiết bị Modbus RTU trong tủ điện như đồng hồ điện, biến tần, cảm biến lên server MQTT qua Ethernet hoặc Wi-Fi 2.4 / 5 GHz. I/O trên board đọc tín hiệu 4–20 mA, tiếp điểm và đóng cắt ngõ ra tại chỗ.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Hai phương án RS-485 trên PCB 2 lớp 49 × 83 mm:</strong> một layout lắp được transceiver thường hoặc transceiver cách ly 2.5 kVrms kèm nguồn 5 V cách ly, chọn bằng BOM. RS-485, DI và DO nằm trên miền GND_ISO, khe cách ly cắt đồng cả hai lớp. Khối analog dùng vùng GND riêng.',
      '<strong>Ethernet và Wi-Fi trên cùng board:</strong> PHY, biến áp và RJ45 đặt thẳng hàng về một cạnh. Anten PCB của ESP32-C5 đặt sát mép board, PCB khoét rãnh 5 × 18 mm phía dưới anten.'
    ],
    validation: [
      'Kiểm tra nguồn: buck 5 V, 3.3 V, boost 12 V cho cảm biến.',
      'Kiểm tra I/O: 4 DI, 2 DO, 2 AI 4–20 mA.',
      'Kiểm tra kết nối: RS-485 Modbus RTU, Ethernet, Wi-Fi, USB-C console, MQTT.',
      'Rút cáp Ethernet, gateway tự chuyển sang Wi-Fi.'
    ],
    outcome: [
      'Rev2.0 lắp hoàn chỉnh trong hộp DIN rail, chạy đủ Modbus RTU, Ethernet, Wi-Fi và I/O, đẩy dữ liệu lên ThingsBoard qua MQTT.',
      'Cấu hình và kiểm tra board qua IoT HW Verifier, phần mềm PC tự viết, dùng chung với gateway ESP32-P4 và ESP32-S3.'
    ],
    specs: [
      ['MCU', 'ESP32-C5-WROOM-1, 8 MB flash, 8 MB PSRAM'],
      ['Ethernet', '1 cổng 10/100 RJ45'],
      ['Wireless', 'Wi-Fi 6 2.4 / 5 GHz'],
      ['Fieldbus', '1 RS-485, tùy chọn cách ly 2.5 kVrms'],
      ['AI', '2 kênh 4–20 mA, shunt 100 Ω'],
      ['DI', '4 kênh cách ly quang, 5–24 V'],
      ['DO', '2 kênh cách ly quang'],
      ['Bảo vệ', 'TVS và TBU trên RS-485, cầu chì và TVS trên AI'],
      ['Debug', 'USB-C'],
      ['Power', '6–36 VDC, nguồn cảm biến 12 V'],
      ['PCB', '2 lớp, 49 × 83 mm'],
      ['Phần mềm', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'ugw2-product.webp', cap: 'Gateway lắp hộp DIN rail' },
      { src: IMG + 'ugw2-pcba-top.webp', cap: 'PCBA Rev2.0 mặt Top' },
      { src: IMG + 'ugw2-pcba-bot.webp', cap: 'PCBA Rev2.0 mặt Bottom' },
      { src: IMG + 'ugw2-iso.webp', cap: '3D render' },
      { src: IMG + 'ugw2-top.webp', cap: '3D top' },
      { src: IMG + 'ugw2-bot.webp', cap: '3D bottom' },
      { src: IMG + 'ugw2-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'ugw2-l2.webp', cap: 'Layout 2D L2 Bottom' }
    ]
  },
  {
    id: 'fpga-lcd',
    title: 'FPGA Display Controller',
    category: 'fpga',
    status: 'Prototype',
    tags: ['FPGA', 'LVDS'],
    thumb: IMG + 'th-fpga-lcd.webp',
    thumbAI: true,
    card: 'Board FPGA Cyclone IV thay panel STN cũ bằng panel TFT LVDS: nhận tín hiệu dual-scan STN từ máy, xử lý trên FPGA và xuất LVDS 800 × 600.',
    overview: 'Board thay thế màn hình cho máy công nghiệp đời cũ dùng panel STN 10.4″: nhận tín hiệu STN từ mainboard, FPGA dựng lại khung hình 800 × 600 và xuất LVDS ra panel TFT, giữ nguyên mainboard và phần mềm của máy. Tương thích panel 10.4″ và 8.4″ cùng độ phân giải.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Fan-out FBGA-484 trên 4 lớp:</strong> bus 22 ngõ vào và 26 ngõ ra đi trên Top và Bottom, L2 là GND liền, L3 chia vùng 1.2 V, 3.3 V và nguồn LVDS. Tụ decoupling đặt mặt Bottom ngay dưới FPGA.',
      '<strong>Cặp vi sai LVDS:</strong> 4 cặp data và 1 cặp clock đi hoàn toàn trên Top, dài 29.0–30.8 mm, lệch trong cặp ≤ 0.5 mm, tham chiếu GND liền ở L2.',
      '<strong>Nguồn và nhiễu:</strong> PLL FPGA và bộ phát LVDS có nguồn lọc riêng qua ferrite bead. Mỗi ngõ vào STN có điện trở nối tiếp 1 kΩ và diode kẹp ESD.'
    ],
    validation: [
      'Kiểm tra nguồn: 1.2 V, 2.5 V, 3.3 V, nguồn PLL và LVDS.',
      'Nạp FPGA qua JTAG, ghi flash cấu hình, khởi động lại bằng nút RECONFIG.',
      'Xuất hình ra panel LVDS.'
    ],
    outcome: [
      'Prototype lắp hoàn chỉnh, FPGA khởi động từ flash và xuất hình ra panel LVDS 800 × 600.'
    ],
    specs: [
      ['FPGA', 'Cyclone IV E EP4CE115F23, FBGA-484'],
      ['Flash cấu hình', '64 Mbit'],
      ['Ngõ vào', 'STN dual-scan 16-bit, 800 × 600, 22 tín hiệu'],
      ['Ngõ ra', 'LVDS 4 data + 1 clock, 800 × 600'],
      ['Panel', 'TFT 10.4″ và 8.4″'],
      ['Clock', '50 MHz'],
      ['I/O', 'Header mở rộng 20 I/O, DIP switch 4 bit'],
      ['Debug', 'JTAG, USER_RESET, RECONFIG'],
      ['Power', '5 VDC, rail 3.3 V / 2.5 V / 1.2 V'],
      ['PCB', '4 lớp, 134 × 90 mm'],
      ['Phần mềm', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'fpga-lcd.webp', cap: 'PCBA mặt Top' },
      { src: IMG + 'fpga-lcd-pcba.webp', cap: 'PCBA mặt Bottom' },
      { src: IMG + 'fpga-lcd-iso.webp', cap: '3D render' },
      { src: IMG + 'fpga-lcd-top.webp', cap: '3D top' },
      { src: IMG + 'fpga-lcd-bot.webp', cap: '3D bottom' },
      { src: IMG + 'fpga-lcd-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'fpga-lcd-l2.webp', cap: 'Layout 2D L2 GND' },
      { src: IMG + 'fpga-lcd-l3.webp', cap: 'Layout 2D L3 Power' },
      { src: IMG + 'fpga-lcd-l4.webp', cap: 'Layout 2D L4 Bottom' }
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
    card: 'Nguồn LED AC-DC 12 V / 5 A cách ly: flyback InnoSwitch3-EP, chỉnh lưu đồng bộ. Đo tải 3–6 A trên e-load và camera nhiệt, đối chiếu với thiết kế DER-537 của Power Integrations.',
    overview: 'Nguồn 12 V cho LED dây và bảng LED công suất cao. Thiết kế phát triển từ DER-537 của Power Integrations, nâng công suất từ 36 W lên 60 W trên kích thước board tương đương.',
    credit: 'Kiến trúc, schematic, layout, bring-up.',
    challenges: [
      '<strong>Nâng 36 W lên 60 W:</strong> đổi INN3166C sang INN3679C, lõi biến áp EQ27 sang PQ2620, trở dòng 7 mΩ xuống 5 mΩ, tụ ngõ ra từ 2 lên 3 tụ 470 µF.',
      '<strong>Tản nhiệt qua PCB 2 lớp:</strong> InnoSwitch và MOSFET chỉnh lưu đồng bộ hàn mặt Bottom, tản nhiệt qua đồng và via sang mặt Top.',
      '<strong>EMI và cách ly:</strong> cuộn common-mode và tụ X ở ngõ vào, tụ Y nối sơ cấp và thứ cấp. Đồng sơ cấp và thứ cấp tách hẳn dưới biến áp, hồi tiếp qua liên kết cách ly trong IC, không dùng opto.'
    ],
    validation: [
      'Đo nhiệt mặt Bottom bằng camera nhiệt, ngõ vào 220 VAC, 4 mức tải 3, 4, 5, 6 A, ghi nhiệt độ InnoSwitch và MOSFET chỉnh lưu đồng bộ.',
      'Thử quá tải trên e-load: 12.26 V · 5.80 A · 71.1 W, bằng 118 % công suất định mức.'
    ],
    outcome: [
      'Tải định mức 5 A: InnoSwitch 77.7 °C, MOSFET chỉnh lưu đồng bộ 91.7 °C.',
      'MOSFET chỉnh lưu đồng bộ là điểm nóng nhất ở mọi mức tải, là vị trí cần tăng đồng tản nhiệt ở revision sau.',
      'Cùng tải 3 A, nhiệt độ cả hai linh kiện thấp hơn số liệu DER-537.'
    ],
    outcomeTables: [
      {
        title: 'Nhiệt độ linh kiện theo tải, 220 VAC',
        head: ['Tải', 'Công suất', 'InnoSwitch', 'MOSFET SR'],
        rows: [
          ['3 A', '36 W', '59.1 °C', '63.2 °C'],
          ['4 A', '48 W', '68.0 °C', '74.1 °C'],
          ['5 A', '60 W', '77.7 °C', '91.7 °C'],
          ['6 A', '72 W', '86.0 °C', '100.4 °C']
        ]
      },
      {
        title: 'So sánh với DER-537 ở tải 12 V / 3 A',
        head: ['Thông số', 'Rev1.1, 220 VAC', 'DER-537, 265 VAC', 'DER-537, 90 VAC'],
        rows: [
          ['InnoSwitch', '59.1 °C', '66.9 °C', '90.1 °C'],
          ['MOSFET SR', '63.2 °C', '64.5 °C', '68.1 °C'],
          ['Công suất định mức', '60 W', '36 W', '36 W'],
          ['Controller', 'INN3679C', 'INN3166C', 'INN3166C'],
          ['Lõi biến áp', 'PQ2620', 'EQ27', 'EQ27'],
          ['Kích thước PCB', '100 × 40 mm', '102 × 38 mm', '102 × 38 mm']
        ]
      }
    ],
    specs: [
      ['Input', '90–265 VAC'],
      ['Output', '12 V / 5 A, 60 W, cách ly'],
      ['Controller', 'InnoSwitch3-EP INN3679C'],
      ['Topology', 'Flyback, chỉnh lưu đồng bộ'],
      ['Biến áp', 'PQ2620'],
      ['Bảo vệ', 'OCP, OVP, OTP, SCP'],
      ['PCB', '2 lớp, 100 × 40 mm'],
      ['Phần mềm', 'Altium Designer']
    ],
    images: [
      { src: IMG + 'arc-led.webp', cap: 'PCBA' },
      { src: IMG + 'led-driver-thermal.webp', cap: 'Ảnh nhiệt mặt Bottom ở tải 3–6 A' },
      { src: IMG + 'arc-led-eload.webp', cap: 'Thử quá tải 71.1 W' },
      { src: IMG + 'led-driver-iso.webp', cap: '3D render' },
      { src: IMG + 'led-driver-top.webp', cap: '3D top' },
      { src: IMG + 'led-driver-bot.webp', cap: '3D bottom' },
      { src: IMG + 'led-driver-l1.webp', cap: 'Layout 2D L1 Top' },
      { src: IMG + 'led-driver-l2.webp', cap: 'Layout 2D L2 Bottom' }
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
      { src: IMG + 'arc-ccu.webp', cap: 'Loadbox rack 19″' },
      { src: IMG + 'ccu-card.webp', cap: 'Card trong rack' },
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
    card: 'Loadbox test Gateway ECU: 6 kênh CAN / CAN-FD, 2 LIN, FlexRay, giả lập cảm biến chiều cao; mọi tín hiệu ra jack 4 mm, BNC, DB9 để đo và cấp tín hiệu. 9 bộ.',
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
      { src: IMG + 'arc-xgw.webp', cap: 'Mặt panel' },
      { src: IMG + 'xgw-open.webp', cap: 'Đi dây phía sau panel' },
      { src: IMG + 'xgw-setup.webp', cap: 'Loadbox đang đấu dây test' }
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
      { src: IMG + 'arc-wheel.webp', cap: 'PCBA cạnh layout Altium' },
      { src: IMG + 'wheel-test.webp', cap: 'Test với máy phát xung' },
      { src: IMG + 'wheel-box.webp', cap: 'Hộp hoàn thiện' },
      { src: IMG + 'wheel-batch.webp', cap: 'Lô hộp hoàn thiện' },
      { src: IMG + 'wheel-boards.webp', cap: 'Lô PCBA' },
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
      { src: IMG + 'arc-mhu.webp', cap: 'PCBA với tải loa và tản nhiệt' },
      { src: IMG + 'mhu-enclosure.webp', cap: 'Board lắp trong hộp' },
      { src: IMG + 'mhu-units.webp', cap: 'Lô hộp trước khi bàn giao' },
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
      { src: IMG + 'tb-cockpit.webp', cap: 'Mặt bench với các module' },
      { src: IMG + 'tb-box.webp', cap: 'Khung bench' },
      { src: IMG + 'tb-wiring.webp', cap: 'Đi dây bên trong' },
      { src: IMG + 'tb-mhu-board.webp', cap: 'Board MHU lắp trong bench, đấu harness và loa' }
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
    card: 'Breakout box mắc nối tiếp giữa wiring harness và ECU, đưa từng pin ra cặp jack 4 mm có jumper để đo, cấp tín hiệu, gắn tải và tạo lỗi hở mạch. Bản 91 / 105 pin, cáp adapter cho hơn 30 loại ECU.',
    overview:
      'Dùng khi validation và debug ECU: đo áp, dòng và quan sát tín hiệu trên từng pin mà không phải cắt harness; tháo jumper để ngắt đường tín hiệu, cấp tín hiệu hoặc mắc tải thay thế. Box dùng chung cho nhiều ECU, mỗi ECU một bộ cáp adapter nối qua inline connector 39 / 48 / 62 pin. Áp dụng cho VCU, BCM, Gateway, BMS, MHU, EPS, ESC, ACM, radar, camera, USS…',
    credit: 'Thiết kế, quản lý sản xuất và BOM; phần cơ khí hộp nhôm do bộ phận khác thực hiện.',
    challenges: [
      'Connector và pinout khác nhau giữa các ECU: tách thành box dùng chung và cáp adapter riêng, thống nhất inline connector nên đổi ECU chỉ cần đổi cáp.',
      'Chọn tiết diện dây 0.5 – 2.5 mm² theo dòng từng pin (nguồn, ngõ ra công suất, tín hiệu); đường CAN đi twisted pair.',
      'Một số connector đối ứng không có sẵn trên thị trường: tra part number housing / terminal, chế theo mẫu ECU và in 3D backshell.'
    ],
    outcome: 'Mỗi ECU có bộ hồ sơ gồm pinout (màu dây, tiết diện, loại I/O, nguồn cấp, dòng max), sơ đồ đấu nối box – cáp, nhãn dây và BOM connector / terminal, đủ để đặt hàng và lắp lại.',
    specs: [
      ['Chức năng', 'Đo tín hiệu, cấp tín hiệu, gắn tải, open circuit từng pin'],
      ['Kết cấu', 'Hộp nhôm, banana jack 4 mm + jumper, 91 / 105 pin'],
      ['Cáp', 'Adapter theo ECU, inline connector 39 / 48 / 62 pin'],
      ['Dây', '0.5 – 2.5 mm², twisted pair cho CAN'],
      ['Phạm vi', 'Hơn 30 loại ECU, nhiều dòng xe (2022 – 2024)']
    ],
    images: [
      { src: IMG + 'arc-bob.webp', cap: '' },
      { src: IMG + 'bob-box.webp', cap: 'Mặt jack' },
      { src: IMG + 'bob-harness.webp', cap: 'Harness đi kèm' },
      { src: IMG + 'bob-rig-cabin.webp', cap: 'Breakout box trên bàn test, đấu nối với dây xe' },
      { src: IMG + 'bob-rig-harness.webp', cap: 'Toàn cảnh bàn test với breakout box' },
      { src: IMG + 'bob-cable-set.webp', cap: 'Bộ cáp chuyển đổi đấu nối ECU' },
      { src: IMG + 'bob-cable-bundle.webp', cap: 'Bộ cáp đấu nối, đánh nhãn từng nhánh' }
    ]
  }
];

window.PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'software', label: 'Software' },
  { id: 'som', label: 'SoM' },
  { id: 'fpga', label: 'FPGA' },
  { id: 'iot', label: 'IoT' },
  { id: 'motor', label: 'Motor' },
  { id: 'power', label: 'Power' },
  { id: 'automotive', label: 'ECU Validation' }
];
