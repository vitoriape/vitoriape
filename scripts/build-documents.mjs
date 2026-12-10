// Generates the CV and technical portfolio HTML sources (EN / PT-BR) from data/career.json.
// Output: documents/cv-{en,pt-br}.html and documents/portfolio-{en,pt-br}.html. Render PDFs with render-career-documents.mjs.
import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(await readFile(root + 'data/career.json', 'utf8'));
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const img = p => '../' + p;
const host = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const icons = {
  mail: '<path d="M3 6h18v12H3z M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>'
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`;

const base = `@page{size:A4;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
:root{--ink:#0d1821;--ink2:#334451;--mute:#6b7c88;--line:#e2e8ec;--bg:#f5f7f9;--navy:#0b1620;--navy2:#13222f;--teal:#0f9f8f;--teal2:#14c4ae;--sky:#38bdf8;--violet:#8b7cf6;--amber:#f2b84b}
html,body{margin:0}body{background:#d9dfe4;color:var(--ink);font-family:"Segoe UI Variable Text","Segoe UI",Inter,Arial,sans-serif;font-size:9.4pt;line-height:1.45}
.page{width:210mm;height:297mm;background:#fff;margin:12px auto;position:relative;overflow:hidden;break-after:page}.page:last-child{break-after:auto}
@media print{body{background:#fff}.page{margin:0}}
a{color:inherit;text-decoration:none}h1,h2,h3,h4,p{margin:0}
.ico{width:3.2mm;height:3.2mm;flex:none;vertical-align:-0.6mm}
.eyebrow{font-size:6.8pt;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:var(--teal)}
.chip{display:inline-block;font-size:7pt;line-height:1;padding:1.2mm 2mm;border-radius:1.4mm;background:#eef4f4;color:#1f4f4c;margin:0 1mm 1.2mm 0;font-weight:600}
.pipe{display:flex;align-items:stretch;gap:0}.pipe .node{flex:1;position:relative;padding:2.4mm 2.6mm 2.2mm;border-radius:2mm;background:var(--bg);border:.3mm solid var(--line)}
.pipe .node b{display:block;font-size:8pt;color:var(--ink)}.pipe .node span{display:block;font-size:6.6pt;color:var(--mute);margin-top:.4mm;line-height:1.3}
.pipe .node i{display:block;font-style:normal;font-size:6pt;font-weight:700;color:var(--teal);letter-spacing:.1em;margin-bottom:.5mm}
.pipe .arrow{width:5mm;display:flex;align-items:center;justify-content:center;color:var(--teal)}
.pipe .arrow:before{content:"";width:3mm;height:.35mm;background:currentColor}.pipe .arrow:after{content:"";border:1mm solid transparent;border-left:1.4mm solid currentColor;margin-left:-.2mm}
.frame{border-radius:2mm;overflow:hidden;background:var(--navy);border:.3mm solid #d3dbe1;box-shadow:0 1.2mm 3mm rgba(13,24,33,.12);display:flex;flex-direction:column}
.frame .bar{height:4mm;flex:none;background:#1a2a37;display:flex;align-items:center;gap:1mm;padding:0 2mm}.frame .bar i{width:1.4mm;height:1.4mm;border-radius:50%;background:#3a4c5a}
.frame .bar i:nth-child(1){background:#f87171}.frame .bar i:nth-child(2){background:#fbbf24}.frame .bar i:nth-child(3){background:#34d399}
.frame img{display:block;width:100%;flex:1;min-height:0;object-fit:cover;object-position:top left}
.cap{font-size:7pt;color:var(--mute);margin-top:1.4mm}.cap b{color:var(--ink2);font-weight:600}`;

const frame = (src, h, cap, pos = 'top left') => `<figure style="margin:0"><div class="frame" style="height:${h}mm"><div class="bar"><i></i><i></i><i></i></div><img src="${esc(img(src))}" style="object-position:${pos}" alt="${esc(cap)}"></div>${cap ? `<figcaption class="cap">${cap}</figcaption>` : ''}</figure>`;

function pipeline(t) {
  return `<div class="pipe">${data.pipeline.map((s, i) => `${i ? '<div class="arrow"></div>' : ''}<div class="node"><i>0${i + 1}</i><b>${esc(t(s))}</b><span>${esc(t(s.detail))}</span></div>`).join('')}</div>`;
}

function architecture(t, dark = false) {
  const colors = ['#94a3b8', 'var(--teal2)', 'var(--sky)', 'var(--violet)', 'var(--amber)'];
  return `<div class="arch${dark ? ' dark' : ''}">${data.platform.layers.map((l, i) => `${i ? '<div class="arch-arrow"></div>' : ''}<div class="arch-col" style="--c:${colors[i]}"><div class="arch-head"><b>${esc(t(l))}</b>${l.repo ? `<span>${l.repo}</span>` : '<span>&nbsp;</span>'}</div>${l.items.map(x => `<div class="arch-item">${esc(t(x))}</div>`).join('')}</div>`).join('')}</div>`;
}
const archCss = `.arch{display:flex;align-items:stretch}.arch-col{flex:1;display:flex;flex-direction:column;gap:1.3mm}
.arch-head{border-top:.9mm solid var(--c);background:var(--bg);border-radius:1.2mm;padding:1.8mm 2mm}.arch-head b{display:block;font-size:7.8pt}.arch-head span{display:block;font-family:Consolas,monospace;font-size:6.2pt;color:var(--mute);margin-top:.3mm}
.arch-item{font-size:6.9pt;line-height:1.25;padding:1.6mm 2mm;border:.3mm solid var(--line);border-left:.6mm solid var(--c);border-radius:1.2mm;background:#fff;color:var(--ink2)}
.arch-arrow{width:4mm;display:flex;align-items:center;justify-content:center}.arch-arrow:after{content:"";border:1.1mm solid transparent;border-left:1.5mm solid var(--teal);margin-left:1mm}
.arch.dark .arch-head{background:#16283a}.arch.dark .arch-head b{color:#fff}.arch.dark .arch-head span{color:#8fa4b3}.arch.dark .arch-item{background:#0f1e2b;border-color:#203445;color:#c9d6df}`;

/* ---------------------------------- CV ---------------------------------- */
function cv(lang) {
  const t = o => (o && typeof o === 'object') ? (o[lang] ?? o.en) : o;
  const L = lang === 'en'
    ? {profile: 'Profile', flow: 'How I work with data', exp: 'Experience', skills: 'Skills', contact: 'Contact', edu: 'Education', lang: 'Languages', learn: 'Learning', proj: 'Selected projects', flagship: 'Flagship platform', more: 'Public repositories', page: 'Page', stack: 'Repositories'}
    : {profile: 'Perfil', flow: 'Como trabalho com dados', exp: 'Experiência', skills: 'Competências', contact: 'Contato', edu: 'Formação', lang: 'Idiomas', learn: 'Aprendizado', proj: 'Projetos selecionados', flagship: 'Plataforma principal', more: 'Repositórios públicos', page: 'Página', stack: 'Repositórios'};
  const p = data.person;
  const side1 = `<aside class="side"><div class="mono">${p.initials}</div>
    <h4>${L.contact}</h4><ul class="contact">
      <li>${icon('pin')}<span>${esc(t(p.location))}</span></li>
      <li>${icon('phone')}<span>${esc(p.phone)}</span></li>
      <li>${icon('mail')}<a href="mailto:${p.email}">${esc(p.email)}</a></li>
      <li>${icon('link')}<a href="${p.linkedin}">${host(p.linkedin)}</a></li>
      <li>${icon('code')}<a href="${p.github}">${host(p.github)}</a></li></ul>
    <h4>${L.skills}</h4>${data.skills.map(g => `<div class="sk"><b>${esc(t(g))}</b><div>${(lang === 'pt' ? g.itemsPt : g.items).map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`).join('')}
    <h4>${L.lang}</h4><p class="sp">${esc(t(data.languages))}</p></aside>`;
  const side2 = `<aside class="side"><div class="mono">${p.initials}</div>
    <h4>${L.stack}</h4>${data.platform.repos.map(r => `<div class="repo"><code>${r.name}</code><span>${esc(t(r))}</span></div>`).join('')}
    <h4>${L.learn}</h4><p class="sp">${esc(t(data.learning))}</p>
    <div class="stats">${data.stats.map(s => `<div><b>${s.value}</b><span>${esc(t(s))}</span></div>`).join('')}</div></aside>`;
  const jobs = data.experience.map(j => `<div class="job"><div class="jh"><div><b>${esc(j.company)}</b><span>${esc(t(j.role))}</span></div><em>${esc(t(j.period))}</em></div><ul>${t(j.points).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  const featured = ['etl-superlogica-mxm', 'pbi-templates', 'selfcore-api', 'agro-sis', 'pbi-docmentor', 'lostlibrary-toolkit'];
  const projects = featured.map(s => data.projects.find(x => x.slug === s)).map(x => `<div class="pj"><img src="${esc(img(x.image))}" alt=""><div><a href="${x.url}"><b>${esc(x.title)}</b></a><p>${esc(t(x))}</p><small>${x.tags.join(' · ')}</small></div></div>`).join('');
  const others = data.projects.filter(x => !featured.includes(x.slug)).map(x => `<a href="${x.url}">${esc(x.title)}</a>`).join(' · ');
  const footer = n => `<footer class="foot"><span>${esc(p.name)} · ${esc(t(p.role))}</span><span>${L.page} ${n} / 2</span></footer>`;
  const css = `${base}${archCss}
  .page{display:grid;grid-template-columns:60mm 1fr}
  .side{background:var(--navy);color:#c7d4dd;padding:14mm 6.5mm 14mm 8mm;font-size:7.8pt}
  .mono{width:13mm;height:13mm;border-radius:3mm;background:linear-gradient(135deg,var(--teal2),var(--sky));color:var(--navy);font-weight:800;font-size:12pt;display:flex;align-items:center;justify-content:center;letter-spacing:-.04em}
  .side h4{font-size:6.6pt;letter-spacing:.18em;text-transform:uppercase;color:var(--teal2);margin:7mm 0 2.4mm}
  .contact{list-style:none;margin:0;padding:0}.contact li{display:flex;gap:2mm;align-items:flex-start;margin:0 0 1.9mm;word-break:break-word;line-height:1.35}.contact .ico{color:var(--teal2);margin-top:.2mm}
  .sk{margin-bottom:2.6mm}.sk b{display:block;color:#fff;font-size:7.6pt;margin-bottom:1.1mm;font-weight:600}.sk span{display:inline-block;font-size:6.7pt;padding:.8mm 1.6mm;border-radius:1mm;background:#16293a;color:#d5e2ea;margin:0 .9mm .9mm 0}
  .sp{line-height:1.5}
  .repo{margin-bottom:2.2mm}.repo code{display:block;font-family:Consolas,monospace;color:#fff;font-size:7.4pt}.repo span{font-size:7pt;color:#9fb2bf}
  .edu{margin-bottom:2.6mm}.edu b{display:block;color:#fff;font-size:7.6pt;font-weight:600}.edu span{font-size:7pt;color:#9fb2bf}
  .stats{display:grid;grid-template-columns:1fr 1fr;gap:2mm;margin-top:8mm}.stats div{background:#13263a;border-radius:1.6mm;padding:2.2mm}.stats b{display:block;color:var(--teal2);font-size:14pt;line-height:1;font-weight:700}.stats span{display:block;font-size:6.4pt;color:#a9bcc8;margin-top:1mm;line-height:1.25}
  .main{padding:14mm 13mm 16mm 10mm;position:relative}
  h1{font-size:27pt;letter-spacing:-.035em;line-height:1;font-weight:700}
  .role{font-size:11.5pt;font-weight:600;color:var(--teal);margin-top:2mm}.sub{font-size:8pt;color:var(--mute);margin-top:1mm}
  .main h2{font-size:7pt;letter-spacing:.18em;text-transform:uppercase;color:var(--ink);margin:6.5mm 0 2.6mm;display:flex;align-items:center;gap:2mm}.main h2:after{content:"";flex:1;height:.3mm;background:var(--line)}
  .summary{font-size:9pt;color:var(--ink2);line-height:1.55}
  .job{position:relative;padding-left:5mm;margin-bottom:3.6mm;border-left:.3mm solid var(--line);margin-left:1mm}.job:before{content:"";position:absolute;left:-1.25mm;top:1mm;width:2.2mm;height:2.2mm;border-radius:50%;background:#fff;border:.6mm solid var(--teal)}
  .jh{display:flex;justify-content:space-between;gap:3mm}.jh b{font-size:9.6pt}.jh span{display:block;font-size:8pt;color:var(--teal);font-weight:600;margin-top:.2mm}.jh em{font-style:normal;font-size:7.4pt;color:var(--mute);white-space:nowrap;background:var(--bg);padding:.8mm 1.8mm;border-radius:1mm;height:fit-content}
  .job ul{margin:1.4mm 0 0;padding-left:3.6mm}.job li{font-size:8.1pt;color:var(--ink2);margin:.6mm 0;line-height:1.42}
  .flag{border:.3mm solid var(--line);border-radius:2.4mm;padding:3.6mm;background:linear-gradient(180deg,#f7fafb,#fff)}
  .flag h3{font-size:11pt;letter-spacing:-.01em}.flag .org{font-size:7.4pt;color:var(--mute)}.flag p{font-size:8.1pt;color:var(--ink2);margin:1.6mm 0 3mm;line-height:1.5}
  .flag .arch-item{font-size:6.3pt;padding:1.2mm 1.5mm}.flag .arch-head b{font-size:7pt}.flag .arch-head span{font-size:5.6pt}
  .pjs{display:grid;grid-template-columns:1fr 1fr;gap:3mm 4mm}.pj{display:flex;gap:2.6mm}.pj img{width:20mm;height:15mm;object-fit:cover;object-position:top left;border-radius:1.2mm;border:.3mm solid var(--line);flex:none}
  .pj b{font-size:8.3pt}.pj p{font-size:7.2pt;color:var(--ink2);line-height:1.38;margin:.5mm 0}.pj small{font-size:6.4pt;color:var(--teal);font-weight:600}
  .edus{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.edus div{background:var(--bg);border-radius:1.6mm;padding:2.6mm 3mm;border-left:.7mm solid var(--teal)}.edus b{display:block;font-size:8.4pt}.edus span{font-size:7.4pt;color:var(--mute)}
  .others{font-size:7.6pt;color:var(--ink2)}.others a{color:var(--teal);font-weight:600}
  .foot{position:absolute;left:10mm;right:13mm;bottom:7mm;display:flex;justify-content:space-between;font-size:6.6pt;color:var(--mute);border-top:.3mm solid var(--line);padding-top:1.6mm}`;
  return `<!doctype html><html lang="${lang === 'en' ? 'en' : 'pt-BR'}"><head><meta charset="utf-8"><title>${esc(p.name)} · CV ${lang === 'en' ? 'EN' : 'PT-BR'}</title><style>${css}</style></head><body><main>
  <article class="page">${side1}<section class="main">
    <h1>${esc(p.name)}</h1><p class="role">${esc(t(p.role))}</p><p class="sub">${esc(t(p.subtitle))}</p>
    <h2>${L.profile}</h2><p class="summary">${esc(t(p.summary))}</p>
    <h2>${L.flow}</h2>${pipeline(t)}
    <h2>${L.exp}</h2>${jobs}
    <h2>${L.edu}</h2><div class="edus">${data.education.map(e => `<div><b>${esc(t(e))}</b><span>${esc(e.school)} · ${e.year}</span></div>`).join('')}</div>${footer(1)}</section></article>
  <article class="page">${side2}<section class="main">
    <h2 style="margin-top:0">${L.flagship}</h2><div class="flag"><h3>${esc(data.platform.title)}</h3><div class="org">${esc(data.platform.org)}</div><p>${esc(t(data.platform.summary))}</p>${architecture(t)}</div>
    <h2>${L.proj}</h2><div class="pjs">${projects}</div>
    <h2>${L.more}</h2><p class="others">${others} · <a href="${p.github}">${host(p.github)}</a></p>${footer(2)}</section></article>
  </main></body></html>`;
}

/* ------------------------------- Portfolio ------------------------------- */
function portfolio(lang) {
  const t = o => (o && typeof o === 'object') ? (o[lang] ?? o.en) : o;
  const en = lang === 'en';
  const L = en
    ? {kicker: 'Portfolio 2026', approach: 'Approach', profile: 'Profile', exp: 'Experience', stack: 'Stack by layer', platform: 'Flagship platform', arch: 'Architecture', repos: 'Six repositories, one platform', ingest: 'Ingestion, models & governance', serve: 'Serving & consumption', analytics: 'Analytics engineering', eng: 'Data services & tooling', apps: 'Applications & automation', contact: 'Contact', repo: 'Repository', six: 'Six business areas, one synthetic model', related: 'Related'}
    : {kicker: 'Portfólio 2026', approach: 'Abordagem', profile: 'Perfil', exp: 'Experiência', stack: 'Stack por camada', platform: 'Plataforma principal', arch: 'Arquitetura', repos: 'Seis repositórios, uma plataforma', ingest: 'Ingestão, modelos e governança', serve: 'Entrega e consumo', analytics: 'Analytics engineering', eng: 'Serviços de dados e ferramentas', apps: 'Aplicações e automação', contact: 'Contato', repo: 'Repositório', six: 'Seis áreas de negócio, um modelo sintético', related: 'Relacionado'};
  const p = data.person, P = data.platform;
  const scr = i => P.screens[i];
  const total = 8;
  const head = (n, eyebrow, title, right = '') => `<header class="ph"><div><span class="eyebrow">${String(n).padStart(2, '0')} · ${esc(eyebrow)}</span><h2>${esc(title)}</h2></div>${right ? `<span class="pr">${right}</span>` : ''}</header>`;
  const folio = n => `<footer class="folio"><span>${esc(p.name)} · ${esc(t(p.role))}</span><span>${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span></footer>`;
  const proj = s => data.projects.find(x => x.slug === s);
  const card = (x, h) => `<article class="card">${frame(x.image, h, '')}<div class="cb"><div class="ct"><h3><a href="${x.url}">${esc(x.title)}</a></h3><a class="gh" href="${x.url}">${icon('code')} ${L.repo}</a></div><p>${esc(t(x))}</p><div>${x.tags.map(g => `<span class="chip">${esc(g)}</span>`).join('')}</div></div></article>`;
  const css = `${base}${archCss}
  .page{padding:15mm 15mm 18mm}
  .ph{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.3mm solid var(--line);padding-bottom:3.4mm;margin-bottom:5mm}.ph h2{font-size:19pt;letter-spacing:-.03em;line-height:1.1;margin-top:1.4mm}.pr{font-size:7.2pt;color:var(--mute);text-align:right;max-width:60mm}
  .lead{font-size:9.6pt;color:var(--ink2);line-height:1.6;max-width:165mm}
  .folio{position:absolute;left:15mm;right:15mm;bottom:8mm;display:flex;justify-content:space-between;font-size:6.6pt;color:var(--mute);letter-spacing:.06em;text-transform:uppercase}
  h3{font-size:10.5pt;letter-spacing:-.01em}
  .sec{font-size:7pt;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:var(--ink);margin:6mm 0 3mm;display:flex;gap:2mm;align-items:center}.sec:after{content:"";flex:1;height:.3mm;background:var(--line)}
  /* cover */
  .cover{background:var(--navy);color:#dbe6ed;padding:0}
  .cover .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(56,189,248,.07) .3mm,transparent .3mm),linear-gradient(90deg,rgba(56,189,248,.07) .3mm,transparent .3mm);background-size:10mm 10mm}
  .cover .glow{position:absolute;width:150mm;height:150mm;right:-50mm;top:-40mm;border-radius:50%;background:radial-gradient(circle,rgba(20,196,174,.28),transparent 65%)}
  .cover .in{position:relative;padding:20mm 18mm;height:100%;display:flex;flex-direction:column}
  .cover .top{display:flex;justify-content:space-between;align-items:center}.cover .mono{width:12mm;height:12mm;border-radius:3mm;background:linear-gradient(135deg,var(--teal2),var(--sky));color:var(--navy);font-weight:800;display:flex;align-items:center;justify-content:center;font-size:11pt}
  .cover .eyebrow{color:var(--teal2)}
  .cover .hero{display:grid;grid-template-columns:1fr 64mm;gap:8mm;align-items:end;margin-top:26mm}
  .cover h1{font-size:44pt;line-height:.95;letter-spacing:-.045em;color:#fff;font-weight:700}
  .cover .role{font-size:15pt;color:var(--teal2);font-weight:600;margin-top:5mm}.cover .sub{font-size:9pt;color:#9fb3c1;margin-top:2mm}
  .cover .ph-img{height:84mm;border-radius:3mm;overflow:hidden;background:#e9eef1;position:relative}.cover .ph-img img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
  .cover .ph-img:after{content:"";position:absolute;inset:0;border-radius:3mm;box-shadow:inset 0 0 0 .4mm rgba(255,255,255,.12)}
  .cover .summary{font-size:9.6pt;line-height:1.6;color:#c4d3dc;margin-top:12mm;max-width:150mm}
  .cover .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:10mm}.cover .stats div{border-top:.5mm solid var(--teal2);padding-top:2.4mm}.cover .stats b{display:block;font-size:20pt;color:#fff;line-height:1;font-weight:700}.cover .stats span{font-size:7.2pt;color:#9fb3c1}
  .cover .pipe{margin-top:auto}.cover .pipe .node{background:#112230;border-color:#1f3647}.cover .pipe .node b{color:#fff}.cover .pipe .node span{color:#8fa4b3}.cover .pipe .arrow{color:var(--teal2)}
  .cover .links{display:flex;gap:6mm;margin-top:7mm;font-size:7.6pt;color:#9fb3c1}.cover .links span{display:flex;gap:1.6mm;align-items:center}.cover .links .ico{color:var(--teal2)}
  .cover .folio{color:#6f8796}
  /* profile */
  .two{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
  .steps{display:grid;grid-template-columns:repeat(5,1fr);gap:2.4mm}.step{background:var(--bg);border-radius:2mm;padding:3mm;border-top:.8mm solid var(--teal)}.step b{display:block;font-size:6.4pt;color:var(--teal);letter-spacing:.1em}.step h4{font-size:9pt;margin:1mm 0}.step p{font-size:7pt;color:var(--ink2);line-height:1.35}
  .skg{display:grid;grid-template-columns:repeat(5,1fr);gap:2.4mm}.skg div{border:.3mm solid var(--line);border-radius:2mm;padding:2.8mm}.skg h4{font-size:8pt;margin-bottom:1.6mm}.skg span{display:block;font-size:7.3pt;color:var(--ink2);padding:.7mm 0;border-bottom:.2mm dashed var(--line)}.skg span:last-child{border:0}
  .tl{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm 6mm}.tj{border-left:.6mm solid var(--teal);padding-left:3mm}.tj em{font-style:normal;font-size:7pt;color:var(--mute)}.tj h4{font-size:9.6pt}.tj span{display:block;font-size:7.8pt;color:var(--teal);font-weight:600}.tj ul{margin:1.2mm 0 0;padding-left:3.4mm}.tj li{font-size:7.6pt;color:var(--ink2);margin:.5mm 0;line-height:1.38}
  /* platform */
  .archwrap{background:var(--navy);border-radius:3mm;padding:6mm 5mm;margin-top:5mm;position:relative;overflow:hidden}
  .archwrap:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(56,189,248,.12) .35mm,transparent .4mm);background-size:5mm 5mm}
  .archwrap .arch{position:relative}.archwrap .arch-item{font-size:7.4pt;padding:2.2mm 2.2mm}
  .repos{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}.repos div{border:.3mm solid var(--line);border-radius:2mm;padding:3mm}.repos code{font-family:Consolas,monospace;font-size:8.2pt;font-weight:700;color:var(--ink)}.repos p{font-size:7.6pt;color:var(--ink2);margin-top:.8mm}
  .tags{margin-top:4mm}
  .note{font-size:7pt;color:var(--mute);margin-top:3mm}
  .g2{display:grid;grid-template-columns:1fr 1fr;gap:5mm 5mm}
  /* cards */
  .cards{display:grid;gap:5mm}.card{display:flex;flex-direction:column;gap:2.6mm}.cb p{font-size:8pt;color:var(--ink2);line-height:1.5;margin:1mm 0 1.8mm}
  .ct{display:flex;justify-content:space-between;align-items:baseline}.gh{font-size:7pt;color:var(--teal);font-weight:600;display:flex;gap:1mm;align-items:center}
  .row{display:grid;grid-template-columns:78mm 1fr;gap:6mm;align-items:start}.row .cb p{font-size:8.4pt}
  .contactbox{margin-top:auto;background:var(--navy);color:#cfdbe3;border-radius:3mm;padding:6mm;display:flex;justify-content:space-between;align-items:center}.contactbox h3{color:#fff;font-size:14pt}.contactbox .eyebrow{color:var(--teal2)}.contactbox ul{list-style:none;margin:0;padding:0;font-size:8pt}.contactbox li{display:flex;gap:2mm;align-items:center;margin:1.2mm 0}.contactbox .ico{color:var(--teal2)}`;

  const pages = [];
  // 1 · cover
  pages.push(`<article class="page cover"><div class="grid"></div><div class="glow"></div><div class="in">
    <div class="top"><div class="mono">${p.initials}</div><span class="eyebrow">${L.kicker}</span></div>
    <div class="hero"><div><span class="eyebrow">${esc(t(p.subtitle))}</span><h1 style="margin-top:4mm">${esc(p.name).replace(' ', '<br>')}</h1><p class="role">${esc(t(p.role))}</p><p class="sub">${esc(t(p.location))}</p></div>
    <div class="ph-img"><img src="${esc(img(p.portrait))}" alt="${esc(p.name)}"></div></div>
    <p class="summary">${esc(t(p.summary))}</p>
    <div class="stats">${data.stats.map(s => `<div><b>${s.value}</b><span>${esc(t(s))}</span></div>`).join('')}</div>
    <div style="margin-top:auto">${pipeline(t)}<div class="links"><span>${icon('mail')}${esc(p.email)}</span><span>${icon('link')}${host(p.linkedin)}</span><span>${icon('code')}${host(p.github)}</span></div></div>
  </div>${folio(1)}</article>`);
  // 2 · profile & approach
  const stepText = en
    ? ['Operational APIs, ERP and CRM records, mall systems and spreadsheets.', 'Airflow DAGs in Python with auth, pagination, retries and idempotent loads.', 'Relational models by domain; grain, count and total checks before load.', 'dbt catalog, lineage and business definitions, exported as JSON.', 'FastAPI/OpenAPI, read-only MCP, Power BI and the operations portal.']
    : ['APIs operacionais, registros de ERP e CRM, sistemas dos shoppings e planilhas.', 'DAGs Airflow em Python com auth, paginação, retries e cargas idempotentes.', 'Modelos relacionais por domínio; checagem de grão, contagem e total antes da carga.', 'Catálogo dbt, linhagem e definições de negócio, exportados em JSON.', 'FastAPI/OpenAPI, MCP somente leitura, Power BI e o portal operacional.'];
  pages.push(`<article class="page">${head(2, L.profile, t({en: 'From source to decision', pt: 'Da fonte à decisão'}))}
    <p class="lead">${esc(t(p.summary))}</p>
    <div class="sec">${L.approach}</div><div class="steps">${data.pipeline.map((s, i) => `<div class="step"><b>0${i + 1}</b><h4>${esc(t(s))}</h4><p>${esc(stepText[i])}</p></div>`).join('')}</div>
    <div class="sec">${L.stack}</div><div class="skg">${data.skills.map(g => `<div><h4>${esc(t(g))}</h4>${(lang === 'pt' ? g.itemsPt : g.items).map(x => `<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div>
    <div class="sec">${L.exp}</div><div class="tl">${data.experience.slice(0, 3).map(j => `<div class="tj"><em>${esc(t(j.period))}</em><h4>${esc(j.company)}</h4><span>${esc(t(j.role))}</span><ul>${t(j.points).slice(0, 3).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
      <div class="tj"><em>${t({en: 'Education', pt: 'Formação'})}</em>${data.education.map(e => `<h4 style="margin-top:1mm">${esc(t(e))}</h4><span>${esc(e.school)} · ${e.year}</span>`).join('')}<ul><li>${esc(t(data.languages))}</li><li>${esc(t(data.learning))}</li></ul></div></div>
    ${folio(2)}</article>`);
  // 3 · platform architecture
  pages.push(`<article class="page">${head(3, L.platform, P.title, esc(P.org))}
    <p class="lead">${esc(t(P.summary))}</p>
    <div class="archwrap">${architecture(t, true)}</div>
    <div class="sec">${L.repos}</div><div class="repos">${P.repos.map(r => `<div><code>${r.name}</code><p>${esc(t(r))}</p></div>`).join('')}</div>
    <div class="tags">${P.tags.map(g => `<span class="chip">${g}</span>`).join('')}</div>
    <div class="sec">${t({en: 'Operations portal', pt: 'Portal operacional'})}</div>
    ${frame(scr(7).image, 47, `<b>${esc(t(scr(7)))}</b> · ${esc(t(P.note))}`)}
    ${folio(3)}</article>`);
  // 4 · ingestion & models
  pages.push(`<article class="page">${head(4, P.title, L.ingest, 'cecilia-data · cecilia-docs')}
    ${frame(scr(0).image, 88, `<b>${esc(t(scr(0)))}</b>`)}
    <div class="g2" style="margin-top:5mm">${frame(scr(1).image, 62, `<b>${esc(t(scr(1)))}</b>`)}${frame(scr(2).image, 62, `<b>${esc(t(scr(2)))}</b>`)}</div>
    <div style="margin-top:5mm">${frame(scr(3).image, 52, `<b>${esc(t(scr(3)))}</b> · ${esc(t(P.note))}`)}</div>
    ${folio(4)}</article>`);
  // 5 · serving & consumption
  pages.push(`<article class="page">${head(5, P.title, L.serve, 'cecilia-api · cecilia-app')}
    ${frame(scr(5).image, 112, `<b>${esc(t(scr(5)))}</b>`)}
    <div class="g2" style="margin-top:5mm">${frame(scr(4).image, 80, `<b>${esc(t(scr(4)))}</b>`)}${frame(scr(6).image, 80, `<b>${esc(t(scr(6)))}</b>`)}</div>
    <p class="note">${esc(t(P.note))}</p>
    ${folio(5)}</article>`);
  // 6 · analytics
  const bi = proj('pbi-templates'), doc = proj('pbi-docmentor');
  const biNames = en ? ['Agribusiness', 'Human resources', 'Corporate finance', 'Sales & retail'] : ['Agronegócio', 'Recursos humanos', 'Financeiro corporativo', 'Vendas e varejo'];
  pages.push(`<article class="page">${head(6, L.analytics, bi.title, `<a href="${bi.url}">${host(bi.url)}</a>`)}
    <p class="lead">${esc(t(bi))}</p><div style="margin-top:2mm">${bi.tags.map(g => `<span class="chip">${g}</span>`).join('')}</div>
    <div class="sec">${L.six}</div>
    <div class="g2">${bi.gallery.map((g, i) => frame(g, 62, `<b>${biNames[i]}</b>`)).join('')}</div>
    <div class="sec">${L.related}</div>
    <div class="row">${frame(doc.image, 44, '')}<div class="cb"><div class="ct"><h3><a href="${doc.url}">${doc.title}</a></h3><a class="gh" href="${doc.url}">${icon('code')} ${L.repo}</a></div><p>${esc(t(doc))}</p>${doc.tags.map(g => `<span class="chip">${g}</span>`).join('')}</div></div>
    ${folio(6)}</article>`);
  // 7 · data services & tooling
  pages.push(`<article class="page">${head(7, L.eng, t({en: 'Pipelines, APIs and reusable packages', pt: 'Pipelines, APIs e pacotes reutilizáveis'}))}
    <div class="cards">${card(proj('etl-superlogica-mxm'), 92)}
    <div class="g2">${card(proj('selfcore-api'), 70)}${card(proj('lostlibrary-toolkit'), 70)}</div></div>
    ${folio(7)}</article>`);
  // 8 · apps & automation + contact
  pages.push(`<article class="page" style="display:flex;flex-direction:column">${head(8, L.apps, t({en: 'Applications and Windows automation', pt: 'Aplicações e automação Windows'}))}
    <div class="row">${frame(proj('agro-sis').image, 52, '')}<div class="cb"><div class="ct"><h3><a href="${proj('agro-sis').url}">AgroSIS</a></h3><a class="gh" href="${proj('agro-sis').url}">${icon('code')} ${L.repo}</a></div><p>${esc(t(proj('agro-sis')))}</p>${proj('agro-sis').tags.map(g => `<span class="chip">${g}</span>`).join('')}</div></div>
    <div class="g2" style="grid-template-columns:repeat(3,1fr);margin-top:6mm">${['kml-generator', 'tinnos-debloat', 'enet-installer'].map(s => card(proj(s), 46)).join('')}</div>
    <div class="contactbox" style="margin-bottom:6mm"><div><span class="eyebrow">${L.contact}</span><h3 style="margin-top:1.6mm">${esc(p.name)}</h3><p style="font-size:8.4pt;color:var(--teal2);margin-top:.6mm">${esc(t(p.role))}</p></div>
      <ul><li>${icon('mail')}<a href="mailto:${p.email}">${esc(p.email)}</a></li><li>${icon('phone')}${esc(p.phone)}</li><li>${icon('link')}<a href="${p.linkedin}">${host(p.linkedin)}</a></li><li>${icon('code')}<a href="${p.github}">${host(p.github)}</a></li></ul></div>
    ${folio(8)}</article>`);
  return `<!doctype html><html lang="${en ? 'en' : 'pt-BR'}"><head><meta charset="utf-8"><title>${esc(p.name)} · Portfolio ${en ? 'EN' : 'PT-BR'}</title><style>${css}</style></head><body><main>${pages.join('')}</main></body></html>`;
}

for (const [lang, suffix] of [['en', 'en'], ['pt', 'pt-br']]) {
  await writeFile(root + `documents/cv-${suffix}.html`, cv(lang));
  await writeFile(root + `documents/portfolio-${suffix}.html`, portfolio(lang));
}
console.log('Generated documents/cv-*.html and documents/portfolio-*.html');
