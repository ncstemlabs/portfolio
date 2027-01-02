# Builds the labelled page wireframe (SVG + PNG) from WIREFRAME.md labels.
import base64, re
from pathlib import Path
import resvg_py
from PIL import Image
import io

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path("/tmp/fonts")
reg = base64.b64encode((FONTS / "d_DejaVuSans.ttf").read_bytes()).decode()
bold = base64.b64encode((FONTS / "d_DejaVuSans-Bold.ttf").read_bytes()).decode()

W, H = 1400, 2480
INK, MUTED, BG, CARD, LINE = "#0b0b0d", "#9898a3", "#0b0b0d", "#151518", "#3a3a44"
FIX, KEEP, REMOVE = "#ff8a80", "#4fdcaa", "#c9a6ff"
out = []

def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def text(x, y, s, size=15, color=INK, weight="normal", anchor="start"):
    out.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" font-weight="{weight}" text-anchor="{anchor}" font-family="DejaVu Sans">{esc(s)}</text>')

def box(x, y, w, h, rx=14, fill=CARD, stroke=LINE, dash=None, sw=1.5):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

def line(x1, y1, x2, y2, color=LINE, sw=1.5, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    out.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{sw}"{d}/>')

def badge(x, y, label, color):
    out.append(f'<rect x="{x}" y="{y}" width="44" height="26" rx="13" fill="{color}"/>')
    text(x + 22, y + 18, label, 14, "#0b0b0d", "bold", "middle")

def callout(x, y, w, label, color, msg):
    # label pill + text box, left edge at x, top at y
    badge(x, y, label, color)
    size = 14
    # wrap msg to fit width w - 16
    words, lines, cur = msg.split(), [], ""
    maxc = int((w - 24) / (size * 0.70))
    for wd in words:
        if len(cur) + len(wd) + 1 > maxc:
            lines.append(cur); cur = wd
        else:
            cur = (cur + " " + wd).strip()
    lines.append(cur)
    h = 32 + 14 + len(lines) * 19 + 8
    out.append(f'<path d="M{x+22} {y+26} L{x+22} {y+32}" stroke="{color}" stroke-width="2"/>')
    out.append(f'<rect x="{x}" y="{y+32}" width="{w}" height="{h-32}" rx="10" fill="#101013" stroke="{color}" stroke-width="1.2"/>')
    for i, ln in enumerate(lines):
        text(x + 12, y + 32 + 22 + i * 19, ln, size, "#e6e6ea")
    return h

def lead(x1, y1, x2, y2, color, dot=True):
    out.append(f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{color}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>')
    if dot:
        out.append(f'<circle cx="{x2}" cy="{y2}" r="5" fill="{color}"/>')

# ---------- labels from WIREFRAME.md ----------
KEEPS = [("w1", "The folded-paper hero. The big title on the paper card is the strongest first look."),
         ("w2", "The \u201cNew here? Try Starfall\u201d link and the \u201cPick one for me\u201d button. A new visitor gets a start point right away."),
         ("w3", "The flagships with real stories (\u201cWhy I made it\u201d, \u201cHardest bug\u201d, \u201cWhat I learned\u201d). People trust a build more when they see the work behind it."),
         ("w4", "The STEM labs bento with a big card and small cards. It makes the labs the main event."),
         ("w5", "Chart tags that jump to the matching filter in More builds. The chart and the list now work together.")]
FIXES = [("f1", "The hero sub line says \u201c16 projects\u201d hard-coded in HTML. It should come from data.js so it never goes stale."),
         ("f2", "The flagships heading says \u201cFour I'm proud of.\u201d in HTML. It should follow the real flagship count and names."),
         ("f3", "The STEM sub line lists \u201cphysics, math, biology and machine learning\u201d. Keep it in sync when a new lab type is added."),
         ("f4", "\u201cAdd project\u201d placeholder slots take space in the STEM bento. When a real lab arrives, fill the slot or show the count."),
         ("f5", "The Focus node text says \u201cbiology\u201d only. It could also name the new Physics labs (Motion, Circular Motion) and MathLab Lesson 10.")]
REMOVES = [("r1", "The two \u201cAdd project\u201d placeholder cards. They look like empty content to a visitor."),
           ("r2", "The \u201cFor a smoother experience, view this site on a desktop.\u201d note. It tells phone users the site is not for them."),
           ("r3", "The \u201cShared Culture\u201d node with the \u201cNo downloads, no logins...\u201d text. It is vague and repeats the hero."),
           ("r4", "The uppercase \u201cDeployment feeds back into refinement\u201d label over the six steps. The loop line below already says it.")]

out.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">')
out.append(f'<defs><style>@font-face{{font-family:"DejaVu Sans";src:url(data:font/ttf;base64,{reg})}}@font-face{{font-family:"DejaVu Sans";font-weight:bold;src:url(data:font/ttf;base64,{bold})}}</style></defs>')
out.append(f'<rect width="{W}" height="{H}" fill="{BG}"/>')
text(40, 52, "ncstemlabs: page wireframe with notes", 30, "#f5f5f7", "bold")
text(40, 80, "Top to bottom page layout. Labels are notes only. Nothing on the page was changed for them.", 15, MUTED)

# key
kx, ky = 1120, 28
box(kx, ky, 240, 70, 10, "#101013", LINE)
text(kx + 12, ky + 22, "KEY", 12, MUTED, "bold")
for i, (lab, col, name) in enumerate([("f", FIX, "FIX"), ("w", KEEP, "KEEP"), ("r", REMOVE, "REMOVE")]):
    cx = kx + 12 + i * 76
    out.append(f'<circle cx="{cx+8}" cy="{ky+45}" r="8" fill="{col}"/>')
    text(cx + 22, ky + 50, name, 13, "#f5f5f7", "bold")

# page column
PX, PW = 40, 760
y = 108
def sec(eyebrow, title, h=120):
    global y
    box(PX, y, PW, h, 16)
    text(PX + 22, y + 30, eyebrow.upper(), 11, MUTED, "bold")
    text(PX + 22, y + 62, title, 20, "#f5f5f7", "bold")
    return y

# 1 top bar
y0 = sec("1 top bar", "ncstemlabs  |  links  |  GitHub  |  theme  |  colour  |  Contact", 64)
y += 64 + 14

# 2 hero
hy = y
box(PX, hy, PW, 190, 16)
text(PX + 22, hy + 30, "2 HERO", 11, MUTED, "bold")
out.append(f'<rect x="{PX+22}" y="{hy+44}" width="110" height="26" rx="13" fill="#1e1e23" stroke="{LINE}"/>')
text(PX + 77, hy + 61, "Game dev", 13, MUTED, "normal", "middle")
out.append(f'<rect x="{PX+22}" y="{hy+82}" width="420" height="70" rx="12" fill="#1b1b20" stroke="{KEEP}" stroke-width="2" transform="rotate(-1.2 {PX+230} {hy+117})"/>')
text(PX + 42, hy + 126, "ncstemlabs", 40, "#f5f5f7", "bold")
text(PX + 22, hy + 172, "16 projects, all live in your browser. No installs.", 15, "#d6d6dc")
text(PX + 520, hy + 100, "Explore the work \u2193", 14, MUTED)
y = hy + 190 + 14

# 3 live looks
ly = y
box(PX, ly, PW, 150, 16)
text(PX + 22, ly + 30, "3 LIVE LOOKS", 11, MUTED, "bold")
for i, n in enumerate(["Starfall clip", "Vector clip", "Riftline clip", "MALFORM clip"]):
    bx = PX + 22 + i * 182
    out.append(f'<rect x="{bx}" y="{ly+44}" width="170" height="90" rx="10" fill="#1e1e23" stroke="{LINE}"/>')
    text(bx + 85, ly + 94, n, 13, MUTED, "normal", "middle")
y = ly + 150 + 14

# 4 STEM bento
sy = y
box(PX, sy, PW, 210, 16, CARD, KEEP, None, 2)
text(PX + 22, sy + 30, "4 STEM LABS  (Science you can play with.)", 11, KEEP, "bold")
out.append(f'<rect x="{PX+22}" y="{sy+46}" width="360" height="146" rx="12" fill="#1e1e23" stroke="{LINE}"/>')
text(PX + 40, sy + 120, "Biosphere (big)", 15, "#f5f5f7", "bold")
for i, n in enumerate(["MathLab", "PhysLab"]):
    out.append(f'<rect x="{PX+400}" y="{sy+46+i*76}" width="140" height="66" rx="12" fill="#1e1e23" stroke="{LINE}"/>')
    text(PX + 470, sy + 84 + i * 76, n, 14, "#f5f5f7", "bold", "middle")
out.append(f'<rect x="{PX+556}" y="{sy+46}" width="88" height="66" rx="10" fill="none" stroke="{REMOVE}" stroke-width="2" stroke-dasharray="6 4"/>')
text(PX + 600, sy + 84, "+ Add", 12, REMOVE, "bold", "middle")
out.append(f'<rect x="{PX+556}" y="{sy+122}" width="88" height="66" rx="10" fill="none" stroke="{REMOVE}" stroke-width="2" stroke-dasharray="6 4"/>')
text(PX + 600, sy + 160, "+ Add", 12, REMOVE, "bold", "middle")
text(PX + 22, sy + 186, "physics, math, biology and machine learning", 13, "#ffb199")
y = sy + 210 + 14

# 5 flagships
fy = y
box(PX, fy, PW, 170, 16)
text(PX + 22, fy + 30, "5 FLAGSHIP PROJECTS", 11, MUTED, "bold")
text(PX + 22, fy + 62, "Four I'm proud of.", 20, "#ffb199", "bold")
for i in range(4):
    bx = PX + 22 + (i % 2) * 362
    by = fy + 78 + (i // 2) * 42
    out.append(f'<rect x="{bx}" y="{by}" width="348" height="34" rx="9" fill="#1e1e23" stroke="{LINE}"/>')
    text(bx + 12, by + 22, ["MALFORM", "PhysLab", "MathLab", "Vector"][i] + "  |  Why / Bug / Learned", 12, "#d6d6dc")
y = fy + 170 + 14

# 6 focus chart
cy = y
box(PX, cy, PW, 190, 16)
text(PX + 22, cy + 30, "6 FOCUS  (A Cross-Section)", 11, MUTED, "bold")
out.append(f'<circle cx="{PX+200}" cy="{cy+115}" r="34" fill="#1e1e23" stroke="{LINE}"/>')
text(PX + 200, cy + 119, "core", 12, MUTED, "normal", "middle")
nodes = [("01 Computation", PX + 60, cy + 60), ("02 Simulation", PX + 340, cy + 60), ("03 Tools", PX + 120, cy + 150), ("04 Shared Culture", PX + 380, cy + 150)]
for n, nx, ny in nodes:
    col = REMOVE if n.startswith("04") else LINE
    out.append(f'<rect x="{nx-56}" y="{ny-16}" width="112" height="32" rx="10" fill="#1e1e23" stroke="{col}" stroke-width="{2 if n.startswith("04") else 1.5}"/>')
    text(nx, ny + 4, n, 11, "#f5f5f7" if not n.startswith("04") else REMOVE, "bold", "middle")
    line(PX + 200, cy + 115, nx, ny, MUTED, 1)
text(PX + 520, cy + 70, "Tags jump to filter:", 12, KEEP, "bold")
for i, t in enumerate(["Starfall", "MALFORM", "PhysLab", "MathLab"]):
    out.append(f'<rect x="{PX+520}" y="{cy+80+i*22}" width="90" height="18" rx="9" fill="#16233f" stroke="{KEEP}"/>')
    text(PX + 565, cy + 93 + i * 22, t, 10, "#b3ccff", "bold", "middle")
text(PX + 22, cy + 180, "\"biology\" only in the node text", 12, "#ffb199")
y = cy + 190 + 14

# 7 how I build
wy = y
box(PX, wy, PW, 130, 16)
text(PX + 22, wy + 36, "Deployment feeds back into refinement", 11, REMOVE, "bold")
for i in range(6):
    cx = PX + 80 + i * 118
    out.append(f'<circle cx="{cx}" cy="{wy+80}" r="17" fill="#1e1e23" stroke="{LINE}"/>')
    text(cx, wy + 84, f"0{i+1}", 11, MUTED, "bold", "middle")
    if i < 5: line(cx + 17, wy + 80, cx + 101, wy + 80, MUTED, 1)
text(PX + PW - 22, wy + 116, "Build \u2192 Test \u2192 Refine \u2192 Release \u2192 Repeat", 12, MUTED, "normal", "end")
y = wy + 130 + 14

# 8 more builds
my = y
box(PX, my, PW, 200, 16)
text(PX + 22, my + 30, "8 MORE BUILDS", 11, MUTED, "bold")
out.append(f'<rect x="{PX+22}" y="{my+42}" width="304" height="30" rx="15" fill="#101013" stroke="{KEEP}" stroke-width="2"/>')
text(PX + 36, my + 62, "New here? Try Starfall \u2192  |  Pick one for me", 10, KEEP, "bold")
for i, c in enumerate(["All", "Games", "STEM", "Tools"]):
    out.append(f'<rect x="{PX+340+i*76}" y="{my+42}" width="68" height="28" rx="14" fill="#1e1e23" stroke="{LINE}"/>')
    text(PX + 374 + i * 76, my + 61, c, 12, MUTED, "normal", "middle")
out.append(f'<rect x="{PX+22}" y="{my+88}" width="716" height="94" rx="10" fill="#1e1e23" stroke="{LINE}"/>')
for i in range(3):
    for j in range(2):
        bx = PX + 34 + i * 236
        by = my + 98 + j * 42
        out.append(f'<rect x="{bx}" y="{by}" width="224" height="34" rx="8" fill="#151518" stroke="{LINE}"/>')
text(PX + 120, my + 120, "project card", 12, MUTED, "normal", "middle")
y = my + 200 + 14

# 9 contact + 10 footer
ey = y
box(PX, ey, PW, 100, 16)
text(PX + 22, ey + 30, "9 CONTACT", 11, MUTED, "bold")
text(PX + 22, ey + 62, "Let's talk.   nikhily.contact@gmail.com   [Copy]   [Share feedback \u2197]", 15, "#f5f5f7", "bold")
y = ey + 100 + 10
box(PX, y, PW, 46, 12, "#101013", LINE)
text(PX + 22, y + 28, "10 FOOTER  ncstemlabs \u00b7 built in public", 13, MUTED)
text(PX + PW - 22, y + 28, "back to top \u2191", 12, MUTED, "normal", "end")
PAGE_BOTTOM = y + 46

# ---------- callouts (right column) ----------
CX, CW = 830, 530
yy = 108
for lab, msg in KEEPS:
    bh = callout(CX, yy, CW, lab, KEEP, msg)
    line(CX, yy + 13, PX + PW + 8, yy + 13, KEEP, 2)
    yy += bh + 14
yy += 2
for lab, msg in FIXES:
    bh = callout(CX, yy, CW, lab, FIX, msg)
    yy += bh + 14
yy += 2
for lab, msg in REMOVES:
    bh = callout(CX, yy, CW, lab, REMOVE, msg)
    yy += bh + 14

text(40, H - 22, "Kept on the page: w1-w5. Notes only, not applied: f1-f5, r1-r4. Source: WIREFRAME.md", 14, MUTED)
out.append("</svg>")
svg = "\n".join(out)
(ROOT / "wireframe.svg").write_text(svg)
png = resvg_py.svg_to_bytes(svg_string=svg, font_dirs=["/tmp/fonts"], skip_system_fonts=True)

im = Image.open(io.BytesIO(png)); bg = Image.new("RGB", im.size, BG); bg.paste(im, mask=im.split()[3]); bg.save(ROOT / "wireframe.png")
print("wrote wireframe.svg and wireframe.png", len(png), "bytes", PAGE_BOTTOM)
