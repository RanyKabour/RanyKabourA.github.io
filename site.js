/* Rany Kabour portfolio: page behaviour.
   Shared helpers first, then one block per section. Content lives in data.js. */
{
/* ===== Shared helpers (section 0) ===== */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* Escape any data value before it joins an HTML or SVG string */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Short messages */
const toast=$('#toast');let toastTimer;
const say=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('on'),3500);};

/* Footer year */
$$('[data-year]').forEach(el=>{el.textContent=String(new Date().getFullYear());});

/* Contact details come from SITE, so the address is written in one place.
   Use data-email (shows the address), data-mailto (sets the link), data-copy-email (copy button). */
$$('[data-email]').forEach(el=>{el.textContent=SITE.email;});
$$('[data-mailto]').forEach(a=>{a.href='mailto:'+SITE.email;});
$$('[data-copy-email]').forEach(b=>b.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(SITE.email);say('Email address copied');}
  catch(_){say('Could not copy. The address is '+SITE.email);}
}));

/* CV buttons: open the PDF when it sits next to index.html, otherwise say it is missing */
/* Every Download CV button drops down the CV versions (placeholders for now). Opens on hover, on focus and on click (touch). */
$$('.cv').forEach(a=>{
  const w=document.createElement('span');w.className='cv-wrap';
  a.parentNode.insertBefore(w,a);w.appendChild(a);
  a.setAttribute('aria-haspopup','true');a.setAttribute('aria-expanded','false');
  const m=document.createElement('ul');m.className='cv-menu';
  m.innerHTML=['Fluid and Propulsion Systems','Analysis and Modeling','Test and Qualification','Research'].map(t=>`<li><button type="button" class="cv-opt">${t}</button></li>`).join('');
  w.appendChild(m);
  a.addEventListener('click',e=>{e.preventDefault();const o=w.classList.toggle('open');a.setAttribute('aria-expanded',String(o));});
});
document.addEventListener('click',e=>{$$('.cv-wrap.open').forEach(w=>{if(!w.contains(e.target)){w.classList.remove('open');$('.cv',w).setAttribute('aria-expanded','false');}});});

/* Case-study pop-up: openDialog(tag, title, html). Escape data values in html with esc(). */
const dlg=$('#dlg');
const openDialog=(tag,title,html)=>{
  $('#dtag').textContent=tag;$('#dt').textContent=title;$('#db').innerHTML=html;
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
};
$('#dx').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});

/* Playback pop-up (#pbDlg): a simulator viewer page in a frame, loaded only on request.
   Any button.pbb with data-src, data-tag and data-title opens it, on any page that has #pbDlg. */
const pbd=$('#pbDlg');
if(pbd){
  const pbf=$('#pbF'),pbl=$('#pbLoad');
  const openPb=(src,tag,title)=>{
    $('#pbTag').textContent=tag||'Playback';$('#pbT').textContent=title||'';$('#pbNew').href=src;
    pbl.hidden=false;pbf.src=src;
    if(pbd.showModal)pbd.showModal();else pbd.setAttribute('open','');
  };
  pbf.addEventListener('load',()=>{if(pbf.getAttribute('src'))pbl.hidden=true;});
  $('#pbX').addEventListener('click',()=>pbd.close());
  pbd.addEventListener('click',e=>{if(e.target===pbd)pbd.close();});
  pbd.addEventListener('close',()=>{pbf.removeAttribute('src');});
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pbb[data-src]');if(b)openPb(b.dataset.src,b.dataset.tag,b.dataset.title);});
}

/* Drawing-sheet frame at real pixel size: border, zone marks (1-n, A-D) and orange centring marks.
   Shared by blank sheets now and by the hero drawing and figures later. Counts stay even so the centre is a zone line. */
const sheetFrame=(W,H)=>{
  const f=W>=600?18:10;
  let o=`<rect class="fr" x="${f}" y="${f}" width="${W-2*f}" height="${H-2*f}"/>`;
  if(W>=600){
    const cols=W>=900?6:4,rows=H>=280?4:2;
    for(let i=0;i<cols;i++){
      const x=(W*(i+.5)/cols).toFixed(1);
      o+=`<text class="z" x="${x}" y="14" text-anchor="middle">${i+1}</text><text class="z" x="${x}" y="${H-4}" text-anchor="middle">${i+1}</text>`;
      if(i){const q=(W*i/cols).toFixed(1);o+=`<line class="fr" x1="${q}" y1="0" x2="${q}" y2="${f}"/><line class="fr" x1="${q}" y1="${H-f}" x2="${q}" y2="${H}"/>`;}
    }
    for(let j=0;j<rows;j++){
      const y=(H*(j+.5)/rows+4).toFixed(1),L='ABCD'[j];
      o+=`<text class="z" x="9" y="${y}" text-anchor="middle">${L}</text><text class="z" x="${W-9}" y="${y}" text-anchor="middle">${L}</text>`;
      if(j){const q=(H*j/rows).toFixed(1);o+=`<line class="fr" x1="0" y1="${q}" x2="${f}" y2="${q}"/><line class="fr" x1="${W-f}" y1="${q}" x2="${W}" y2="${q}"/>`;}
    }
  }
  const cx=(W/2).toFixed(1),cy=(H/2).toFixed(1),k=f+8;
  o+=`<path class="cm" d="M${cx} 0V${k}M${cx} ${H-k}V${H}M0 ${cy}H${k}M${W-k} ${cy}H${W}"/>`;
  return o;
};
const sheetRO=new ResizeObserver(entries=>entries.forEach(en=>{
  const s=en.target,W=s.clientWidth,H=s.clientHeight;if(W&&H)s.innerHTML=sheetFrame(W,H);
}));
$$('.sheet>svg').forEach(s=>sheetRO.observe(s));

/* ===== Sections: each section's code is added below, one block per section, when it is built ===== */

/* ===== 5. Research and publications =====
   Fills #rxList from RESEARCH and #pubList from PUBLICATIONS (data.js). Each context carries a small schematic (DRAW below),
   drawn in the hero's style: the part Rany worked on in cobalt, the rest in thin ink. Generic schematics, not to scale. */
