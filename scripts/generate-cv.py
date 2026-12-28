"""Regenerates public/haneen-el-sherbiny-cv.pdf (requires: pip install fpdf2)."""

import math
from fpdf import FPDF

FONTS = "/usr/local/share/fonts/geist"
INK = (11, 6, 32)
DEEP = (21, 11, 51)
AQUA = (99, 228, 255)
AQUA_DARK = (10, 138, 168)
VIOLET = (130, 83, 255)
BODY = (38, 34, 58)
MUTED = (102, 98, 124)
LINE = (221, 217, 236)
WHITE = (255, 255, 255)

pdf = FPDF(unit="mm", format="A4")
pdf.set_auto_page_break(False)
pdf.add_page()

pdf.add_font("GB", "", f"{FONTS}/Geist-Black.ttf")
pdf.add_font("GX", "", f"{FONTS}/Geist-ExtraBold.ttf")
pdf.add_font("GBo", "", f"{FONTS}/Geist-Bold.ttf")
pdf.add_font("GM", "", f"{FONTS}/Geist-Medium.ttf")
pdf.add_font("GR", "", f"{FONTS}/Geist-Regular.ttf")

W, H = 210, 297
M = 18


def star(cx, cy, r, color, rotation_deg=0):
    pts = []
    for i in range(8):
        radius = r if i % 2 == 0 else r * 0.32
        angle = math.radians(rotation_deg - 90 + i * 45)
        pts.append((cx + radius * math.cos(angle), cy + radius * math.sin(angle)))
    pdf.set_fill_color(*color)
    pdf.polygon(pts, style="F")


def spaced(text, x, y, spacing=1.2):
    pdf.set_char_spacing(spacing)
    pdf.text(x, y, text)
    pdf.set_char_spacing(0)


# ---------- Header band ----------
pdf.set_fill_color(*INK)
pdf.rect(0, 0, W, 74, style="F")

pdf.set_fill_color(*DEEP)
pdf.ellipse(158, 7, 72, 72, style="F")
pdf.set_draw_color(*AQUA)
pdf.set_line_width(0.5)
pdf.ellipse(158, 7, 72, 72, style="D")

star(183, 24, 6.6, AQUA, 12)
star(170, 37, 3.2, VIOLET, 20)
star(192, 45, 2, WHITE, 0)

pdf.set_text_color(*AQUA)
pdf.set_font("GBo", "", 8.5)
spaced("PORTFOLIO — 2026", M, 21, 2.6)

pdf.set_text_color(*WHITE)
pdf.set_font("GB", "", 27)
pdf.text(M, 37, "HANEEN EL SHERBINY")

pdf.set_text_color(*AQUA)
pdf.set_font("GX", "", 9.5)
spaced("SENIOR GRAPHIC DESIGNER  ·  SOCIAL MEDIA & DIGITAL CONTENT", M, 47.5, 0.95)

pdf.set_draw_color(*AQUA)
pdf.set_line_width(0.6)
pdf.line(M, 53.5, M + 26, 53.5)

pdf.set_text_color(224, 220, 242)
pdf.set_font("GM", "", 9.5)
pdf.text(M, 62.5, "012 038 70470")
pdf.text(M + 36, 62.5, "·")
pdf.text(M + 42, 62.5, "Egypt")
pdf.text(M + 60, 62.5, "·")
pdf.text(M + 66, 62.5, "Available for freelance & full-time")

# ---------- Body ----------
y = 88
content_w = W - 2 * M


def heading(num, title):
    global y
    pdf.set_font("GBo", "", 7.5)
    pdf.set_text_color(*AQUA_DARK)
    spaced(num, M, y, 1.6)
    pdf.set_font("GX", "", 10.5)
    pdf.set_text_color(*INK)
    spaced(title, M + 9, y, 1.4)
    pdf.set_draw_color(*LINE)
    pdf.set_line_width(0.3)
    pdf.line(M, y + 3, M + content_w, y + 3)
    y += 10


def para(text, size=9.8, line_h=5.4, color=BODY, font="GR"):
    global y
    pdf.set_font(font, "", size)
    pdf.set_text_color(*color)
    pdf.set_xy(M, y)
    pdf.multi_cell(content_w, line_h, text, align="L")
    y = pdf.get_y() + 2.5


heading("01", "PROFILE")
para(
    "Senior graphic designer specialized in social media and digital content creation. "
    "I focus on delivering visually engaging designs that combine creativity with marketing "
    "strategy. Passionate about continuous learning and using AI tools to enhance efficiency "
    "and generate innovative ideas.",
)

y += 2
heading("02", "EXPERIENCE")
pdf.set_font("GBo", "", 10.5)
pdf.set_text_color(*INK)
pdf.text(M, y, "Senior Graphic Designer — Social Media & Digital Content")
pdf.set_font("GM", "", 9)
pdf.set_text_color(*MUTED)
pdf.text(W - M - pdf.get_string_width("2022 — PRESENT"), y, "2022 — PRESENT")
y += 6
para(
    "Designing campaigns, brand identities and motion content for brands across food & beverage, "
    "retail and services — from concept and art direction to final delivery in Arabic and English.",
)

y += 2
heading("03", "CAPABILITIES")
caps = [
    "Social media design",
    "Campaign visuals",
    "Brand identity",
    "Motion & reels",
    "Arabic & English typography",
    "AI-assisted creative workflow",
]
col_w = content_w / 2
for i, cap in enumerate(caps):
    x = M + (i % 2) * col_w
    cy = y + (i // 2) * 6.4
    star(x + 1.6, cy - 1.1, 1.5, AQUA_DARK, 0)
    pdf.set_font("GR", "", 9.8)
    pdf.set_text_color(*BODY)
    pdf.text(x + 5, cy, cap)
y += 3 * 6.4 + 3

y += 2
heading("04", "TOOLKIT")
tools = [
    ("Design", "Photoshop · Illustrator · Figma"),
    ("Motion", "After Effects · Premiere Pro"),
    ("AI tools", "Midjourney · Firefly · Runway"),
]
for label, items in tools:
    pdf.set_font("GX", "", 8)
    pdf.set_text_color(*AQUA_DARK)
    pdf.set_xy(M, y - 3.2)
    pdf.cell(26, 5, label.upper())
    pdf.set_font("GR", "", 9.8)
    pdf.set_text_color(*BODY)
    pdf.text(M + 28, y, items)
    y += 6.6

y += 2
heading("05", "LANGUAGES")
pdf.set_font("GR", "", 9.8)
pdf.set_text_color(*BODY)
pdf.text(M, y, "Arabic — Native")
pdf.text(M + col_w, y, "English — Professional")

# ---------- Footer ----------
pdf.set_fill_color(*INK)
pdf.rect(0, H - 18, W, 18, style="F")
pdf.set_fill_color(*AQUA)
pdf.rect(0, H - 18, 4, 18, style="F")
star(W - M - 2.5, H - 9, 3.4, AQUA, 12)
pdf.set_font("GM", "", 8)
pdf.set_text_color(200, 196, 228)
pdf.text(M, H - 8, "Haneen El Sherbiny  ·  Senior Graphic Designer  ·  012 038 70470")

out = "/vercel/share/v0-project/public/haneen-el-sherbiny-cv.pdf"
pdf.output(out)
print("saved", out, "cursor y =", y)
