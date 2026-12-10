import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const response=await fetch('https://api.github.com/users/vitoriape/repos?type=owner&per_page=100&sort=full_name',{headers:{'User-Agent':'vitoriape-profile'}});
if(!response.ok)throw Error('GitHub catalogue request failed: '+response.status);
const repositories=(await response.json()).filter(r=>!r.private&&r.name!=='vitoriape');
if(repositories.length===100)throw Error('Add pagination before refreshing more than 100 repositories.');
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const areas={
 'etl-superlogica-mxm':'Data & BI','pbi-docmentor':'Data & BI','pbi-templates':'Data & BI','kml-generator':'Data & BI',
 'agro-sis':'Applications','gasolve':'Applications','web-jukebox':'Applications',
 'lostlibrary-toolkit':'Developer tools','tech-cheatsheet':'Developer tools',
 'enet-installer':'Windows automation','tinnos-debloat':'Windows automation',
 'selfcore-api':'APIs','habitica-colaborative-glossary':'Community'
};
const rows=repositories.map(r=>({name:r.name,url:r.html_url,primaryLanguage:r.language||'Not classified',fork:r.fork,area:areas[r.name]||'Other'}));
await mkdir(root+'data',{recursive:true});await mkdir(root+'assets',{recursive:true});
await writeFile(root+'data/public-projects.json',JSON.stringify({updated:date,source:'https://api.github.com/users/vitoriape/repos',excludes:['private repositories','profile repository'],projects:rows},null,2)+'\n');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const colors=['#16a59b','#5b8def','#b18be8','#df9b4e','#da708a','#58b7c6','#9ca3af'];
function svg(height,title,description,content){return '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="'+height+'" viewBox="0 0 400 '+height+'" role="img" aria-labelledby="title desc"><title id="title">'+escape(title)+'</title><desc id="desc">'+escape(description)+'</desc><style>.panel{fill:#f7fafc;stroke:#dbe4eb}.title{fill:#182535}.muted{fill:#596a7d}.line{stroke:#dbe4eb}@media(prefers-color-scheme:dark){.panel{fill:#151f2b;stroke:#303e4f}.title{fill:#edf4fc}.muted{fill:#a7b9ce}.line{stroke:#303e4f}}text{font-family:Segoe UI,Arial,sans-serif}</style><rect class="panel" x=".5" y=".5" width="399" height="'+(height-1)+'" rx="16"/>'+content+'</svg>\n';}
const own=rows.filter(r=>!r.fork).length,forks=rows.length-own,languages=new Set(rows.map(r=>r.primaryLanguage)).size;
await writeFile(root+'assets/portfolio-snapshot.svg',svg(250,'Public portfolio snapshot',rows.length+' public projects, '+own+' original repositories, '+forks+' fork, '+languages+' primary languages. Updated '+date,
 '<text class="muted" x="24" y="33" font-size="11" letter-spacing="2">PUBLIC PORTFOLIO</text><text class="title" x="24" y="87" font-size="46" font-weight="700">'+rows.length+'</text><text class="muted" x="100" y="68" font-size="15">projects on GitHub</text><text class="muted" x="100" y="90" font-size="12">'+own+' original · '+forks+' fork</text><path class="line" d="M24 111H376"/><text class="title" x="24" y="155" font-size="30" font-weight="600">'+languages+'</text><text class="muted" x="24" y="179" font-size="12">primary languages</text><text class="title" x="215" y="155" font-size="30" font-weight="600">'+new Set(rows.map(r=>r.area)).size+'</text><text class="muted" x="215" y="179" font-size="12">project areas</text><text class="muted" x="24" y="225" font-size="11">Verified '+date+' · public projects only</text>'));
await writeFile(root+'assets/engineering-focus.svg',svg(250,'Engineering focus','Connect systems, validate data, automate workflows and deliver useful interfaces.',
 '<text class="muted" x="24" y="33" font-size="11" letter-spacing="2">HOW I BUILD</text>'+[['01','Connect systems','APIs, ERPs and data pipelines'],['02','Make data dependable','Validation, permissions and reconciliation'],['03','Deliver useful workflows','Applications, BI and automation']].map((r,i)=>'<text x="24" y="'+(74+i*65)+'" fill="#16a59b" font-size="14" font-weight="700">'+r[0]+'</text><text class="title" x="65" y="'+(73+i*65)+'" font-size="16" font-weight="600">'+r[1]+'</text><text class="muted" x="65" y="'+(94+i*65)+'" font-size="12">'+r[2]+'</text>').join('')));
function chart(key,title,subtitle,name){const groups=new Map();for(const row of rows)groups.set(row[key],(groups.get(row[key])||0)+1);const sorted=[...groups].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));const height=110+sorted.length*38,max=Math.max(...groups.values());const description=sorted.map(([k,v])=>k+': '+v+' repositories').join('; ');let body='<text class="title" x="24" y="34" font-size="18" font-weight="600">'+escape(title)+'</text><text class="muted" x="24" y="56" font-size="11">'+escape(subtitle)+'</text>';sorted.forEach(([label,value],i)=>{const y=90+i*38;body+='<text class="muted" x="24" y="'+y+'" font-size="12">'+escape(label)+'</text><rect x="170" y="'+(y-12)+'" width="176" height="14" rx="4" fill="'+colors[i%colors.length]+'" opacity=".12"/><rect x="170" y="'+(y-12)+'" width="'+(176*value/max)+'" height="14" rx="4" fill="'+colors[i%colors.length]+'"/><text class="title" x="372" y="'+y+'" text-anchor="end" font-size="12">'+value+'</text>';});body+='<text class="muted" x="24" y="'+(height-18)+'" font-size="10">'+date+' · '+rows.length+' public projects, including forks</text>';return writeFile(root+'assets/'+name,svg(height,title,description,body));}
await chart('area','Projects by area','One curated area per repository','project-areas.svg');
await chart('primaryLanguage','Primary languages','Repository counts · not proficiency or code share','primary-languages.svg');
console.log(JSON.stringify({updated:date,projects:rows.length,original:own,forks,languages}));
