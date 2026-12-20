
(() => {
  const section=document.querySelector('#stories');
  if(!section)return;
  const small=matchMedia('(max-width:700px)');
  const sync=()=>{
    const library=section.querySelector('.stories-library');
    if(!library||library.classList.contains('stories-shelf'))return;
    const collection=library.querySelector('.stories-library__section--collection');
    if(!collection)return;
    const title=collection.querySelector('.stories-library__title');
    const cards=[...collection.querySelectorAll('.story-card')];
    if(!title||!cards.length)return;
    library.classList.add('stories-shelf');
    library.querySelector('.stories-editorial')?.remove();
    const es=document.documentElement.lang==='es';
    const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
    const names=cards.map(c=>norm(c.getAttribute('aria-label')+' '+c.textContent));
    const toolbar=document.createElement('header');
    toolbar.className='stories-shelf-toolbar';
    title.textContent=es?'Archivo de leyendas':'Legend archive';
    const controls=document.createElement('div');controls.className='stories-shelf-controls';
    const q=document.createElement('input');q.type='search';q.placeholder=es?'Buscar leyenda':'Search legends';
    q.setAttribute('aria-label',es?'Buscar por nombre o número':'Search by name or number');
    const prev=document.createElement('button');prev.type='button';prev.textContent='‹';
    prev.setAttribute('aria-label',es?'Portadas anteriores':'Previous covers');
    const next=document.createElement('button');next.type='button';next.textContent='›';
    next.setAttribute('aria-label',es?'Siguientes portadas':'Next covers');
    const status=document.createElement('span');status.className='stories-shelf-count';status.setAttribute('role','status');
    title.before(toolbar);controls.append(q,prev,status,next);toolbar.append(title,controls);
    const menu=document.createElement('div');menu.className='stories-archive-menu';
    const book=document.createElement('div');book.className='stories-archive-index';
    book.setAttribute('role','group');book.setAttribute('aria-label',es?'Índice de leyendas':'Legend index');
    const thumbObserver='IntersectionObserver' in window ? new IntersectionObserver(records=>records.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      target.src=target.dataset.src;
      thumbObserver.unobserve(target);
    }),{root:book,rootMargin:'12px'}) : null;
    const entries=cards.map((card,i)=>{
      const b=document.createElement('button');b.type='button';
      const n=document.createElement('span');n.className='stories-archive-number';n.textContent=String(i+1).padStart(2,'0');
      const name=document.createElement('span');name.textContent=card.querySelector('.story-card__title')?.textContent || card.getAttribute('aria-label');
      const arrow=document.createElement('span');arrow.textContent='›';arrow.setAttribute('aria-hidden','true');
      const img=document.createElement('img');img.className='stories-archive-thumb';img.alt='';img.decoding='async';
      const source=card.querySelector('img[data-story-deferred-src]')?.dataset.storyDeferredSrc;
      if(source){
        img.dataset.src=new URL(source,document.baseURI).href;
        if(thumbObserver)thumbObserver.observe(img);else{img.loading='lazy';img.src=img.dataset.src;}
      }
      b.append(img,n,name,arrow);b.onclick=()=>card.click();book.append(b);return b;
    });
    const pages=document.createElement('div');pages.className='stories-archive-pages';pages.append(prev,status,next);
    menu.append(q,book);toolbar.append(menu,pages);controls.remove();
    let page=0,size=small.matches?3:6;
    const render=()=>{
      const k=norm(q.value.trim());
      const matches=cards.filter((_,i)=>names[i].includes(k));
      entries.forEach((entry,i)=>entry.hidden=!names[i].includes(k));
      const last=Math.max(0,Math.ceil(matches.length/size)-1);
      page=Math.min(last,Math.max(0,page));
      const shown=new Set(matches.slice(page*size,(page+1)*size));
      cards.forEach(card=>{
        card.hidden=!shown.has(card);
        if(!card.hidden){
          const img=card.querySelector('img[data-story-deferred-src]');
          if(img&&!img.getAttribute('src'))img.src=new URL(img.dataset.storyDeferredSrc,document.baseURI).href;
        }
      });
      const value=matches.length?(page*size+1)+'–'+Math.min((page+1)*size,matches.length)+' / '+matches.length:(es?'Sin resultados':'No results');
      if(status.textContent!==value)status.textContent=value;
      prev.disabled=page<=0;next.disabled=page>=last;
    };
    q.addEventListener('input',()=>{page=0;render()});
    prev.onclick=()=>{page--;render()};
    next.onclick=()=>{page++;render()};
    small.addEventListener('change',()=>{if(!library.isConnected)return;size=small.matches?3:6;page=0;render()});
    render();
  };
  new MutationObserver(sync).observe(section,{subtree:true,childList:true});
  sync();
})();



