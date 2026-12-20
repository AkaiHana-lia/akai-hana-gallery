(() => {
  const grid = document.querySelector('#gallery .gallery-grid');
  if (!grid) return;
  const sync = () => {
    const card = grid.querySelector('.art-card[data-cover="true"][data-category="brand-design"]');
    if (!card || card.querySelector('.gallery-brand-signature')) return;
    const signature = document.createElement('cite');
    signature.className = 'gallery-brand-signature';
    const ink = document.createElement('img');
    ink.src = './assets/logo/lia-sanchez-firma-mate.svg';
    ink.alt = 'Lia Sanchez';
    ink.width = 328;
    ink.height = 85;
    signature.append(ink);
    card.append(signature);
    const media = card.querySelector('.art-card__media');
    const body = card.querySelector('.art-card__body');
    body?.addEventListener('click', event => {
      if (event.target.closest('a,button')) return;
      media?.click();
    });
  };
  new MutationObserver(sync).observe(grid, { childList: true });
  sync();
})();
