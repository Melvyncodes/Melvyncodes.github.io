/* Native-scroll, frame-synced motion for the portfolio's project sequence. */
(function () {
  'use strict';
  const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
  const smooth = (x) => { const t = clamp(x); return t * t * (3 - 2 * t); };
  const enter = (top, scroll, vh, start = .99, end = .46) =>
    smooth((vh * start - (top - scroll)) / (vh * (start - end)));
  const overlap = (nextTop, scroll, top, height) =>
    smooth((top + height - (nextTop - scroll)) / Math.max(1, height * .9));
  const canStack = (width, vh, header, heights, count) =>
    width >= 860 && count > 1 && heights.every(h => h + header + 22 + (count - 1) * 8 < vh - 18);

  // Keep the formulas independently testable without a running browser.
  if (typeof module === 'object' && module.exports) {
    module.exports = { clamp, smooth, enter, overlap, canStack };
    return;
  }
  const list = document.querySelector('#projectList');
  const hero = document.querySelector('#heroGallery');
  const header = document.querySelector('.site-header');
  if (!list || !hero || !header) return;

  const query = matchMedia('(prefers-reduced-motion: reduce)');
  const projectElements = Array.from(list.querySelectorAll('.project'));
  const heroCards = Array.from(hero.querySelectorAll('.showcase'));
  const drift = [[-18,12,-2.4],[-8,-8,-1], [8,-12,1.2],[18,12,2.5]];
  const frame = {
    y: window.scrollY, target: window.scrollY, vh: innerHeight, width: innerWidth,
    listTop: 0, heroBottom: 0, heroTop: 0, stackBase: 0, stack: false,
    cards: [], raf: 0, layoutRaf: 0, lastTime: 0, reduce: query.matches,
  };
  const px = x => (Math.round(x * 10) / 10) + 'px';
  const num = x => (Math.round(x * 1000) / 1000).toString();
  function set(el, name, value) {
    if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
  }
  function reset() {
    list.classList.remove('motion-ready','is-stacked');
    hero.classList.remove('motion-hero');
    for (const card of projectElements) {
      ['--stack-index','--card-scale','--card-rise','--copy-drift','--copy-alpha','--image-drift','--image-alpha','--image-slide','--detail-drift'].forEach(p => card.style.removeProperty(p));
    }
    ['--shift'].forEach(p => hero.style.removeProperty(p));
    for (const card of heroCards) ['--fan-x','--fan-y','--fan-rotate'].forEach(p => card.style.removeProperty(p));
  }

  function layout() {
    frame.layoutRaf = 0;
    frame.reduce = query.matches;
    frame.width = innerWidth;
    frame.vh = Math.max(1, innerHeight);
    frame.target = scrollY;
    frame.y = scrollY;
    if (frame.reduce) { reset(); return; }

    // Measure from a regular in-flow layout; sticky cards must not distort
    // the recorded document positions. Only measurements happen on resize,
    // font loading and filtering, not on every scroll frame.
    list.classList.remove('is-stacked');
    const active = projectElements.filter(card => !card.hidden);
    const heights = active.map(card => card.offsetHeight);
    const headerHeight = header.offsetHeight;
    frame.stackBase = headerHeight + 16;
    frame.stack = canStack(frame.width, frame.vh, headerHeight, heights, active.length);
    set(list, '--sticky-base', px(frame.stackBase));
    // Offset each succeeding card just a few pixels, keeping the previous edge visible.
    active.forEach((card, i) => set(card, '--stack-index', String(i)));
    list.classList.toggle('is-stacked', frame.stack);
    list.classList.add('motion-ready');
    hero.classList.add('motion-hero');

    const absoluteListTop = list.getBoundingClientRect().top + scrollY;
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    let top = absoluteListTop;
    frame.cards = active.map((card, i) => {
      const height = card.offsetHeight;
      const copy = card.querySelector('.project-copy');
      const image = card.querySelector('.project-image');
      const result = { el:card, top, height, copyTop:top+(copy?.offsetTop || 0), imageTop:top+(image?.offsetTop || 0), 
        stickyTop: frame.stackBase + i * 8, side: i % 2 ? -1 : 1 };
      top += height + gap;
      return result;
    });
    frame.listTop = absoluteListTop;
    frame.heroTop = hero.getBoundingClientRect().top + scrollY;
    frame.heroBottom = frame.heroTop + hero.offsetHeight;
    update(frame.y);
  }
  function scheduleLayout() {
    if (!frame.layoutRaf) frame.layoutRaf = requestAnimationFrame(layout);
  }

  function update(y) {
    if (frame.reduce) return;
    // Small offsets in the fan create a natural depth effect without
    // modifying the document's scroll position.
    if (frame.width > 700) {
      const phase = smooth(y / Math.max(1, frame.heroBottom * .85));
      set(hero,'--shift',px(-phase * 30));
      heroCards.forEach((el,i) => {
        const [x,dy,rot]=drift[i] || [0,0,0];
        set(el,'--fan-x',px(x*phase));
        set(el,'--fan-y',px(dy*phase));
        set(el,'--fan-rotate',(rot*phase).toFixed(2)+'deg');
      });
    }
    const vh = frame.vh;
    const small = frame.width <= 700;
    frame.cards.forEach((card,i) => {
      const el = card.el;
      // A picture and its caption ease into view independently. The
      // minimum opacity leaves content legible during fast scrolling.
      const cp = enter(card.copyTop, y, vh, .98, .45);
      const ip = enter(card.imageTop, y, vh, 1.02, .42);
      const next = frame.cards[i+1];
      const depth = frame.stack && next ? overlap(next.top, y, card.stickyTop, card.height) : 0;
      const imageDrift = (1-ip)*(small?18:32);
      set(el,'--copy-drift',px((1-cp)*(small?13:24)));
      set(el,'--copy-alpha',num(.78+.22*cp));
      set(el,'--image-drift',px(imageDrift));
      set(el,'--image-alpha',num(.8+.2*ip));
      set(el,'--image-slide',px((1-ip)*(small?0:card.side*14)));
      set(el,'--card-scale',num(1-.047*depth));
      set(el,'--card-rise',px(-6*depth));
      set(el,'--detail-drift',px((1-ip)*19));
    });
  }

  function tick(time) {
    frame.raf = 0;
    if (frame.reduce) return;
    const dt = frame.lastTime ? Math.min(64, time-frame.lastTime) : 16.7;
    frame.lastTime = time;
    // Time-based interpolation is consistent on 60/90/120 Hz displays.
    const blend = 1 - Math.exp(-dt / 78);
    frame.y += (frame.target-frame.y)*blend;
    if (Math.abs(frame.target-frame.y)<.45) frame.y = frame.target;
    update(frame.y);
    if (frame.y !== frame.target) frame.raf = requestAnimationFrame(tick);
    else frame.lastTime = 0;
  }
  function onScroll() {
    if (frame.reduce) return;
    frame.target = scrollY;
    if (!frame.raf) frame.raf = requestAnimationFrame(tick);
  }
  addEventListener('scroll', onScroll, {passive:true});
  addEventListener('resize', scheduleLayout, {passive:true});
  window.addEventListener('portfolio:filter', scheduleLayout);
  const contentQuery = query.addEventListener ? 'addEventListener' : 'addListener';
  if (contentQuery === 'addEventListener') query.addEventListener('change', scheduleLayout);
  else query.addListener(scheduleLayout);
  if (document.fonts?.ready) document.fonts.ready.then(scheduleLayout);
  addEventListener('load', scheduleLayout, {once:true});
  layout();
})();