if(typeof RESEARCH!=='undefined'&&$('#rxList')){
  const DRAW={
    slip:{t:'Free flow beside a porous wall. The velocity profile does not reach zero at the interface: extended past it, it reaches zero a distance L_s inside the porous region, the slip length.',
      cap:'Slip length at a fluid–porous interface. Schematic, not to scale.',
      svg:`<path class="m" d="M20 20H300"/><path class="cl" d="M20 110H300"/>
      <g class="por">CIRC</g>
      <path class="fs" d="M60 20V110"/>
      <path class="f" d="PROFILE" stroke-width="2"/>
      <path class="fs" d="ARROWS"/><path class="fa" d="HEADS"/>
      <path class="ex" d="M120 110L60 135"/>
      <path class="dm" d="M34 110V135M28 110H40M28 135H40"/>
      <text class="tx" x="24" y="127" text-anchor="end">L<tspan dy="3" font-size="9">s</tspan></text>
      <text class="tx" x="126" y="124">u<tspan dy="3" font-size="9">s</tspan></text>
      <path class="ld2" d="M124 116L121 111"/>
      <text class="lbl" x="296" y="60" text-anchor="end">FREE FLOW</text>
      <text class="lbl m-l" x="296" y="102" text-anchor="end">INTERFACE</text>
      <text class="lbl m-l" x="296" y="196" text-anchor="end">POROUS WALL</text>`},
    plasma:{t:'Ammonia and air feed lines join and enter a plasma reactor driven by a nanosecond pulser. The product gas goes to a gas chromatograph; a camera and a spectrometer look at the discharge.',
      cap:'Measurement chain: feed lines (redesigned) in cobalt. Schematic, not to scale.',
      svg:`<path class="f" d="M22 50H80V80H128M22 110H80V80"/><path class="fa" d="M112 75L122 80L112 85Z"/>
      <circle class="f ff" cx="80" cy="80" r="4"/>
      <text class="tk2" x="22" y="42">NH₃</text><text class="tk2" x="22" y="102">Air</text>
      <rect class="m mf" x="130" y="52" width="80" height="56" rx="4"/>
      <path class="m" d="M146 64H194M146 96H194"/>
      <path class="fs" d="M170 65l-6 6l10 6l-10 6l10 6l-4 6" stroke-width="1.6"/>
      <rect class="m mf" x="138" y="12" width="64" height="22" rx="3"/><text class="sym2" x="170" y="23">ns pulser</text><path class="m" d="M170 34V52"/>
      <path class="m" d="M210 80H252"/><path class="ma" d="M242 76L250 80L242 84Z"/>
      <rect class="m mf" x="252" y="64" width="50" height="32" rx="3"/><text class="sym2" x="277" y="80">GC</text>
      <path class="m" d="M156 150H184V164H156Z"/><path class="m mf" d="M162 150L170 138L178 150Z"/>
      <path class="cl" d="M170 136V110"/>
      <text class="tx" x="170" y="182" text-anchor="middle">ICCD · OES · high-speed</text>
      <text class="lbl m-l" x="214" y="122">REACTOR</text>`},
    blowdown:{t:'A self-pressurizing N₂O tank with the outlet taken from the vapor space: the vapor flows out through the line and valve while the liquid boils to replace it. Tank pressure and mass flow fall as the tank empties.',
      cap:'Self-pressurizing N₂O gas blowdown: outlet from the vapor space. Schematic, not to scale.',
      svg:`<defs><pattern id="rxLiq" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hl" x1="0" y1="0" x2="0" y2="6"/></pattern><clipPath id="rxTank"><rect x="41" y="17" width="68" height="146" rx="34"/></clipPath></defs>
      <g clip-path="url(#rxTank)"><rect x="40" y="96" width="70" height="68" fill="url(#rxLiq)"/></g>
      <line class="fs" x1="41" y1="96" x2="109" y2="96"/>
      <rect class="f" x="40" y="16" width="70" height="148" rx="35"/>
      <text class="tk2" x="75" y="62" text-anchor="middle">N₂O</text>
      <text class="lbl m-l" x="75" y="84" text-anchor="middle">VAPOR</text>
      <text class="lbl m-l" x="75" y="134" text-anchor="middle">LIQUID</text>
      <path class="f" d="M110 68H196M216 68H262"/>
      <path class="f ff" d="M196 60V76L206 68ZM216 60V76L206 68Z"/>
      <path class="fa" d="M140 63L150 68L140 73ZM262 63L272 68L262 73Z"/>
      <path class="f" d="M110 40H140"/><circle class="f ff" cx="152" cy="40" r="12"/><text class="sym" x="152" y="40">PT</text>
      <text class="tx" x="170" y="44">p(t)</text>
      <text class="tx" x="278" y="72">ṁ(t)</text>
      <path class="dm" d="M114 96H170"/><text class="tx" x="176" y="100">liquid level falls</text>
      <path class="dm" d="M150 96V120M146 112L150 120L154 112"/>`}
  };
  DRAW.slip.svg=DRAW.slip.svg.replace('CIRC','<circle cx="75" cy="142" r="10"/><circle cx="103" cy="142" r="10"/><circle cx="131" cy="142" r="10"/><circle cx="159" cy="142" r="10"/><circle cx="187" cy="142" r="10"/><circle cx="215" cy="142" r="10"/><circle cx="243" cy="142" r="10"/><circle cx="271" cy="142" r="10"/><circle cx="299" cy="142" r="10"/><circle cx="75" cy="170" r="10"/><circle cx="103" cy="170" r="10"/><circle cx="131" cy="170" r="10"/><circle cx="159" cy="170" r="10"/><circle cx="187" cy="170" r="10"/><circle cx="215" cy="170" r="10"/><circle cx="243" cy="170" r="10"/><circle cx="271" cy="170" r="10"/><circle cx="299" cy="170" r="10"/>').replace('PROFILE','M60.0 20.0 L69.1 22.5 L77.8 25.0 L86.1 27.5 L93.9 30.0 L101.3 32.5 L108.3 35.0 L114.9 37.5 L121.0 40.0 L126.7 42.5 L132.0 45.0 L136.9 47.5 L141.3 50.0 L145.3 52.5 L148.9 55.0 L152.1 57.5 L154.8 60.0 L157.1 62.5 L159.0 65.0 L160.5 67.5 L161.5 70.0 L162.1 72.5 L162.3 75.0 L162.0 77.5 L161.3 80.0 L160.2 82.5 L158.7 85.0 L156.7 87.5 L154.4 90.0 L151.6 92.5 L148.3 95.0 L144.7 97.5 L140.6 100.0 L136.1 102.5 L131.1 105.0 L125.8 107.5 L120.0 110.0').replace('ARROWS','M60 35H103.3M60 50H136.3M60 65H154.0M60 80H156.3M60 95H143.3').replace('HEADS','M102.3 32L108.3 35L102.3 38ZM135.3 47L141.3 50L135.3 53ZM153.0 62L159.0 65L153.0 68ZM155.3 77L161.3 80L155.3 83ZM142.3 92L148.3 95L142.3 98Z');
  const PUB=Object.fromEntries(PUBLICATIONS.map(p=>[p.id,p]));
  const pubShort=p=>`${p.venue.replace(' Forum','')} (${p.year})`;
  $('#rxList').innerHTML=RESEARCH.map(r=>{const p=PUB[r.pub],d=DRAW[r.draw];return `
  <article class="rx" id="research-${esc(r.id)}" aria-labelledby="rxT-${esc(r.id)}">
    <div class="rx-txt">
      <p class="rx-when">${esc(r.when)} · ${esc(r.place)}</p>
      <h3 id="rxT-${esc(r.id)}">${esc(r.lab)}</h3>
      <p class="rx-org">${esc(r.org)}${r.advisor?` · Advisor: ${esc(r.advisor)}`:''}</p>
      <p class="rx-role">${esc(r.role)}</p>
      <p class="rx-proj">${esc(r.project)}<span>${esc(r.note)}</span></p>
      <ul class="rx-b">${r.lead.map(([b,t])=>`<li><b>${esc(b)}</b>${esc(t)}</li>`).join('')}</ul>
      ${r.result?`<div class="rx-res"><b>${esc(r.result[0])}</b><span>${esc(r.result[1])}</span></div>`:''}
      <ul class="chips" aria-label="Methods">${r.methods.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>
      ${p?`<p class="rx-pub">Paper: <a href="#pub-${esc(p.id)}">${esc(pubShort(p))}</a> · ${esc(p.role.toLowerCase())}</p>`:''}
    </div>
    <figure class="sheet rx-fig"><svg aria-hidden="true"></svg><div class="sheet-in">
      <svg class="hd rxd" viewBox="0 0 320 200" role="img" aria-label="${esc(d.t)}">${d.svg}</svg>
      <figcaption>${esc(d.cap)}</figcaption>
    </div></figure>
  </article>`;}).join('');
  const nameB=a=>esc(a).replace('Rany Kabour','<b>Rany Kabour</b>');
  $('#pubList').innerHTML=PUBLICATIONS.map(p=>`
  <li class="pub" id="pub-${esc(p.id)}">
    <div class="pub-meta"><span class="pub-y">${esc(p.year)}</span><span class="role${p.role==='First author'?' first':''}">${esc(p.role)}</span></div>
    <div class="pub-body">
      <p class="cite">${nameB(p.authors)} (${esc(p.year)}). “<a href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">${esc(p.title)}</a>.” <i>${esc(p.venue)}</i>${p.where?`, ${esc(p.where)}`:''}, ${esc(p.ref)}.</p>
      <p class="pub-sum">${esc(p.summary)}</p>
      <p class="pub-part"><b>My part.</b> ${esc(p.part)}</p>
      <p class="pub-links"><a href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">doi.org/${esc(p.doi)}</a><a href="#research-${esc(p.context)}">Research context</a></p>
    </div>
  </li>`).join('');
  $$('#rxList .sheet>svg').forEach(s=>sheetRO.observe(s));
}

/* ===== 6. Education and coursework =====
   Degrees from EDUCATION; course projects from COURSES (tier A shown, B and C behind the button). Each course opens with <details>. */
