'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const historyState={category:'All',limit:12};
const categories=['All','War','Battle','Integration','Border','Security','Overseas','Peacekeeping','Relief','Service'];
const categoryNames={All:'All chapters',War:'Wars',Battle:'Historic battles',Integration:'Integration',Border:'Border defence',Security:'Internal security',Overseas:'Overseas missions',Peacekeeping:'UN peacekeeping',Relief:'Disaster relief',Service:'Community & service'};
const menu=document.querySelector('.menu-toggle'),nav=$('nav-links');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('open',!open)});
document.querySelectorAll('[data-nav]').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}));
const dialog=$('detail-dialog');
let previousFocus=null;
function sourceHTML(key){const s=SOURCES[key];if(!s)return '';if(!s[1])return '<span>'+esc(s[0])+'</span>';return '<a href="'+esc(s[1])+'" target="_blank" rel="noopener noreferrer">'+esc(s[0])+'</a>'}
function openDetail(label,title,region,main,meaning,refs){
 previousFocus=document.activeElement;
 $('detail-label').textContent=label;$('detail-title').textContent=title;$('detail-region').textContent=region;
 $('detail-body').innerHTML='<p>'+esc(main)+'</p><h3>Why we remember</h3><p>'+esc(meaning)+'</p>';
 $('detail-references').innerHTML='<strong>Read the source records</strong>'+refs.map(sourceHTML).join('');
 dialog.showModal();$('dialog-close').focus();
}
$('dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>previousFocus?.focus());
function entryMatches(e){
 const q=norm($('history-search').value),era=$('history-era').value;
 if(historyState.category!=='All'&&historyState.category!==e[3])return false;
 if(era!=='all'){const [start,end]=era.split('-').map(Number);if(Number(e[0])<start||Number(e[0])>end)return false}
 return !q||norm(e.slice(0,7).join(' ')).includes(q);
}
function updateHistory(){
 let filtered=entries.filter(entryMatches);if($('history-order').value==='desc')filtered=filtered.slice().reverse();
 $('category-filter').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===historyState.category)));
 const visible=filtered.slice(0,historyState.limit);$('result-count').textContent='Showing '+visible.length+' of '+filtered.length+' historical chapters';
 $('show-more').hidden=visible.length>=filtered.length;
 $('history-list').innerHTML=visible.length?visible.map(e=>{
 const idx=entries.indexOf(e);
 return '<article class="history-card"><div class="history-year"><strong>'+esc(e[0])+'</strong><small>'+esc(e[1])+'</small></div><div class="history-main"><div class="history-meta"><span class="tag '+esc(e[3])+'">'+esc(categoryNames[e[3]])+'</span><span class="location">'+esc(e[4])+'</span></div><h3>'+esc(e[2])+'</h3><p>'+esc(e[5])+'</p><a class="card-button" href="chapters/'+slugify(e[2])+'.html" aria-label="Read about '+esc(e[2])+'">Read the chapter</a></div></article>'
 }).join(''):'<div class="empty"><h3>No matching chapters</h3><p>Try another keyword or reset the filters.</p></div>';
}
$('category-filter').innerHTML=categories.map(c=>'<button class="chip" data-category="'+c+'" aria-pressed="'+(c==='All')+'">'+esc(categoryNames[c])+'</button>').join('');
function setCategory(c){if(!categories.includes(c))return;historyState.category=c;historyState.limit=12;updateHistory()}
$('category-filter').addEventListener('click',e=>{const target=e.target.closest('button[data-category]');if(target)setCategory(target.dataset.category)});
document.querySelectorAll('.pillars [data-category]').forEach(a=>a.addEventListener('click',()=>{$('history-search').value='';$('history-era').value='all';setCategory(a.dataset.category)}));
['history-search','history-era','history-order'].forEach(id=>$(id).addEventListener(id==='history-search'?'input':'change',()=>{historyState.limit=12;updateHistory()}));
$('reset-filters').addEventListener('click',()=>{$('history-search').value='';$('history-era').value='all';$('history-order').value='asc';setCategory('All')});
$('show-more').addEventListener('click',()=>{historyState.limit+=12;updateHistory()});
$('history-list').addEventListener('click',e=>{const b=e.target.closest('[data-entry]');if(!b)return;const x=entries[Number(b.dataset.entry)];if(x)openDetail(x[1]+' • '+categoryNames[x[3]],x[2],x[4],x[5],x[6],x.slice(7))});
$('stat-events').textContent=entries.length;updateHistory();
$('research-index').innerHTML='<div class="research-grid">'+researchIndex.map(([label,...items])=>'<article><h3>'+esc(label)+'</h3><ul>'+items.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></article>').join('')+'</div>';
const heroChapters=awards.map(a=>a[1]);let heroLimit=18;
$('hero-era').innerHTML='<option value="all">All honours</option>'+heroChapters.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
$('hero-total').textContent=awardProfiles.length;
$('award-summary').innerHTML=heroChapters.map(a=>'<span>'+esc(a)+' · '+awardProfiles.filter(h=>h.award===a).length+'</span>').join('');
function updateHeroes(){
 const q=norm($('hero-search').value),cat=$('hero-era').value;const filtered=awardProfiles.filter(h=>(cat==='all'||h.award===cat)&&(!q||norm([h.name,h.rank,h.unit,h.year,h.award,h.context].join(' ')).includes(q)));
 const shown=filtered.slice(0,heroLimit);$('hero-result').textContent='Showing '+shown.length+' of '+filtered.length+' verified award profiles';$('hero-more').hidden=shown.length>=filtered.length;
 $('hero-list').innerHTML=shown.length?shown.map(h=>{const im=portraitImages[h.photoKey];return '<article class="hero-card expanded-card">'+(im?'<div><img class="profile-portrait" src="'+esc(im.file)+'" alt="'+esc((im.type||'Portrait')+' of '+h.name)+'" loading="lazy"><div class="card-image-label">'+esc(im.type||'Photo')+'</div></div>':'<div><div class="profile-portrait-fallback" aria-hidden="true">✦</div><div class="card-image-label">Photo not available</div></div>')+'<div><p class="rank">'+esc(h.rank)+'</p><h3>'+esc(h.name)+'</h3><p class="unit">'+esc(h.unit)+'</p><p class="award-badge">'+esc(h.award)+'</p><p class="year">'+esc(h.year)+(h.posthumous?' · Posthumous':'')+'</p><a class="card-button" href="tributes/'+esc(h.id)+'.html" aria-label="Read tribute to '+esc(h.name)+'">Read tribute</a></div></article>'}).join(''):'<div class="empty"><h3>No matching recipient</h3><p>Search another name, year or regiment.</p></div>';
}
$('hero-search').addEventListener('input',()=>{heroLimit=18;updateHeroes()});$('hero-era').addEventListener('change',()=>{heroLimit=18;updateHeroes()});$('hero-more').addEventListener('click',()=>{heroLimit+=18;updateHeroes()});updateHeroes();
$('awards-list').innerHTML=awards.map(a=>'<article class="award-card"><span class="award-abbr">'+esc(a[0])+'</span><span class="award-series">'+esc(a[2])+'</span><h3>'+esc(a[1])+'</h3><p>'+esc(a[3])+'</p><button class="award-filter-btn" data-honour="'+esc(a[1])+'">View recipients</button></article>').join('');
$('awards-list').addEventListener('click',e=>{const b=e.target.closest('[data-honour]');if(!b)return;$('hero-era').value=b.dataset.honour;$('hero-search').value='';heroLimit=18;updateHeroes();location.hash='heroes'});
$('other-heroes').innerHTML=otherHeroes.map(h=>'<article class="other-hero"><div><h4>'+esc(h[0])+'</h4><p>'+esc(h[1]+' • '+h[2]+' • '+h[3])+'</p></div><a href="'+esc(h[4])+'" target="_blank" rel="noopener noreferrer" aria-label="Official citation for '+esc(h[0])+'">Official citation</a></article>').join('');
const featuredSources=[
 ['memorial','Official remembrance, historical depictions and memorial records.'],
 ['awards','Official citations, names and photographs of gallantry recipients.'],
 ['history','Ministry of Defence list of published official histories.'],
 ['un','Indian contributions to international peacekeeping since 1950.'],
 ['hadr','The Armed Forces’ humanitarian and disaster-relief work.'],
 ['dirgha','The 21 Param Vir Chakra recipients and the Param Vir Dirgha.'],
 ['current','Ministry of Defence public annual review.'],
 ['gemini','Shared research supplied for this project. Treat unreconciled details as research leads.']
];
$('source-list').innerHTML=featuredSources.map(([key,note])=>'<article class="source-card"><h3>'+esc(SOURCES[key][0])+'</h3><p>'+esc(note)+'</p>'+(SOURCES[key][1]?'<a href="'+esc(key==='memorial'?SOURCES.dirgha[1]:SOURCES[key][1])+'" target="_blank" rel="noopener noreferrer">Open source</a>':'<span>Secondary research lead</span>')+'</article>').join('');
let lit=false;try{lit=localStorage.getItem('thanksindia.remembrance')==='lit'}catch{}
function renderFlame(msg){document.querySelector('.flame-card').classList.toggle('lit',lit);$('light-flame').setAttribute('aria-pressed',String(lit));$('light-flame').textContent=lit?'Flame of remembrance lit':'Light a flame of remembrance';$('tribute-status').textContent=msg||(lit?'Your virtual flame is lit in gratitude. It is saved only on this device.':'Your flame is private and stored only on this device.')}
$('light-flame').addEventListener('click',()=>{lit=!lit;try{localStorage.setItem('thanksindia.remembrance',lit?'lit':'unlit')}catch{}renderFlame()});renderFlame();
const tribute='To those who serve, to those who sacrificed, and to the families who stand beside them: India remembers you. Thank you, Indian Army. 🇮🇳';
$('copy-tribute').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(tribute);renderFlame('Tribute message copied. Share it in your own words.')}catch{renderFlame(tribute)}});

function renderResearchHeroes(){const q=norm($('research-hero-search').value);const found=researchAwardNames.filter(n=>!q||norm(n).includes(q));$('research-hero-list').innerHTML=found.length?found.map(n=>'<li>'+esc(n)+'</li>').join(''):'<li>No matching names.</li>'}
$('research-hero-search').addEventListener('input',renderResearchHeroes);renderResearchHeroes();
