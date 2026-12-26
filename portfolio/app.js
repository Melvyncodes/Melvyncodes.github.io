'use strict';
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
document.documentElement.classList.add('js');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals=$$('.reveal');
if('IntersectionObserver' in window&&!reduce){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.065,rootMargin:'0px 0px -18px 0px'});
  reveals.forEach(el=>observer.observe(el));
}else reveals.forEach(el=>el.classList.add('visible'));
const progress=$('#progress'),gallery=$('#heroGallery'),navLinks=$$('.navlinks a[href^="#"]');
let scheduled=false;
function updateScroll(){
 const y=window.scrollY,max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.width=(max>0?Math.min(100,y*100/max):0)+'%';
 const visible=$$('main > section[id]').filter(s=>s.getBoundingClientRect().top<=130).pop();
 navLinks.forEach(a=>a.classList.toggle('active',!!visible&&a.getAttribute('href')==='#'+visible.id));
 scheduled=false
}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
const menu=$('#menu'),nav=$('#navlinks');
function hideMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')hideMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('open')}});$$('.navlinks a').forEach(a=>a.addEventListener('click',hideMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){hideMenu();menu.focus()}});

function filterProjects(category){
  $$('.filter').forEach(b=>{const active=b.dataset.filter===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
  let count=0;
  $$('.project').forEach(p=>{const show=category==='all'||p.dataset.categories.split(' ').includes(category);p.hidden=!show;if(show){p.classList.add('visible');count++}});
  $('#count').textContent=count+' '+(count===1?'case study':'case studies');
  window.dispatchEvent(new Event('portfolio:filter'));
}
$$('.filter').forEach(b=>b.addEventListener('click',()=>filterProjects(b.dataset.filter)));
$$('.showcase').forEach(a=>a.addEventListener('click',()=>filterProjects('all')));
const approachData=[
 {label:'DESIGN IN PRACTICE · STATIC RELAY',title:'Make the product feel like the brand.',description:'The storefront combines an editorial lookbook, animated campaigns and a browsable collection. It is an e-commerce experience, not just a landing page.',image:'assets/static-relay-collection.jpg',alt:'Actual Static Relay product collection'},
 {label:'BUILD IN PRACTICE · GITHUB ACTIVITY VISUALIZER',title:'Make information clear and useful.',description:'The visualizer turns public GitHub events into a daily chart, a category breakdown, and a filterable event feed. It supports a live lookup and an offline sample mode.',image:'assets/activity.jpg',alt:'Actual GitHub Activity Visualizer sample dashboard'},
 {label:'QA IN PRACTICE · SUBALERT',title:'Pay attention to unexpected inputs.',description:'A documented local QA check found that editing a subscription allowed a negative renewal amount to remain after reload. Expected and actual behavior were recorded to make the issue reproducible.',image:'assets/subalert.jpg',alt:'Actual SubAlert dashboard with built-in demo data'}
];
const tabs=$$('.approach-tab'),panel=$('#approachPanel');
function selectTab(index,focus=false){tabs.forEach((b,i)=>{b.classList.toggle('active',index===i);b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1});const data=approachData[index];panel.setAttribute('aria-labelledby',tabs[index].id);$('.approach-panel-copy span',panel).textContent=data.label;$('.approach-panel-copy h3',panel).textContent=data.title;$('.approach-panel-copy p',panel).textContent=data.description;const img=$('#approachImg');img.src=data.image;img.alt=data.alt;panel.classList.remove('animate');void panel.offsetWidth;panel.classList.add('animate');if(focus)tabs[index].focus()}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>selectTab(i));b.addEventListener('keydown',e=>{let next;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectTab(next,true)})});

