# Career documents <img src="../assets/project-icon.svg" height="48" align="right" alt="VP symbol" />

Editable HTML sources for the English and Brazilian Portuguese CVs and portfolio.

| Document | Source | Output |
| --- | --- | --- |
| CV · English | [cv-en.html](cv-en.html) | [PDF](../CV_Vitoria_Pecanha_2026_EN.pdf) |
| CV · Português | [cv-pt-br.html](cv-pt-br.html) | [PDF](../CV_Vitoria_Pecanha_2026_PT-BR.pdf) |
| Portfolio · English | [portfolio-en.html](portfolio-en.html) | [PDF](../Portfolio_Vitoria_Pecanha_2026_EN.pdf) |
| Portfolio · Português | [portfolio-pt-br.html](portfolio-pt-br.html) | [PDF](../Portfolio%20Vitória%20Peçanha%202026.pdf) |

## Rebuild the PDFs

Requires Node.js 24+ and a Chromium browser. Microsoft Edge is detected on Windows. Set `CHROME_PATH` to use another Chrome/Chromium installation.

```sh
node scripts/render-career-documents.mjs
# Optional: reduce portfolio PDF size for sharing
python -m pip install -r requirements-documents.txt
python scripts/optimize-portfolio-pdfs.py
```

The renderer serves this repository temporarily on localhost, prints the four documents and saves layout reports and page previews in the system temporary directory. No package dependencies are required. CVs use two A4 pages, selectable text and working links; the photo is used only in the portfolio.

## Content and images

- [Public project content](../data/projects.json) includes EN and PT-BR descriptions.
- [Professional case studies](../data/professional-projects.json) retain the existing portfolio scope and supplied visuals.
- The portfolio includes all 13 public projects plus 16 professional project views.
- Images are implementation screenshots, source/workbook/documentation views or supplied project images; they are not fabricated application interfaces.
- Some supplied screens show demo or masked data. An Airflow demo image illustrates the receivables pipeline, rather than proving a live production run.
- PBI Docmentor credits its upstream author, Julia Azevedo. Web Jukebox game scenery belongs to the relevant Tomb Raider rights holders; see the [official source gallery](https://www.tombraider.com/news/video-games/top-10-tomb-raider-locales).
- The portrait was supplied for this portfolio. Photography, game imagery and third-party brand assets are not covered by a software license.

After editing the data files, update the corresponding HTML descriptions before rebuilding. The HTML sources are self-contained apart from repository image files and do not use remote fonts or analytics.
