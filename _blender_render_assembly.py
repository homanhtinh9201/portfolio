"""Blender Cycles: cool-gray HMI enclosure on dark studio floor."""
from pathlib import Path

import bpy
import mathutils

OUT_DIR = Path(r"E:\24.IOT\28.eGW32\P4\Rev1.0\3D")
STL = OUT_DIR / "Assembly1_tmp.stl"
RAW = OUT_DIR / "Assembly1_blender_body.png"


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.lights, bpy.data.cameras):
        for block in list(coll):
            coll.remove(block)


def setup_world():
    world = bpy.data.worlds.new("World")
    bpy.context.scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    bg = nt.nodes.new("ShaderNodeBackground")
    # Dark blue-gray studio — similar product feel to logger shots
    # Dark blue-gray studio (readable, not pure black)
    bg.inputs["Color"].default_value = (0.08, 0.10, 0.14, 1.0)
    bg.inputs["Strength"].default_value = 0.75
    out = nt.nodes.new("ShaderNodeOutputWorld")
    nt.links.new(bg.outputs[0], out.inputs[0])


def bezel_material():
    """Cool industrial gray — lighter than pure black, product-like."""
    mat = bpy.data.materials.new("Bezel")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    # Light industrial gray (clearly distinct from black studio)
    bsdf.inputs["Base Color"].default_value = (0.58, 0.62, 0.66, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.42
    bsdf.inputs["Metallic"].default_value = 0.08
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.45
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    return mat


def screen_glass_material():
    mat = bpy.data.materials.new("ScreenGlass")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.06, 0.09, 0.14, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.1
    if "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (0.04, 0.07, 0.12, 1.0)
        bsdf.inputs["Emission Strength"].default_value = 0.25
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    return mat


def floor_material():
    mat = bpy.data.materials.new("Floor")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.10, 0.12, 0.16, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.28
    bsdf.inputs["Metallic"].default_value = 0.04
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    return mat


def import_mesh():
    bpy.ops.wm.stl_import(filepath=str(STL))
    obj = bpy.context.selected_objects[0]
    obj.name = "Assembly"
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    obj.location = (0.0, 0.0, 0.0)
    obj.data.materials.clear()
    obj.data.materials.append(bezel_material())
    print("DIM", tuple(obj.dimensions), flush=True)
    return obj


def add_marker_plane(obj):
    cx, cy, cz = obj.location
    dx, dy, dz = obj.dimensions
    z = cz + dz * 0.5 - 1.0
    w, h = dx * 0.84, dy * 0.82
    mesh = bpy.data.meshes.new("GlassMesh")
    verts = [
        (cx - w / 2, cy - h / 2, z),
        (cx + w / 2, cy - h / 2, z),
        (cx + w / 2, cy + h / 2, z),
        (cx - w / 2, cy + h / 2, z),
    ]
    mesh.from_pydata(verts, [], [(0, 1, 2, 3)])
    mesh.update()
    glass = bpy.data.objects.new("ScreenGlass", mesh)
    bpy.context.collection.objects.link(glass)
    glass.data.materials.append(screen_glass_material())
    print("GLASS", (cx, cy, z), (w, h), flush=True)
    return glass


def add_floor(obj):
    dim = max(obj.dimensions)
    bpy.ops.mesh.primitive_plane_add(size=dim * 8, location=(0, 0, -obj.dimensions.z * 0.5 - 0.2))
    floor = bpy.context.object
    floor.name = "Floor"
    floor.data.materials.append(floor_material())
    return floor


def setup_camera(obj):
    bpy.ops.object.camera_add()
    cam = bpy.context.object
    bpy.context.scene.camera = cam
    dim = max(obj.dimensions)
    dist = dim * 1.5
    cam.location = (dist * 0.22, -dist * 0.72, dist * 1.08)
    direction = mathutils.Vector((0.0, 0.0, 0.0)) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = 60
    cam.data.clip_end = 100000
    return cam


def setup_lights(obj):
    dim = max(obj.dimensions)
    bpy.ops.object.light_add(type="AREA", location=(dim * 0.6, -dim * 1.0, dim * 1.5))
    key = bpy.context.object
    key.data.energy = 550
    key.data.size = dim * 1.2
    key.data.color = (1.0, 0.98, 0.95)

    bpy.ops.object.light_add(type="AREA", location=(-dim * 0.9, -dim * 0.3, dim * 0.9))
    fill = bpy.context.object
    fill.data.energy = 180
    fill.data.size = dim * 1.4
    fill.data.color = (0.75, 0.85, 1.0)

    bpy.ops.object.light_add(type="AREA", location=(0.0, dim * 0.8, dim * 0.5))
    rim = bpy.context.object
    rim.data.energy = 120
    rim.data.size = dim * 1.0


def render():
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 64
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 2400
    scene.render.resolution_y = 1600
    scene.view_settings.view_transform = "Filmic"
    scene.view_settings.look = "Medium Contrast"
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(RAW)
    prefs = bpy.context.preferences.addons.get("cycles")
    if prefs:
        try:
            cprefs = prefs.preferences
            cprefs.compute_device_type = "CUDA"
            for device in cprefs.devices:
                device.use = True
        except Exception:
            pass
    bpy.ops.render.render(write_still=True)


def main():
    clear_scene()
    setup_world()
    obj = import_mesh()
    add_floor(obj)
    add_marker_plane(obj)
    setup_lights(obj)
    setup_camera(obj)
    render()
    print("WROTE", RAW, flush=True)


if __name__ == "__main__":
    main()
