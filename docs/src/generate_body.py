"""
Nihongo with Nikki - Site & Codebase Overview (body PDF, ReportLab)

Chapter Numbering Plan (Step 3.5 - cover/TOC are never numbered):
| Outline Index | Type    | Chapter # | Title                       |
|---------------|---------|-----------|-----------------------------|
| 1             | cover   | -         | Cover (separate HTML/PDF)   |
| 2             | content | 1         | The Platform at a Glance    |
| 3             | content | 2         | Feature Tour                |
| 4             | content | 3         | Site Architecture           |
| 5             | content | 4         | Codebase by the Numbers     |
| 6             | content | 5         | Technology Stack            |
| 7             | content | 6         | Build & Deployment          |
"""
import os
import sys

PDF_SKILL_DIR = "/home/z/my-project/skills/pdf"
sys.path.insert(0, os.path.join(PDF_SKILL_DIR, "scripts"))

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch
from reportlab.lib.enums import TA_JUSTIFY, TA_LEFT, TA_CENTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    Image, KeepTogether, CondPageBreak, HRFlowable,
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from PIL import Image as PILImage

# ---------------------------------------------------------------- fonts
FONT_DIR = "/usr/share/fonts"
pdfmetrics.registerFont(TTFont("NotoSerifSC", f"{FONT_DIR}/truetype/noto-serif-sc/NotoSerifSC-Regular.ttf"))
pdfmetrics.registerFont(TTFont("NotoSerifSC-Bold", f"{FONT_DIR}/truetype/noto-serif-sc/NotoSerifSC-Bold.ttf"))
pdfmetrics.registerFont(TTFont("FreeSerif", f"{FONT_DIR}/truetype/freefont/FreeSerif.ttf"))
pdfmetrics.registerFont(TTFont("FreeSerif-Bold", f"{FONT_DIR}/truetype/freefont/FreeSerifBold.ttf"))
pdfmetrics.registerFont(TTFont("FreeSerif-Italic", f"{FONT_DIR}/truetype/freefont/FreeSerifItalic.ttf"))
pdfmetrics.registerFont(TTFont("FreeSerif-BoldItalic", f"{FONT_DIR}/truetype/freefont/FreeSerifBoldItalic.ttf"))
pdfmetrics.registerFont(TTFont("DejaVuSans", f"{FONT_DIR}/truetype/dejavu/DejaVuSansMono.ttf"))
registerFontFamily("NotoSerifSC", normal="NotoSerifSC", bold="NotoSerifSC-Bold")
registerFontFamily("FreeSerif", normal="FreeSerif", bold="FreeSerif-Bold",
                   italic="FreeSerif-Italic", boldItalic="FreeSerif-BoldItalic")
registerFontFamily("DejaVuSans", normal="DejaVuSans", bold="DejaVuSans")

from pdf import install_font_fallback
install_font_fallback()

# ------------------------------------------------- cascade palette (pasted)
from reportlab.lib import colors

PAGE_BG       = colors.HexColor('#f0f0ef')
SECTION_BG    = colors.HexColor('#ececea')
CARD_BG       = colors.HexColor('#efeeec')
TABLE_STRIPE  = colors.HexColor('#f4f4f3')
HEADER_FILL   = colors.HexColor('#504934')
COVER_BLOCK   = colors.HexColor('#796e4a')
BORDER        = colors.HexColor('#d1cfc6')
ICON          = colors.HexColor('#a58d45')
ACCENT        = colors.HexColor('#8c7325')
ACCENT_2      = colors.HexColor('#7d67be')
TEXT_PRIMARY  = colors.HexColor('#22211f')
TEXT_MUTED    = colors.HexColor('#8f8d86')

TABLE_HEADER_COLOR = HEADER_FILL
TABLE_HEADER_TEXT  = colors.white
TABLE_ROW_EVEN     = colors.white
TABLE_ROW_ODD      = TABLE_STRIPE

# ---------------------------------------------------------------- layout
OUT = "/home/z/my-project/docs/src/body.pdf"
MARGIN = 0.9 * inch
PAGE_W, PAGE_H = A4
AVAIL_W = PAGE_W - 2 * MARGIN
AVAIL_H = PAGE_H - 2 * MARGIN
H1_ORPHAN = AVAIL_H * 0.25

