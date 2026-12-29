"""Renders the hook's open Bible, whose pages turn on the music's beat, as PNGs with a transparent background.
Run by book.sh: blender -b --factory-startup -P book.py -- <pages dir> <out dir> [frame ...]"""
import math, sys
from pathlib import Path
import bpy

args = sys.argv[sys.argv.index("--") + 1:]
pages, out = Path(args[0]), Path(args[1])
FPS, BEAT, END = 30, 0.48, 6.3  # the ink has left the frame by then
PH, NU, NV = 1.42, 40, 8  # a page is 1 wide and PH high; its grid

# ---- What turns when: (start, duration, direction, book it opens)
turns = [(2 * BEAT - 0.36, 0.62, 1, 1), (4 * BEAT - 0.36, 0.62, 1, 2)]
def riffle(start, books, way):
    for i, b in enumerate(books):
        turns.append((start + i * 0.05, 0.4, way, b))
riffle(5 * BEAT, [3, 5, 1, 4, 0, 3, 5, 1, 4, 2], 1)      # 2.40 s, with the second question
riffle(7 * BEAT, [4, 1, 5, 3, 2, 4, 1, 3, 5, 0], -1)     # 3.36 s
riffle(9 * BEAT, [2, 5, 1, 3, 4, 0, 5, 3, 2, 1], 1)   # 4.32 s
riffle(11 * BEAT, [3, 0, 4, 2, 5, 1, 3, 4, 2, 0], -1) # 5.28 s, on into the wipe
spreads = [0] + [t[3] for t in turns]
def stacking(i, e):
    """Keeps pages apart where they lie on each other: the first to leave is on top, and so is the last to land."""
    k = (i - 2) % 10 if i > 1 else 0  # its place in the riffle: ten pages each, after the two slow turns
    done = e if turns[i][2] > 0 else 1 - e
    return 0.004 + 0.003 * ((9 - k) * (1 - done) + k * done)

# ---- Scene
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
for engine in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
    try:
        scene.render.engine = engine
        break
    except TypeError:
        pass
scene.render.resolution_x, scene.render.resolution_y = 1080, 1200
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.eevee.taa_render_samples = 48
world = scene.world = bpy.data.worlds.new("World")
world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value, bg.inputs[1].default_value = (1, 0.93, 0.9, 1), 0.55

def rgb(h):
    return tuple(((int(h[i:i + 2], 16) / 255 + 0.055) / 1.055) ** 2.4 for i in (0, 2, 4)) + (1,)

def material(name, colour, rough=0.85):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    p.inputs["Base Color"].default_value, p.inputs["Roughness"].default_value = colour, rough
    p.inputs["Specular IOR Level"].default_value = 0.2
    return m, p

images = {}
def image(book, side):
    if (book, side) not in images:
        images[book, side] = bpy.data.images.load(str((pages / f"{book}-{side}.png").resolve()))
    return images[book, side]

def paper(name, two_sided=False):
    """A printed page. Returns its material and image nodes: the top, and the underside of a turning page."""
    m, p = material(name, (1, 1, 1, 1))
    nodes, link = m.node_tree.nodes, m.node_tree.links.new
    top = nodes.new("ShaderNodeTexImage")
    if not two_sided:
        link(top.outputs[0], p.inputs["Base Color"])
        return m, [top]
    under, geo, mix = nodes.new("ShaderNodeTexImage"), nodes.new("ShaderNodeNewGeometry"), nodes.new("ShaderNodeMixRGB")
    uv, flip = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeMapping")
    flip.inputs["Scale"].default_value, flip.inputs["Location"].default_value = (-1, 1, 1), (1, 0, 0)
    link(uv.outputs["UV"], flip.inputs[0]); link(flip.outputs[0], under.inputs[0])
    link(geo.outputs["Backfacing"], mix.inputs[0]); link(top.outputs[0], mix.inputs[1]); link(under.outputs[0], mix.inputs[2])
    link(mix.outputs[0], p.inputs["Base Color"])
    return m, [top, under]

def mesh(name, verts, faces, mats, uvs=None, face_mats=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    for m in mats:
        me.materials.append(m)
    if uvs:
        layer = me.uv_layers.new()
        for loop in me.loops:
            layer.data[loop.index].uv = uvs[loop.vertex_index]
    for i, f in enumerate(me.polygons):
        f.use_smooth = True
        if face_mats:
            f.material_index = face_mats[i]
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob

# ---- The two halves of the book: pages rise out of the fold, then lie almost flat
LIFT, THICK = 0.13, 0.12
def height(x):
    return LIFT * (1 - math.exp(-x / 0.09)) * (1 - 0.35 * x * x)
def slope(x):
    return math.atan((height(x + 1e-3) - height(x)) / 1e-3)
edge, edge_p = material("Page edges", rgb("EADCDF"))
stripes = edge.node_tree.nodes.new("ShaderNodeTexWave")  # the edges of the pages under the top one
stripes.bands_direction = "Z"; stripes.inputs["Scale"].default_value = 14; stripes.inputs["Distortion"].default_value = 1.5
ramp = edge.node_tree.nodes.new("ShaderNodeValToRGB")
ramp.color_ramp.elements[0].color, ramp.color_ramp.elements[1].color = rgb("B79CA0"), rgb("FFF5F2")
geo = edge.node_tree.nodes.new("ShaderNodeNewGeometry")
edge.node_tree.links.new(geo.outputs["Position"], stripes.inputs[0])
edge.node_tree.links.new(stripes.outputs[0], ramp.inputs[0]); edge.node_tree.links.new(ramp.outputs[0], edge_p.inputs["Base Color"])

still = {}
for side, way in (("left", -1), ("right", 1)):
    top_mat, (still[side],) = paper(f"Top {side}")
    xs = [i / NU for i in range(NU + 1)]
    v, uv = [], []
    for x in xs:
        for y in (-PH / 2, PH / 2):
            v.append((way * x, y, height(x))); uv.append((x if way > 0 else 1 - x, y / PH + 0.5))
    faces = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1)[::way] for i in range(NU)]
    mesh(f"Top {side}", v, faces, [top_mat], uv)
    v = [(way * x, y, z) for x in xs for y in (-PH / 2, PH / 2) for z in (-THICK, height(x) - 0.002)]
    faces = [(4 * i + k, 4 * i + 4 + k, 4 * i + 5 + k, 4 * i + 1 + k) for i in range(NU) for k in (0, 2)]
    faces.append((4 * NU, 4 * NU + 2, 4 * NU + 3, 4 * NU + 1))
    mesh(f"Edges {side}", v, faces, [edge])