if(typeof EDUCATION!=='undefined'&&$('#eduDeg')){
  const E=EDUCATION;
  $('#eduDeg').innerHTML=`
    <div class="edu-school"><h3>${esc(E.school)}</h3><p>${esc(E.place)}</p></div>
    ${E.degrees.map(d=>`<div class="deg">
      <div class="deg-top"><h4>${esc(d.deg)}</h4><span>${esc(d.when)}</span></div>
      ${d.grades.length?`<ul class="chips">${d.grades.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}
      <p>${esc(d.note)}${d.link?` <a href="${esc(d.link[0])}">${esc(d.link[1])}</a>`:''}</p>
      ${d.role?`<p class="deg-r">${esc(d.role)}</p>`:''}
      ${d.desc?`<p class="deg-d">${esc(d.desc)}</p>`:''}
      ${d.bullets?`<ul class="deg-b">${d.bullets.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
    </div>`).join('')}`;
  const shown=COURSES.filter(c=>c.code&&c.project);
  const byName=Object.fromEntries(shown.map(c=>[c.name,c]));
  const relLi=n=>{const c=byName[n];return `<li><span>${esc(n)}</span>${c?`<button type="button" class="rel-p" data-code="${esc(c.code)}" aria-label="Show the ${esc(n)} project">Project</button>`:''}</li>`;};
  const nShow=E.relShow||5,relRest=E.relevant.slice(nShow);
  /* One list, so the hidden courses continue the same grid (no. 6 lands under no. 3 on desktop) */
  $('#relList').innerHTML=E.relevant.map(relLi).join('');
  const relX=$$('#relList li').slice(nShow);
  $('#relN').textContent=`${E.relevant.length} courses`;
  const relBtn=$('#relBtn');
  const relLab=()=>{relBtn.textContent=relBtn.getAttribute('aria-expanded')==='true'?'Show fewer':`Show all ${E.relevant.length} courses (${relRest.length} more)`;};
  /* Collapsed: the button sits in the grid cell after the shown courses (under no. 3 on desktop). Open: it moves below the full list. */
  const relF=$('.rel-f'),relBli=document.createElement('li');relBli.className='rel-bli';
  const relPlace=()=>{const o=relBtn.getAttribute('aria-expanded')==='true';relX.forEach(li=>li.hidden=!o);
    if(o){relF.appendChild(relBtn);relF.hidden=false;relBli.remove();}
    else{relBli.appendChild(relBtn);$('#relList').insertBefore(relBli,relX[0]||null);relF.hidden=true;}};
  relLab();relPlace();
  relBtn.addEventListener('click',()=>{const o=relBtn.getAttribute('aria-expanded')!=='true';relBtn.setAttribute('aria-expanded',String(o));relLab();relPlace();relBtn.focus();});
  const li=c=>`<li id="crs-${esc(c.code)}"><details>
      <summary><span class="c-n">${esc(c.name)} <span class="c-mode">${esc(c.mode)}</span>${c.review?' <span class="c-mode">Literature review</span>':''}</span>${c.tools.length?`<span class="c-t">${c.tools.map(esc).join(', ')}</span>`:''}</summary>
      <div class="c-b"><p>${esc(c.project)}</p>${c.role?`<p class="c-r"><b>My part.</b> ${esc(c.role)}</p>`:''}</div>
    </details></li>`;
  const A=shown.filter(c=>c.tier==='A'),M=shown.filter(c=>c.tier!=='A');
  $('#crsA').innerHTML=A.map(li).join('');$('#crsMore').innerHTML=M.map(li).join('');
  const btn=$('#crsBtn'),more=$('#crsMore');
  const lab=()=>{const o=btn.getAttribute('aria-expanded')==='true';btn.textContent=o?'Show fewer courses':`Show all courses (${M.length} more)`;};
  lab();
  btn.addEventListener('click',()=>{const o=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(o));more.hidden=!o;lab();});
  /* "Project" buttons in the coursework list open that course's project on the right */
  $('.rel').addEventListener('click',e=>{const b=e.target.closest('.rel-p');if(!b)return;
    const item=$('#crs-'+b.dataset.code);if(!item)return;
    if(item.parentElement===more&&more.hidden){btn.setAttribute('aria-expanded','true');more.hidden=false;lab();}
    const d=$('details',item);d.open=true;item.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
    $('summary',d).focus({preventScroll:true});});
}

/* ===== 7. Skills and tools =====
   One card per SKILLS group. The first SKILL_SHOW items show; a "Show all" button reveals the rest of that group only. */
if(typeof SKILLS!=='undefined'&&$('#skGrid')){
  const N=typeof SKILL_SHOW==='number'?SKILL_SHOW:5;
  $('#skGrid').innerHTML=SKILLS.map((g,i)=>{const id='sk-'+i,more=g.items.length-N;
    return `<section class="sk-c" aria-labelledby="${id}-h">
      <div class="sk-h"><h3 id="${id}-h">${esc(g.group)}</h3><span>${g.items.length}</span></div>
      <ul class="sk-l" id="${id}-l">${g.items.map(([n,note],j)=>`<li${j>=N?' hidden':''}><span>${esc(n)}</span>${note?`<small>${esc(note)}</small>`:''}</li>`).join('')}</ul>
      ${more>0?`<div class="sk-f"><button class="btn" type="button" aria-expanded="false" aria-controls="${id}-l" data-more="${more}" data-all="${g.items.length}"></button></div>`:''}
    </section>`;}).join('');
  const lab=b=>{b.textContent=b.getAttribute('aria-expanded')==='true'?'Show fewer':`Show all ${b.dataset.all} (${b.dataset.more} more)`;};
  $$('#skGrid .sk-f .btn').forEach(b=>{lab(b);b.addEventListener('click',()=>{
    const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(o));
    $$('li',$('#'+b.getAttribute('aria-controls'))).slice(N).forEach(li=>li.hidden=!o);lab(b);});});
}

/* ===== loxsim feature block (section 4b) =====
   Fills the block from LOXSIM (data.js), opens its two pop-ups, and runs the live feed-line drawing
   from assets/data/loxsim-closures.json (pressure at 6 probes, flow, valve angle and void, every 0.05 ms). */