DOC_TITLE = "Nihongo with Nikki - Site & Codebase Overview"

def on_page(canvas, doc):
    canvas.saveState()
    # header: muted title left + accent rule
    canvas.setFont("FreeSerif", 7.5)
    canvas.setFillColor(TEXT_MUTED)
    canvas.drawString(MARGIN, PAGE_H - 0.55 * inch, DOC_TITLE)
    canvas.setStrokeColor(ACCENT)
    canvas.setLineWidth(1.2)
    canvas.line(MARGIN, PAGE_H - 0.62 * inch, PAGE_W - MARGIN, PAGE_H - 0.62 * inch)
    # footer: author left + page right, light rule above
    canvas.setStrokeColor(BORDER)
    canvas.setLineWidth(0.5)
    canvas.line(MARGIN, 0.62 * inch, PAGE_W - MARGIN, 0.62 * inch)
    canvas.setFont("FreeSerif", 7.5)
    canvas.setFillColor(TEXT_MUTED)
    canvas.drawString(MARGIN, 0.45 * inch, "nikkisenpai27")
    canvas.drawRightString(PAGE_W - MARGIN, 0.45 * inch, "Page %d" % doc.page)
    canvas.restoreState()

doc = SimpleDocTemplate(
    OUT, pagesize=A4,
    leftMargin=MARGIN, rightMargin=MARGIN,
    topMargin=MARGIN, bottomMargin=MARGIN,
    title=DOC_TITLE, author="Z.ai", creator="Z.ai",
    subject="Site architecture, feature tour, and codebase statistics for Nihongo with Nikki",
)

# ---------------------------------------------------------------- styles
h1_style = ParagraphStyle("H1", fontName="FreeSerif", fontSize=22, leading=27,
                          textColor=TEXT_PRIMARY, spaceBefore=0, spaceAfter=0)
h2_style = ParagraphStyle("H2", fontName="FreeSerif", fontSize=15, leading=20,
                          textColor=HEADER_FILL, spaceBefore=14, spaceAfter=8)
body_style = ParagraphStyle("Body", fontName="FreeSerif", fontSize=10.5, leading=17,
                            textColor=TEXT_PRIMARY, alignment=TA_JUSTIFY,
                            spaceBefore=0, spaceAfter=10)
lead_style = ParagraphStyle("Lead", parent=body_style, fontSize=11, leading=18,
                            textColor=TEXT_PRIMARY)
caption_style = ParagraphStyle("Caption", fontName="FreeSerif", fontSize=8.5, leading=12,
                               textColor=TEXT_MUTED, alignment=TA_CENTER,
                               spaceBefore=3, spaceAfter=6)
th_style = ParagraphStyle("TH", fontName="FreeSerif", fontSize=10, leading=13,
                          textColor=colors.white, alignment=TA_CENTER)
td_style = ParagraphStyle("TD", fontName="FreeSerif", fontSize=9.5, leading=13,
                          textColor=TEXT_PRIMARY, alignment=TA_LEFT)
td_c_style = ParagraphStyle("TDC", parent=td_style, alignment=TA_CENTER)
td_r_style = ParagraphStyle("TDR", parent=td_style, alignment=TA_CENTER)
stat_style = ParagraphStyle("StatBig", fontName="FreeSerif", fontSize=20, leading=24,
                            textColor=ACCENT, alignment=TA_CENTER)
stat_label_style = ParagraphStyle("StatLabel", fontName="FreeSerif", fontSize=8.5, leading=11,
                                  textColor=TEXT_MUTED, alignment=TA_CENTER)

story = []

def h1(num, text):
    """Chapter heading: 22pt + accent underline rule, orphan-protected."""
    return [
        CondPageBreak(H1_ORPHAN),
        Spacer(1, 24),
        KeepTogether([
            Paragraph("<b>%d.  %s</b>" % (num, text), h1_style),
            HRFlowable(width="100%", thickness=1.2, color=ACCENT,
                       spaceBefore=6, spaceAfter=0),
        ]),
        Spacer(1, 14),
    ]

