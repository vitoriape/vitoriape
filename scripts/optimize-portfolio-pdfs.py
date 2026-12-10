"""Optimize CV and portfolio PDFs for sharing; source images remain unchanged."""
from pathlib import Path
import pymupdf
root = Path(__file__).resolve().parents[1]
for name in ["CV_Vitoria_Pecanha_2026_EN.pdf", "CV_Vitoria_Pecanha_2026_PT-BR.pdf", "Portfolio_Vitoria_Pecanha_2026_PT-BR.pdf", "Portfolio_Vitoria_Pecanha_2026_EN.pdf", "Portfolio_Websites_Vitoria_Pecanha_2026_PT-BR.pdf", "Portfolio_Websites_Vitoria_Pecanha_2026_EN.pdf"]:
    target = root / "pdf" / name
    temporary = target.with_suffix(".optimized.pdf")
    with pymupdf.open(target) as document:
        document.rewrite_images(dpi_threshold=225, dpi_target=180, quality=90)
        document.save(temporary, garbage=4, deflate=True, use_objstms=1)
    temporary.replace(target)
    print(f"{name}: {target.stat().st_size:,} bytes")
