(() => {
  const cover = document.querySelector('#cover');
  const reader = document.querySelector('#reader');
  const image = document.querySelector('#page-image');
  const jump = document.querySelector('#jump');
  const prev = document.querySelector('#prev');
  const next = document.querySelector('#next');
  const status = document.querySelector('#status');
  const pageError = document.querySelector('#page-error');
  const descriptions = {
    es: ['Akai mira hacia el templo bajo la luna.', 'Akai encuentra las ruinas inundadas.', 'Akai detiene en el aire los fragmentos de piedra.', 'Un desconocido con un dragón luminoso emerge del portal.', 'Akai desenvaina la espada y Nox mira detrás de ella.', 'Akai y Nox descubren una ciudad antigua bajo el agua.'],
    en: ['Akai looks up at the temple beneath the moon.', 'Akai finds the flooded ruins.', 'Akai holds fragments of stone in the air.', 'A stranger with a glowing dragon emerges from the portal.', 'Akai draws her sword as Nox looks behind her.', 'Akai and Nox discover an ancient city under water.']
  };
  const full = n => './pages/' + n + (n === 6 ? '.jpg' : '.png');
  const loaded = new Map();
  let locale = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
  let previousPage;
  const pageFromHash = () => /^#pagina-([1-6])$/.exec(location.hash)?.[1] | 0;
  function go(page) {
    const hash = page >= 1 && page <= 6 ? '#pagina-' + page : '#portada';
    if (location.hash !== hash) location.hash = hash;
  }
  function render() {
    const p = pageFromHash();
    const en = locale === 'en';
    const pageLabel = en ? 'Page' : 'Página';
    document.documentElement.lang = locale;
    document.querySelectorAll('[data-es][data-en]').forEach(el => {el.textContent = el.dataset[locale]});
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === locale)));
    document.querySelectorAll('[data-gallery]').forEach(a => {
      const base = document.body.dataset.live === 'true' ? '../' : 'https://akai-hana-gallery.pages.dev/';
      a.href = base + '?lang=' + locale + '#' + a.dataset.gallery;
    });
    document.querySelector('#manga-link').href = './?lang=' + locale;
    cover.hidden = Boolean(p);
    reader.hidden = !p;
    if (p) {
      if (p !== previousPage) {
        pageError.hidden = true;
        image.width = p === 6 ? 864 : 941;
        image.height = [0,1672,1672,1671,1672,1671,1536][p];
        image.src = full(p);
      }
      image.alt = pageLabel + ' ' + p + ': ' + descriptions[locale][p-1];
      document.querySelector('#counter').textContent = p + ' / 6';
      status.textContent = pageLabel + ' ' + p + (en ? ' of 6' : ' de 6');
      jump.replaceChildren(...Array.from({ length: 6 }, (_, index) => {
        const option = document.createElement('option');
        option.value = index + 1;
        option.textContent = pageLabel + ' ' + (index + 1);
        return option;
      }));
      jump.value = p;
      prev.disabled = p === 1;
      next.textContent = p === 6 ? (en ? 'Finish' : 'Terminar') : (en ? 'Next →' : 'Siguiente →');
      if (p < 6 && !loaded.has(p+1)) {
        const preload = new Image();
        preload.src = full(p+1);
        loaded.set(p+1, preload);
      }
    }
    if (p !== previousPage) {
      if (previousPage !== undefined || p) window.scrollTo(0,0);
      if (p && previousPage !== undefined) document.querySelector('#reader-title').focus({preventScroll:true});
      previousPage = p;
    }
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    locale = b.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set('lang',locale);
    history.replaceState(null,'',url);
    render();
  }));
  image.addEventListener('error', () => {pageError.hidden = false});
  image.addEventListener('load', () => {pageError.hidden = true});
  jump.addEventListener('change', () => go(Number(jump.value)));
  prev.addEventListener('click', () => go(pageFromHash()-1));
  next.addEventListener('click', () => go(pageFromHash()+1));
  window.addEventListener('hashchange', render);
  document.addEventListener('keydown', e => {
    const p = pageFromHash();
    if (!p || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('select,input,textarea')) return;
    if (e.key === 'ArrowLeft' && p > 1) {e.preventDefault(); go(p-1)}
    if (e.key === 'ArrowRight' && p < 6) {e.preventDefault(); go(p+1)}
  });
  render();
})();