def make_table(header, rows, ratios, aligns=None):
    """Safe table: Paragraph cells, proportional widths, centered, striped."""
    col_widths = [r * AVAIL_W for r in ratios]
    assert abs(sum(col_widths) - AVAIL_W) < 1.0
    data = [[Paragraph("<b>%s</b>" % h, th_style) for h in header]]
    for row in rows:
        cells = []
        for i, cell in enumerate(row):
            style = td_style
            if aligns and aligns[i] == "c":
                style = td_c_style
            elif aligns and aligns[i] == "r":
                style = td_r_style
            cells.append(Paragraph(str(cell), style))
        data.append(cells)
    t = Table(data, colWidths=col_widths, hAlign="CENTER", repeatRows=1)
    style_cmds = [
        ("BACKGROUND", (0, 0), (-1, 0), TABLE_HEADER_COLOR),
        ("TEXTCOLOR", (0, 0), (-1, 0), TABLE_HEADER_TEXT),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]
    for r in range(1, len(data)):
        bg = TABLE_ROW_ODD if r % 2 == 1 else TABLE_ROW_EVEN
        style_cmds.append(("BACKGROUND", (0, r), (-1, r), bg))
    t.setStyle(TableStyle(style_cmds))
    return t

def stat_row(items):
    """Row of metric callout boxes (Data-to-Ink rule)."""
    cells = []
    for value, label in items:
        cells.append([Paragraph("<b>%s</b>" % value, stat_style),
                      Paragraph(label, stat_label_style)])
    n = len(items)
    gap = 10
    box_w = (AVAIL_W - gap * (n - 1)) / n
    row, widths = [], []
    for i, c in enumerate(cells):
        row.append(c)
        widths.append(box_w)
        if i < n - 1:
            row.append("")
            widths.append(gap)
    t = Table([row], colWidths=widths, hAlign="CENTER")
    cmds = [("VALIGN", (0, 0), (-1, -1), "MIDDLE")]
    for i in range(0, len(row), 2):
        cmds += [
            ("BACKGROUND", (i, 0), (i, 0), CARD_BG),
            ("BOX", (i, 0), (i, 0), 1, ACCENT),
            ("TOPPADDING", (i, 0), (i, 0), 10),
            ("BOTTOMPADDING", (i, 0), (i, 0), 10),
            ("LEFTPADDING", (i, 0), (i, 0), 6),
            ("RIGHTPADDING", (i, 0), (i, 0), 6),
        ]
    t.setStyle(TableStyle(cmds))
    return t

def fit_image(img_path, max_w, max_h):
    pil = PILImage.open(img_path)
    ow, oh = pil.size
    ratio = min(max_w / ow if ow > max_w else 1.0,
                max_h / oh if oh > max_h else 1.0)
    return Image(img_path, width=ow * ratio, height=oh * ratio)

# ================================================================ CH 1
story += h1(1, "The Platform at a Glance")

story.append(Paragraph(
    "Nihongo with Nikki is a free, cozy, gamified home for the entire JLPT N5-to-N1 "
    "journey, built as a single static web application and served from GitHub Pages. "
    "Nikki, the site's virtual study companion, greets every learner by time of day, "
    "shares a daily study tip, and tracks progress through XP, day streaks, and a "
    "per-item mastery system. The interface is designed for comfort first: "
    "glassmorphism cards float over anime-inspired wallpapers, eight color themes "
    "include an animated rainbow, and furigana can be toggled on and off at will. "
    "Even the login is part of the experience - a Three.js galaxy of floating kana "
    "drifts behind the welcome screen.", lead_style))

story.append(Spacer(1, 6))
story.append(stat_row([
    ("2,426", "kanji in the mastery heatmap"),
    ("10,000", "vocabulary entries"),
    ("720", "grammar points"),
    ("155", "full JLPT mock exams"),
]))
story.append(Spacer(1, 6))

