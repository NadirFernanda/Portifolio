"""Generate the downloadable CVs from their Markdown sources.

Requires: pip install reportlab
"""

from pathlib import Path
import re
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer


ROOT = Path(__file__).resolve().parents[1]
CV_FILES = (
    (ROOT / "content" / "cv.md", ROOT / "public" / "cv" / "fernanda-goncalves-cv.pdf", "English"),
    (ROOT / "content" / "cv-pt.md", ROOT / "public" / "cv" / "fernanda-goncalves-cv-pt.pdf", "Português"),
    (ROOT / "content" / "cv-academico-pt.md", ROOT / "public" / "cv" / "fernanda-goncalves-cv-academico-pt.pdf", "Académico — Português"),
)
MARKDOWN_LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")


def inline_markup(line: str) -> str:
    """Escape plain text while keeping explicit Markdown links clickable in the PDF."""
    chunks = []
    position = 0
    for match in MARKDOWN_LINK.finditer(line):
        chunks.append(escape(line[position:match.start()]))
        label = escape(match.group(1))
        url = escape(match.group(2), {'"': "&quot;"})
        chunks.append(f'<link href="{url}" color="#183153">{label}</link>')
        position = match.end()
    chunks.append(escape(line[position:]))
    return "".join(chunks)


def register_fonts():
    candidates = [
        (Path("C:/Windows/Fonts/arial.ttf"), Path("C:/Windows/Fonts/arialbd.ttf")),
        (Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"), Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")),
    ]
    for regular, bold in candidates:
        if regular.exists() and bold.exists():
            pdfmetrics.registerFont(TTFont("CVRegular", str(regular)))
            pdfmetrics.registerFont(TTFont("CVBold", str(bold)))
            pdfmetrics.registerFontFamily("CVRegular", normal="CVRegular", bold="CVBold")
            return "CVRegular", "CVBold"
    raise RuntimeError("Install Arial or DejaVu Sans before generating the CV")


def main():
    regular, bold = register_fonts()
    body = ParagraphStyle("Body", fontName=regular, fontSize=9.2, leading=13, textColor=colors.HexColor("#263238"), alignment=TA_JUSTIFY, spaceAfter=5)
    name = ParagraphStyle("Name", parent=body, fontName=bold, fontSize=20, leading=24, textColor=colors.HexColor("#183153"), alignment=TA_CENTER, spaceAfter=4)
    intro = ParagraphStyle("Intro", parent=body, fontSize=9, leading=12, alignment=TA_CENTER, spaceAfter=3)
    heading = ParagraphStyle("Heading", parent=body, fontName=bold, fontSize=11, leading=14, textColor=colors.HexColor("#183153"), alignment=TA_LEFT, spaceBefore=11, spaceAfter=5)
    bullet = ParagraphStyle("Bullet", parent=body, alignment=TA_JUSTIFY, leftIndent=13, firstLineIndent=-9, spaceAfter=6)

    for source, output, language in CV_FILES:
        story = []
        for line in source.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line:
                story.append(Spacer(1, 3))
            elif line.startswith("# "):
                story.append(Paragraph(inline_markup(line[2:]), name))
            elif line.startswith("## "):
                story.append(Paragraph(inline_markup(line[3:]), heading))
            elif line.startswith("- "):
                story.append(Paragraph("• " + inline_markup(line[2:]), bullet))
            elif not any(isinstance(item, Paragraph) and item.style.name == "Heading" for item in story):
                story.append(Paragraph(inline_markup(line), intro))
            else:
                story.append(Paragraph(inline_markup(line), body))

        output.parent.mkdir(parents=True, exist_ok=True)
        doc = SimpleDocTemplate(str(output), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=34, bottomMargin=34,
                                title=f"Fernanda Gonçalves — CV ({language})", author="Fernanda Gonçalves")
        doc.build(story)
        print(output)


if __name__ == "__main__":
    main()
