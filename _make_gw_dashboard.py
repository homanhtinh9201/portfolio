"""IoT Gateway dashboard UI for eGW32-P4 HMI — 1280x750."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D\hmi_ui_panel.png")
W, H = 1280, 750

# Palette — industrial IoT dashboard
BG = (14, 22, 34)
PANEL = (22, 34, 52)
PANEL2 = (28, 42, 64)
LINE = (48, 78, 118)
TEXT = (232, 238, 246)
MUTED = (140, 160, 185)
ACCENT = (46, 140, 230)
GOOD = (46, 190, 130)
WARN = (230, 170, 60)
BAD = (220, 80, 80)


def font(size, bold=False):
    name = r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf"
    try:
        return ImageFont.truetype(name, size)
    except Exception:
        return ImageFont.load_default()


def round_rect(d, xy, r, fill, outline=None, width=1):
    d.rounded_rectangle(xy, radius=r, fill=fill, outline=outline, width=width)


def sparkline(d, x, y, w, h, values, color):
    if len(values) < 2:
        return
    mn, mx = min(values), max(values)
    span = max(mx - mn, 1e-6)
    pts = []
    for i, v in enumerate(values):
        px = x + i * (w - 1) / (len(values) - 1)
        py = y + h - (v - mn) / span * (h - 2) - 1
        pts.append((px, py))
    d.line(pts, fill=color, width=2)
    # fill under
    poly = pts + [(pts[-1][0], y + h), (pts[0][0], y + h)]
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.polygon(poly, fill=color + (40,))
    return overlay


def main():
    img = Image.new("RGBA", (W, H), BG + (255,))
    d = ImageDraw.Draw(img)

    # subtle vertical gradient
    for y in range(H):
        t = y / (H - 1)
        c = (
            int(BG[0] + 8 * t),
            int(BG[1] + 10 * t),
            int(BG[2] + 14 * t),
            255,
        )
        d.line([(0, y), (W, y)], fill=c)

    f_title = font(28, True)
    f_h = font(18, True)
    f_b = font(22, True)
    f_m = font(16)
    f_s = font(13)
    f_xs = font(11)

    # Header bar
    round_rect(d, [16, 14, W - 16, 78], 12, PANEL, LINE, 1)
    d.text((36, 28), "eGW32-P4", fill=TEXT, font=f_title)
    d.text((170, 36), "Edge IoT Gateway", fill=MUTED, font=f_m)
    # online pill
    round_rect(d, [980, 30, 1250, 62], 14, (20, 55, 45), GOOD, 1)
    d.ellipse([996, 40, 1012, 56], fill=GOOD)
    d.text((1024, 36), "ONLINE  ·  ETH + Wi-Fi 6", fill=TEXT, font=f_s)
    d.text((36, 56), "Site: Plant A  ·  FW 1.4.2  ·  14:32", fill=MUTED, font=f_xs)

    # KPI cards
    kpis = [
        ("Devices", "128", "online / 136", GOOD),
        ("Uplink", "42", "msg/min", ACCENT),
        ("Alarms", "2", "active", WARN),
        ("VIN", "24.1", "V DC", GOOD),
    ]
    card_w = 290
    for i, (title, val, sub, col) in enumerate(kpis):
        x0 = 16 + i * (card_w + 14)
        y0 = 96
        round_rect(d, [x0, y0, x0 + card_w, y0 + 118], 12, PANEL, LINE, 1)
        d.text((x0 + 18, y0 + 14), title.upper(), fill=MUTED, font=f_xs)
        d.text((x0 + 18, y0 + 40), val, fill=TEXT, font=font(36, True))
        d.text((x0 + 18, y0 + 86), sub, fill=col, font=f_s)

    # Left: traffic chart panel
    round_rect(d, [16, 232, 760, 470], 12, PANEL, LINE, 1)
    d.text((36, 246), "Uplink traffic (last 60 min)", fill=TEXT, font=f_h)
    d.text((620, 248), "MQTT / Modbus", fill=MUTED, font=f_xs)
    # grid
    for i in range(5):
        yy = 290 + i * 32
        d.line([(40, yy), (740, yy)], fill=(35, 50, 72), width=1)
    vals = [12, 18, 15, 22, 28, 25, 31, 27, 35, 42, 38, 40, 36, 44, 41, 48, 45, 42, 50, 46, 43, 47, 52, 49]
    overlay = sparkline(d, 40, 286, 700, 150, vals, ACCENT)
    if overlay:
        img = Image.alpha_composite(img, overlay)
        d = ImageDraw.Draw(img)
    d.text((40, 444), "0", fill=MUTED, font=f_xs)
    d.text((700, 444), "now", fill=MUTED, font=f_xs)

    # Right: network stack
    round_rect(d, [780, 232, W - 16, 470], 12, PANEL, LINE, 1)
    d.text((800, 246), "Backhaul", fill=TEXT, font=f_h)
    nets = [
        ("Ethernet", "100 Mbps", "OK", GOOD),
        ("Wi-Fi 6", "Ch 36 · -51 dBm", "OK", GOOD),
        ("Zigbee / Thread", "Coordinator", "OK", GOOD),
        ("RS485 Modbus", "1 bus · 14 slaves", "OK", GOOD),
        ("CAN / RS485 opt.", "Idle", "—", MUTED),
    ]
    for i, (name, detail, st, col) in enumerate(nets):
        y = 286 + i * 34
        d.text((800, y), name, fill=TEXT, font=f_m)
        d.text((800, y + 16), detail, fill=MUTED, font=f_xs)
        round_rect(d, [1120, y + 4, 1248, y + 28], 10, PANEL2, col, 1)
        d.text((1140, y + 6), st, fill=col, font=f_s)

    # Bottom: I/O matrix
    round_rect(d, [16, 488, 760, 640], 12, PANEL, LINE, 1)
    d.text((36, 500), "Field I/O", fill=TEXT, font=f_h)
    # DI
    d.text((36, 536), "DI", fill=MUTED, font=f_xs)
    for i in range(4):
        x = 70 + i * 48
        on = i < 3
        fill = GOOD if on else (40, 50, 65)
        d.rounded_rectangle([x, 532, x + 36, 564], radius=6, fill=fill)
        d.text((x + 10, 538), str(i + 1), fill=TEXT if on else MUTED, font=f_s)
    # Relay
    d.text((280, 536), "Relay", fill=MUTED, font=f_xs)
    for i, on in enumerate([False, True]):
        x = 330 + i * 70
        fill = WARN if on else (40, 50, 65)
        d.rounded_rectangle([x, 532, x + 58, 564], radius=6, fill=fill)
        d.text((x + 14, 538), f"R{i+1}", fill=TEXT, font=f_s)
    # AI bars
    d.text((36, 580), "AI 4–20 mA / 0–10 V", fill=MUTED, font=f_xs)
    ais = [("AI1", 12.4, 20, "mA"), ("AI2", 5.12, 10, "V"), ("AI3", 8.7, 20, "mA"), ("VIN", 24.1, 36, "V")]
    for i, (name, val, full, unit) in enumerate(ais):
        x = 36 + i * 180
        d.text((x, 600), f"{name}  {val} {unit}", fill=TEXT, font=f_xs)
        d.rounded_rectangle([x, 618, x + 150, 630], radius=4, fill=(40, 50, 65))
        ww = int(150 * min(val / full, 1.0))
        d.rounded_rectangle([x, 618, x + ww, 630], radius=4, fill=ACCENT)

    # Alerts panel
    round_rect(d, [780, 488, W - 16, 640], 12, PANEL, LINE, 1)
    d.text((800, 500), "Alarms", fill=TEXT, font=f_h)
    alarms = [
        (WARN, "AI3 high", "Tank B · 18.2 mA"),
        (WARN, "Relay1 timeout", "Pump starter"),
        (MUTED, "No critical", "System nominal"),
    ]
    for i, (col, title, sub) in enumerate(alarms):
        y = 536 + i * 32
        d.ellipse([800, y + 4, 814, y + 18], fill=col)
        d.text((826, y), title, fill=TEXT, font=f_s)
        d.text((826, y + 14), sub, fill=MUTED, font=f_xs)

    # Footer nav
    round_rect(d, [16, 656, W - 16, 734], 12, PANEL2, LINE, 1)
    tabs = [("Dashboard", True), ("Devices", False), ("I/O", False), ("Network", False), ("System", False)]
    tw = 230
    for i, (lab, on) in enumerate(tabs):
        x = 36 + i * (tw + 12)
        fill = ACCENT if on else PANEL
        round_rect(d, [x, 672, x + tw, 718], 10, fill, LINE if not on else ACCENT, 1)
        d.text((x + 55, 684), lab, fill=TEXT, font=f_m)

    # top glass highlight
    hi = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    hd = ImageDraw.Draw(hi)
    hd.rectangle([0, 0, W, 36], fill=(255, 255, 255, 22))
    img = Image.alpha_composite(img, hi)

    img.convert("RGB").save(OUT, quality=95)
    print("UI", OUT, OUT.stat().st_size)


if __name__ == "__main__":
    main()
