(() => {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;

  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const label = button.querySelector('[data-theme-label]');
  const themeColors = document.querySelectorAll('[data-theme-color]');
  const activeTheme = () => root.dataset.theme || (system.matches ? 'dark' : 'light');

  function refresh() {
    const dark = activeTheme() === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    button.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    label.textContent = dark ? 'Dark' : 'Light';
    for (const meta of themeColors) {
      const theme = meta.dataset.themeColor;
      meta.media = root.dataset.theme ? (activeTheme() === theme ? 'all' : 'not all') : `(prefers-color-scheme: ${theme})`;
    }
  }

  button.addEventListener('click', () => {
    const next = activeTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('portfolio-theme', next); } catch {}
    refresh();
  });

  system.addEventListener('change', refresh);
  window.addEventListener('storage', (event) => {
    if (event.key !== 'portfolio-theme') return;
    if (event.newValue === 'dark' || event.newValue === 'light') root.dataset.theme = event.newValue;
    else delete root.dataset.theme;
    refresh();
  });

  refresh();
  button.hidden = false;
})();
