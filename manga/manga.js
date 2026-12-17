(() => {
  const B = (es,en) => ({es,en});
  const say = (who,es,en) => ({who,es,en});
  const panel = (y,end,alt,before=[],after=[]) => ({y,end,alt,before,after});
  // Coordinates describe the original unaltered page art; the reader presents each
  // panel at native aspect ratio with accessible, independently translated text.
  const pages = [
    {title:B('La llamada de la montaña','The Call of the Mountain'),panels:[
      panel(0,336,B('Montaña, santuario y bosque de arces bajo la luna.','A mountain shrine and maple forest beneath the moon.'),[B('Aquella noche, la montaña volvió a llamarla. Desde niña, Akai había escuchado aquella voz en sueños, pero nunca había conseguido comprender sus palabras.','That night, the mountain called to her once more. Ever since childhood, Akai had heard that voice in her dreams, yet she had never understood its words.')]),
      panel(347,1058,B('Akai mira hacia el santuario desde los escalones.','Akai looks up at the shrine from the stairs.'),[B('Esta vez, el susurro no nacía de su memoria. Venía de algún lugar más allá de los árboles.','This time, the whisper did not come from her memories. It came from somewhere beyond the trees.')]),
      panel(1068,1536,B('Akai vuelve el rostro al oír la llamada.','Akai turns her face towards the call.'),[],[say('akai','¿Por qué ahora?','Why now?')])
    ]},
    {title:B('El umbral del silencio','The Threshold of Silence'),panels:[
      panel(0,397,B('Los pasos de Akai por los últimos peldaños.','Akai’s steps climb the final stairs.'),[B('Akai ascendió los últimos peldaños. Cuanto más se acercaba al santuario, más profundo era el silencio. Ni siquiera el viento parecía atreverse a cruzar sus puertas.','Akai climbed the final steps. The closer she drew to the shrine, the deeper the silence became. Not even the wind seemed to dare cross its doors.')]),
      panel(407,944,B('Akai hace una reverencia ante la entrada del santuario.','Akai bows at the entrance to the shrine.'),[B('Hizo una reverencia antes de entrar. Tras el umbral, la esperaba algo que jamás habría imaginado.','She bowed before entering. Beyond the threshold, something she could never have imagined awaited her.')]),
      panel(953,1536,B('El interior del santuario está inundado y en ruinas.','The interior of the shrine is flooded and in ruins.'),[],[say('akai','¿Qué ha ocurrido aquí?','What happened here?')])
    ]},
    {title:B('El primer sello','The First Seal'),panels:[
      panel(0,325,B('Ondas misteriosas vibran en el agua.','Mysterious ripples tremble across the water.'),[B('Bajo la superficie del agua, algo comenzó a vibrar. Las columnas temblaron y varios fragmentos de piedra se desprendieron del techo.','Something began to tremble beneath the water. The pillars shook, and fragments of stone broke loose from the ceiling.')]),
      panel(333,693,B('Akai reacciona al desprendimiento de las piedras.','Akai reacts to the falling stones.'),[B('Akai levantó instintivamente la mano. Antes de que las piedras alcanzaran el suelo, quedaron suspendidas en el aire.','Akai instinctively raised her hand. Before the stones could reach the floor, they stopped in mid-air.')]),
      panel(701,1536,B('Las piedras flotan mientras las peonías de Akai brillan en carmesí.','Stones float as Akai’s peony tattoos shine crimson.'),[],[B('Una extraña luz carmesí recorrió las peonías de su brazo.','A strange crimson light travelled through the peonies on her arm.'),say('akai','¿He sido yo?','Did I do that?')])
    ]},
    {title:B('El desconocido','The Stranger'),panels:[
      panel(0,323,B('Las piedras caen y una luz dorada atraviesa el agua.','The stones fall as golden light pierces the water.'),[B('Las piedras cayeron de golpe. Una luz dorada atravesó las aguas del santuario, dibujando un círculo imposible entre las ruinas.','The stones fell all at once. A golden light pierced the waters of the shrine, tracing an impossible circle among the ruins.')]),
      panel(330,739,B('Akai ve una silueta en el portal dorado.','Akai sees a silhouette in the golden portal.'),[]),
      panel(746,1536,B('Nox emerge con su dragón mágico sellado en el pecho.','Nox emerges with the magical dragon sealed across his chest.'),[B('De aquella abertura emergió un hombre de ojos dorados. Sobre su pecho, la figura de un dragón parecía respirar.','A golden-eyed man emerged from the opening. Across his chest, the image of a dragon seemed to breathe.')],[B('Sus miradas se encontraron. Por un instante, ambos sintieron algo inexplicablemente familiar.','Their eyes met. For a moment, they both felt something inexplicably familiar.'),say('stranger','No deberías estar aquí.','You shouldn’t be here.')])
    ]},
    {title:B('Una alianza inesperada','An Unexpected Alliance'),panels:[
      panel(0,388,B('Akai desenvaina parcialmente su katana, desconfiada.','Akai partially draws her katana, wary.'),[],[say('akai','¿Y tú sí? ¿Quién eres?','And who might you be? Who are you?')]),
      panel(395,754,B('Nox extiende su mano en señal de paz.','Nox extends a hand in a gesture of peace.'),[],[say('nox','Me llaman Nox. Baja la espada. No soy tu enemigo.','They call me Nox. Lower your sword. I’m not your enemy.')]),
      panel(760,1109,B('Akai y Nox se miran con atención.','Akai and Nox regard one another intently.'),[],[say('akai','Entonces, ¿por qué me has traído hasta aquí?','Then why did you bring me here?'),say('nox','Yo no te he llamado.','I wasn’t the one who called you.')]),
      panel(1116,1536,B('Ambos advierten nuevas ondas en el agua.','Both notice new ripples in the water.'),[],[B('La mirada de Nox se desvió hacia algo situado detrás de ella. El agua comenzó a estremecerse nuevamente.','Nox’s gaze shifted towards something behind her. The water began to tremble once more.')])
    ]},
    {title:B('La ciudad olvidada','The Forgotten City'),panels:[
      panel(0,308,B('Las aguas se aclaran y revelan una ciudad bajo la superficie.','The water clears to reveal a city beneath the surface.'),[B('Las ondas se expandieron entre las columnas. La oscuridad del agua desapareció, dejando al descubierto un mundo oculto bajo sus pies.','The ripples spread between the pillars. The darkness of the water faded, revealing a hidden world beneath their feet.')]),
      panel(314,717,B('Akai y Nox miran sorprendidos hacia las profundidades.','Akai and Nox stare into the depths in astonishment.'),[],[say('akai','Conozco este lugar…','I know this place…'),say('nox','¿Cómo es posible?','How is that possible?')]),
      panel(723,1536,B('Una civilización sumergida de templos, puentes y luces doradas.','A submerged civilisation of temples, bridges and golden lights.'),[B('Torres, templos y puentes de una civilización perdida descansaban en las profundidades. Miles de luces doradas comenzaron a encenderse.','Towers, temples and bridges of a lost civilisation lay in the depths. Thousands of golden lights began to awaken.')],[say('akai','Lo he visto en mis sueños.','I’ve seen it in my dreams.')])
    ]},
    {title:B('Lo que duerme bajo el agua','What Sleeps Beneath the Water'),panels:[
      panel(0,460,B('Las puertas del templo sumergido, adornadas con peonías y un dragón, se abren.','The gates of the submerged temple, adorned with peonies and a dragon, begin to open.'),[B('En las profundidades de la ciudad, las puertas de un antiguo templo comenzaron a abrirse.','Deep within the city, the gates of an ancient temple began to open.')]),
      panel(467,1023,B('Los sellos de Akai y Nox resplandecen a la vez.','Akai’s and Nox’s seals glow at the same moment.'),[],[B('El sello carmesí de Akai y el dragón de Nox resplandecieron al mismo tiempo. Entonces, una voz rompió el silencio.','Akai’s crimson seal and Nox’s dragon shone at the same moment. Then, a voice broke the silence.')]),
      panel(1028,1536,B('Akai y Nox miran sorprendidos hacia las puertas iluminadas.','Akai and Nox look in surprise towards the illuminated gates.'),[],[say('voice','Akai…','Akai…'),say('akai','¿Has oído eso?','Did you hear that?'),say('nox','Sí.','Yes.'),B('No era un sueño. Algo, en las profundidades, conocía su nombre.','It was no dream. Something in the depths knew her name.')])
    ]}
  ];
  const cover = document.querySelector('#cover');
  const reader = document.querySelector('#reader');
  const sheet = document.querySelector('#sheet');
  const jump = document.querySelector('#jump');
  const prev = document.querySelector('#prev');
  const next = document.querySelector('#next');
  const status = document.querySelector('#status');
  const pageError = document.querySelector('#page-error');
  const loaded = new Map();
  const labels={akai:B('Akai','Akai'),nox:B('Nox','Nox'),stranger:B('Desconocido','Stranger'),voice:B('Voz desconocida','Unknown voice')};
  let locale = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
  let previousPage;
  const full = n => './chapter1/' + n + '.webp';
  const pageFromHash = () => {
    const m=/^#pagina-(\d+)$/.exec(location.hash);
    const n=m?Number(m[1]):0;return Number.isInteger(n)&&n>=1&&n<=pages.length?n:0;
  };
  function localized(node,item){node.dataset.es=item.es;node.dataset.en=item.en;node.textContent=item[locale];return node}
  function renderText(container,items){
    let narr=null,speech=null;
    for(const item of items){
      if(item.who){
        narr=null;
        if(!speech){speech=document.createElement('div');speech.className='speech-group';container.append(speech)}
        const bubble=document.createElement('div');
        bubble.className='speech '+(item.who==='stranger'?'nox':item.who);
        const label=document.createElement('span');label.className='speaker';localized(label,labels[item.who]);
        const text=document.createElement('p');localized(text,item);bubble.append(label,text);speech.append(bubble);
      }else{
        speech=null;
        if(!narr){narr=document.createElement('div');narr.className='narration';container.append(narr)}
        const text=document.createElement('p');localized(text,item);narr.append(text);
      }
    }
  }
  function buildPage(p){
    pageError.hidden=true;
    const frag=document.createDocumentFragment();
    const item=pages[p-1];
    // All images for a page share one lossless original; CSS presents individual
    // regions without resizing, recompressing, or altering any of the source pixels.
    for(const data of item.panels){
      const section=document.createElement('section');section.className='page-panel';
      renderText(section,data.before);
      const art=document.createElement('div');art.className='panel-art';
      const height=data.end-data.y;
      art.style.aspectRatio='1024 / '+height;
      const image=document.createElement('img');image.width=1024;image.height=1536;
      image.src=full(p);image.style.top=(-data.y/height*100)+'%';
      image.dataset.altEs=data.alt.es;image.dataset.altEn=data.alt.en;image.alt=data.alt[locale];
      image.addEventListener('error',()=>{if(pageFromHash()===p)pageError.hidden=false});
      art.append(image);section.append(art);
      renderText(section,data.after);frag.append(section);
    }
    if(p===pages.length){
      const ending=document.createElement('div');ending.className='chapter-end';
      const title=document.createElement('div');localized(title,B('✦  FIN DEL CAPÍTULO 1  ✦','✦  END OF CHAPTER 1  ✦'));
      const sub=document.createElement('small');localized(sub,B('Continuará…','To be continued…'));
      ending.append(title,sub);frag.append(ending);
    }
    sheet.replaceChildren(frag);
    if(p<pages.length&&!loaded.has(p+1)){const preload=new Image();preload.src=full(p+1);loaded.set(p+1,preload)}
  }
  function go(p){const hash=p>=1&&p<=pages.length?'#pagina-'+p:'#portada';if(location.hash!==hash)location.hash=hash}
  function render(){
    const p=pageFromHash(),en=locale==='en',pageLabel=en?'Page':'Página';
    cover.hidden=Boolean(p);reader.hidden=!p;
    if(p && p!==previousPage) buildPage(p);
    document.documentElement.lang=locale;
    document.querySelectorAll('[data-es][data-en]').forEach(el=>{el.textContent=el.dataset[locale]});
    document.querySelectorAll('[data-alt-es][data-alt-en]').forEach(el=>{el.alt=locale==='en'?el.dataset.altEn:el.dataset.altEs});
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===locale)));
    document.querySelectorAll('[data-gallery]').forEach(a=>{const base=document.body.dataset.live==='true'?'../':'https://akai-hana-gallery.pages.dev/';a.href=base+'?lang='+locale+'#'+a.dataset.gallery});
    document.querySelector('#manga-link').href='./?lang='+locale;
    if(p){
      document.querySelector('#counter').textContent=p+' / '+pages.length;
      document.querySelector('#progress').style.width=(p/pages.length*100)+'%';
      status.textContent=pageLabel+' '+p+(en?' of ':' de ')+pages.length+' · '+pages[p-1].title[locale];
      sheet.setAttribute('aria-label',pages[p-1].title[locale]);
      jump.replaceChildren(...pages.map((_,i)=>{const option=document.createElement('option');option.value=i+1;option.textContent=pageLabel+' '+(i+1);return option}));
      jump.value=p;prev.disabled=p===1;
      next.textContent=p===pages.length?(en?'Cover →':'Portada →'):(en?'Next →':'Siguiente →');
    }
    if(p!==previousPage){if(previousPage!==undefined||p)window.scrollTo(0,0);if(p&&previousPage!==undefined)document.querySelector('#reader-title').focus({preventScroll:true});previousPage=p}
  }
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{locale=b.dataset.lang;const url=new URL(location.href);url.searchParams.set('lang',locale);history.replaceState(null,'',url);render()}));
  jump.addEventListener('change',()=>go(Number(jump.value)));
  prev.addEventListener('click',()=>go(pageFromHash()-1));next.addEventListener('click',()=>go(pageFromHash()+1));
  window.addEventListener('hashchange',render);
  document.addEventListener('keydown',e=>{const p=pageFromHash();if(!p||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('select,input,textarea,button'))return;if(e.key==='ArrowLeft'&&p>1){e.preventDefault();go(p-1)}if(e.key==='ArrowRight'&&p<pages.length){e.preventDefault();go(p+1)}});
  render();
})();
