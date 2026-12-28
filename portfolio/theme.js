(() => {
  const button = document.querySelector('#themeToggle');
  const root = document.documentElement;
  function show(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
    button.title = dark ? 'Use light theme' : 'Use dark theme';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#191b1b':'#fafaf6');
  }
  show(root.dataset.theme === 'dark');
  button.addEventListener('click', () => {
    show(root.dataset.theme !== 'dark');
    try { localStorage.setItem('am-theme', root.dataset.theme); } catch {}
  });
  window.addEventListener('storage', e => { if (e.key === 'am-theme') show(e.newValue === 'dark'); });
})();
