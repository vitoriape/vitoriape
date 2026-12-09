# Career documents <img src="../assets/project-icon.svg" height="48" align="right" alt="VP symbol" />

Editable HTML templates for the English and Brazilian Portuguese CVs, technical portfolio and separate website portfolio. These files are authoring sources for PDF generation, not a deployed website. The duplicate root browser preview has been removed.

| Document | Source | Output |
| --- | --- | --- |
| CV · English | [cv-en.html](cv-en.html) | [PDF](../CV_Vitoria_Pecanha_2026_EN.pdf) |
| CV · Português | [cv-pt-br.html](cv-pt-br.html) | [PDF](../CV_Vitoria_Pecanha_2026_PT-BR.pdf) |
| Portfolio · English | [portfolio-en.html](portfolio-en.html) | [PDF](../Portfolio_Vitoria_Pecanha_2026_EN.pdf) |
| Portfolio · Português | [portfolio-pt-br.html](portfolio-pt-br.html) | [PDF](../Portfolio%20Vitória%20Peçanha%202026_PT-BR.pdf) |
| Websites · English | [websites-en.html](websites-en.html) | [PDF](../Portfolio_Websites_Vitoria_Pecanha_2026_EN.pdf) |
| Websites · Português | [websites-pt-br.html](websites-pt-br.html) | [PDF](../Portfolio_Websites_Vitoria_Pecanha_2026_PT-BR.pdf) |

## Rebuild the PDFs

Requires Node.js 24+ and a Chromium browser. Microsoft Edge is detected on Windows. Set `CHROME_PATH` to use another Chrome/Chromium installation.

```sh
node scripts/build-portfolio-sources.mjs
node scripts/render-career-documents.mjs
# Optional: reduce portfolio PDF size for sharing
python -m pip install -r requirements-documents.txt
python scripts/optimize-portfolio-pdfs.py
```

The renderer serves this repository temporarily on localhost, prints the six documents and saves layout reports and page previews in the system temporary directory. No package dependencies are required. CVs use two A4 pages, selectable text and working links; the photo is used only in the portfolio.

## Content and images

- [Public project content](../data/projects.json) includes EN and PT-BR descriptions.
- [Professional case studies](../data/professional-projects.json) retain the existing portfolio scope and supplied visuals.
- Both CVs and the eight-page A4 portrait technical portfolios consolidate the Cecil-IA ecosystem into one flagship case, including the Technology module, JSON exports of the catalog and documentation, read-only MCP, Financeiro and Kanban. AgroSIS is a related project; BI Templates covers six business areas, with four intact synthetic-data screenshots and PBI Docmentor. Superlógica–MXM and reusable tools follow, with Windows automation grouped separately. Gasolve and Tech Cheatsheet are excluded from career documents. The separate website portfolios remain unchanged.
- [Website project content](../data/website-projects.json) is separate from the technical portfolio.
- Images are implementation screenshots, source/workbook/documentation views or supplied project images; they are not fabricated application interfaces.
- Cecilia screenshots use the existing redacted repository captures, cropped to module content with additional opaque masks. The original audit was supplied, not rerun; review before external publication. Two incomplete BI screenshot files are not used. Some supplied screens show demo or masked data. An Airflow demo image illustrates the receivables pipeline, rather than proving a live production run.
- PBI Docmentor credits its upstream author, Julia Azevedo.
- The portrait was supplied for this portfolio. Photography and third-party brand assets are not covered by a software license.

After editing portfolio data, regenerate the HTML templates with `build-portfolio-sources.mjs`. Edit the CV HTML sources directly before rendering their PDFs. The HTML sources are self-contained apart from repository image files and do not use remote fonts or analytics.
