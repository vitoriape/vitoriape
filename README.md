# Vitória Peçanha <img src="assets/project-icon.svg" height="48" align="right" alt="VP symbol" />

Analytics data engineer. Airflow pipelines, Azure SQL models, dbt documentation, FastAPI services and Power BI.

[![GitHub](https://img.shields.io/badge/GitHub-vitoriape-24292f?logo=github)](https://github.com/vitoriape) [![LinkedIn](https://img.shields.io/badge/LinkedIn-Vitória%20Peçanha-0a66c2)](https://www.linkedin.com/in/vitoria-pecanha/) [![Email](https://img.shields.io/badge/contact-email-475569)](mailto:vitoriapecanha.log@gmail.com)

<details>
<summary><strong>☰ Index</strong></summary>

- [Portfolio at a glance](#portfolio-at-a-glance)
- [Featured work](#featured-work)
- [Focus](#focus)
- [Projects](#projects)
- [Portfolio charts](#portfolio-charts)
- [Technical stack](#technical-stack)
- [Keeping this profile current](#keeping-this-profile-current)
- [Documents](#documents)
- [Portfolio website](#portfolio-website)
- [Repository layout](#repository-layout)
- [Certification](#certification)

</details>

## Portfolio at a glance

<img src="assets/portfolio-snapshot.svg" width="400" alt="Public portfolio totals, original repositories, forks and primary languages." /> <img src="assets/engineering-focus.svg" width="400" alt="Engineering approach: connect systems, make data dependable and deliver useful workflows." />

## Featured work

| Reusable foundations | Applications and automation |
| --- | --- |
| **[LostLibrary Toolkit](https://github.com/vitoriape/lostlibrary-toolkit)**<br>Eight independent packages for documents, imports, data quality, access, financial files, admin UI, Windows profiles and VM tooling.<br><br>`JavaScript` · `TypeScript declarations` · `Node.js` | **[AgroSIS](https://github.com/vitoriape/agro-sis)**<br>A local livestock ERP covering herd management, handling, reproduction, sales and balance reconciliation.<br><br>`Node.js` · `SQLite` · `Business workflows` |
| **[Selfcore API](https://github.com/vitoriape/selfcore-api)**<br>Name and CPF/CNPJ validation with an interactive OpenAPI explorer, contract tests and a Render Free blueprint.<br><br>`Python` · `FastAPI` · `OpenAPI` | **[Tinnos Debloat](https://github.com/vitoriape/tinnos-debloat)**<br>Windows 11 cleanup, application installation and desktop configuration in a guided interface.<br><br>`PowerShell` · `Windows` · `Automation` |

## Focus

<img src="assets/workflow.svg" width="900" alt="ERP, CRM and APIs flow through data engineering and applications into operational insights." />

## Projects

Public repositories listed from GitHub on December 9, 2026. Forks are identified explicitly.

| Project | Purpose | Technology |
| --- | --- | --- |
| [agro-sis](https://github.com/vitoriape/agro-sis) | Local livestock ERP: herd management, handling, reproduction and sales. | JavaScript |
| [enet-installer](https://github.com/vitoriape/enet-installer) | Windows prerequisite installer and diagnostics for E.net. | C# |
| [etl-superlogica-mxm](https://github.com/vitoriape/etl-superlogica-mxm) | Airflow ETL integrating Superlógica receivables with MXM. | Python |
| [gasolve](https://github.com/vitoriape/gasolve) | Fuel choice assistant comparing gasoline and ethanol. | HTML |
| [habitica-colaborative-glossary](https://github.com/vitoriape/habitica-colaborative-glossary) | Collaborative glossary for Habitica terminology. | VBA |
| [kml-generator](https://github.com/vitoriape/kml-generator) | Tools for generating geographic KML files. | VBA |
| [lostlibrary-toolkit](https://github.com/vitoriape/lostlibrary-toolkit) | Eight independent packages for validation, imports, access and automation. | JavaScript |
| [pbi-docmentor](https://github.com/vitoriape/pbi-docmentor) | Power BI documentation tooling · fork of the upstream project. | Python |
| [pbi-templates](https://github.com/vitoriape/pbi-templates) | Power BI templates and practical reporting references. | JavaScript |
| [selfcore-api](https://github.com/vitoriape/selfcore-api) | Name and CPF/CNPJ validation with an interactive OpenAPI explorer. | Python, FastAPI |
| [tech-cheatsheet](https://github.com/vitoriape/tech-cheatsheet) | Practical references for APIs, data, BI, deployment and Windows. | Java |
| [tinnos-debloat](https://github.com/vitoriape/tinnos-debloat) | Windows 11 configuration, app installation and system cleanup. | PowerShell |
| [web-jukebox](https://github.com/vitoriape/web-jukebox) | Browser-local music playback with Tomb Raider scenery. | JavaScript, HTML, CSS |

## Portfolio charts

<img src="assets/project-areas.svg" width="400" alt="Public repositories grouped by project area." /> <img src="assets/primary-languages.svg" width="400" alt="Public repository counts grouped by GitHub primary language." />

Charts count repositories, including the identified fork. Each project has one curated area and one GitHub primary language; these are not skill ratings or language byte percentages. The [source snapshot](data/public-projects.json) records the date and included projects.

## Technical stack

| Area | Tools |
| --- | --- |
| Data and integration | Python, SQL, Airflow, REST APIs |
| Applications | JavaScript, Node.js, FastAPI |
| Analytics | Power BI, DAX, Excel |
| Delivery and automation | Git, GitHub Actions, Docker, PowerShell |

## Keeping this profile current

The charts are stored in this repository, so they load without a third-party statistics widget. Refresh their public GitHub data with Node.js 24 or newer:

```sh
node scripts/refresh-profile.mjs
```

Review new project classifications and the project catalogue before committing regenerated assets. The source snapshot and charts display their refresh date.

## Documents

| | English | Português |
| --- | --- | --- |
| CV | [PDF](pdf/CV_Vitoria_Pecanha_2026_EN.pdf) | [PDF](pdf/CV_Vitoria_Pecanha_2026_PT-BR.pdf) |
| Technical portfolio | [PDF](pdf/Portfolio_Vitoria_Pecanha_2026_EN.pdf) | [PDF](pdf/Portfolio_Vitoria_Pecanha_2026_PT-BR.pdf) |
| Website portfolio | [PDF](pdf/Portfolio_Websites_Vitoria_Pecanha_2026_EN.pdf) | [PDF](pdf/Portfolio_Websites_Vitoria_Pecanha_2026_PT-BR.pdf) |

Sources and build steps: [documents/README.md](documents/README.md).

## Portfolio website

A bilingual static site in [site/](site/) renders [data/career.json](data/career.json), the same content used by the CV and portfolio.

```sh
python scripts/build-site-images.py      # WebP copies of referenced screenshots
node scripts/build-site.mjs --serve      # build dist/ and preview at http://localhost:4173
```

Deploy on Render as a free static site: connect the repository as a Blueprint ([render.yaml](render.yaml)). Render runs `node scripts/build-site.mjs` and publishes `dist/`.

## Repository layout

| Path | Contents |
| --- | --- |
| `data/` | `career.json` (CV, portfolio and site content) and the public-project snapshot |
| `documents/` | Generated HTML sources for the PDFs |
| `pdf/` | Rendered CVs and portfolios |
| `site/` | Website source and WebP images |
| `assets/` | README charts and full-resolution screenshots |
| `scripts/` | Document, site and profile build scripts |

## Certification

[<img src="assets/Intro2IoT.png" alt="Cisco Introduction to IoT certification" width="80" height="80" />](https://www.credly.com/badges/4e4f1094-886b-4794-8f49-ff99ab678d0f/public_url)
