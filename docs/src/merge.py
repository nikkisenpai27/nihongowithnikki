"""Merge cover.pdf (page 0) + body.pdf into the final deliverable, normalized to A4."""
from pypdf import PdfReader, PdfWriter

A4_W, A4_H = 595.28, 841.89

def normalize_page_to_a4(page):
    box = page.mediabox
    w, h = float(box.width), float(box.height)
    if abs(w - A4_W) > 0.1 or abs(h - A4_H) > 0.1:
        page.scale_to(A4_W, A4_H)
    return page

writer = PdfWriter()
cover_page = PdfReader("/home/z/my-project/docs/src/cover.pdf").pages[0]
writer.add_page(normalize_page_to_a4(cover_page))
for page in PdfReader("/home/z/my-project/docs/src/body.pdf").pages:
    writer.add_page(normalize_page_to_a4(page))
writer.add_metadata({
    "/Title": "Nihongo with Nikki - Site & Codebase Overview",
    "/Author": "Z.ai",
    "/Creator": "Z.ai",
    "/Subject": "Site architecture, feature tour, and codebase statistics for Nihongo with Nikki",
})
out = "/home/z/my-project/docs/nihongo-with-nikki-overview.pdf"
with open(out, "wb") as f:
    writer.write(f)
print("merged:", out, "pages:", len(writer.pages))