story.append(Paragraph(
    "Every number on the platform is real, bundled content rather than an empty "
    "promise. The 2,426-kanji heatmap spans all five JLPT levels plus non-JLPT "
    "characters, with on and kun readings rendered inside every tile. The vocabulary "
    "bank carries 10,000 entries mapped to the fifty lessons of Minna no Nihongo, "
    "each with furigana, an example sentence, and audio. Grammar explanations number "
    "720 points with formation rules and worked examples, and the exam engine serves "
    "155 full-length papers that follow the official JLPT blueprint - real question "
    "counts, real section timings, 180-mark scoring, sectional minimums, and the "
    "official pass marks for every level.", body_style))

story.append(Paragraph(
    "Two recent additions round out the experience. A twenty-chapter Japanese culture "
    "guide walks readers from traditions and mythology through food, fashion, and "
    "pop culture, ending at an interactive explorer for all 47 prefectures wired to "
    "a live Google Map - capital, signature food, must-see landmark, and the festival "
    "worth planning a trip around for each one. And Nikki AI, a chat tutor available "
    "on every page, answers questions in any language and can read photos of menus, "
    "signs, or handwritten kanji practice; on the static site it falls back to a "
    "private, keyless WebGPU brain that runs entirely inside the visitor's browser.", body_style))

# ================================================================ CH 2
story += h1(2, "Feature Tour")

story.append(Paragraph(
    "The application is organized into fourteen feature views behind a persistent "
    "app shell. Every view is lazy-loaded, and inside each study view the "
    "curriculum now streams in level by level: five parallel per-level chunks "
    "(N5 through N1) download at once but render progressively, so N5 content is "
    "on screen in a fraction of the time the old multi-megabyte data barrels "
    "needed - and each chunk is fetched exactly once, then cached for the rest of "
    "the session. The table below summarizes what each view offers and the "
    "content it carries.", body_style))

story.append(Spacer(1, 8))
story.append(make_table(
    ["View", "Focus", "Highlights"],
    [
        ["Dashboard", "Daily home", "Time-of-day greeting, progress ring, day streak, XP, quick-access tiles"],
        ["Kana", "Hiragana & katakana", "206 characters with tap-to-hear audio; dakuten, handakuten and yoon included"],
        ["Kanji", "Mastery heatmap", "2,426 color-coded tiles with on/kun readings, stroke order, flashcard downloads"],
        ["Vocabulary", "Word bank", "10,000 entries by lesson and level, furigana, example sentences, audio"],
        ["Grammar", "Explanation library", "720 points with formation rules, three examples each, related-point links"],
        ["Reading", "Graded passages", "500 passages, 100 per level, side-by-side translation, comprehension questions"],
        ["Listening", "Audio drills", "500 exercises with natural text-to-speech audio and full transcripts"],
        ["Stories", "Original readers", "400 graded short stories written for the site, full furigana, dedicated reader"],
        ["Quiz", "Self-testing", "Five modes across kanji, vocabulary and grammar; answers feed the mastery system"],
        ["JLPT Test", "Mock exams", "155 papers on the official blueprint with instant, section-by-section report cards"],
        ["Culture", "Explore Japan", "20 deep-dive chapters, 25 original artworks, 47-prefecture guide on a live map"],
        ["Drive", "Free downloads", "Handwritten notes, worksheets and 100+ extra mock tests, organized by level"],
        ["Account", "Profile & stats", "Content overview, progress card export as image or PDF, local-first data"],
        ["Settings", "Personalization", "8 themes, 100+ wallpapers, 8 Japanese fonts, furigana toggle, daily goal"],
    ],
    [0.14, 0.20, 0.66],
))
story.append(Paragraph("Table 1. The fourteen feature views and their content.", caption_style))

# ================================================================ CH 3
story += h1(3, "Site Architecture")

story.append(Paragraph(
    "Architecturally the site is a Next.js 16 App Router application compiled to a "
    "fully static export. A visitor lands on a single entry page that either shows "
    "the authentication screen - backed by the 3D kana galaxy - or, once a session "
    "exists in localStorage, mounts the app shell with its sidebar navigation, "
    "global search, AI chat panel, and theming layer. From there, feature views "
    "mount on demand and talk to three client-side engines: the JLPT exam engine, "
    "the offline AI brain, and a set of persisted Zustand stores that hold every "
    "learner's progress on their own device.", body_style))