const cases={
 campus:{name:'CampusTrack',category:'Education · Mobile application',summary:'A smart attendance system for students and lecturers, using QR codes, NFC and geolocation verification.',overview:'CampusTrack is a React Native and Expo project. The GitHub profile describes QR, NFC and location-based attendance for student and lecturer access.',contribution:'I contributed to student course discovery with level and department matching, deduplication, and profile editing.',note:'This screenshot is the real deployed sign-in page. The internal student portal requires authentication; no account was created or accessed to capture it.',live:'https://thecampustrack.vercel.app',source:'https://github.com/Melvyncodes/QR-Attendance',images:[{url:'assets/campustrack.jpg',alt:'Actual CampusTrack sign-in page',label:'Sign-in page'}]},
 activity:{name:'GitHub Activity Visualizer',category:'Developer tools · Data visualisation',summary:'A dashboard for exploring recent public GitHub activity in a clear, visual format.',overview:'Uses plain JavaScript with GitHub’s public events API. The dashboard summarizes up to 100 returned recent events, events by day over 14 UTC days, distinct repositories and event types.',contribution:'The project includes live username lookups, offline sample data, filtering, repository links and error or rate-limit handling. Its repository includes offline tests.',note:'The captured dashboard displays the application’s sample workshop data, not the activity of a real user.',live:'https://melvyncodes.github.io/github-activity-visualizer/',source:'https://github.com/Melvyncodes/github-activity-visualizer',images:[{url:'assets/activity.jpg',alt:'Actual GitHub Activity Visualizer sample dashboard',label:'Dashboard · Sample data'}]},
 relay:{name:'Static Relay',category:'E-commerce · Brand experience',summary:'An original fictional streetwear storefront built as an interactive portfolio prototype.',overview:'Three animated campaign chapters lead into a six-item collection, category filters, product details, sizing, a slide-out shopping bag and an editorial lookbook.',contribution:'Built with plain HTML, CSS and JavaScript, using local campaign and garment imagery. The bag uses browser storage when available and checkout concludes in a demo confirmation.',note:'These screenshots are from your live GitHub Pages site. The brand, items and checkout are fictional; the project README states that imagery was generated for the prototype.',live:'https://melvyncodes.github.io/static-relay/',source:'https://github.com/Melvyncodes/static-relay',images:[{url:'assets/static-relay.jpg',alt:'Actual Static Relay Dead Air landing page',label:'Campaign'},{url:'assets/static-relay-collection.jpg',alt:'Actual Static Relay clothing collection',label:'Product collection'}]},
 sub:{name:'SubAlert',category:'Productivity · Web application & QA',summary:'A lightweight subscription reminder that helps keep upcoming charges and recurring costs in view.',overview:'The live dashboard shows monthly cost, active subscriptions, upcoming charges, subscription management and settings. It can run without an account.',contribution:'A documented local QA check identified that subscription editing could save a negative renewal amount and show it even after reload, while adding the same invalid amount was rejected.',note:'The screenshot is from the real site with its built-in sample subscriptions. The validation issue was reproduced in an assistant-run local browser test of commit 2988f75c, on 11 December 2026; the production issue was not verified.',live:'https://subalert-eta.vercel.app',source:'https://github.com/Melvyncodes/Subalert',images:[{url:'assets/subalert.jpg',alt:'Actual SubAlert dashboard with sample subscriptions',label:'Dashboard · Demo data'}]},
 ledger:{name:'Ledger Groups',category:'Finance · Interactive dashboard',summary:'A browser-based personal finance project that groups expenses and summarizes ledger transactions.',overview:'The parser reads one transaction per line, converts signed amounts into integer cents, then totals income and expenses. It finds the largest gap between expenses to separate them into lower and higher groups.',contribution:'The repository includes a static GitHub Pages calculator, Node.js model tests, and a separate full-stack Next.js/PostgreSQL edition with fixture and Plaid Sandbox modes.',note:'The screenshot is from the live static GitHub Pages calculator using its built-in sample ledger, not a real financial account.',live:'https://melvyncodes.github.io/personal-finance-dashboard/',source:'https://github.com/Melvyncodes/personal-finance-dashboard',images:[{url:'assets/ledger.jpg',alt:'Actual Ledger Groups calculator with its sample entries',label:'Calculator · Sample ledger'}]}
};
const dialog=$('#projectDialog'),body=$('#dialogBody');let opener;
function showProject(key,button){
 const c=cases[key];if(!c)return;opener=button;
 const first=c.images[0];
 body.innerHTML='<p class="dialog-kicker">'+c.category+'</p><h2 id="dialogTitle">'+c.name+'</h2><p class="dialog-lead">'+c.summary+'</p><div class="dialog-gallery"><img id="caseImage" src="'+first.url+'" alt="'+first.alt+'" width="1363" height="936"><small id="caseImageLabel">'+first.label+'</small></div>'+(c.images.length>1?'<div class="gallery-controls" role="group" aria-label="Select screenshot">'+c.images.map((x,i)=>'<button data-image="'+i+'" class="'+(i===0?'active':'')+'" aria-pressed="'+String(i===0)+'">'+x.label+'</button>').join('')+'</div>':'')+'<div class="dialog-info"><div><h3>About the project</h3><p>'+c.overview+'</p></div><div><h3>Implementation &amp; contribution</h3><p>'+c.contribution+'</p></div></div><p class="dialog-note">'+c.note+'</p><div class="dialog-links"><a class="button dark" target="_blank" rel="noopener noreferrer" href="'+c.live+'">Open live project</a><a class="button ghost" target="_blank" rel="noopener noreferrer" href="'+c.source+'">View source code</a></div>';
 dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';$('#closeDialog').focus();
 $$('[data-image]',body).forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.image),img=c.images[i];$('#caseImage').src=img.url;$('#caseImage').alt=img.alt;$('#caseImageLabel').textContent=img.label;$$('[data-image]',body).forEach(btn=>{btn.classList.toggle('active',btn===b);btn.setAttribute('aria-pressed',String(btn===b))})}));
}
$$('[data-project]').forEach(b=>b.addEventListener('click',()=>showProject(b.dataset.project,b)));
$('#closeDialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';if(opener)opener.focus()});
$('#copyEmail').addEventListener('click',async()=>{const b=$('#copyEmail'),status=$('#copyStatus');try{await navigator.clipboard.writeText('timeyinsoft@gmail.com');b.textContent='Copied';status.textContent='Email copied.';setTimeout(()=>b.textContent='Copy',2200)}catch{const r=document.createRange();r.selectNodeContents($('.email-row a'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(r);status.textContent='Email selected. Use your device’s copy command.'}});
