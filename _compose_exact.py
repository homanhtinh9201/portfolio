import json
from pathlib import Path
from PIL import Image, ImageFilter
import numpy as np

BODY = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D\Assembly1_blender_body.png")
UI = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D\hmi_ui_panel.png")
QUAD = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D\screen_quad.json")
OUT = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D\Assembly1_hmi.png")
PORT = Path(r"e:\1.TINH\Git\portfolio\assets\images\egw32-p4-assembly.png")

q = json.loads(QUAD.read_text())
TL, TR, BR, BL = map(tuple, (q["TL"], q["TR"], q["BR"], q["BL"]))
c = ((TL[0]+TR[0]+BR[0]+BL[0])/4, (TL[1]+TR[1]+BR[1]+BL[1])/4)
def inset(p, t=0.03):
    return (p[0]+(c[0]-p[0])*t, p[1]+(c[1]-p[1])*t)
dst = [inset(TL), inset(TR), inset(BR), inset(BL)]

body = Image.open(BODY).convert("RGBA")
ui = Image.open(UI).convert("RGBA")
pw, ph = ui.size

def find_coeffs(src, dst):
    matrix=[]
    for s,d in zip(src,dst):
        matrix.append([d[0], d[1], 1, 0,0,0, -s[0]*d[0], -s[0]*d[1]])
        matrix.append([0,0,0, d[0], d[1], 1, -s[1]*d[0], -s[1]*d[1]])
    A=np.array(matrix,float); B=np.array([p for s in src for p in s], float)
    return tuple(np.linalg.lstsq(A,B,rcond=None)[0].tolist())

coeffs = find_coeffs([(0,0),(pw,0),(pw,ph),(0,ph)], dst)
warped = ui.transform(body.size, Image.Transform.PERSPECTIVE, coeffs, Image.Resampling.BICUBIC)
# Soft edge mask
alpha = warped.split()[-1].filter(ImageFilter.GaussianBlur(1.0))
warped.putalpha(alpha)
out = Image.alpha_composite(body, warped).convert("RGB")
out.save(OUT, quality=95)
out.save(PORT, quality=95)
print("ok", PORT.stat().st_size)