story.append(CondPageBreak(500))
diag = fit_image("/home/z/my-project/docs/src/diagram.png", 455, 480)
story.append(diag)
story.append(Paragraph(
    "Figure 1. Runtime architecture - from visitor to engines and data, all client-side.",
    caption_style))

story.append(Spacer(1, 10))
story.append(make_table(
    ["Layer", "Responsibility"],
    [
        ["Entry & auth", "Single page.tsx gates the app; the 3D kana-galaxy login screen handles first contact and local session creation"],
        ["App shell", "Persistent sidebar, mobile drawer, global search across 13 MB of data, Nikki AI panel, themes and particle effects"],
        ["Feature views", "Fourteen lazy-loaded views covering study, practice, culture and personalization"],
        ["Engines", "JLPT paper composer and grader on the official blueprint; WebGPU offline AI brain; mastery updates"],
        ["State & data", "Zustand persist stores (settings, progress, nav, JLPT history) plus per-level curriculum datasets streamed through src/lib/data/loaders.ts"],
        ["Delivery", "Static export built with no basePath (the custom domain serves from the root), deployed by GitHub Actions to GitHub Pages"],
    ],
    [0.22, 0.78],
))
story.append(Paragraph("Table 2. Responsibility of each architectural layer.", caption_style))

story.append(Paragraph(
    "Keeping everything client-side is a deliberate product decision: there is no "
    "account server and nothing to breach. Progress lives in the browser's "
    "localStorage and can be exported at any time as JSON or as a shareable "
    "progress-card image. The only server component is the optional AI chat "
    "endpoint, and even that has a fully keyless offline fallback for static "
    "hosting, so the tutor keeps working without any infrastructure at all.", body_style))

story.append(Paragraph(
    "A late-December performance pass rebuilt how the curriculum reaches the "
    "browser. The multi-megabyte barrel modules were split into twenty-six "
    "per-level modules behind a small loader layer (src/lib/data/loaders.ts). "
    "Each study view kicks off all five level chunks in parallel but accumulates "
    "them in N5-to-N1 order, rendering every level the moment its chunk lands: "
    "an N5 learner sees real content almost immediately while N1 arrives in the "
    "background. A promise cache guarantees each chunk downloads exactly once "
    "even when several views mount at once, and a parity checker "
    "(scripts/check_parity.ts) asserts that the streamed datasets remain "
    "item-for-item identical with the old barrels - ids, ordering and dedupe "
    "caps all equal. The quiz view gates its Start button until the selected "
    "level has arrived, global search accumulates results progressively, and the "
    "whole mechanism is invisible to the learner beyond the faster first paint.", body_style))

# ================================================================ CH 4
story += h1(4, "Codebase by the Numbers")

story.append(Paragraph(
    "The repository holds 544 tracked text files totalling roughly 350,000 lines. "
    "That headline number deserves an immediate caveat: about eighty-eight percent of it "
    "is curriculum data rather than program logic. The application itself - every "
    "component, view, store, engine and API route - is about 40,300 lines of "
    "TypeScript, TSX and CSS. The remaining ~307,700 lines are the study content "
    "that makes the site worth visiting: kanji cards, vocabulary entries, grammar "
    "explanations, passages, stories and exam banks, hand-structured as typed "
    "TypeScript modules and JSON datasets. (The last ~2,300 lines are project "
    "documentation, CI workflows and helper scripts.)", body_style))

story.append(Spacer(1, 6))
story.append(stat_row([
    ("40,313", "lines of application code"),
    ("307,737", "lines of curated study data"),
    ("350,301", "total tracked text lines"),
]))
story.append(Spacer(1, 6))

story.append(Spacer(1, 8))
story.append(make_table(
    ["Type", "Files", "Lines"],
    [
        [".ts (TypeScript modules, mostly data)", "361", "296,951"],
        [".tsx (React components)", "105", "24,052"],
        [".json (heatmap dataset, exam banks, manifest)", "41", "21,946"],
        [".js (vendored AI-brain bundle)", "1", "3,416"],
        [".css (global stylesheet)", "1", "1,092"],
        ["Docs, workflows and scripts (md, yml, html, py, sh)", "35", "2,844"],
    ],
    [0.56, 0.18, 0.26],
    aligns=["l", "c", "c"],
))
story.append(Paragraph("Table 3. Tracked files by type.", caption_style))

