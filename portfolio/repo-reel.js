(function () {
  'use strict';
  const OWNER = 'Melvyncodes';
  const KEY = 'melvyncodes:public-repos:v3';
  const FEATURED = {
    'static-relay': {title:'Static Relay', image:'assets/static-relay.jpg', alt:'Static Relay clothing brand storefront'},
    'qr-attendance': {title:'CampusTrack', image:'assets/campustrack.jpg', alt:'CampusTrack sign-in screen'},
    'github-activity-visualizer': {title:'GitHub Activity Visualizer', image:'assets/activity.jpg', alt:'GitHub Activity Visualizer dashboard'},
    'subalert': {title:'SubAlert', image:'assets/subalert.jpg', alt:'SubAlert subscription manager'},
    'personal-finance-dashboard': {title:'Ledger Groups', image:'assets/ledger.jpg', alt:'Ledger Groups personal finance dashboard'}
  };
  const SCREENSHOTS = {
  "usability-study": {
    "image": "assets/projects/usability-study.jpg",
    "alt": "Actual Field Record · Mend Ticket study website",
    "capturedAt": "2026-12-26T10:24:26.490917Z"
  },
  "design-system": {
    "image": "assets/projects/design-system.jpg",
    "alt": "Actual Proof Signals · Print shop design system website",
    "capturedAt": "2026-12-26T10:24:27.302914Z"
  },
  "product-concept-research": {
    "image": "assets/projects/product-concept-research.jpg",
    "alt": "Actual Mend Ticket website",
    "capturedAt": "2026-12-26T10:24:28.066911Z"
  },
  "accessibility-audit": {
    "image": "assets/projects/accessibility-audit.jpg",
    "alt": "Actual Contrast Proof website",
    "capturedAt": "2026-12-26T10:24:31.902898Z"
  },
  "kubernetes-autoscaling": {
    "image": "assets/projects/kubernetes-autoscaling.jpg",
    "alt": "Actual Replica Meter website",
    "capturedAt": "2026-12-26T10:25:17.362740Z"
  },
  "aws-cost-audit": {
    "image": "assets/projects/aws-cost-audit.jpg",
    "alt": "Actual Monthbook website",
    "capturedAt": "2026-12-26T10:25:17.558739Z"
  },
  "multi-region-failover": {
    "image": "assets/projects/multi-region-failover.jpg",
    "alt": "Actual Relay Desk website",
    "capturedAt": "2026-12-26T10:24:33.866891Z"
  },
  "infrastructure-as-code": {
    "image": "assets/projects/infrastructure-as-code.jpg",
    "alt": "Actual Replica Atlas website",
    "capturedAt": "2026-12-26T10:24:34.558889Z"
  },
  "container-cicd": {
    "image": "assets/projects/container-cicd.jpg",
    "alt": "Actual Freight Check website",
    "capturedAt": "2026-12-26T10:24:35.270887Z"
  },
  "phishing-simulation": {
    "image": "assets/projects/phishing-simulation.jpg",
    "alt": "Actual Second Look website",
    "capturedAt": "2026-12-26T10:24:49.274838Z"
  },
  "password-strength-analyzer": {
    "image": "assets/projects/password-strength-analyzer.jpg",
    "alt": "Actual Pattern Bench website",
    "capturedAt": "2026-12-26T10:24:49.910836Z"
  },
  "log-anomaly-dashboard": {
    "image": "assets/projects/log-anomaly-dashboard.jpg",
    "alt": "Actual Minute Watch website",
    "capturedAt": "2026-12-26T10:24:50.574833Z"
  },
  "ctf-writeups": {
    "image": "assets/projects/ctf-writeups.jpg",
    "alt": "Actual Specimen Files website",
    "capturedAt": "2026-12-26T10:24:51.242831Z"
  },
  "multimodal-demo": {
    "image": "assets/projects/multimodal-demo.jpg",
    "alt": "Actual Pitch Tiles website",
    "capturedAt": "2026-12-26T10:24:51.982829Z"
  },
  "llm-evaluation": {
    "image": "assets/projects/llm-evaluation.jpg",
    "alt": "Actual Answer Ledger website",
    "capturedAt": "2026-12-26T10:24:52.694826Z"
  },
  "text-to-sql": {
    "image": "assets/projects/text-to-sql.jpg",
    "alt": "Actual Counter Query website",
    "capturedAt": "2026-12-26T10:24:59.526802Z"
  },
  "workflow-agent": {
    "image": "assets/projects/workflow-agent.jpg",
    "alt": "Actual Handoff Desk website",
    "capturedAt": "2026-12-26T10:25:00.182800Z"
  },
  "domain-rag": {
    "image": "assets/projects/domain-rag.jpg",
    "alt": "Actual Workshop Handbook website",
    "capturedAt": "2026-12-26T10:25:00.858797Z"
  },
  "churn-predictor": {
    "image": "assets/projects/churn-predictor.jpg",
    "alt": "Actual Renewal Notebook website",
    "capturedAt": "2026-12-26T10:25:01.594795Z"
  },
  "sports-analytics": {
    "image": "assets/projects/sports-analytics.jpg",
    "alt": "Actual Two-Point Shot Lab website",
    "capturedAt": "2026-12-26T10:25:02.314792Z"
  },
  "salary-predictor": {
    "image": "assets/projects/salary-predictor.jpg",
    "alt": "Actual Salary Notebook website",
    "capturedAt": "2026-12-26T10:25:03.126789Z"
  },
  "reading-list-extension": {
    "image": "assets/projects/reading-list-extension.jpg",
    "alt": "Actual Reading Shelf website",
    "capturedAt": "2026-12-26T10:25:08.318771Z"
  },
  "melvyncodes.github.io": {
    "image": "assets/projects/melvyncodes.github.io.jpg",
    "alt": "Actual MelvynCodes developer portfolio website",
    "capturedAt": "2026-12-26T10:25:18.554735Z"
  },
  "html-portfolio": {
    "image": "assets/projects/html-portfolio.jpg",
    "alt": "Actual Melvin’s HTML portfolio website",
    "capturedAt": "2026-12-26T10:25:18.306736Z"
  },
  "responsive-web": {
    "image": "assets/projects/responsive-web.jpg",
    "alt": "Actual Responsive-Web website",
    "capturedAt": "2026-12-26T10:25:09.694767Z"
  },
  "static-relay": {
    "image": "assets/static-relay.jpg",
    "alt": "Actual Static Relay storefront",
    "capturedAt": "2026-12-24T21:59:04.230971Z"
  },
  "qr-attendance": {
    "image": "assets/campustrack.jpg",
    "alt": "Actual CampusTrack sign-in page",
    "capturedAt": "2026-12-24T21:59:04.227837Z"
  },
  "github-activity-visualizer": {
    "image": "assets/activity.jpg",
    "alt": "Actual GitHub Activity Visualizer dashboard",
    "capturedAt": "2026-12-24T21:59:04.229509Z"
  },
  "subalert": {
    "image": "assets/subalert.jpg",
    "alt": "Actual SubAlert dashboard",
    "capturedAt": "2026-12-24T21:59:04.233645Z"
  },
  "personal-finance-dashboard": {
    "image": "assets/ledger.jpg",
    "alt": "Actual Ledger Groups dashboard",
    "capturedAt": "2026-12-24T21:59:04.234799Z"
  }
};
  const FEATURE_ORDER = ['subalert','qr-attendance','static-relay','github-activity-visualizer','personal-finance-dashboard'];
  // These five deployments are also used by the portfolio's existing case studies.
  const KNOWN_LIVE = {
    'static-relay': 'https://melvyncodes.github.io/static-relay/',
    'qr-attendance': 'https://thecampustrack.vercel.app/',
    'github-activity-visualizer': 'https://melvyncodes.github.io/github-activity-visualizer/',
    'subalert': 'https://subalert-eta.vercel.app/',
    'personal-finance-dashboard': 'https://melvyncodes.github.io/personal-finance-dashboard/'
  };
  function website(value) {
    if(typeof value!=='string'||!value.trim())return '';
    const input=value.trim();
    if(/[\s]/.test(input) || (!/^https?:\/\//i.test(input) && /[:/]/.test(input.split('/')[0])))return '';
    try {
      const url=new URL(/^https?:\/\//i.test(input)?input:'https://'+input);
      if(!['https:','http:'].includes(url.protocol)||url.username||url.password||
        !url.hostname.includes('.')||url.hostname==='github.com'||url.hostname.endsWith('.github.com')||url.hostname==='githubusercontent.com'||url.hostname.endsWith('.githubusercontent.com'))return '';
      return url.href;
    }catch{return '';}
  }
  function projectUrl(repo) {
    const homepage=website(repo.homepage);
    if(homepage)return homepage;
    const key=repo.name.toLowerCase();
    if(KNOWN_LIVE[key])return KNOWN_LIVE[key];
    if(repo.has_pages){
      return key===OWNER.toLowerCase()+'.github.io'?
        'https://'+OWNER.toLowerCase()+'.github.io/':
        'https://'+OWNER.toLowerCase()+'.github.io/'+encodeURIComponent(repo.name)+'/';
    }
    return '';
  }
  // Live rendering is confined to the account's GitHub Pages sites and public
  // deployments on recognized hosting providers that the repo explicitly lists.
  // No third-party thumbnail service or visitor credentials are used.
  function canEmbed(url,repo) {
    if(!url)return false;
    try {
      const parsed=new URL(url);
      if(parsed.protocol!=='https:'||parsed.username||parsed.password)return false;
      if(parsed.hostname===OWNER.toLowerCase()+'.github.io'){
        const key=repo.name.toLowerCase();
        const first=decodeURIComponent(parsed.pathname.split('/')[1]||'').toLowerCase();
        return key===OWNER.toLowerCase()+'.github.io'||first===key;
      }
      if(KNOWN_LIVE[repo.name.toLowerCase()]===url&&['thecampustrack.vercel.app','subalert-eta.vercel.app'].includes(parsed.hostname))return true;
      return website(repo.homepage)===url&&['.vercel.app','.netlify.app','.pages.dev','.onrender.com'].some(suffix=>parsed.hostname.endsWith(suffix));
    }catch{return false;}
  }
  function needsLivePreview(repo,shot,live){
    return canEmbed(live,repo)&&(!shot||Date.parse(repo.pushed_at)>Date.parse(shot.capturedAt));
  }
  const COLORS = ['#e8ded1','#e4e4da','#e9dfd9','#dce4df','#e2dfeb','#e7e3db'];
  function normalize(raw) {
    const seen = new Set();
    if (!Array.isArray(raw)) return [];
    const result = [];
    for (const r of raw) {
      if (!r || r.private !== false || String(r.owner?.login).toLowerCase() !== OWNER.toLowerCase() ||
          typeof r.name !== 'string' || !/^[A-Za-z0-9_.-]{1,100}$/.test(r.name)) continue;
      const key = r.name.toLowerCase();
      if (key === OWNER.toLowerCase() || key === OWNER.toLowerCase()+'.github.io' || seen.has(key)) continue;
      seen.add(key);
      result.push({
        name:r.name, private:false, owner:{login:OWNER},
        description:typeof r.description==='string'?r.description.slice(0,300):'',
        language:typeof r.language==='string'?r.language.slice(0,40):'',
        created_at:typeof r.created_at==='string'?r.created_at:'',
        pushed_at:typeof r.pushed_at==='string'?r.pushed_at:'',
        fork:r.fork===true, archived:r.archived===true,
        homepage:website(r.homepage), has_pages:r.has_pages===true
      });
    }
    return result.sort((a,b)=> (Date.parse(b.created_at)||0)-(Date.parse(a.created_at)||0) || a.name.localeCompare(b.name));
  }
  function ordered(items) {
    const nonfeatured = items.filter(r=>!FEATURED[r.name.toLowerCase()]);
    const features = FEATURE_ORDER.map(key=>items.find(r=>r.name.toLowerCase()===key)).filter(Boolean);
    return [...features.slice(0,3),...nonfeatured.slice(0,1),...features.slice(3),...nonfeatured.slice(1)];
  }
  if(typeof module==='object' && module.exports){ module.exports={normalize,ordered,website,projectUrl,canEmbed,needsLivePreview,SCREENSHOTS}; return; }
  const nodes = [...document.querySelectorAll('[data-repo-reel]')];
  if (!nodes.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hoverable = matchMedia('(hover: hover)');
  const create = (tag, cls, text) => {
    const el = document.createElement(tag);
    if(cls) el.className=cls;
    if(text) el.textContent=text;
    return el;
  };
  const probeCache=new Map();
  function checkLiveUrl(url,version){
    const key=url+'|'+version;
    const prior=probeCache.get(key);
    if(prior&&Date.now()-prior.at<90000)return prior.promise;
    const p=(async()=>{
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7000);
      try{
        const resp=await fetch(url,{method:'HEAD',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache',signal:controller.signal});
        const type=resp.headers.get('content-type')||'';
        const options=resp.headers.get('x-frame-options')||'';
        return resp.ok && /^text\/html/i.test(type) && !/deny|sameorigin/i.test(options);
      }catch{return false;}finally{clearTimeout(timer);}
    })();
    probeCache.set(key,{at:Date.now(),promise:p});return p;
  }
  function stopLivePreview(card){
    card._previewGeneration=(card._previewGeneration||0)+1;
    const cover=card.querySelector('.repo-card-cover');
    cover.querySelector('.repo-live-preview')?.remove();
    cover.classList.remove('show-live-preview');
  }
  async function loadLivePreview(card){
    if(!card.dataset.previewUrl||card.querySelector('.repo-live-preview')||card._previewPending)return;
    const generation=card._previewGeneration||0;
    card._previewPending=true;
    try{
      const ok=await checkLiveUrl(card.dataset.previewUrl,card.dataset.previewVersion||'');
      if(!ok||!card.isConnected||!card.classList.contains('repo-nearby')||generation!==(card._previewGeneration||0))return;
      const cover=card.querySelector('.repo-card-cover'),wrap=create('div','repo-live-preview');
      const iframe=create('iframe','repo-live-frame');
      iframe.title='Live website preview';
      iframe.setAttribute('aria-hidden','true');iframe.tabIndex=-1;
      iframe.setAttribute('sandbox','allow-scripts allow-same-origin');
      iframe.setAttribute('credentialless','');
      iframe.setAttribute('referrerpolicy','no-referrer');
      iframe.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; fullscreen 'none'");
      iframe.setAttribute('inert','');
      const width=1280,height=850;
      const fit=()=>{const ratio=cover.clientWidth/width;iframe.style.transform='scale('+ratio+')';};
      iframe.style.width=width+'px';iframe.style.height=height+'px';
      fit();
      const ro=new ResizeObserver(fit);ro.observe(cover);
      iframe.addEventListener('load',()=>{
        if(card.isConnected&&wrap.isConnected){
          cover.classList.add('show-live-preview');
        }
      },{once:true});
      // The frame is never interactive: the card opens the actual website instead.
      iframe.src=card.dataset.previewUrl;
      wrap.append(iframe);cover.append(wrap);
      card._previewObserver?.disconnect();
      card._previewObserver=ro;
    }finally{card._previewPending=false;}
  }
  let infoDialog;
  function showProjectInfo(repo,title) {
    if(!infoDialog){
      infoDialog=create('dialog','repo-project-dialog');
      infoDialog.setAttribute('aria-labelledby','repo-project-dialog-title');
      infoDialog.addEventListener('close',()=>document.dispatchEvent(new Event('repo-dialog-change')));
      document.body.append(infoDialog);
    }
    const inner=create('div','repo-project-inner');
    const close=create('button','close','×');
    close.type='button';
    close.setAttribute('aria-label','Close project details');
    close.addEventListener('click',()=>infoDialog.close());
    const heading=create('h2','',title);heading.id='repo-project-dialog-title';
    const body=create('p','repo-project-description',repo.description||'A public project by Melvin Atsiangbe.');
    const metadata=create('p','repo-project-language',repo.language?'Primary language: '+repo.language:'');
    const message=create('p','repo-project-unhosted','This project does not have a live website listed on GitHub yet.');
    const source=create('a','button ghost','View source on GitHub');
    source.href='https://github.com/'+OWNER+'/'+encodeURIComponent(repo.name);
    source.target='_blank';source.rel='noopener noreferrer';
    inner.append(close,heading,body);
    if(repo.language)inner.append(metadata);
    inner.append(message,source);infoDialog.replaceChildren(inner);
    infoDialog.showModal();
    document.dispatchEvent(new Event('repo-dialog-change'));
  }
  function card(repo,index,duplicate) {
    const key=repo.name.toLowerCase(), feature=FEATURED[key];
    const title=feature?.title || repo.name;
    const live=projectUrl(repo),shot=live?SCREENSHOTS[key]:null;
    const anchor=create(live?'a':'button','repo-card'+(shot?' repo-floating-screenshot':''));
    if(needsLivePreview(repo,shot,live)){anchor.dataset.previewUrl=live;anchor.dataset.previewVersion=repo.pushed_at||'new';}
    if(live){
      anchor.href=live;
      anchor.target='_blank';
      anchor.rel='noopener noreferrer';
      anchor.setAttribute('aria-label', title+' — open live project (opens in a new tab)');
    }else{
      anchor.type='button';
      anchor.setAttribute('aria-haspopup','dialog');
      anchor.setAttribute('aria-label',title+' — project details (no live website listed)');
      anchor.addEventListener('click',()=>showProjectInfo(repo,title));
    }
    anchor.dataset.repository=key;
    anchor.dataset.destination=live?'live':'details';
    if(duplicate) anchor.tabIndex=-1;
    anchor.style.setProperty('--float-delay',(-index*0.73%5.6).toFixed(2)+'s');
    const cover=create('div','repo-card-cover '+(shot?'screenshot':'repo-only'));
    if(shot){
      const img=create('img');
      img.src=shot.image; img.alt=shot.alt; img.loading=index<3&&!duplicate?'eager':'lazy'; img.decoding='async';
      cover.append(img);
    }else{
      let hash=0; for(const c of key) hash=(hash+c.charCodeAt(0))%COLORS.length;
      cover.style.setProperty('--repo-tint', COLORS[hash]);
      cover.append(create('span','repo-code','</>'));
      cover.append(create('strong','repo-code-name',repo.name));
      cover.append(create('span','repo-cover-description',repo.description || (live?'Open live website':'GitHub repository')));
    }
    const meta=create('div','repo-card-meta');
    const name=create('span','repo-card-title',title);
    name.title=title;
    const tech=create('small','repo-card-action',live?'Live project':'Details');
    meta.append(name,tech);
    anchor.append(cover,meta);
    return anchor;
  }
  function init(root) {
    const viewport=root.querySelector('[data-repo-viewport]'),track=root.querySelector('[data-repo-track]');
    const pause=root.querySelector('[data-repo-pause]'), prev=root.querySelector('[data-repo-prev]'), next=root.querySelector('[data-repo-next]');
    const status=root.querySelector('[data-repo-status]'),refresh=root.querySelector('[data-repo-refresh]');
    let rows=[],signature='',duration=0,offset=0,lastWritten=0,frame=0,lastTime=0,holdUntil=0,holdTimer=0;
    let paused=reduced.matches,inView=false,hovered=false,focused=false;
    const speed=34;
    const near=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const card=entry.target;
        card.classList.toggle('repo-nearby',entry.isIntersecting);
        if(entry.isIntersecting && inView && !document.hidden)loadLivePreview(card);
        else if(!entry.isIntersecting){
          card._previewObserver?.disconnect();stopLivePreview(card);
        }
      }
    },{root:viewport,rootMargin:'40px 150px',threshold:0});
    function loopLength(){return track.firstElementChild?.offsetWidth || 0;}
    function moving(){
      return rows.length>0 && !infoDialog?.open && !paused && !hovered && !focused && inView && !document.hidden && performance.now()>=holdUntil && duration>viewport.clientWidth;
    }
    function updatePlay(){
      pause.textContent=paused?'Play':'Pause';
      pause.setAttribute('aria-pressed',String(paused));
      pause.setAttribute('aria-label',paused?'Play project reel':'Pause project reel');
    }
    function syncMotion(){
      const active=moving();
      root.classList.toggle('is-moving',active);
      if(active && !frame){lastTime=0;offset=viewport.scrollLeft;frame=requestAnimationFrame(tick);}
      else if(!active && frame){cancelAnimationFrame(frame);frame=0;lastTime=0;}
    }
    function tick(time){
      frame=0;
      if(!moving()){root.classList.remove('is-moving');lastTime=0;return;}
      const delta=lastTime?Math.min(50,time-lastTime):0;
      lastTime=time;
      offset=(offset+speed*delta/1000)%duration;
      viewport.scrollLeft=offset;
      lastWritten=viewport.scrollLeft;
      frame=requestAnimationFrame(tick);
    }
    function hold(ms=4000){
      holdUntil=performance.now()+ms;
      clearTimeout(holdTimer);
      holdTimer=setTimeout(syncMotion,ms+30);
      syncMotion();
    }
    function step(direction){
      hold(4200);
      const width=viewport.clientWidth;
      const amount=Math.min(width*.8,(parseFloat(getComputedStyle(root).getPropertyValue('--repo-card-width'))||300)*1.2);
      if(duration>width){
        if(direction<0 && viewport.scrollLeft<amount){viewport.scrollLeft+=duration;lastWritten=viewport.scrollLeft;}
        else if(direction>0 && viewport.scrollLeft>=duration){viewport.scrollLeft-=duration;lastWritten=viewport.scrollLeft;}
      }
      viewport.scrollBy({left:direction*amount,behavior:reduced.matches?'auto':'smooth'});
    }
    function render(items){
      const order=ordered(items), nextSignature=JSON.stringify(order);
      if(signature===nextSignature)return;
      const oldCard=[...track.querySelectorAll('.repo-group:first-child .repo-card')].filter(el=>el.offsetLeft<=viewport.scrollLeft).at(-1);
      const oldName=oldCard?.dataset.repository, delta=oldCard?viewport.scrollLeft-oldCard.offsetLeft:0;
      signature=nextSignature;rows=order;
      near.disconnect();
      for(const card of track.querySelectorAll('.repo-card'))card._previewObserver?.disconnect();
      const fragment=document.createDocumentFragment();
      for(let group=0;group<2;group++){
        const el=create('div','repo-group');
        if(group)el.setAttribute('aria-hidden','true');
        order.forEach((r,i)=>{const a=card(r,i,group===1);el.append(a);near.observe(a);});
        fragment.append(el);
      }
      track.replaceChildren(fragment);
      duration=loopLength();
      const restored=oldName?[...track.firstElementChild.children].find(el=>el.dataset.repository===oldName):null;
      viewport.scrollLeft=restored?restored.offsetLeft+Math.max(0,delta):0;
      lastWritten=viewport.scrollLeft;offset=lastWritten;
      if(!rows.length)track.append(create('p','repo-empty','No public project repositories found.'));
      prev.disabled=next.disabled=pause.disabled=!rows.length;
      syncMotion();
    }
    pause.addEventListener('click',()=>{paused=!paused;updatePlay();syncMotion();});
    prev.addEventListener('click',()=>step(-1));
    next.addEventListener('click',()=>step(1));
    viewport.addEventListener('pointerenter',()=>{if(hoverable.matches){hovered=true;syncMotion();}});
    viewport.addEventListener('pointerleave',()=>{hovered=false;syncMotion();});
    viewport.addEventListener('pointerdown',()=>hold(5000),{passive:true});
    viewport.addEventListener('wheel',()=>hold(4000),{passive:true});
    viewport.addEventListener('focusin',()=>{focused=true;syncMotion();});
    viewport.addEventListener('focusout',()=>{setTimeout(()=>{focused=viewport.contains(document.activeElement);syncMotion();},0);});
    viewport.addEventListener('scroll',()=>{
      const current=viewport.scrollLeft;
      if(Math.abs(current-lastWritten)>1.5){lastWritten=current;offset=current;hold(4000);}
    },{passive:true});
    new IntersectionObserver(entries=>{
      inView=entries[0].isIntersecting;
      if(inView&&!document.hidden)track.querySelectorAll('.repo-nearby').forEach(loadLivePreview);
      else track.querySelectorAll('.repo-card[data-preview-url]').forEach(card=>{card._previewObserver?.disconnect();stopLivePreview(card);});
      syncMotion();
    },{threshold:0}).observe(root);
    new ResizeObserver(()=>{duration=loopLength();syncMotion();}).observe(viewport);
    document.addEventListener('visibilitychange',()=>{
      if(!document.hidden&&inView)track.querySelectorAll('.repo-nearby').forEach(loadLivePreview);
      else track.querySelectorAll('.repo-card[data-preview-url]').forEach(card=>{card._previewObserver?.disconnect();stopLivePreview(card);});
      syncMotion();
    });
    document.addEventListener('repo-dialog-change',syncMotion);
    reduced.addEventListener('change',e=>{if(e.matches)paused=true;updatePlay();syncMotion();});
    refresh.addEventListener('click',()=>fetchRepos());
    updatePlay();
    return {render,status,refresh,refreshPreviews:()=>{if(inView&&!document.hidden)track.querySelectorAll('.repo-nearby').forEach(loadLivePreview);}};
  }
  const reels=nodes.map(init);
  let current=normalize(window.MELVYN_REPO_SNAPSHOT?.repos);
  try {
    const saved=JSON.parse(localStorage.getItem(KEY)||'null');
    if(saved&&Array.isArray(saved.repos)&&Date.now()-saved.timestamp<86400000) current=normalize(saved.repos);
  }catch{}
  function display(message){
    for(const reel of reels){
      reel.render(current);
      reel.refreshPreviews();
      reel.status.textContent=current.length+' public '+(current.length===1?'project':'projects')+' · '+message;
    }
  }
  display('checking GitHub…');
  let pending=false,lastAttempt=0;
  async function fetchRepos(){
    if(pending)return;
    pending=true;lastAttempt=Date.now();
    for(const reel of reels)reel.refresh.disabled=true;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    try{
      const raw=[];
      for(let page=1;page<=30;page++){
        const url='https://api.github.com/users/'+OWNER+'/repos?type=owner&sort=created&direction=desc&per_page=100&page='+page;
        const response=await fetch(url,{headers:{Accept:'application/vnd.github+json'},signal:controller.signal,cache:'no-cache'});
        if(!response.ok)throw new Error('GitHub status '+response.status);
        const data=await response.json();
        if(!Array.isArray(data))throw new Error('Invalid repository data');
        raw.push(...data);
        if(data.length<100)break;
        if(page===30)throw new Error('Too many repositories to sync');
      }
      current=normalize(raw);
      try{localStorage.setItem(KEY,JSON.stringify({repos:current,timestamp:Date.now()}));}catch{}
      display('synced just now');
    }catch(e){
      display('saved GitHub list · sync unavailable');
    }finally{
      clearTimeout(timeout);
      pending=false;
      for(const reel of reels)reel.refresh.disabled=false;
    }
  }
  fetchRepos();
  setInterval(()=>{if(!document.hidden)fetchRepos();},90*1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastAttempt>60000)fetchRepos();});
  window.addEventListener('focus',()=>{if(!document.hidden&&Date.now()-lastAttempt>60000)fetchRepos();});
})();
