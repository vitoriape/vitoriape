(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const UI = {
    en: {
      'nav.platform': 'Platform', 'nav.projects': 'Projects', 'nav.experience': 'Experience', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
      'cta.cv': 'Download CV', 'cta.work': 'See the work',
      'approach.eyebrow': 'Approach', 'approach.title': 'From source to decision',
      'platform.eyebrow': 'Flagship platform',
      'projects.eyebrow': 'Projects', 'projects.title': 'Pipelines, analytics and tooling', 'projects.all': 'All',
      'experience.eyebrow': 'Experience', 'experience.title': 'Where the work happens', 'experience.education': 'Education', 'experience.languages': 'Languages',
      'stack.eyebrow': 'Stack', 'stack.title': 'Tools by layer',
      'contact.eyebrow': 'Contact', 'contact.title': 'Let’s talk data',
      repo: 'Repository', pdf: 'PDF',
      steps: ['Operational APIs, ERP and CRM records, mall systems and spreadsheets.', 'Airflow DAGs in Python with auth, pagination, retries and idempotent loads.', 'Relational models by domain; grain, count and total checks before load.', 'dbt catalog, lineage and business definitions, exported as JSON.', 'FastAPI/OpenAPI, read-only MCP, Power BI and the operations portal.'],
      flow: {erp: 'ERP', crm: 'CRM', ops: 'Operations', files: 'Files', airflow: 'Airflow', airflowSub: 'ingest · validate', sql: 'Azure SQL', sqlSub: 'relational models', dbt: 'dbt', dbtSub: 'catalog · lineage', api: 'FastAPI', apiSub: 'OpenAPI · MCP', bi: 'Power BI', app: 'Portal', ai: 'AI agents'}
    },
    pt: {
      'nav.platform': 'Plataforma', 'nav.projects': 'Projetos', 'nav.experience': 'Experiência', 'nav.stack': 'Stack', 'nav.contact': 'Contato',
      'cta.cv': 'Baixar CV', 'cta.work': 'Ver projetos',
      'approach.eyebrow': 'Abordagem', 'approach.title': 'Da fonte à decisão',
      'platform.eyebrow': 'Plataforma principal',
      'projects.eyebrow': 'Projetos', 'projects.title': 'Pipelines, analytics e ferramentas', 'projects.all': 'Todos',
      'experience.eyebrow': 'Experiência', 'experience.title': 'Onde o trabalho acontece', 'experience.education': 'Formação', 'experience.languages': 'Idiomas',
      'stack.eyebrow': 'Stack', 'stack.title': 'Ferramentas por camada',
      'contact.eyebrow': 'Contato', 'contact.title': 'Vamos falar de dados',
      repo: 'Repositório', pdf: 'PDF',
      steps: ['APIs operacionais, registros de ERP e CRM, sistemas dos shoppings e planilhas.', 'DAGs Airflow em Python com auth, paginação, retries e cargas idempotentes.', 'Modelos relacionais por domínio; checagem de grão, contagem e total antes da carga.', 'Catálogo dbt, linhagem e definições de negócio, exportados em JSON.', 'FastAPI/OpenAPI, MCP somente leitura, Power BI e o portal operacional.'],
      flow: {erp: 'ERP', crm: 'CRM', ops: 'Operação', files: 'Arquivos', airflow: 'Airflow', airflowSub: 'ingestão · validação', sql: 'Azure SQL', sqlSub: 'modelos relacionais', dbt: 'dbt', dbtSub: 'catálogo · linhagem', api: 'FastAPI', apiSub: 'OpenAPI · MCP', bi: 'Power BI', app: 'Portal', ai: 'Agentes IA'}
    }
  };
  const ICON = {
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9h3zM6.5 7.7a1.8 1.8 0 1 1 0-3.5 1.8 1.8 0 0 1 0 3.5zM19 19h-3v-4.9c0-1.2 0-2.7-1.6-2.7S12.5 12.7 12.5 14v5h-3V9h2.9v1.4c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>'
  };

  let D, lang = localStorage.getItem('lang') || ((navigator.language || 'en').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  const t = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.en) : o;
  const u = k => UI[lang][k] ?? k;

  /* ---------- reveal & observers ---------- */
  const revealer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
  }), {threshold: .12, rootMargin: '0px 0px -40px 0px'});
  const observe = (root = document) => $$('.reveal:not(.in)', root).forEach(el => revealer.observe(el));
  const stagger = (els, step = .07) => els.forEach((el, i) => el.style.setProperty('--delay', (i * step).toFixed(2) + 's'));

  /* ---------- renderers ---------- */
  function renderStatic() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('[data-i18n]').forEach(el => { el.textContent = u(el.dataset.i18n); });
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    const cv = D.documents.find(d => d.kind === 'cv' && d.lang === lang);
    $('#nav-cv').href = $('#hero-cv').href = cv.file;
  }

  function renderHero() {
    const p = D.person;
    $('#hero-role').textContent = t(p.role);
    $('#hero-sub').textContent = t(p.subtitle);
    $('#hero-summary').textContent = t(p.summary);
    $('#stats').innerHTML = D.stats.map(s => {
      const n = parseInt(s.value, 10), suffix = s.value.replace(/^\d+/, '');
      return `<div><dt data-count="${n}" data-suffix="${esc(suffix)}">${esc(s.value)}</dt><dd>${esc(t(s))}</dd></div>`;
    }).join('');
    const tech = [...new Set(D.skills.flatMap(g => g.items))];
    $('#marquee').innerHTML = [...tech, ...tech].map(x => `<span>${esc(x)}</span>`).join('');
  }

  function renderSteps() {
    $('#steps').innerHTML = D.pipeline.map((s, i) => `<li class="step reveal"><div class="step-num">0${i + 1}</div><h3>${esc(t(s))}</h3><p>${esc(u('steps')[i])}</p></li>`).join('');
    stagger($$('#steps .step'), .12);
  }

  function renderPlatform() {
    const P = D.platform, colors = ['var(--slate)', 'var(--teal)', 'var(--sky)', 'var(--violet)', 'var(--amber)'];
    $('#platform-title').textContent = P.title;
    $('#platform-summary').textContent = t(P.summary);
    $('#platform-note').textContent = t(P.note);
    $('#arch').innerHTML = P.layers.map((l, i) => `<div class="layer" style="--c:${colors[i]}"><div class="layer-head"><b>${esc(t(l))}</b><code>${esc(l.repo || ' ')}</code></div>${l.items.map((x, j) => `<div class="layer-item" style="--d:${(i * .55 + j * .18).toFixed(2)}s">${esc(t(x))}</div>`).join('')}</div>`).join('');
    $('#repos').innerHTML = P.repos.map(r => `<div class="repo reveal"><code>${esc(r.name)}</code><p>${esc(t(r))}</p></div>`).join('');
    stagger($$('#repos .repo'), .06);
    $('#screen-tabs').innerHTML = P.screens.map((s, i) => `<button class="tab" role="tab" data-i="${i}">${esc(t(s).split(' · ')[0])}</button>`).join('');
    $('#screen-body').innerHTML = P.screens.map((s, i) => `<img src="${esc(s.image)}" alt="${esc(t(s))}" ${i ? 'loading="lazy"' : ''} data-i="${i}">`).join('');
    $$('#screen-body img').forEach(im => { const fit = () => { if (im.naturalHeight / im.naturalWidth < .45) { im.style.objectFit = 'contain'; im.style.objectPosition = 'center 30%'; } }; im.complete ? fit() : im.addEventListener('load', fit, {once: true}); });
    showScreen(screenIndex);
  }

  let screenIndex = 0, screenTimer;
  function showScreen(i) {
    const P = D.platform; screenIndex = (i + P.screens.length) % P.screens.length;
    $$('#screen-tabs .tab').forEach((b, j) => { b.classList.remove('on'); if (j === screenIndex) { void b.offsetWidth; b.classList.add('on'); } });
    $$('#screen-body img').forEach((im, j) => im.classList.toggle('on', j === screenIndex));
    $('#screen-caption').textContent = t(P.screens[screenIndex]);
    clearTimeout(screenTimer);
    if (!reduce && !$('.screens').classList.contains('paused')) screenTimer = setTimeout(() => showScreen(screenIndex + 1), 6000);
  }

  let filter = 'all';
  function renderProjects() {
    const groups = Object.entries(D.groups);
    $('#filters').innerHTML = [['all', {en: u('projects.all'), pt: u('projects.all')}], ...groups].map(([k, v]) => `<button class="tab${k === filter ? ' on' : ''}" data-filter="${k}">${esc(t(v))}</button>`).join('');
    $('#grid').innerHTML = D.projects.map(p => `<article class="card reveal" data-group="${p.group}">
      <div class="card-media" data-zoom="${esc(p.image)}" data-cap="${esc(p.title)}"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"></div>
      <div class="card-body"><div class="card-top"><span class="kind">${esc(t(D.groups[p.group]))}</span><a class="gh" href="${p.url}" target="_blank" rel="noopener">${ICON.gh}${u('repo')}</a></div>
      <h3>${esc(p.title)}</h3><p>${esc(t(p))}</p><div class="tags">${p.tags.map(x => `<span>${esc(x)}</span>`).join('')}</div></div></article>`).join('');
    stagger($$('#grid .card'), .06);
    applyFilter();
  }
  function applyFilter() {
    $$('#filters .tab').forEach(b => b.classList.toggle('on', b.dataset.filter === filter));
    $$('#grid .card').forEach(c => c.classList.toggle('hide', filter !== 'all' && c.dataset.group !== filter));
  }

  function renderExperience() {
    $('#timeline').innerHTML = D.experience.map(j => `<li class="job reveal"><span class="job-period">${esc(t(j.period))}</span><h3>${esc(j.company)}</h3><p class="role">${esc(t(j.role))}</p><ul>${t(j.points).map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('');
    $('#portrait').src = D.person.portrait;
    $('#education').innerHTML = D.education.map(e => `<li><b>${esc(t(e))}</b><span>${esc(e.school)} · ${e.year}</span></li>`).join('');
    $('#languages').textContent = t(D.languages);
  }

  function renderSkills() {
    $('#skills').innerHTML = D.skills.map(g => `<div class="skill reveal"><h3>${esc(t(g))}</h3><ul>${(lang === 'pt' ? g.itemsPt : g.items).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
    stagger($$('#skills .skill'), .08);
  }

  function renderContact() {
    const p = D.person;
    $('#contact-links').innerHTML = `<a href="mailto:${p.email}">${ICON.mail}${esc(p.email)}</a><a href="${p.linkedin}" target="_blank" rel="noopener">${ICON.in}linkedin.com/in/vitoria-pecanha</a><a href="${p.github}" target="_blank" rel="noopener">${ICON.gh}github.com/vitoriape</a>`;
    $('#docs').innerHTML = D.documents.map(d => `<a class="doc" href="${d.file}" download><b>${esc(t(d))}</b><span>${ICON.dl}${u('pdf')}</span></a>`).join('');
  }

  /* ---------- hero flow diagram ---------- */
  let flowRAF;
  function renderFlow() {
    const f = u('flow'), svg = $('#flow');
    const N = {
      erp: [70, 40, 92, 34, f.erp], crm: [190, 40, 92, 34, f.crm], ops: [330, 40, 104, 34, f.ops], files: [450, 40, 92, 34, f.files],
      airflow: [260, 150, 190, 56, f.airflow, f.airflowSub], sql: [260, 268, 190, 56, f.sql, f.sqlSub],
      dbt: [130, 384, 170, 56, f.dbt, f.dbtSub], api: [390, 384, 170, 56, f.api, f.apiSub],
      bi: [80, 486, 100, 34, f.bi], app: [260, 486, 100, 34, f.app], ai: [440, 486, 108, 34, f.ai]
    };
    const E = [['erp', 'airflow', 0], ['crm', 'airflow', 0], ['ops', 'airflow', 0], ['files', 'airflow', 0], ['airflow', 'sql', 1], ['sql', 'dbt', 2], ['sql', 'api', 2], ['dbt', 'bi', 3], ['dbt', 'app', 3], ['api', 'app', 4], ['api', 'ai', 4]];
    const colors = ['#94a3b8', '#14c4ae', '#38bdf8', '#8b7cf6', '#f2b84b'];
    const path = (a, b) => { const [x1, y1, , h1] = N[a], [x2, y2, , h2] = N[b]; const ya = y1 + h1 / 2, yb = y2 - h2 / 2, m = (ya + yb) / 2; return `M${x1} ${ya} C${x1} ${m} ${x2} ${m} ${x2} ${yb}`; };
    svg.innerHTML = `<defs><linearGradient id="edgeGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14c4ae"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>
      <g class="edges">${E.map(([a, b], i) => `<path class="edge" id="e${i}" d="${path(a, b)}"/><path class="edge-glow" d="${path(a, b)}" style="animation-delay:${-i * .3}s;opacity:.35"/>`).join('')}</g>
      <g class="packets"></g>
      <g class="nodes">${Object.entries(N).map(([k, [x, y, w, h, label, sub]], i) => `<g class="node" style="opacity:0;transition:opacity .6s ${(.15 + i * .07).toFixed(2)}s, transform .6s ${(.15 + i * .07).toFixed(2)}s;transform:translateY(8px)">
        <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h > 40 ? 12 : 17}"/>
        ${sub ? `<circle class="dot" cx="${x - w / 2 + 16}" cy="${y - 7}" r="3.5"/><text x="${x - w / 2 + 28}" y="${y - 2}">${esc(label)}</text><text class="sub" x="${x - w / 2 + 16}" y="${y + 16}">${esc(sub)}</text>`
          : `<text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:12.5px;font-weight:500">${esc(label)}</text>`}</g>`).join('')}</g>`;
    requestAnimationFrame(() => $$('.node', svg).forEach(n => { n.style.opacity = 1; n.style.transform = 'none'; }));
    if (reduce) return;
    const paths = E.map((e, i) => ({el: $('#e' + i, svg), len: 0, color: colors[e[2]], stage: e[2]})); paths.forEach(p => p.len = p.el.getTotalLength());
    const layer = $('.packets', svg), packets = [];
    cancelAnimationFrame(flowRAF);
    let last = performance.now(), spawn = 0;
    const tick = now => {
      const dt = Math.min(64, now - last); last = now; spawn -= dt;
      if (spawn <= 0 && packets.length < 26 && !document.hidden) {
        const p = paths[Math.random() < .45 ? Math.floor(Math.random() * 4) : 4 + Math.floor(Math.random() * 7)];
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', 3.2); c.setAttribute('fill', p.color); c.setAttribute('class', 'packet'); c.style.color = p.color; layer.appendChild(c);
        packets.push({p, c, s: 0, v: .00042 + Math.random() * .00025}); spawn = 140 + Math.random() * 160;
      }
      for (let i = packets.length - 1; i >= 0; i--) {
        const k = packets[i]; k.s += k.v * dt;
        if (k.s >= 1) { k.c.remove(); packets.splice(i, 1); continue; }
        const pt = k.p.el.getPointAtLength(k.s * k.p.len);
        k.c.setAttribute('cx', pt.x); k.c.setAttribute('cy', pt.y); k.c.setAttribute('opacity', Math.sin(k.s * Math.PI).toFixed(2));
      }
      flowRAF = requestAnimationFrame(tick);
    };
    flowRAF = requestAnimationFrame(tick);
  }

  /* ---------- count up ---------- */
  function countUp() {
    $$('#stats dt').forEach(el => {
      const n = +el.dataset.count, s = el.dataset.suffix; if (reduce || !n) return;
      const t0 = performance.now(), dur = 1400;
      const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(n * e) + s; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  function renderAll(instant) {
    renderStatic(); renderHero(); renderFlow(); renderSteps(); renderPlatform(); renderProjects(); renderExperience(); renderSkills(); renderContact();
    if (instant) $$('.reveal').forEach(el => { if (el.getBoundingClientRect().top < innerHeight * 1.2) el.classList.add('in'); });
    observe();
  }

  /* ---------- events ---------- */
  function bind() {
    $$('.lang button').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang === lang) return; lang = b.dataset.lang; localStorage.setItem('lang', lang); renderAll(true); $('#steps').style.setProperty('--fill', 1); }));
    $('#filters').addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (!b) return; filter = b.dataset.filter; applyFilter(); });
    $('#screen-tabs').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) showScreen(+b.dataset.i); });
    const screens = $('.screens');
    screens.addEventListener('mouseenter', () => { screens.classList.add('paused'); clearTimeout(screenTimer); });
    screens.addEventListener('mouseleave', () => { screens.classList.remove('paused'); showScreen(screenIndex); });
    const lb = $('#lightbox'), open = (src, cap) => { $('#lb-img').src = src; $('#lb-cap').textContent = cap; lb.hidden = false; document.body.style.overflow = 'hidden'; };
    const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
    document.addEventListener('click', e => {
      const z = e.target.closest('[data-zoom]'); if (z) return open(z.dataset.zoom, z.dataset.cap);
      if (e.target.closest('#screen-body')) { const s = D.platform.screens[screenIndex]; return open(s.image, t(s)); }
      if (e.target === lb || e.target.closest('.lb-close')) close();
    });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    $('#grid').addEventListener('pointermove', e => { const c = e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    const nav = $('#nav'), bar = $('.progress');
    const onScroll = () => { const y = scrollY, h = document.documentElement.scrollHeight - innerHeight; nav.classList.toggle('scrolled', y > 20); bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`; };
    addEventListener('scroll', onScroll, {passive: true}); onScroll();
    const links = $$('.links a');
    const sectionObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
    $$('main section[id]').forEach(s => sectionObs.observe(s));
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { $('#steps').style.setProperty('--fill', 1); $$('#steps .step').forEach((s, i) => setTimeout(() => s.classList.add('in'), i * 260)); o.disconnect(); } }), {threshold: .4}).observe($('#steps'));
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { countUp(); o.disconnect(); } }), {threshold: .6}).observe($('#stats'));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !screens.classList.contains('paused')) showScreen(screenIndex); });
  }

  fetch('data.json').then(r => r.json()).then(data => {
    D = data; renderAll(false);
    stagger($$('.hero .reveal'), .1);
    requestAnimationFrame(() => $$('.hero .reveal').forEach(el => el.classList.add('in')));
    bind();
  });
})();
