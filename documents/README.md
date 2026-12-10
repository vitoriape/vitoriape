# Career documents <img src="../assets/project-icon.svg" height="48" align="right" alt="VP symbol" />

HTML sources for the CVs and portfolios. They are generated and printed to PDF; edit the data, not the HTML.

| Document | Source | Output |
| --- | --- | --- |
| CV · English | [cv-en.html](cv-en.html) | [PDF](../pdf/CV_Vitoria_Pecanha_2026_EN.pdf) |
| CV · Português | [cv-pt-br.html](cv-pt-br.html) | [PDF](../pdf/CV_Vitoria_Pecanha_2026_PT-BR.pdf) |
| Portfolio · English | [portfolio-en.html](portfolio-en.html) | [PDF](../pdf/Portfolio_Vitoria_Pecanha_2026_EN.pdf) |
| Portfolio · Português | [portfolio-pt-br.html](portfolio-pt-br.html) | [PDF](../pdf/Portfolio_Vitoria_Pecanha_2026_PT-BR.pdf) |
| Websites · English | [websites-en.html](websites-en.html) | [PDF](../pdf/Portfolio_Websites_Vitoria_Pecanha_2026_EN.pdf) |
| Websites · Português | [websites-pt-br.html](websites-pt-br.html) | [PDF](../pdf/Portfolio_Websites_Vitoria_Pecanha_2026_PT-BR.pdf) |

## Build

Requires Node.js 24+ and Microsoft Edge (or set `CHROME_PATH` to Chrome/Chromium).

```sh
node scripts/build-documents.mjs          # CV + portfolio HTML from data/career.json
node scripts/build-portfolio-sources.mjs  # website-portfolio HTML from data/website-projects.json
node scripts/render-career-documents.mjs  # all PDFs; pass cv, portfolio or websites to render a subset
python -m pip install -r scripts/requirements.txt
python scripts/optimize-portfolio-pdfs.py # optional: smaller portfolio PDFs
```

The renderer fails on overflowing pages or broken images and writes page previews to the system temp folder (`DOCUMENT_PREVIEWS` overrides it).

## Content and images

- [career.json](../data/career.json) holds every EN/PT text used by the CV, portfolio and website.
- Cecil-IA screens are rendered from the application with synthetic data: fictitious people, clients, values and table names. No production data or credentials are used.
- Public-project images are screenshots of the running projects or their source, workbook or documentation views. AgroSIS and BI Templates use synthetic databases.
- PBI Docmentor credits its upstream author, Julia Azevedo.
- The portrait was supplied for this portfolio. Photography and third-party brand assets are not covered by a software license.
