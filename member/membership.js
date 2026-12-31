/* Deck Shoppe membership page: section navigation. Stores and sends nothing. */
/* The storefront follows the seasons: winter Dec-Feb, spring Mar-May, summer Jun-Aug, autumn Sep-Nov. */
(function(){
  var m=(new Date()).getMonth(),q=/[?&]season=(winter|spring|summer|autumn)/.exec(location.search);
  var s=q?q[1]:(m<2||m===11?'winter':m<5?'spring':m<8?'summer':'autumn');
  var h=document.querySelector('.pub-showcase__header');
  if(h)h.style.setProperty('--ds-hero','url("https://cdn.jsdelivr.net/gh/tweakyourgeek/affirmation-vault-data@7329a5f/heroes/storefront-'+s+'.webp")');
})();
/* The Drops: one Teachery section per month. Fold them into one shelf grid, newest first, grouped by year. A new month or year joins on its own. */
(function(){
  var page=document.querySelector('.pub-showcase');if(!page)return;
  var drops=[].filter.call(page.querySelectorAll('.pub-showcase__section'),function(s){var h=s.querySelector('.pub-showcase__section-title');return h&&/^the drops\s*[:\u2013\u2014-]/i.test(h.textContent.trim())});
  if(drops.length<2)return;
  var first=drops[0],title=first.querySelector('.pub-showcase__section-title'),desc=null;
  drops.forEach(function(s){if(!desc)desc=s.querySelector('.pub-showcase__section-description')});
  var years=[],byYear={};
  drops.slice().reverse().forEach(function(s){
    var t=s.querySelector('.pub-showcase__section-title').textContent.replace(/^[^:\u2013\u2014-]*[:\u2013\u2014-]\s*/,'').trim();
    var y=(/(\d{4})/.exec(t)||[])[1]||'More';
    var tile=document.createElement('div');tile.className='ds-drop';
    var lk=s.querySelector('.pub-showcase__locked');
    if(lk||s.querySelector('.pub-showcase__locked-badge'))tile.classList.add('ds-drop--locked');
    var chip=document.createElement('p');chip.className='ds-drop__month';chip.textContent=t;tile.appendChild(chip);
    [].forEach.call(s.querySelectorAll('.pub-showcase__card'),function(c){tile.appendChild(c)});
    if(lk)tile.appendChild(lk);
    if(!byYear[y]){byYear[y]=[];years.push(y)}
    byYear[y].push(tile);
  });
  [].forEach.call(first.querySelectorAll('.pub-showcase__items'),function(x){x.remove()});
  title.textContent='The Drops';first.id='the-drops';
  var wrap=document.createElement('div');wrap.className='ds-drops';
  years.forEach(function(y,i){
    var grid=document.createElement('div');grid.className='ds-drops__grid';
    byYear[y].forEach(function(t){grid.appendChild(t)});
    var shelf=document.createElement('div');shelf.className='ds-drops__shelf';shelf.appendChild(grid);
    var rail=document.createElement('div');rail.className='ds-drops__rail';shelf.appendChild(rail);
    if(years.length===1){wrap.appendChild(shelf);return}
    var d=document.createElement('details');d.className='ds-year';if(i===0)d.open=true;
    var n=byYear[y].length,sm=document.createElement('summary');
    sm.innerHTML='<span class="ds-year__n"></span><span class="ds-year__c"></span>';
    sm.firstChild.textContent=y;sm.lastChild.textContent=n+(n===1?' drop':' drops');
    d.appendChild(sm);d.appendChild(shelf);wrap.appendChild(d);
  });
  first.appendChild(wrap);
  drops.slice(1).forEach(function(s){s.remove()});
  if(desc&&desc.parentNode!==first){first.insertBefore(desc,wrap)}
})();
/* Always Yours: the permanent shelves (Core Collection, Seasonal, Spirituality & Woo) share one shelf (the annual plan). The Bonus Drawer stays on its own. Sections stay separate in Teachery. */
(function(){
  var page=document.querySelector('.pub-showcase');if(!page)return;
  var want=[/^the core collection$/i,/^seasonal,?\s*spirituality/i];
  var secs=[].filter.call(page.querySelectorAll('.pub-showcase__section'),function(s){var h=s.querySelector('.pub-showcase__section-title');var t=h?h.textContent.trim():'';return want.some(function(r){return r.test(t)})});
  if(secs.length<2)return;
  var first=secs[0],title=first.querySelector('.pub-showcase__section-title');
  var grid=document.createElement('div');grid.className='ds-drops__grid';
  secs.forEach(function(s){
    var tile=document.createElement('div');tile.className='ds-drop';
    var lk=s.querySelector('.pub-showcase__locked');
    if(lk||s.querySelector('.pub-showcase__locked-badge'))tile.classList.add('ds-drop--locked');
    [].forEach.call(s.querySelectorAll('.pub-showcase__card'),function(c){tile.appendChild(c)});
    if(lk)tile.appendChild(lk);
    grid.appendChild(tile);
  });
  [].forEach.call(first.querySelectorAll('.pub-showcase__items,.pub-showcase__section-description'),function(x){x.remove()});
  title.textContent='Always Yours';first.id='always-yours';
  var d=document.createElement('p');d.className='pub-showcase__section-description';d.textContent='Both of these shelves come with the annual plan.';
  first.appendChild(d);
  var shelf=document.createElement('div');shelf.className='ds-drops__shelf';shelf.appendChild(grid);
  var rail=document.createElement('div');rail.className='ds-drops__rail';shelf.appendChild(rail);
  first.appendChild(shelf);
  secs.slice(1).forEach(function(s){s.remove()});
})();
(function(){
  var page=document.querySelector('.pub-showcase');if(!page||document.querySelector('.ds-nav'))return;
  var secs=[].slice.call(page.querySelectorAll('.pub-showcase__section')).filter(function(s){return s.querySelector('.pub-showcase__section-title')});
  if(!secs.length)return;
  function slug(t){return t.toLowerCase().replace(/&/g,' ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
  var short={'seasonal-spirituality-woo':'Spirituality & Woo'};
  var nav=document.createElement('nav');nav.className='ds-nav';nav.setAttribute('aria-label','Sections of The Deck Shoppe');
  var rail=document.createElement('div');rail.className='ds-nav__scroll';nav.appendChild(rail);
  var links=[];
  secs.forEach(function(s){
    var t=s.querySelector('.pub-showcase__section-title').textContent.trim();var id=slug(t)||('section-'+links.length);
    if(!s.id)s.id=id;
    var a=document.createElement('a');a.href='#'+s.id;a.textContent=short[id]||t;a.dataset.target=s.id;
    a.addEventListener('click',function(e){e.preventDefault();s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});try{history.replaceState(null,'','#'+s.id)}catch(_){}});
    rail.appendChild(a);links.push(a);
  });
  var shelves=document.createElement('a');shelves.className='ds-nav__shelves';shelves.href='https://decks.tweakyourgeek.net/deck-shoppe-shelves';shelves.textContent='The shelves';nav.appendChild(shelves);
  var header=page.querySelector('.pub-showcase__header');
  var before=header?header.nextElementSibling:page.firstElementChild;
  page.insertBefore(nav,before&&before.classList.contains('pub-showcase__buy-everything')?before:(before||null));
  if('IntersectionObserver' in window){
    var cur=null;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)cur=e.target.id});
      links.forEach(function(a){if(a.dataset.target===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
      var on=rail.querySelector('[aria-current]');if(on)rail.scrollTo({left:on.offsetLeft-rail.clientWidth/3,behavior:'smooth'});
    },{rootMargin:'-30% 0px -60% 0px'});
    secs.forEach(function(s){io.observe(s)});
  }
})();