if(typeof LOXSIM!=='undefined'&&$('#loxsim')){
  const ST={pass:'Pass',partial:'Partial',fail:'Fail'};
  $('#lxCaps').innerHTML=LOXSIM.caps.map(([t,d,k,st])=>`<li${k?` class="${esc(k)}"`:''}><b>${esc(t)}</b><span>${esc(d)}</span>${st?`<span class="cap-st">${esc(st)}</span>`:''}</li>`).join('');
  $('#lxScope').textContent=LOXSIM.outOfScope;
  $('#cs1B').innerHTML=LOXSIM_CS1_LIST.map(b=>`<li>${esc(b).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</li>`).join('');
  const vRow=(v,i)=>`<tr${i>=5?' class="vx" hidden':''}><td><a href="validation-${esc(v.id)}.html">${esc(v.id)}</a></td><td>${esc(v.what)}</td><td>${esc(v.ref)}</td><td>${esc(v.head)}${v.why?`<span class="why">${esc(v.why)}</span>`:''}</td><td><span class="st ${esc(v.st)}">${ST[v.st]}</span></td><td><div class="pbs">${(v.pb||[]).map(([f,c])=>`<button type="button" class="pbb" data-src="demos/validation/${esc(f)}.html" data-tag="Validation ${esc(v.id)} · playback" data-title="${esc(v.what+': '+c)}">${esc(c)}</button>`).join('')}</div></td></tr>`;
  $('#lxVs').innerHTML=`<table class="vt stack"><thead><tr><th>#</th><th>What it shows</th><th>Reference</th><th>Result</th><th>Status</th><th>Playback</th></tr></thead><tbody>${LOXSIM.validations.map(vRow).join('')}</tbody></table><div class="cta"><button class="btn" type="button" id="lxVMore" aria-expanded="false"></button></div>`;
  const vMore=$('#lxVMore'),vX=$$('#lxVs tr.vx');
  const vLab=()=>{vMore.textContent=vMore.getAttribute('aria-expanded')==='true'?'Show fewer':`Show all ${LOXSIM.validations.length} (${vX.length} more)`;};
  vLab();vMore.addEventListener('click',()=>{const o=vMore.getAttribute('aria-expanded')!=='true';vMore.setAttribute('aria-expanded',String(o));vX.forEach(r=>r.hidden=!o);vLab();});

  /* Pop-ups (shared dialog; the table one is wider) */
  const show=(tag,title,html,wide)=>{dlg.classList.toggle('wide',!!wide);openDialog(tag,title,html);};
  dlg.addEventListener('close',()=>dlg.classList.remove('wide'));
  $('#cs1Open').addEventListener('click',()=>show('Case study 1 · loxsim','Main LOX valve shutdown and throttling',`
    <p>A 30 kN-class pressure-fed LOX/kerosene engine: 8.2 kg/s of LOX from a tank regulated at 33 bar, a 4.5 m line of 2 in stainless tube, a calibration orifice, a 2 in full-port ball valve and the injector into a 25 bar chamber. The engine is a class drawn from a short survey of pressure-fed LOX engines, values that are not published are assumed. The Cv and F<sub>L</sub> curves published for an industrial full-port ball valve (Bray technical bulletin TB-1006) stand in for the LOX valve.</p>
    <h4>Requirements</h4>
    <ul><li>Line limit 54 bar = 1.5 × MEOP, surges included (ECSS-E-ST-32-02C).</li><li>Design target 49 bar: a 10 % model margin taken from the validations.</li><li>No vapor cavity upstream of the valve.</li></ul>
    <h4>Part 1 · Shutdown</h4>
    <div class="box"><p><b>Recommendation.</b> Snap the valve from 90° to θ* = 31.3°, where the flow starts to fall, then close in 30 ms along a tuned “valve stroking” table re-tuned with the falling chamber pressure.</p><p>Peak 44.5 bar (46.5 bar if the chamber stayed at 25 bar): at least 7.5 bar (16 %) under the 54 bar limit. No vapor cavity. Grid and free-gas checks move the peak by 0.1 % or less.</p></div>
    <ul style="margin-top:12px"><li>The active range: from 90° down to θ* = 31.3° the flow falls only 1 %, because the orifice and injector take the pressure drop; the flow stops at 9°. The closure law is optimized over 31.3° → 9° rather than 90° → 0°, and every closure time is counted over that range.</li><li>A constant-rate close needs about twice the time for the same margin. A plain close from 90° tears the column off the valve at every closure time up to 75 ms.</li><li>A table tuned against a fixed 25 bar chamber reaches 57.5 bar in the engine, over the limit, because the falling chamber pressure lets more flow through late in the closure.</li><li>A cavitating venturi in place of the orifice buys no surge reduction at 30 ms; keep the orifice. The one open point: the tank at MEOP (36 bar) peaks at 52.2 bar, so cap the regulator at shutdown or use a 50 ms table.</li></ul>
    <h4>Part 2 · Throttling</h4>
    <h4>Requirements</h4>
    <ul><li>The resulting flow must settle within ±5% of the mean final flow.</li></ul>
    <div class="box"><p><b>Recommendation.</b> Hold the valve at a proportional opening and make every move along a tuned table at the shutdown's stroke rate. Do not pulse the valve.</p><p>All four levels settle within ±0.02 % of their mean (rule ±5 %); worst peak 39.3 bar.</p></div>
    <ul style="margin-top:12px"><li>Pulsing (PWM) was screened before any run: a 30 ms stroke makes 11 of 15 planned cells impossible. The three that were run put the chamber out on every cycle; even two-level pulsing swings the flow ±17 %.</li><li>Holding ±5 % flow at half throttle needs about ±0.15° of valve positioning, a requirement on the actuator.</li></ul>
    <h4>Limits</h4>
    <p>The chamber pressure is a prescribed law, not a combustion model; actuator lag is not modelled; the valve curve is a stand-in. The method carries over to the real valve unchanged.</p>
    <h4>Playbacks</h4><div class="pbs pbrow">${LOXSIM.cases[0].pb.map(([f,c])=>`<button type="button" class="pbb" data-src="demos/case-study/${esc(f)}.html" data-tag="Case study 1 · playback" data-title="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="cta"><a class="btn pri" href="case-study-1.html">Full report page</a></div>`));
  $('#lxVOpen')?.addEventListener('click',()=>show('loxsim · 12 validations','Validation record',`
    <p>Acceptance limits were set before each comparison, and every fitted setting is named. Each number opens its full page; each playback button opens the simulator's own interactive viewer for that run, with the reference data drawn on it.</p>
    <table class="vt stack"><thead><tr><th>#</th><th>What it shows</th><th>Reference</th><th>Result</th><th>Status</th><th>Playback</th></tr></thead><tbody>
    ${LOXSIM.validations.map(v=>`<tr><td><a href="validation-${esc(v.id)}.html">${esc(v.id)}</a></td><td>${esc(v.what)}</td><td>${esc(v.ref)}</td><td>${esc(v.head)}${v.why?`<span class="why">${esc(v.why)}</span>`:''}</td><td><span class="st ${esc(v.st)}">${ST[v.st]}</span></td><td><div class="pbs">${(v.pb||[]).map(([f,c])=>`<button type="button" class="pbb" data-src="demos/validation/${esc(f)}.html" data-tag="Validation ${esc(v.id)} · playback" data-title="${esc(v.what+': '+c)}">${esc(c)}</button>`).join('')}</div></td></tr>`).join('')}
    </tbody></table>`,true));


  /* Live drawing */
  const INFO={
    safe:'The recommended schedule: snap to θ* = 31.3°, then a tuned close in 30 ms, with the chamber pressure falling with the flow. Peak 44.5 bar, no cavity.',
    limit:'The same tuned law, closed in 17.6 ms with the chamber held at 25 bar. The surge just reaches the 54 bar limit (54.3 bar).',
    over:'Closed in 10 ms, about one wave round trip: the column tears away from the valve, a vapor cavity opens and slams shut. The spikes reach 123.6 bar; that line maximum is an upper bound, as it includes numerical ringing at the collapse front.'
  };
  const sv=$('#lxDemo svg.ld'),pipe=$('#lxPipe'),ball=$('#lxBall'),cav=$('#lxCav'),slider=$('#lxTime'),playB=$('#lxPlay'),info=$('#lxInfo');
  const tr=$('#lxTrace'),trs=$('#lxTrace svg');
  info.textContent='Loading the simulated runs…';
  /* pipe segments: pixel x -> metres along the line (drawing not to scale near the valve) */
  const segs=[];
  const addSegs=(a,b,n,toM)=>{for(let i=0;i<n;i++){const x0=a+(b-a)*i/n,x1=a+(b-a)*(i+1)/n;segs.push({x:x0,w:x1-x0+.6,m:toM((x0+x1)/2)});}};
  addSegs(117,549,60,px=>px<=500?(px-117)/383*3.7:3.7+(px-500)/65*.3);
  addSegs(581,628,6,px=>4+(px-565)/63*.5);
  segs.forEach(s=>s.el=null);
  pipe.innerHTML=segs.map((s,i)=>`<rect x="${s.x.toFixed(1)}" y="165.5" width="${s.w.toFixed(1)}" height="11" data-i="${i}"/>`).join('');
  $$('rect',pipe).forEach((r,i)=>segs[i].el=r);
  /* colours from the design tokens, resolved for the current theme */
  let C={};
  const rgb=v=>{const p=document.createElement('span');p.style.color=v;p.hidden=true;document.body.appendChild(p);const m=getComputedStyle(p).color.match(/[\d.]+/g).map(Number);p.remove();return m;};
  const mix=(a,b,f)=>`rgb(${a.map((x,i)=>Math.round(x+(b[i]-x)*f)).join(',')})`;
  const readC=()=>{const bg=rgb('var(--bg)'),bl=rgb('var(--blue)'),hot=rgb('var(--hot)');C={bg,bl,hot,lo:bl.map((x,i)=>bg[i]+(x-bg[i])*.12)};
    $('#lxRamp').style.background=`linear-gradient(90deg,${mix(C.lo,C.bl,0)} 0%,${mix(C.lo,C.bl,1)} 87.2%,${mix(C.hot,C.hot,0)} 100%)`;};
  const colP=p=>p>=54?mix(C.hot,C.hot,0):p>=49?mix(C.bl,C.hot,(p-49)/5):mix(C.lo,C.bl,Math.max(0,p-15)/34);
  let D=null,R=null,key='safe',i=0,playing=false,raf=0,last=0,cmax=[];
  const probeAt=(m,k)=>{const P=R.P,X=[0,1.85,3.7,4];
    if(m>=4)return P[4][k]+(P[5][k]-P[4][k])*Math.min(1,(m-4)/.5);
    for(let j=0;j<3;j++)if(m<=X[j+1])return P[j][k]+(P[j+1][k]-P[j][k])*(m-X[j])/(X[j+1]-X[j]);return P[3][k];};
  const f1=(x,d=1)=>(x<0?'−':'')+Math.abs(x).toFixed(d);
  const paint=()=>{if(!R)return;
    segs.forEach(s=>s.el.setAttribute('fill',colP(probeAt(s.m,i))));
    ball.setAttribute('transform',`rotate(${(90-R.ang[i]).toFixed(1)} 565 171)`);
    const isCav=R.void[i]>1e-4;cav.setAttribute('visibility',isCav?'visible':'hidden');
    const t=R.t[i]-D.t0_ms;
    $('#rdT').textContent=t<0?'before start':f1(t)+' ms';
    $('#rdA').textContent=R.ang[i].toFixed(1)+'°';
    $('#rdM').textContent=Math.max(0,R.m[i]).toFixed(2)+' kg/s';
    $('#rdP').textContent=R.P[3][i].toFixed(1)+' bar';
    const x=$('#rdX');x.textContent=cmax[i].toFixed(1)+' bar';x.classList.toggle('bad',cmax[i]>54);
    const s=$('#rdS');s.textContent=isCav?'Vapor cavity':'Liquid';s.classList.toggle('bad',isCav);
    slider.value=i;
    const ph=$('#lxPh',trs);if(ph&&trs._x){const px=trs._x(R.t[i]).toFixed(1);ph.setAttribute('x1',px);ph.setAttribute('x2',px);}
  };
  const drawTrace=()=>{if(!R)return;const W=tr.clientWidth,H=tr.clientHeight;if(!W)return;
    const nar=W<520,l=nar?30:40,r=8,t=8,b=24,ymax=key==='over'?130:60,yst=key==='over'?(nar?40:20):(nar?20:10);
    const t0=D.t0_ms,T=R.t,ta=T[0],tb=T[T.length-1];
    const X=v=>l+(v-ta)/(tb-ta)*(W-l-r),Y=p=>t+(1-Math.min(p,ymax)/ymax)*(H-t-b);
    trs._x=X;
    let o=`<rect class="win" x="${X(t0)}" y="${t}" width="${X(t0+R.T_ms)-X(t0)}" height="${H-t-b}"/>`;
    for(let p=0;p<=ymax;p+=yst)o+=`<line class="ax" x1="${l}" x2="${W-r}" y1="${Y(p)}" y2="${Y(p)}"/><text class="tl" x="${l-6}" y="${Y(p)+4}" text-anchor="end">${p}</text>`;
    o+=`<text class="tl" x="${l+4}" y="${t+12}">bar</text>`;
    const xs=nar?20:10;for(let v=0;v+t0<=tb&&X(v+t0)<W-r-26;v+=xs)o+=`<text class="tl" x="${X(v+t0)}" y="${H-6}" text-anchor="middle">${v}${v===0?'':''}</text>`;
    o+=`<text class="tl" x="${W-r}" y="${H-6}" text-anchor="end">ms</text>`;
    o+=`<line class="lim" x1="${l}" x2="${W-r}" y1="${Y(54)}" y2="${Y(54)}"/><line class="tgt" x1="${l}" x2="${W-r}" y1="${Y(49)}" y2="${Y(49)}"/>`;
    const step=Math.max(1,Math.floor(T.length/(W-l-r)/1.5));
    const path=a=>{let d='';for(let k=0;k<T.length;k+=step){let v=a[k];if(step>1)for(let q=k;q<Math.min(T.length,k+step);q++)v=Math.max(v,a[q]);d+=(d?'L':'M')+X(T[k]).toFixed(1)+' '+Y(v).toFixed(1);}return d;};
    o+=`<path class="mxp" d="${path(R.Pmax)}"/><path class="vp" d="${path(R.P[3])}"/><line id="lxPh" class="ph" y1="${t}" y2="${H-b}" x1="0" x2="0"/>`;
    trs.innerHTML=o;paint();};
  const trRO=new ResizeObserver(drawTrace);trRO.observe(tr);
  const setRun=k=>{const keepT=R?R.t[i]:null;key=k;R=D.runs[k];
    cmax=[];let mx=-1e9;R.Pmax.forEach((v,j)=>{mx=Math.max(mx,v,R.P[3][j]);cmax.push(mx);});
    slider.max=R.t.length-1;
    if(keepT===null){let b=0;R.Pmax.forEach((v,j)=>{if(v>R.Pmax[b])b=j;});i=b;}else{i=0;while(i<R.t.length-1&&R.t[i]<keepT)i++;}
    $$('#lxDemo .sw button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.run===k)));
    info.textContent=INFO[k];drawTrace();};
  const stop=()=>{playing=false;cancelAnimationFrame(raf);playB.textContent='Play';playB.setAttribute('aria-label','Play');};
  const tick=now=>{if(!playing)return;const dt=Math.min(50,now-last);last=now;const tNew=R.t[i]+dt*.01;
    while(i<R.t.length-1&&R.t[i]<tNew)i++;paint();if(i>=R.t.length-1){stop();return;}raf=requestAnimationFrame(tick);};
  playB.addEventListener('click',()=>{if(!R)return;if(playing){stop();return;}if(i>=R.t.length-1)i=0;playing=true;playB.textContent='Pause';playB.setAttribute('aria-label','Pause');last=performance.now();raf=requestAnimationFrame(tick);});
  slider.addEventListener('input',()=>{stop();i=+slider.value;paint();});
  $$('#lxDemo .sw button').forEach(b=>b.addEventListener('click',()=>{if(D)setRun(b.dataset.run);}));
  const scrub=e=>{if(!R||!trs._x)return;const rc=tr.getBoundingClientRect(),x=e.clientX-rc.left,T=R.t;
    const v=T[0]+(x-trs._x(T[0]))/(trs._x(T[T.length-1])-trs._x(T[0]))*(T[T.length-1]-T[0]);stop();i=0;while(i<T.length-1&&T[i]<v)i++;paint();};
  tr.addEventListener('pointerdown',e=>{tr.setPointerCapture(e.pointerId);scrub(e);});
  tr.addEventListener('pointermove',e=>{if(tr.hasPointerCapture(e.pointerId))scrub(e);});
  readC();
  new MutationObserver(()=>{readC();paint();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{readC();paint();});
  fetch('assets/data/loxsim-closures.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json();})
    .then(d=>{D=d;setRun('safe');}).catch(()=>{info.textContent='The simulated runs could not be loaded.';});
}

/* ===== Intro: live loxsim feed line (hero). Autoplays the three cases in turn; the buttons select a case. Same runs as the case study. ===== */
if(typeof LOXSIM!=='undefined'&&$('#hxDemo')){
  const INFO={
    safe:'The recommended schedule: snap to θ* = 31.3°, then a tuned close in 30 ms, with the chamber pressure falling with the flow. Peak 44.5 bar, no cavity.',
    limit:'The same tuned law, closed in 17.6 ms with the chamber held at 25 bar. The surge just reaches the 54 bar limit (54.3 bar).',
    over:'Closed in 10 ms, about one wave round trip: the column tears away from the valve, a vapor cavity opens and slams shut. The spikes reach 123.6 bar.'
  };
  const order=['safe','limit','over'];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slider=$('#hxTime'),playB=$('#hxPlay'),info=$('#hxInfo'),ball=$('#hxBall'),cav=$('#hxCav'),pipe=$('#hxPipe');
  info.textContent='Loading the simulated runs…';
  /* pipe segments: pixel x -> metres along the line; the drawing is shortened, the physics mapping is unchanged */
  const segs=[];
  const addSegs=(a,b,n,toM)=>{for(let k=0;k<n;k++){const x0=a+(b-a)*k/n,x1=a+(b-a)*(k+1)/n;segs.push({x:x0,w:x1-x0+.6,m:toM((x0+x1)/2)});}};
  addSegs(117,379,70,px=>px<=330?(px-117)/213*3.7:3.7+(px-330)/49*.3);
  addSegs(411,458,6,px=>4+(px-395)/63*.5);
  pipe.innerHTML=segs.map(s=>`<rect x="${s.x.toFixed(1)}" y="165.5" width="${s.w.toFixed(1)}" height="11"/>`).join('');
  $$('rect',pipe).forEach((r,k)=>segs[k].el=r);
  let C={};
  const rgb=v=>{const p=document.createElement('span');p.style.color=v;p.hidden=true;document.body.appendChild(p);const m=getComputedStyle(p).color.match(/[\d.]+/g).map(Number);p.remove();return m;};
  const mix=(a,b,f)=>`rgb(${a.map((x,k)=>Math.round(x+(b[k]-x)*f)).join(',')})`;
  const readC=()=>{const bg=rgb('var(--bg)'),bl=rgb('var(--blue)'),hot=rgb('var(--hot)');C={bg,bl,hot,lo:bl.map((x,k)=>bg[k]+(x-bg[k])*.12)};
    $('#hxRamp').style.background=`linear-gradient(90deg,${mix(C.lo,C.bl,0)} 0%,${mix(C.lo,C.bl,1)} 87.2%,${mix(C.hot,C.hot,0)} 100%)`;};
  const colP=p=>p>=54?mix(C.hot,C.hot,0):p>=49?mix(C.bl,C.hot,(p-49)/5):mix(C.lo,C.bl,Math.max(0,p-15)/34);
  let D=null,R=null,key='safe',i=0,playing=false,raf=0,last=0,cmax=[],nextT=0;
  const probeAt=(m,k)=>{const P=R.P,X=[0,1.85,3.7,4];
    if(m>=4)return P[4][k]+(P[5][k]-P[4][k])*Math.min(1,(m-4)/.5);
    for(let j=0;j<3;j++)if(m<=X[j+1])return P[j][k]+(P[j+1][k]-P[j][k])*(m-X[j])/(X[j+1]-X[j]);return P[3][k];};
  const f1=(x,d=1)=>(x<0?'−':'')+Math.abs(x).toFixed(d);
  const paint=()=>{if(!R)return;
    segs.forEach(s=>s.el.setAttribute('fill',colP(probeAt(s.m,i))));
    ball.setAttribute('transform',`rotate(${(90-R.ang[i]).toFixed(1)} 395 171)`);
    const isCav=R.void[i]>1e-4;cav.setAttribute('visibility',isCav?'visible':'hidden');
    const t=R.t[i]-D.t0_ms;
    $('#hxRdT').textContent=t<0?'before start':f1(t)+' ms';
    $('#hxRdA').textContent=R.ang[i].toFixed(1)+'°';
    $('#hxRdM').textContent=Math.max(0,R.m[i]).toFixed(2)+' kg/s';
    $('#hxRdP').textContent=R.P[3][i].toFixed(1)+' bar';
    const x=$('#hxRdX');x.textContent=cmax[i].toFixed(1)+' bar';x.classList.toggle('bad',cmax[i]>54);
    const s=$('#hxRdS');s.textContent=isCav?'Vapor cavity':'Liquid';s.classList.toggle('bad',isCav);
    slider.value=i;};
  const stop=()=>{playing=false;cancelAnimationFrame(raf);playB.textContent='Play';playB.setAttribute('aria-label','Play');};
  const tick=now=>{if(!playing)return;const dt=Math.min(50,now-last);last=now;const tNew=R.t[i]+dt*.01;
    while(i<R.t.length-1&&R.t[i]<tNew)i++;paint();
    if(i>=R.t.length-1){stop();nextT=setTimeout(()=>{setRun(order[(order.indexOf(key)+1)%order.length]);start();},1500);return;}
    raf=requestAnimationFrame(tick);};
  const start=()=>{if(!R)return;if(i>=R.t.length-1)i=0;playing=true;playB.textContent='Pause';playB.setAttribute('aria-label','Pause');last=performance.now();raf=requestAnimationFrame(tick);};
  const setRun=k=>{clearTimeout(nextT);stop();key=k;R=D.runs[k];cmax=[];let mx=-1e9;R.Pmax.forEach((v,j)=>{mx=Math.max(mx,v,R.P[3][j]);cmax.push(mx);});
    slider.max=R.t.length-1;i=0;
    $$('#hxDemo .hx-sw button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.run===k)));
    info.textContent=INFO[k];paint();};
  playB.addEventListener('click',()=>{if(!R)return;clearTimeout(nextT);if(playing){stop();}else{start();}});
  $$('#hxDemo .hx-sw button').forEach(b=>b.addEventListener('click',()=>{if(D){setRun(b.dataset.run);start();}}));
  slider.addEventListener('input',()=>{clearTimeout(nextT);stop();i=+slider.value;paint();});
  readC();
  new MutationObserver(()=>{readC();paint();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{readC();paint();});
  fetch('assets/data/loxsim-closures.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json();})
    .then(d=>{D=d;setRun('safe');if(!still)start();}).catch(()=>{info.textContent='The simulated runs could not be loaded.';});
}

/* ===== 3. Experience and 4. Projects explorer =====
   Experience rows (EXPERIENCE) and project cards (PROJECTS) open the same case-study pop-up.
   Any element with data-open="<project id>" opens that project's case study; a project with go:true (loxsim) goes to its own block.
   Course projects build their case study from the COURSES entry. Card drawings (ART) use the hero's drawing classes. */
if(typeof PROJECTS!=='undefined'&&$('#pjGrid')){
  const P=Object.fromEntries(PROJECTS.map(p=>[p.id,p]));
  const CRS=typeof COURSES!=='undefined'?Object.fromEntries(COURSES.filter(c=>c.code).map(c=>[c.code,c])):{};
  const ART={
    cubesat:`<path class="m" d="M70 30H122V80H70ZM198 30H250V80H198Z"/><path class="t" d="M87 30V80M105 30V80M215 30V80M233 30V80M122 55H128M192 55H198"/>
      <rect class="m" x="128" y="10" width="64" height="86" rx="2"/><path class="t" d="M128 53H192M133 10V96M187 10V96"/>
      <rect class="f" x="146" y="18" width="28" height="30" rx="12"/><path class="f" d="M160 48V62"/><path class="f ff" d="M153 58V70L160 64ZM167 58V70L160 64Z"/>
      <path class="f" d="M160 70V82"/><path class="f ff" d="M154 82H166L171 104H149Z"/>`,
    tank:`<rect class="f" x="36" y="10" width="46" height="88" rx="23"/><path class="fs" d="M37 60H81"/><path class="hl2" d="M42 68H76M40 76H78M42 84H76"/>
      <path class="f" d="M82 32H116"/><path class="fa" d="M112 27L122 32L112 37Z"/>
      <path class="t" d="M150 12V96H298"/><path class="f" d="M152 22C190 28 232 58 292 84"/>
      <circle class="pt" cx="170" cy="27" r="2.5"/><circle class="pt" cx="196" cy="36" r="2.5"/><circle class="pt" cx="222" cy="51" r="2.5"/><circle class="pt" cx="250" cy="66" r="2.5"/><circle class="pt" cx="278" cy="79" r="2.5"/>
      <text class="tx" x="156" y="12">p, ṁ</text><text class="tx" x="290" y="106" text-anchor="end">t</text>`,
    lox:`<rect class="f" x="24" y="8" width="44" height="80" rx="22"/><path class="fs" d="M25 40H67"/><text class="sym" x="46" y="62">LOX</text>
      <path class="f" d="M68 24H96"/><circle class="f ff" cx="108" cy="24" r="12"/><text class="sym" x="108" y="24">PT</text>
      <path class="f" d="M128 24H150"/><circle class="f ff" cx="162" cy="24" r="12"/><text class="sym" x="162" y="24">TT</text>
      <path class="f" d="M46 88V98H300"/><path class="f ff" d="M208 90V106L220 98ZM232 90V106L220 98Z"/>
      <path class="fa" d="M140 93L150 98L140 103ZM272 93L282 98L272 103Z"/>
      <text class="tx" x="190" y="54">ṁ from ullage p, T</text><path class="t" d="M180 50H174V24"/>`,
    stand:`<rect class="f" x="20" y="16" width="32" height="76" rx="14"/><path class="f" d="M52 36H118V58H168"/>
      <path class="f ff" d="M76 28V44L86 36ZM96 28V44L86 36Z"/><circle class="f ff" cx="132" cy="44" r="9"/><path class="f" d="M132 53V58"/>
      <path class="fa" d="M150 53L160 58L150 63Z"/>
      <rect class="m" x="168" y="44" width="88" height="28" rx="3"/><path class="m" d="M256 48L282 40V76L256 68"/>
      <path class="m" d="M182 72L172 100M244 72L254 100M160 100H268"/><path class="cl" d="M286 58H314"/>`,
    mech:`<path class="m" d="M40 30L80 20L110 50L70 62L40 30M70 62L40 84M110 50L118 90M80 20L148 26M110 50L148 26"/>
      <path class="f" d="M40 84L70 62L110 50L148 26"/>
      <circle class="m ff" cx="40" cy="30" r="6"/><circle class="m ff" cx="80" cy="20" r="6"/><circle class="f ff" cx="70" cy="62" r="6"/><circle class="f ff" cx="110" cy="50" r="6"/><circle class="f ff" cx="40" cy="84" r="6"/><circle class="m ff" cx="118" cy="90" r="6"/><circle class="f ff" cx="148" cy="26" r="6"/>
      <path class="t" d="M184 12V96H300"/><path class="f" d="M186 88C226 88 234 84 242 52S258 24 298 22"/><text class="tx" x="190" y="12">T</text><text class="tx" x="298" y="106" text-anchor="end">t</text>`,
    mesh:`<path class="t" d="M40 24V64M60 24V64M80 24V64M100 24V64M120 24V64M140 24V64"/>
      <path class="m" d="M20 24H170A60 60 0 0 1 230 84V106M20 64H160A20 20 0 0 1 180 84V106"/>
      <path class="fs" d="M20 34H168A51 51 0 0 1 219 85V106M20 44H166A41 41 0 0 1 207 85V106M20 54H163A31 31 0 0 1 194 85V106"/>
      <path class="fa" d="M86 29L96 34L86 39Z"/>`,
    regen:`<path class="cl" d="M24 62H300"/><path class="m" d="M30 32H128L168 48L292 22M30 92H128L168 76L292 102"/>
      <path class="f" d="M292 14L168 40L128 24H30M292 110L168 84L128 100H30"/>
      <path class="fa" d="M232 24L240 18L242 28ZM80 19L70 24L80 29Z"/>`,
    sim:`<path class="t" d="M20 96H300M20 12V96"/><path class="lim" d="M20 22H300"/><text class="tx" x="298" y="18" text-anchor="end">limit</text>
      <path class="f" d="M20 80H56V32H86V86H116V42H146V80H176V52H206V74H236V60H266V68H300"/>`,
    cad:`<path class="cl" d="M24 58H152"/><path class="f" d="M24 58C40 40 92 36 152 56C100 66 50 70 24 58Z"/>
      <path class="dm2" d="M24 84H152M24 78V90M152 78V90"/><text class="tx" x="88" y="100" text-anchor="middle">chord, from parameters</text>
      <circle class="m" cx="236" cy="56" r="8"/><path class="m" d="M240 49C250 30 268 14 300 10C282 26 260 40 246 54ZM232 63C222 82 204 98 172 102C190 86 212 72 226 58Z"/>`,
    micro:`<path class="m" d="M20 12H300"/><path class="cl" d="M20 60H300"/>
      <g class="por"><circle cx="34" cy="74" r="10"/><circle cx="62" cy="74" r="10"/><circle cx="90" cy="74" r="10"/><circle cx="118" cy="74" r="10"/><circle cx="146" cy="74" r="10"/><circle cx="174" cy="74" r="10"/><circle cx="202" cy="74" r="10"/><circle cx="230" cy="74" r="10"/><circle cx="258" cy="74" r="10"/><circle cx="286" cy="74" r="10"/><circle cx="48" cy="98" r="10"/><circle cx="76" cy="98" r="10"/><circle cx="104" cy="98" r="10"/><circle cx="132" cy="98" r="10"/><circle cx="160" cy="98" r="10"/><circle cx="188" cy="98" r="10"/><circle cx="216" cy="98" r="10"/><circle cx="244" cy="98" r="10"/><circle cx="272" cy="98" r="10"/></g>
      <path class="fs" d="M40 12V60M40 24H96M40 36H112M40 48H100"/><path class="f" d="M40 12Q150 34 78 60"/>`,
    plasma:`<path class="f" d="M20 36H70V56H100M20 76H70V56"/><path class="fa" d="M88 51L98 56L88 61Z"/>
      <rect class="m" x="100" y="28" width="90" height="56" rx="4"/><path class="m" d="M145 8V40M145 72V104"/>
      <path class="fs" d="M145 40l-7 6 12 6-12 6 12 6-5 8"/>
      <path class="m" d="M190 56H238"/><rect class="m ff" x="238" y="40" width="54" height="32" rx="3"/><text class="sym2" x="265" y="56">GC</text>`,
    car:`<path class="fs" d="M10 36C80 26 170 24 300 16M10 50C80 40 170 38 300 28M10 88C90 92 180 90 300 72"/>
      <path class="f" d="M40 70C80 56 140 54 190 66C140 72 80 76 40 70Z"/><path class="f" d="M196 56C220 46 250 40 280 42C254 52 226 60 200 64Z"/>
      <path class="m" d="M10 104H310"/>`,
    srm:`<circle class="m" cx="90" cy="56" r="44"/><circle class="t" cx="90" cy="56" r="38"/>
      <path class="f" d="M90.0 30.0L96.0 45.6L112.5 43.0L102.0 56.0L112.5 69.0L96.0 66.4L90.0 82.0L84.0 66.4L67.5 69.0L78.0 56.0L67.5 43.0L84.0 45.6Z"/>
      <rect class="m" x="160" y="32" width="100" height="48"/><path class="f" d="M160 50H260M160 62H260"/><path class="m" d="M260 36L276 52L300 40M260 76L276 60L300 72"/><path class="cl" d="M150 56H306"/>`,
    euler:`<path class="fs" d="M300 42H130A14 14 0 0 0 130 70H300M300 30H130A26 26 0 0 0 130 82H300M300 18H130A38 38 0 0 0 130 94H300M300 8H130A48 48 0 0 0 130 104H300"/>
      <path class="t" d="M160 8V104M200 8V104M240 8V104M92 56H116"/>
      <path class="m ff" d="M120 56C130 46 170 44 232 54C170 64 130 66 120 56Z"/>`,
    flame:`<rect class="m" x="20" y="46" width="24" height="20"/><path class="fs" d="M44 52L130 30M44 56L140 56M44 60L130 82"/>
      <circle class="pt" cx="80" cy="44" r="2"/><circle class="pt" cx="100" cy="52" r="2"/><circle class="pt" cx="92" cy="64" r="2"/><circle class="pt" cx="118" cy="40" r="2"/><circle class="pt" cx="122" cy="70" r="2"/>
      <path class="f" d="M150 56C170 24 230 20 300 40M150 56C170 88 230 92 300 72"/>`,
    jet:`<path class="cl" d="M30 56H310"/><path class="m" d="M40 20H200L252 32M40 92H200L252 80"/><path class="f" d="M72 24V88"/>
      <path class="f" d="M90 42H220L272 48V64L220 70H90Z"/><path class="m" d="M72 56L56 48V64Z"/>`,
    dns:`<path class="m" d="M20 12H300M20 100H300"/>
      <path class="fs" d="M20 38c20-10 30 10 50 0s30-12 50 2 30 8 50-4M20 58c18 8 32-8 50 2s30 10 50-4 30-6 50 4M20 78c22-8 28 10 50 0s30-8 50 4 30 6 50-6"/>
      <path class="t" d="M240 12V100"/><path class="f" d="M240 12C270 20 278 40 278 56C278 72 270 92 240 100"/>`
  };
  ART.tank2=ART.tank.replace(/class="pt"/g,'class="pto"').replace('p, ṁ','published data');
  const srcTag=p=>p.src.map(s=>SOURCES[s]).join(' + ');
  const toolsOf=p=>{const c=p.course&&CRS[p.course];return (p.tools&&p.tools.length?p.tools:(c?c.tools:[]))||[];};
  const sec=(h,body)=>body?`<h4>${h}</h4>${body}`:'';
  const csHTML=p=>{
    const c=p.course&&CRS[p.course];
    const did=c?[['',c.project]]:(p.did||[]);
    const role=c?(c.mode+' project'+(c.review?', literature review':'')+(c.role?'. My part: '+c.role:'')+'.'):p.role;
    const more=c?['Course in Education','#crs-'+c.code]:p.more;
    const tools=toolsOf(p),links=p.links||[],rel=(p.related||[]).filter(id=>P[id]);
    return (p.stats&&p.stats.length?`<dl class="cs-proof">${p.stats.map(([b,s,n])=>`<div><dt>${esc(b)}</dt><dd>${esc(s)}${n?`<span class="nx">${esc(n)}</span>`:''}</dd></div>`).join('')}</dl>`:'')
      +sec('The problem',p.problem&&`<p>${esc(p.problem)}</p>`)
      +sec(c?'Project':'My role',role&&`<p>${esc(role)}</p>`)
      +sec('What I did',did.length&&`<ul>${did.map(([b,t])=>`<li>${b?`<b>${esc(b)}</b>`:''}${esc(t)}</li>`).join('')}</ul>`)
      +sec('Result',p.result&&`<p>${esc(p.result)}</p>`)
      +sec('Tools',tools.length&&`<ul class="chips">${tools.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`)
      +sec('Links',links.length&&`<p class="cs-links">${links.map(([l,u])=>`<a href="${esc(u)}"${/^https?:/.test(u)?' target="_blank" rel="noopener"':''}>${esc(l)}</a>`).join('')}</p>`)
      +sec('Related projects',rel.length&&`<div class="cs-rel">${rel.map(id=>`<button type="button" class="xp-b" data-open="${esc(id)}">${esc(P[id].short||P[id].title)}</button>`).join('')}</div>`)
      +(more?`<div class="cta"><a class="btn" href="${esc(more[1])}">${esc(more[0])}</a></div>`:'');
  };
  const openCase=id=>{const p=P[id];if(!p)return;
    if(p.go&&p.more){if(dlg.open)dlg.close();document.getElementById(p.more[1].slice(1))?.scrollIntoView({behavior:'smooth',block:'start'});return;}
    dlg.classList.remove('wide');
    openDialog(`${srcTag(p)} · ${p.org}${p.when?' · '+p.when:''}`,p.title,csHTML(p));dlg.scrollTop=0;};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-open]');if(b){e.preventDefault();openCase(b.dataset.open);}});
  /* In-page links inside the pop-up close it first */
  dlg.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(a)dlg.close();});

  /* Experience timeline */
  if(typeof EXPERIENCE!=='undefined'&&$('#xpList')){
    const lab=id=>{const p=P[id];return p?(p.go?'View more':(['cubesat','launcher','openfoam','regen','n2o-reimpl','freecad'].includes(id)?'View more':'Case study: '+(p.short||p.title))):'';};
    $('#xpList').innerHTML=EXPERIENCE.map(x=>`<li class="xp-e" id="xp-${esc(x.id)}">
      <div class="xp-when"><p class="xp-d">${esc(x.when)}</p><p class="xp-pl">${esc(x.place)}</p></div>
      <div class="xp-main">
        <h3>${esc(x.org)}</h3>${x.kind?`<p class="xp-k">${esc(x.kind)}</p>`:''}
        ${x.role?`<p class="xp-r">${esc(x.role)}</p>`:''}
        <p class="xp-c">${esc(x.context)}</p>
        ${x.team.length?`<ul class="chips" aria-label="Team">${x.team.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
        <ol class="xp-s">${x.streams.map(s=>`<li>
          <div class="xp-sh"><h4>${esc(s.title)}</h4>${s.status?`<span class="xp-st">${esc(s.status)}</span>`:''}</div>
          ${s.next?`<p class="xp-nx">${esc(s.next)}</p>`:''}
          ${s.my?`<p class="xp-my">${esc(s.my)}</p>`:''}
          <p class="xp-t">${esc(s.text)}</p>
          <div class="xp-l">${s.open.filter(id=>P[id]).map(id=>`<button type="button" class="xp-b" data-open="${esc(id)}">${esc(lab(id))}</button>`).join('')}</div>
        </li>`).join('')}</ol>
      </div></li>`).join('');
  }

  /* Projects explorer: role presets, or source and area filters */
  const ALL=[...PROJECTS].filter(p=>!p.hidden).sort((a,b)=>(b.flagship?1:0)-(a.flagship?1:0));
  const st={role:new Set(),src:new Set(),area:new Set()};
  const chip=(k,v,l)=>`<button type="button" data-k="${k}" data-v="${esc(v)}" aria-pressed="false">${esc(l)}</button>`;
  $('#pjRole').innerHTML=chip('role','all','All projects')+PRESETS.map(r=>chip('role',r.id,r.label)).join('');
  $('#pjSrc').innerHTML=chip('src','all','All')+Object.entries(SOURCES).map(([k,v])=>chip('src',k,v)).join('');
  $('#pjArea').innerHTML=chip('area','all','All')+Object.entries(AREAS).filter(([k])=>PROJECTS.some(p=>p.areas.includes(k))).map(([k,v])=>chip('area',k,v)).join('');
  const card=p=>{const t=toolsOf(p);return `<li class="pj${p.flagship?' flag':''}" id="p-${esc(p.id)}">
    <div class="pj-art-w"><svg class="hd pj-art" viewBox="0 0 320 110" aria-hidden="true">${ART[p.art]||''}</svg></div>
    <div class="pj-body">
      <p class="pj-tag">${p.flagship?'<span class="pj-fl">Flagship</span>':''}${esc(srcTag(p))} · ${esc(p.org)}</p>
      <h4><button type="button" class="pj-open" data-open="${esc(p.id)}">${esc(p.title)}</button></h4>
      <p class="pj-line">${esc(p.line)}</p>
      <ul class="chips" aria-label="Areas">${p.areas.map(a=>`<li>${esc(AREAS[a])}</li>`).join('')}</ul>
      ${t.length?`<p class="pj-tools"><span>Tools</span> ${t.map(esc).join(' · ')}</p>`:''}
      <span class="pj-go" aria-hidden="true">${p.go?'See the project':'Open case study'}</span>
    </div></li>`;};
  const presetOf=id=>PRESETS.find(x=>x.id===id);
  /* A project matches when it fits every group that has a selection; inside a group, any selected value may match */
  const match=(p,sel)=>{
    if(sel.role.size&&![...sel.role].some(id=>{const r=presetOf(id);return p.areas.some(a=>r.areas.includes(a))||p.src.some(s=>(r.src||[]).includes(s));}))return false;
    if(sel.src.size&&![...sel.src].some(s=>p.src.includes(s)))return false;
    if(sel.area.size&&![...sel.area].some(a=>p.areas.includes(a)))return false;
    return true;};
  const render=()=>{
    const list=ALL.filter(p=>match(p,st));
    if(st.role.size){const rank=id=>{let best=99;st.role.forEach(r=>{const i=presetOf(r).first.indexOf(id);if(i>=0&&i<best)best=i;});return best;};list.sort((a,b)=>rank(a.id)-rank(b.id));}
    /* A chip is greyed out when no project would match with it added to the current selection */
    $$('.pj-f button[data-k]').forEach(b=>{const k=b.dataset.k,v=b.dataset.v,on=v==='all'?!st[k].size:st[k].has(v);
      let any=true;
      if(v!=='all'){const sel={role:new Set(st.role),src:new Set(st.src),area:new Set(st.area)};sel[k]=new Set([v]);any=ALL.some(p=>match(p,sel));}
      b.disabled=!on&&!any;
      b.setAttribute('aria-pressed',String(on));
      b.style.opacity=b.disabled?'0.35':'';b.style.cursor=b.disabled?'not-allowed':'';});
    $('#pjN').textContent=list.length===ALL.length?`${list.length} projects`:`${list.length} of ${ALL.length} projects`;
    $('#pjGrid').innerHTML=list.length?list.map(card).join(''):'<li class="pj-none">No project matches these filters. Remove one to see more.</li>';};
  $('.pj-f').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b||b.disabled)return;const k=b.dataset.k,v=b.dataset.v;
    if(v==='all'||st[k].has(v)){st[k].clear();}else{st[k].clear();st[k].add(v);}render();});
  render();
}
}
