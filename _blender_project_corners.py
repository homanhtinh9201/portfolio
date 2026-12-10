"""Project ScreenGlass corners to pixels using the same camera as the body render."""
import json
from pathlib import Path

import bpy
import bpy_extras
import mathutils

OUT = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D\screen_quad.json")
STL = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D\Assembly1_tmp.stl")

# Match render script exactly
RES_X, RES_Y = 2400, 1600


def clear():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)


def setup():
    clear()
    bpy.ops.wm.stl_import(filepath=str(STL))
    obj = bpy.context.selected_objects[0]
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    obj.location = (0, 0, 0)
    cx, cy, cz = obj.location
    dx, dy, dz = obj.dimensions
    z = cz + dz * 0.5 - 1.0
    w, h = dx * 0.84, dy * 0.82
    # Same verts as render script
    verts = [
        (cx - w / 2, cy - h / 2, z),  # 0 BL in XY? actually -X -Y
        (cx + w / 2, cy - h / 2, z),  # 1 +X -Y
        (cx + w / 2, cy + h / 2, z),  # 2 +X +Y
        (cx - w / 2, cy + h / 2, z),  # 3 -X +Y
    ]
    # Camera same as render
    dim = max(obj.dimensions)
    dist = dim * 1.5
    bpy.ops.object.camera_add()
    cam = bpy.context.object
    bpy.context.scene.camera = cam
    cam.location = (dist * 0.22, -dist * 0.72, dist * 1.08)
    direction = mathutils.Vector((0.0, 0.0, 0.0)) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = 60
    scene = bpy.context.scene
    scene.render.resolution_x = RES_X
    scene.render.resolution_y = RES_Y
    scene.render.pixel_aspect_x = 1
    scene.render.pixel_aspect_y = 1
    bpy.context.view_layer.update()

    # Project
    coords = {}
    names = ["v0", "v1", "v2", "v3"]
    pixels = []
    for name, v in zip(names, verts):
        co = mathutils.Vector(v)
        ndc = bpy_extras.object_utils.world_to_camera_view(scene, cam, co)
        # ndc.x/y in 0..1 across camera frame; y=0 bottom
        px = ndc.x * RES_X
        py = (1.0 - ndc.y) * RES_Y
        pixels.append((px, py))
        coords[name] = {"world": list(v), "ndc": [ndc.x, ndc.y, ndc.z], "pixel": [px, py]}
        print(name, "pixel", px, py, "ndc", ndc.x, ndc.y, ndc.z)

    # Order for UI: TL, TR, BR, BL in image space (y down)
    # From camera, -Y is toward camera-ish; +Y away.
    # verts: 0=(-X,-Y), 1=(+X,-Y), 2=(+X,+Y), 3=(-X,+Y)
    # Image: typically 0 and 1 are bottom-ish or top depending camera
    labeled = list(zip(["v0", "v1", "v2", "v3"], pixels))
    # Sort by image y then x
    by_y = sorted(labeled, key=lambda t: t[1][1])
    top = sorted(by_y[:2], key=lambda t: t[1][0])
    bot = sorted(by_y[2:], key=lambda t: t[1][0])
    TL, TR = top[0][1], top[1][1]
    BL, BR = bot[0][1], bot[1][1]
    quad = {"TL": TL, "TR": TR, "BR": BR, "BL": BL, "res": [RES_X, RES_Y], "raw": coords}
    OUT.write_text(json.dumps(quad, indent=2))
    print("QUAD", quad["TL"], quad["TR"], quad["BR"], quad["BL"])


if __name__ == "__main__":
    setup()
