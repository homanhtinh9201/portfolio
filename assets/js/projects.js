window.PORTFOLIO_PROJECTS = [
  {
    id: "mp2",
    title: "SoM MPU MP2",
    category: "som",
    featured: true,
    thumb: "./assets/images/MP0.png",
    summary: "Dual-core Cortex-A35 + M33 module with LPDDR4, eMMC, and Linux-ready I/O for scalable edge systems.",
    problem: "Need a compact, production-ready MPU module that shortens carrier-board development while keeping high-bandwidth I/O.",
    approach: "Defined a dual-connector SoM pinout, validated power sequencing for LPDDR4/eMMC, and routed RGMII, MIPI, and USB 3.0 with controlled impedance.",
    outcome: "Drop-in compute module for Linux/edge-AI products with dual Gbit Ethernet and camera/display lanes.",
    specs: [
      "Arm dual-core Cortex-A35 + Cortex-M33",
      "32-Gbit LPDDR4, 64-Gbit eMMC v5.1",
      "2× Gbit Ethernet (RGMII)",
      "MIPI DSI + MIPI CSI-2",
      "USB 3.0 + 2× USB 2.0",
      "2× 100-pin board-to-board connectors"
    ],
    images: [
      "./assets/images/MP2d.jpg",
      "./assets/images/MP3d1.png",
      "./assets/images/MP3d2.png"
    ]
  },
  {
    id: "fpga-som",
    title: "SoM FPGA ATX7",
    category: "som",
    featured: true,
    thumb: "./assets/images/FPGA_SOM0.png",
    summary: "Artix-7 SoM with DDR3 and QSPI for high-speed embedded processing and carrier reuse.",
    problem: "FPGA projects needed a reusable compute island instead of redesigning memory and boot each time.",
    approach: "Integrated XC7A35T/100T/200T options with 32-bit DDR3, QSPI flash, and exposed high-speed I/O plus PCIe Gen2.",
    outcome: "Complete FPGA processing island for motion, acquisition, and signal-processing carriers.",
    specs: [
      "Artix-7 XC7A35T / 100T / 200T",
      "1 GByte (32-bit) DDR3 SDRAM",
      "16 MB QSPI Flash",
      "PCIe Gen2",
      "180× 3.3V + 15× 1.5V FPGA I/Os"
    ],
    images: [
      "./assets/images/FPGA_SOM.png",
      "./assets/images/FPGA_SOM1.png",
      "./assets/images/FPGA_SOM2.png"
    ]
  },
  {
    id: "pcie-fpga",
    title: "PCIe FPGA Base Card",
    category: "fpga",
    featured: true,
    thumb: "./assets/images/pcie.png",
    summary: "Artix-7 carrier with PCIe Gen2 ×4, USB 3.0 FIFO, motion I/O, and precision ADC/DAC.",
    problem: "Host systems needed low-latency FPGA acceleration with industrial motion and analog interfaces.",
    approach: "Built a base card around AC7A035 SoM with PCIe ×4, SuperSpeed USB FIFO, encoder/motor channels, and multi-channel DAS.",
    outcome: "Development/production board for HPC, DAQ, and motion-control workloads.",
    specs: [
      "AC7A035 SoM — AMD Artix-7 XC7A35T",
      "PCIe Gen2 ×4",
      "USB 3.0 SuperSpeed 32-bit FIFO",
      "6× motor driver + 6× encoder",
      "8× ±12V 16-bit ADC, 4× ±10V 12-bit DAC",
      "2× RS485, 2× CAN"
    ],
    images: [
      "./assets/images/PCIE_BaseCard2d.png",
      "./assets/images/PCIE_BaseCard1.png",
      "./assets/images/PCIE_BaseCard2.png",
      "./assets/images/PCIE_BaseCard3.png",
      "./assets/images/PCIE5.jpg"
    ]
  },
  {
    id: "egw32-p4",
    title: "ESP32-P4 7″ MIPI HMI Gateway",
    category: "iot",
    featured: true,
    thumb: "./assets/images/egw32-p4-assembly.png",
    summary: "ESP32-P4 + C6 gateway with 7″ MIPI-DSI touch HMI, camera, Ethernet RMII, and industrial field I/O.",
    problem: "Sites needed a Linux-class HMI gateway with modern wireless, local display, and mixed analog/digital control on one board.",
    approach: "Built around Waveshare ESP32-P4-Module (P4NRW32 + on-module C6): MIPI-DSI 7″ IPS + GT911, MIPI-CSI, LAN8742A RMII Ethernet, MCP3564R AI, and RS485/CAN selectable fieldbus.",
    outcome: "Compact HMI edge controller for dashboards, sensing, and plant-floor automation.",
    specs: [
      "ESP32-P4NRW32 + ESP32-C6 (Wi-Fi 6 / BLE 5 / Zigbee or Thread)",
      "7″ 1024×600 IPS MIPI-DSI + capacitive touch",
      "MIPI-CSI 2-lane camera FFC",
      "10/100 Ethernet RMII (LAN8742A)",
      "6× AI 4–20 mA / 0–10 V (MCP3564R), 4× opto DI, 2× relay",
      "RS485 or CAN (assembly option), 9–36 VDC"
    ],
    images: [
      "./assets/images/egw32-p4-enclosure.png",
      "./assets/images/egw32-p4-3d-top.png",
      "./assets/images/egw32-p4-3d-bot.png"
    ]
  },
  {
    id: "egw32-s3",
    title: "ESP32-S3 Dual-Radio Edge Gateway",
    category: "iot",
    featured: false,
    thumb: "./assets/images/egw32-s3-assembly.png",
    summary: "ESP32-S3 host + ESP32-C6 mesh co-processor with Ethernet, industrial I/O, and optional 4G / LoRa SKUs.",
    problem: "Commercial IIoT deployments needed a mid-tier gateway bridging Wi-Fi/BLE, Zigbee/Thread, Ethernet, and field sensors without a full industrial secure MCU platform.",
    approach: "Evolved the eNODE32 architecture: S3-N16R8 host, C6 radio co-processor, W5500 Ethernet, MCP3564 precision AI, RS485/CAN, and SKU options for EG915N 4G and LoRaWAN.",
    outcome: "Production-oriented edge gateway spanning wireless mesh, wired backhaul, and mixed I/O.",
    specs: [
      "ESP32-S3-WROOM-1U (16 MB Flash + 8 MB PSRAM)",
      "ESP32-C6 Zigbee 3.0 / Thread / BLE co-processor",
      "W5500 10/100 Ethernet + Wi-Fi 2.4 GHz",
      "Optional LTE Cat.1 (EG915N) and LoRaWAN SKUs",
      "4× AI 4–20 mA / 0–10 V (MCP3564), DI/DO/relay banks",
      "RS485 Modbus (+ isolated option), CAN, 7–36 VDC"
    ],
    images: [
      "./assets/images/egw32-s3-assembly.png",
      "./assets/images/egw32-s3-top.png",
      "./assets/images/egw32-s3-bot.png"
    ]
  },
  {
    id: "bldc-gan",
    title: "GaN BLDC Servo Driver Ø50",
    category: "motor",
    featured: true,
    thumb: "./assets/images/bldc-top.png",
    summary: "Round Ø50 mm BLDC/PMSM servo drive with 3× GaN half-bridges, inline current sense, and on-board magnetic encoder.",
    problem: "Robot joints and hub motors needed a compact high-efficiency drive that mounts behind the stator without a bulky Si MOSFET stage.",
    approach: "Replaced DRV8323 + discrete FETs with 3× LMG2100R044 GaN half-bridges, INA241 phase current sense, external RC dead-time, STM32G474 control, AS5047P encoder, and CAN-FD.",
    outcome: "Prototype Ø50 servo driver for actuators and wheel hubs, targeting 24–48 V and tens of amps continuous with proper heatsinking.",
    specs: [
      "10–51 VDC input (24–48 V recommended), XT30",
      "3× GaN half-bridge LMG2100R044 (DRV7163A footprint option)",
      "≤ 30 A peak phase / ~10–20 A rms continuous (thermal-limited)",
      "STM32G474 + AS5047P 14-bit magnetic encoder",
      "3× INA241 inline shunt sense, CAN-FD 5 Mbps",
      "Ø50 mm, 4-layer PCB, AUX1/AUX2 expansion"
    ],
    images: [
      "./assets/images/bldc-top.png",
      "./assets/images/bldc-bot.png",
      "./assets/images/bldc-housing.png",
      "./assets/images/bldc-wheel.png"
    ]
  },
  {
    id: "bcm",
    title: "BCM Loadbox",
    category: "automotive",
    featured: true,
    thumb: "./assets/images/BCM1.png",
    summary: "Body Control Module load simulation and measurement fixture for ECU test optimization.",
    problem: "BCM validation needed realistic actuator/sensor loads with accessible measurement points.",
    approach: "Engineered dense interconnect PCB and fixture layout to emulate loads and expose signals for DMM/scope analysis.",
    outcome: "Test asset used to find optimization potential during BCM bring-up and reliability testing.",
    specs: [
      "Actuator / sensor load simulation",
      "Measurement access for test instruments",
      "Automotive ECU validation fixture"
    ],
    images: [
      "./assets/images/bcm2d.PNG",
      "./assets/images/BCM3d1.png",
      "./assets/images/BCM3d2.png",
      "./assets/images/BCM4.jpg",
      "./assets/images/BCM8.jpg",
      "./assets/images/BCM1.jpg"
    ]
  },
  {
    id: "fpga-lcd",
    title: "FPGA Display Controller",
    category: "fpga",
    featured: false,
    thumb: "./assets/images/FPGALCD.png",
    summary: "Cyclone IV display controller for flexible signal processing and LVDS panel output.",
    problem: "Custom HMI needed flexible graphics/signal bridging not locked to a fixed SoC display pipeline.",
    approach: "Implemented Altera Cyclone IV based controller with LVDS output and adaptable interface mapping.",
    outcome: "Production display control board for embedded graphics applications.",
    specs: [
      "Altera Cyclone IV FPGA",
      "LVDS display output",
      "Flexible interface / graphics processing"
    ],
    images: [
      "./assets/images/LCD2d.PNG",
      "./assets/images/LCD3d1.png",
      "./assets/images/LCD3d2.png",
      "./assets/images/FPGA3.jpg",
      "./assets/images/FPGA1.jpg"
    ]
  },
  {
    id: "lte-node",
    title: "LTE-CAT1/NB Node",
    category: "iot",
    featured: false,
    thumb: "./assets/images/logger11.png",
    summary: "IP67 battery-powered cellular node with industrial I/O for remote sensor logging.",
    problem: "Field sites needed waterproof, low-power cellular logging with mixed analog/digital sensors.",
    approach: "Ultra-low-power Cortex-M4 design with CAT1/NB-IoT, dual SIM options, 4–20 mA inputs, and RS485/RS232.",
    outcome: "Rugged cellular node for industrial telemetry.",
    specs: [
      "Cortex-M4 ultra-low-power MCU",
      "LTE-CAT1 + NB-IoT",
      "Mini-SIM + eSIM",
      "4× 4–20 mA / 0–5 V AI",
      "2× DI + 2× DO, RS485, RS232",
      "5–30 VDC + 2000 mAh battery, IP67"
    ],
    images: [
      "./assets/images/Logger2D.png",
      "./assets/images/G103Rev4.2H3D.png",
      "./assets/images/G103Rev4.2H.png",
      "./assets/images/logger1.jpg",
      "./assets/images/logger2.jpg"
    ]
  },
  {
    id: "lora-node",
    title: "LoRa/Zigbee Sensor Node",
    category: "iot",
    featured: false,
    thumb: "./assets/images/iNode.png",
    summary: "Wireless sensor node with industrial I/O and optional LoRaWAN or Zigbee radio.",
    problem: "Distributed sensing needed flexible wireless backhaul without redesigning I/O each time.",
    approach: "Shared I/O platform with radio option (LoRa/Zigbee), RTD/4–20 mA, relays, and local display options.",
    outcome: "Modular wireless node for building and industrial sensing.",
    specs: [
      "LoRaWAN or Zigbee (hardware optional)",
      "4× AI + 2× PT100 RTD",
      "2× DI + 2× DO, 2× relay",
      "RS485",
      "4-inch LCD or 7-segment option"
    ],
    images: [
      "./assets/images/inode3d1.png",
      "./assets/images/inode3d2.png",
      "./assets/images/inode3d3.png",
      "./assets/images/inode11.png",
      "./assets/images/inode22.png"
    ]
  },
  {
    id: "eth-node",
    title: "Wi-Fi–Ethernet Sensor Node",
    category: "iot",
    featured: false,
    thumb: "./assets/images/eNode.png",
    summary: "Wired/wireless sensor node for plants that need Ethernet reliability plus Wi-Fi fallback.",
    problem: "Some installations require LAN connectivity with the same industrial I/O footprint as wireless nodes.",
    approach: "Reused sensor I/O architecture with Wi-Fi 802.11b/g/n and Fast Ethernet.",
    outcome: "Consistent node family across wireless and wired deployments.",
    specs: [
      "Wi-Fi 802.11b/g/n + Ethernet",
      "4× AI + 2× PT100",
      "2× DI + 2× DO, 2× relay",
      "RS485",
      "Display options"
    ],
    images: [
      "./assets/images/Enode2d.PNG",
      "./assets/images/enode-3d1.png",
      "./assets/images/enode-3d2.png",
      "./assets/images/enode-6.jpg",
      "./assets/images/enode-1.png"
    ]
  },
  {
    id: "ble-node",
    title: "Wi-Fi–BLE Sensor Node",
    category: "iot",
    featured: false,
    thumb: "./assets/images/BSEN.png",
    summary: "Battery-capable Wi-Fi/BLE sensor node for mixed digital and analog field inputs.",
    problem: "Compact installations needed dual wireless stacks with industrial I/O and optional battery.",
    approach: "ESP-class wireless design with 4–20 mA inputs, relays, RS485, and wide DC input.",
    outcome: "Flexible BLE/Wi-Fi node for retrofit sensing.",
    specs: [
      "Wi-Fi 802.11b/g/n + Bluetooth 5 BLE",
      "5–30 VDC + 2000 mAh battery",
      "4× AI, 2× DI + 2× DO",
      "2× relay, RS485"
    ],
    images: [
      "./assets/images/Bsen2d.PNG",
      "./assets/images/bsen-3d1.png",
      "./assets/images/bsen-3d2.png",
      "./assets/images/bsen-1.png",
      "./assets/images/bsen-3.jpg"
    ]
  },
  {
    id: "imu",
    title: "Wi-Fi–BLE IMU Sensor",
    category: "iot",
    featured: false,
    thumb: "./assets/images/IMU.png",
    summary: "Multi-axis motion sensing platform with Wi-Fi/BLE for platform attitude and vibration.",
    problem: "Motion platforms needed fused magnetometer, gyro, vibration, and inclinometer data over wireless.",
    approach: "Integrated multi-sensor IMU block with coin-cell backup and dual wireless uplink.",
    outcome: "Compact wireless IMU for condition monitoring and orientation.",
    specs: [
      "Wi-Fi + Bluetooth 5 BLE",
      "3-axis magnetometer ±50 gauss",
      "Vibration 0 Hz–6 kHz",
      "Gyroscope + inclinometer ±90°",
      "5 VDC + 1000 mAh coin battery"
    ],
    images: [
      "./assets/images/imu2d.PNG",
      "./assets/images/imu-3d1.png",
      "./assets/images/imu-3d2.png",
      "./assets/images/imu1.jpg",
      "./assets/images/imu2.jpg"
    ]
  },
  {
    id: "modbus-gw",
    title: "IoT Gateway Modbus",
    category: "iot",
    featured: false,
    thumb: "./assets/images/modbus0.png",
    summary: "ESP32-C5 Modbus gateway with dual-band Wi-Fi, Ethernet, isolated RS485, and industrial I/O.",
    problem: "Legacy Modbus devices needed a compact bridge to MQTT/HTTP cloud and modern Wi-Fi.",
    approach: "Rail-mount friendly design with isolated RS485, surge-protected Ethernet, opto DI, and 4–20 mA ADC.",
    outcome: "Industrial Modbus IoT gateway for automation and smart buildings.",
    specs: [
      "ESP32-C5",
      "Dual-band Wi-Fi 2.4/5 GHz",
      "10/100M RJ45, 2 kV surge",
      "Isolated RS485",
      "4× opto DI, 2× 4–20 mA / 0–10 V",
      "5–30 VDC, USB-C debug"
    ],
    images: [
      "./assets/images/modbus2d.jpg",
      "./assets/images/modbus1.png",
      "./assets/images/modbus2.png"
    ]
  },
  {
    id: "ccu",
    title: "CCU Loadbox",
    category: "automotive",
    featured: false,
    thumb: "./assets/images/CCU.png",
    summary: "Climate Control Unit load and sensor simulation for automotive ECU test benches.",
    problem: "CCU software/hardware validation required repeatable load behavior outside the vehicle.",
    approach: "Built dedicated loadbox PCB and harness interface for actuators, sensors, and measurement access.",
    outcome: "Stable CCU test fixture for development and optimization.",
    specs: ["Actuator/sensor simulation", "Measurement device access", "Climate Control Unit test phase"],
    images: [
      "./assets/images/ccu2d.PNG",
      "./assets/images/ccu_3d1.png",
      "./assets/images/ccu_3d2.png",
      "./assets/images/ccu4.jpg",
      "./assets/images/ccu1.jpg"
    ]
  },
  {
    id: "mhu",
    title: "MHU Loadbox",
    category: "automotive",
    featured: false,
    thumb: "./assets/images/MHU.png",
    summary: "Multimedia Head Unit loadbox for simulating vehicle-side loads during MHU bring-up.",
    problem: "MHU teams needed realistic peripheral loading without full vehicle harnesses.",
    approach: "Designed compact load/simulation board with clear measurement paths.",
    outcome: "Faster MHU test iterations with controlled electrical loads.",
    specs: ["MHU peripheral load simulation", "Instrument access", "Automotive HMI validation"],
    images: [
      "./assets/images/mhu2d.png",
      "./assets/images/mhu3d1.png",
      "./assets/images/mhu1.jpg",
      "./assets/images/mhu2.jpg",
      "./assets/images/mhu3.jpg"
    ]
  },
  {
    id: "testbench",
    title: "MHU Test Bench",
    category: "automotive",
    featured: false,
    thumb: "./assets/images/Testbench.png",
    summary: "Full cockpit-style MHU test bench with displays, controls, and multimedia peripherals.",
    problem: "Integration testing needed a vehicle-like multimedia environment on the lab floor.",
    approach: "Assembled chassis with cockpit display, rotary controls, speakers, and central electronics mounts.",
    outcome: "End-to-end MHU system test platform.",
    specs: ["Cockpit display + multi-function controls", "Speaker / multimedia peripherals", "Lab vehicle simulation"],
    images: [
      "./assets/images/TB1.jpg",
      "./assets/images/TB9.png",
      "./assets/images/TB10.png",
      "./assets/images/TB11.png",
      "./assets/images/TB2.jpg"
    ]
  },
  {
    id: "xgw",
    title: "XGW Loadbox",
    category: "automotive",
    featured: false,
    thumb: "./assets/images/XGW1.jpg",
    summary: "Gateway ECU loadbox for actuator/sensor simulation during network gateway validation.",
    problem: "Gateway ECU tests required controlled loads and observability across vehicle networks.",
    approach: "Purpose-built load fixture matching XGW I/O and measurement needs.",
    outcome: "Reliable gateway ECU test asset.",
    specs: ["Gateway ECU load simulation", "Sensor/actuator emulation", "Test-phase optimization"],
    images: [
      "./assets/images/XGW2.jpg",
      "./assets/images/XGW3.jpg",
      "./assets/images/XGW4.jpg",
      "./assets/images/XGW1.jpg"
    ]
  },
  {
    id: "bob",
    title: "Breakout Box",
    category: "automotive",
    featured: false,
    thumb: "./assets/images/BOB.png",
    summary: "In-harness breakout for probing, injecting, and load-testing ECU signal lines.",
    problem: "ECU wiring needed non-destructive access for measurement and fault injection.",
    approach: "Interrupted harness lines to banana sockets with jumper continuity for each net.",
    outcome: "Standard lab breakout for signal monitor/inject workflows.",
    specs: ["Per-line in/out sockets", "Jumper continuity", "Measure / inject / load simulation"],
    images: [
      "./assets/images/BOB3d1.png",
      "./assets/images/BOB3.jpg",
      "./assets/images/BOB10.jpg",
      "./assets/images/BOB8.jpg",
      "./assets/images/BOB1.png"
    ]
  },
  {
    id: "wheel",
    title: "Wheel Speed Translation Box",
    category: "automotive",
    featured: false,
    thumb: "./assets/images/Taxibox.png",
    summary: "Converts wheel-speed sensor pulses into CAN messages for taximeter / MHU fare logic.",
    problem: "MHU taximeter apps needed calibrated wheel-speed input as CAN rather than raw sensor pulses.",
    approach: "Designed pulse-to-CAN translation hardware between wheel-speed sensor and MHU.",
    outcome: "Production translation box for taxi fare calculation displays.",
    specs: ["Wheel-speed sensor input", "CAN message output", "MHU taximeter integration"],
    images: [
      "./assets/images/tx2d.PNG",
      "./assets/images/tx3d1.png",
      "./assets/images/tx3d2.png",
      "./assets/images/TX2.jpg",
      "./assets/images/tx4.jpg",
      "./assets/images/tx6.jpg"
    ]
  },
  {
    id: "led-driver",
    title: "60W LED Driver 12V/5A",
    category: "power",
    featured: false,
    thumb: "./assets/images/Led0.png",
    summary: "Isolated flyback LED driver with InnoSwitch3-EP, SR, and full fault protection.",
    problem: "Lighting products needed efficient universal-AC to 12 V / 5 A with robust protections.",
    approach: "65 kHz flyback with secondary-side SR, current limit, OVP/OTP/OLP/SCP around InnoSwitch3-EP.",
    outcome: "60 W isolated LED driver for high-power arrays.",
    specs: [
      "90–265 VAC input",
      "60 W / 12 VDC / 5 A isolated",
      "InnoSwitch3-EP flyback + SR",
      "65 kHz switching",
      "OCP / OLP / OTP / OVP / SCP"
    ],
    images: [
      "./assets/images/led1.jpg",
      "./assets/images/Led2.png",
      "./assets/images/Led3.png",
      "./assets/images/led4.jpg",
      "./assets/images/led5.jpg",
      "./assets/images/led6.jpg"
    ]
  }
];

window.PORTFOLIO_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "som", label: "SoM" },
  { id: "fpga", label: "FPGA" },
  { id: "iot", label: "IoT" },
  { id: "motor", label: "Motor" },
  { id: "power", label: "Power" },
  { id: "automotive", label: "Automotive" }
];