story.append(Paragraph(
    "The data inventory reads like a small publishing house. Thirty-seven kanji "
    "modules carry 2,142 study cards; sixty-six vocabulary modules hold the "
    "10,000-word bank; and the JLPT exam banks for five levels feed the 155-paper "
    "mock-exam engine. Since the performance pass, every dataset is additionally "
    "grouped into twenty-six per-level modules - five levels times five datasets, "
    "plus shared dedupe helpers - that stream to the browser independently. The "
    "2,426-kanji heatmap dataset ships separately as JSON so the heatmap view can "
    "render without touching the study-card modules.", body_style))

story.append(Spacer(1, 8))
story.append(make_table(
    ["Dataset", "Entries", "Source files"],
    [
        ["Kanji study cards", "2,142", "37"],
        ["Vocabulary entries", "10,000", "66"],
        ["Grammar points", "720", "23"],
        ["Reading passages", "500", "50"],
        ["Listening exercises", "500", "35"],
        ["Original stories", "400", "37"],
        ["JLPT mock exam papers", "155", "5 level banks"],
        ["Kana characters", "206", "1"],
        ["Kanji heatmap dataset", "2,426", "1 JSON file"],
        ["Culture topics and prefectures", "20 + 47", "2"],
    ],
    [0.46, 0.26, 0.28],
    aligns=["l", "c", "c"],
))
story.append(Paragraph("Table 4. The bundled curriculum inventory.", caption_style))

story.append(Paragraph(
    "On the logic side, the heaviest single files are the fluid wallpaper engine at "
    "1,841 lines, the culture view at 1,425, and the ambient particle-effects layer "
    "at 1,115 - together they paint the site's signature cozy backdrop. The exam "
    "engine, stores and AI chat panel follow close behind. Roughly one line in "
    "nine across the repository is application logic; the rest is the curriculum "
    "itself, which is exactly the ratio a content product should have.", body_style))

story.append(Spacer(1, 8))
story.append(make_table(
    ["Application area", "Lines", "Contains"],
    [
        ["Components (views, Nikki UI, shadcn/ui)", "22,574", "14 feature views plus detail sheets, 27 Nikki components, 51 UI primitives"],
        ["Ambient background engine (src/lib/bb)", "7,336", "Wallpaper and particle background engine, incl. vendored bundle"],
        ["Client libraries", "5,423", "Fluid engine, offline brain, kanji tools, streaming data loaders, helpers"],
        ["App entry, layout and chat API", "1,850", "Root layout, page entry, vision chat endpoint"],
        ["JLPT exam engine", "1,323", "Official config, paper composer, grader"],
        ["Zustand stores", "848", "Settings, progress, navigation, exam history, activity"],
        ["Hooks, helper scripts, Prisma and build config", "959", "Shared hooks, data-tooling scripts, schema and tool configs"],
    ],
    [0.40, 0.14, 0.46],
    aligns=["l", "c", "l"],
))
story.append(Paragraph("Table 5. Where the 40,313 lines of application code live.", caption_style))

# ================================================================ CH 5
story += h1(5, "Technology Stack")

story.append(Paragraph(
    "The stack is deliberately boring in the best sense: mainstream, well-documented "
    "tools that GitHub Pages can serve forever without maintenance. Next.js provides "
    "the static-export build; Tailwind and shadcn/ui provide the design system; "
    "Zustand keeps state local; and the AI features layer over the z-ai web SDK "
    "with a browser-native WebGPU fallback. Three.js powers the one piece of "
    "showmanship - the login-page kana galaxy.", body_style))