(() => {
  const host = document.querySelector('#stories [data-story-detail]');
  if (!host) return;
  const sync = () => {
    const detail = host.querySelector('.story-detail');
    if (!detail || detail.dataset.ficha) return;
    detail.dataset.ficha = 'true';
    const copy = detail.querySelector('.story-detail__hero-copy');
    const body = detail.querySelector('.story-detail__body');
    if (!copy || !body) return;
    const es = document.documentElement.lang === 'es';
    const heroArt = detail.querySelector('.story-detail__hero-image');
    if (heroArt?.getAttribute('src'))
      heroArt.parentElement.style.setProperty('--story-scene','url("'+new URL(heroArt.getAttribute('src'),document.baseURI).href+'")');
    const artwork = body.querySelector('.story-gallery');
    const panes = [];
    const tabs = document.createElement('div');
    tabs.className = 'story-quick-tabs';
    tabs.setAttribute('role','tablist');
    tabs.setAttribute('aria-label',es?'Contenido de la historia':'Story content');
    const prose = document.createElement('div');
    [...body.children].filter(n => n !== artwork).forEach(n => prose.append(n));
    const add = (pane, text, suffix) => {
      pane.id = 'story-ficha-' + suffix;
      pane.setAttribute('role','tabpanel');
      pane.tabIndex = 0;
      const button = document.createElement('button');
      button.type = 'button';
      button.id = pane.id + '-tab';
      button.textContent = text;
      button.setAttribute('role','tab');
      button.setAttribute('aria-controls',pane.id);
      pane.setAttribute('aria-labelledby',button.id);
      tabs.append(button);
      body.append(pane);
      panes.push({pane,button});
      button.addEventListener('click',() => {
        select(panes.findIndex(x => x.button === button));
        if (pane.getBoundingClientRect().top > innerHeight*.82) pane.scrollIntoView({block:'start'});
      });
    };
    const select = n => panes.forEach(({pane,button},i)=>{
      pane.hidden = i !== n;
      button.tabIndex = i === n ? 0 : -1;
      button.setAttribute('aria-selected',String(i===n));
    });
    add(prose,es?'Leer la leyenda':'Read the legend','legend');
    if (artwork) {
      const images = [...artwork.querySelectorAll('img')];
      const isTattoo = img => /tatuaje|tattoo/i.test(img.alt+' '+img.getAttribute('src'));
      const hasTattoo = images.some(isTattoo);
      images.forEach(img => {
        const a = document.createElement('a');
        a.href = new URL(img.getAttribute('src'),document.baseURI).href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label',(es?'Abrir imagen completa: ':'Open full image: ')+img.alt);
        img.replaceWith(a);
        a.append(img);
      });
      const leadTattoo = images.find(isTattoo)?.closest('figure');
      if(leadTattoo) {
        leadTattoo.classList.add('story-gallery__tattoo-first');
        leadTattoo.parentElement.prepend(leadTattoo);
        const caption = document.createElement('figcaption');
        caption.textContent = es ? 'Abrir a tamaño completo ↗' : 'Open full size ↗';
        leadTattoo.append(caption);
      }
      add(artwork,hasTattoo?(es?'Ver el tatuaje':'View the tattoo'):(es?'Ver las ilustraciones':'View the artwork'),'art');
    }
    tabs.addEventListener('keydown',e => {
      const i=panes.findIndex(x => x.button===e.target);
      if(i<0) return;
      let n;
      if(e.key==='ArrowRight')n=(i+1)%panes.length;
      else if(e.key==='ArrowLeft')n=(i+panes.length-1)%panes.length;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=panes.length-1;
      else return;
      e.preventDefault();select(n);panes[n].button.focus();
    });
    copy.append(tabs);
    select(0);
  };
  new MutationObserver(sync).observe(host,{childList:true});
  sync();
})();

