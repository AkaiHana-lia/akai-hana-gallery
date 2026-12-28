(function(){
const strings={
es:{title:'Revista de ilustraciones',collection:'Colección visual',count:'obras',index:'Índice',previous:'Anterior',next:'Siguiente',cover:'Portada',open:'Abrir revista',chapter:'Arte digital · Colección 01',close:'Cerrar',all:'Todas las obras',zoom:'Ampliar',page:'Página',pages:'Páginas',end:'Fin de la colección'},
en:{title:'Illustration magazine',collection:'Visual collection',count:'artworks',index:'Contents',previous:'Previous',next:'Next',cover:'Cover',open:'Open magazine',chapter:'Digital art · Collection 01',close:'Close',all:'All artworks',zoom:'Enlarge',page:'Page',pages:'Pages',end:'End of collection'}
};
const order=['WP-004','WP-002','WP-003','IL-001','IL-005','IL-008','IL-010','IL-009','IL-007','IL-006','IL-002','AN-002','AN-003','IL-003','IL-004','AN-005','AN-006'];
const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!==undefined)a.textContent=text;return a;};
const btn=(text,action,cls='mag-button')=>{const a=el('button',cls,text);a.type='button';a.addEventListener('click',action);return a;};
let instance=null;
window.AKAIHANA_MAGAZINE = function renderMagazine(root,items,language){
 if(!root)return;
 const lang=language==='en'?'en':'es',t=strings[lang];
 const cover=items.find(a=>a.id==='WP-004')||items[0];
 const list=items.filter(a=>a.id!==cover.id).sort((a,b)=>{let x=order.indexOf(a.id),y=order.indexOf(b.id);return (x<0?999:x)-(y<0?999:y)});
 const key=list.map(a=>a.id).join('|');
 if(instance?.root===root&&instance.lang===lang&&instance.key===key)return;
 let current=instance?.root===root?instance.current:-1;
 if(current>=list.length)current=-1;
 root.replaceChildren();
 const media=matchMedia('(min-width:740px)');
 let swipe=null;
 const top=el('div','mag-top'), heading=el('div');
 heading.append(el('p','mag-kicker','AKAIHANA STUDIO'),el('h2','',t.title),el('p','mag-meta',list.length+' '+t.count+' · '+t.collection));
 const book=el('div','mag-book'), control=el('div','mag-controls'), currentText=el('span','mag-current');
 currentText.setAttribute('aria-live','polite'); 
 const progress=el('div','mag-progress'), bar=el('span');progress.append(bar);
 const indexDialog=el('dialog','mag-modal'), zoomDialog=el('dialog','mag-modal mag-zoom');
 const indexTop=el('div','mag-modal-top'), zoomTop=el('div','mag-modal-top'), zoomTitle=el('h3'), zoomImg=el('img');
 indexDialog.setAttribute('aria-label',t.index);zoomDialog.setAttribute('aria-label',t.zoom);
 indexTop.append(el('h3','',t.all),btn(t.close,()=>indexDialog.close()));
 zoomTop.append(zoomTitle,btn(t.close,()=>zoomDialog.close()));
 const closeOutside=d=>d.addEventListener('click',e=>{if(e.target===d)d.close()});
 closeOutside(indexDialog);closeOutside(zoomDialog);
 const indexList=el('div','mag-index-list');
 indexList.append(btn(t.cover,()=>{indexDialog.close();go(-1)}));
 for(let n=0;n<list.length;n++){const item=list[n],b=btn('',()=>{indexDialog.close();go(n,true)}); b.append(el('span','',String(n+1).padStart(2,'0')),el('div','',item.title));indexList.append(b)}
 indexDialog.append(indexTop,indexList);zoomDialog.append(zoomTop,zoomImg);
 top.append(heading,btn(t.index,()=>indexDialog.showModal()));
 const prev=btn(t.previous,()=>move(-1)),next=btn(t.next,()=>move(1));
 control.append(prev,currentText,next);root.append(top,book,control,progress,indexDialog,zoomDialog);
 function go(n,exact=false){current=Math.max(-1,Math.min(list.length-1,n));if(current>=0&&media.matches&&!exact)current-=current%2;instance.current=current;paint(true)}
 function move(delta){if(current===-1){if(delta>0)go(0);return}const span=media.matches?2:1,base=media.matches?current-current%2:current,target=base+delta*span;if(target<0)go(-1);else if(target<list.length)go(target)}
 function page(i){const item=list[i],p=el('article','mag-page'),header=el('div','mag-page-top');header.append(el('span','','AKAIHANA STUDIO'),el('span','',String(i+1).padStart(2,'0')));
 const img=el('img');img.src=item.image.src;img.alt=item.image.alt||item.title;img.decoding='async';img.width=item.image.width;img.height=item.image.height;
 const imgb=btn('',()=>{zoomTitle.textContent=item.title;zoomImg.src=item.image.src;zoomImg.alt=img.alt;zoomDialog.showModal()},'mag-img');imgb.setAttribute('aria-label',t.zoom+': '+item.title);imgb.append(img);
 const cap=el('div','mag-caption');cap.append(el('h3','',item.title),el('small','','© AKAIHANA'));p.append(header,imgb,cap);return p}
 function paint(animate=false){book.replaceChildren();book.className='mag-book';if(current<0){book.classList.add('mag-cover');const fig=el('figure','mag-cover-visual'),img=el('img','mag-cover-image');img.src=cover.image.src;img.alt=cover.image.alt;img.width=cover.image.width;img.height=cover.image.height;fig.append(img);
 const copy=el('div','mag-cover-copy'),logo=el('img');logo.src='./assets/logo/akai-hana-logo.svg';logo.alt='AKAIHANA STUDIO';copy.append(logo,el('div','mag-kicker',t.chapter),el('h3','',lang==='es'?'Ilustraciones':'Illustrations'),el('p','',list.length+' '+t.count+' · Anime / Art / Wallpapers'),btn(t.open,()=>go(0)));book.append(fig,copy);
 currentText.textContent=t.cover;prev.disabled=true;next.disabled=false;bar.style.width='0%';
 }else{const first=media.matches?current-current%2:current,last=Math.min(list.length-1,first+(media.matches?1:0));for(let i=first;i<=last;i++)book.append(page(i));if(first===last)book.classList.add('mag-single');currentText.textContent=(first===last?t.page+' '+(first+1):t.pages+' '+(first+1)+'–'+(last+1))+' / '+list.length;prev.disabled=false;next.disabled=last===list.length-1;bar.style.width=((last+1)/list.length*100)+'%';
 // Prefetch only the next couple of illustrations.
 list.slice(last+1,last+3).forEach(item=>{const pre=new Image();pre.src=item.image.src});
 }if(animate)book.classList.add('mag-enter')}
 instance={root,lang,key,current,media,paint};
 media.addEventListener('change',()=>{if(instance?.paint===paint)paint()});
 book.addEventListener('touchstart',e=>{swipe={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});
 book.addEventListener('touchend',e=>{if(!swipe)return;const dx=e.changedTouches[0].clientX-swipe.x,dy=e.changedTouches[0].clientY-swipe.y;swipe=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1)},{passive:true});
 root.onkeydown=e=>{if(indexDialog.open||zoomDialog.open)return;if(e.key==='ArrowRight'){e.preventDefault();move(1)}else if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}};
 paint();
};
})();