story.append(Spacer(1, 8))
story.append(make_table(
    ["Layer", "Technology", "Role"],
    [
        ["Framework", "Next.js 16 (App Router)", "Static export build, file-based structure, image handling"],
        ["Language", "TypeScript 5 (strict)", "Type safety across all 530 tracked text files"],
        ["Styling", "Tailwind CSS 4 + shadcn/ui", "Cozy glassmorphism design system, 51 UI primitives"],
        ["State", "Zustand with persist", "Settings, progress and exam history saved to localStorage"],
        ["Data streaming", "Per-level loaders (src/lib/data/loaders.ts)", "Progressive N5-first delivery of every study dataset"],
        ["3D & effects", "Three.js, canvas layers", "Login-page kana galaxy, fluid and particle wallpapers"],
        ["AI", "z-ai web SDK + WebGPU", "Vision-capable chat endpoint; keyless offline fallback brain"],
        ["Audio", "Web Speech API (ja-JP)", "Kana, vocabulary and listening pronunciation"],
        ["Hosting", "GitHub Pages", "Free static hosting at www.jlptnikki.com"],
        ["CI/CD", "GitHub Actions", "Builds and deploys the export on every push to main"],
    ],
    [0.16, 0.28, 0.56],
    aligns=["l", "l", "l"],
))
story.append(Paragraph("Table 6. Technology choices and what each one does.", caption_style))

# ================================================================ CH 6
story += h1(6, "Build & Deployment")

story.append(Paragraph(
    "Deployment is fully automated. Every push to the main branch triggers a GitHub "
    "Actions workflow that installs dependencies with Bun, builds the static export "
    "with no basePath (the www.jlptnikki.com custom domain serves from the root), "
    "drops a .nojekyll marker so GitHub Pages serves underscored asset folders, and "
    "publishes the out/ directory through the official Pages deployment action. The "
    "site is therefore always deployable from a clean checkout with two commands: "
    "bun install and bun run build. The same export runs unchanged on Netlify, "
    "Vercel or Cloudflare Pages if hosting ever needs to move.", body_style))

story.append(Paragraph(
    "The AI chat is the only stateful feature and is designed to degrade gracefully. "
    "In a hosted environment with serverless functions, messages route through a "
    "vision-capable chat endpoint with a twenty-message history window, base64 "
    "image support up to roughly five megabytes, per-IP rate limiting, and one "
    "automatic retry. On the static GitHub Pages deployment there is no server, so "
    "the chat switches to its offline brain - a WebGPU language model running "
    "inside the visitor's own browser - keeping the tutor available with zero keys, "
    "zero accounts and zero cost.", body_style))

story.append(Paragraph(
    "Ahead of the December 27 launch the codebase passed a full pre-flight audit: "
    "ESLint reports zero warnings, the strict TypeScript compiler exits clean with "
    "no errors, and all fourteen views were walked through end-to-end in a real "
    "browser with zero console errors - including a fix for a quiz-results download "
    "bug found during that pass. Mobile layouts were verified free of horizontal "
    "overflow at 390 pixels, and the PWA manifest, robots.txt and Open Graph "
    "metadata are all in place for a clean first impression.", body_style))

story.append(Paragraph(
    "A late-December update pass then tackled the site's main growing pain - data "
    "weight. The per-level streaming described in Site Architecture went live, a "
    "parity checker now proves the streamed datasets byte-for-byte equal to the "
    "old barrels, and the floating AI-chat launcher was raised so it no longer "
    "covers the previous/next pager at the bottom of detail pages. A fresh "
    "security review re-verified every API route in the same pass: CSRF origin "
    "guards, sliding-window per-IP rate limits with account lockout, signed "
    "single-use captcha challenges, scrypt password hashing, HMAC-signed httpOnly "
    "session cookies, strict input validation, magic-byte checks on uploaded "
    "images and the full security-header set (CSP, HSTS, nosniff, frame-deny) are "
    "all in place - and no secret is tracked in the repository.", body_style))

story.append(Paragraph(
    "What remains after launch is a short, honest roadmap: a spaced-repetition "
    "review queue so mastered items resurface just before they fade, expanded "
    "stroke-order writing drills, optional progress sync across devices, and "
    "continued growth of the story and reading libraries. The platform was built "
    "in the open, one real commit at a time - and it will keep growing the same "
    "way.", body_style))

doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
print("body.pdf built:", OUT)