cover, _ = material("Cover", rgb("7F0032"), 0.5)
bpy.ops.mesh.primitive_cube_add(location=(0, 0, -THICK - 0.025))
ob = bpy.context.object
ob.scale = (1.05, PH / 2 + 0.05, 0.025)
ob.data.materials.append(cover)
bpy.ops.object.transform_apply(scale=True)
bevel = ob.modifiers.new("Bevel", "BEVEL"); bevel.width, bevel.segments = 0.02, 4

# ---- Turning pages
sheets = []
for i, (start, length, way, book) in enumerate(turns):
    m, nodes = paper(f"Sheet {i}", True)
    before = spreads[i]
    a, b = (before, book) if way > 0 else (book, before)  # the book on the page's right side, then on its left side
    nodes[0].image, nodes[1].image = image(a, "right"), image(b, "left")
    uv = [(u / NU, w / NV) for u in range(NU + 1) for w in range(NV + 1)]
    n = NV + 1
    faces = [(u * n + w, (u + 1) * n + w, (u + 1) * n + w + 1, u * n + w + 1) for u in range(NU) for w in range(NV)]
    sheets.append(mesh(f"Sheet {i}", [(0, 0, 0)] * len(uv), faces, [m], uv))

def ease(x):
    x = min(1, max(0, x))
    return x * x * (3 - 2 * x)

def bend(ob, p, fast, i):
    """Lays a page at p (0: flat on the right, 1: flat on the left). A slow page is lifted by its edge, a fast one drags it."""
    co = []
    for u in range(NU + 1):
        for w in range(NV + 1):
            co.append([0, (w / NV - 0.5) * PH, 0])
    for w in range(NV + 1):
        x = z = 0
        for u in range(NU + 1):
            s, lag = u / NU, 0.45
            along = (1 - s) if not fast else s
            e = ease(p * (1 + lag + 0.1) - lag * along - 0.1 * w / NV)
            rest = slope(s)
            angle = rest + (math.pi - 2 * rest) * e
            if u:
                x += math.cos(angle) / NU; z += math.sin(angle) / NU
            co[u * (NV + 1) + w][0] = x
            co[u * (NV + 1) + w][2] = max(z, height(min(1, abs(x)))) + stacking(i, e)
    ob.data.vertices.foreach_set("co", [c for v in co for c in v])
    ob.data.update()

# ---- Light and camera
def look(ob, at=(0, 0, 0)):
    import mathutils
    ob.rotation_euler = (mathutils.Vector(at) - ob.location).to_track_quat("-Z", "Y").to_euler()
for loc, power, size in (((-2.2, 1.6, 3.6), 95, 1.6), ((2.4, -2.2, 2.6), 42, 3)):
    lamp = bpy.data.lights.new("Light", "AREA")
    lamp.energy, lamp.size, lamp.color = power, size, (1, 0.95, 0.9)
    ob = bpy.data.objects.new("Light", lamp); ob.location = loc; look(ob); scene.collection.objects.link(ob)
cam = bpy.data.cameras.new("Camera")
cam.sensor_fit = "HORIZONTAL"
TILT, FAR = math.radians(33), 6
cam.angle = 2 * math.atan(2.42 / 2 / FAR)
ob = bpy.data.objects.new("Camera", cam)
AIM = (0, 0.16, 0)
ob.location = (0, AIM[1] - FAR * math.sin(TILT), FAR * math.cos(TILT)); look(ob, AIM)
scene.collection.objects.link(ob); scene.camera = ob

# ---- Render
for f in [int(a) for a in args[2:]] or range(round(END * FPS)):
    t, left, right = f / FPS, 0, 0
    for i, (start, length, way, book) in enumerate(turns):
        p = (t - start) / length
        sheets[i].hide_render = not 0 < p < 1
        if p > 0:  # lifted: it uncovers the next page
            if way > 0: right = book
            else: left = book
        if p >= 1:  # landed
            if way > 0: left = book
            else: right = book
        if 0 < p < 1:
            bend(sheets[i], ease(p) if way > 0 else 1 - ease(p), length < 0.5, i)
    still["left"].image, still["right"].image = image(left, "left"), image(right, "right")
    scene.render.filepath = str(out / f"{f:04d}.png")
    bpy.ops.render.render(write_still=True)
