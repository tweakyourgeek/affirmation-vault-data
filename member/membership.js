/* Deck Shoppe membership page: section navigation. Stores and sends nothing. */
/* The storefront follows the seasons: winter Dec-Feb, spring Mar-May, summer Jun-Aug, autumn Sep-Nov. */
(function(){
  var m=(new Date()).getMonth(),q=/[?&]season=(winter|spring|summer|autumn)/.exec(location.search);
  var s=q?q[1]:(m<2||m===11?'winter':m<5?'spring':m<8?'summer':'autumn');
  var h=document.querySelector('.pub-showcase__header');
  if(h)h.style.setProperty('--ds-hero','url("https://cdn.jsdelivr.net/gh/tweakyourgeek/affirmation-vault-data@7329a5f/heroes/storefront-'+s+'.webp")');
})();
/* The Drops: one Teachery section per month. Fold them into one shelf, newest first. A new month joins on its own. */
(function(){
  var page=document.querySelector('.pub-showcase');if(!page)return;
  var drops=[].filter.call(page.querySelectorAll('.pub-showcase__section'),function(s){var h=s.querySelector('.pub-showcase__section-title');return h&&/^the drops\s*[:\u2013\u2014-]/i.test(h.textContent.trim())});
  if(drops.length<2)return;
  var first=drops[0],title=first.querySelector('.pub-showcase__section-title'),desc=null;
  drops.forEach(function(s){if(!desc)desc=s.querySelector('.pub-showcase__section-description')});
  var row=document.createElement('div');row.className='ds-drops__row';row.tabIndex=0;row.setAttribute('role','group');row.setAttribute('aria-label','Monthly drops, newest first');
  drops.slice().reverse().forEach(function(s){
    var t=s.querySelector('.pub-showcase__section-title').textContent.replace(/^[^:\u2013\u2014-]*[:\u2013\u2014-]\s*/,'').trim();
    var tile=document.createElement('div');tile.className='ds-drop';
    var lk=s.querySelector('.pub-showcase__locked');
    if(lk||s.querySelector('.pub-showcase__locked-badge'))tile.classList.add('ds-drop--locked');
    var chip=document.createElement('p');chip.className='ds-drop__month';chip.textContent=t;tile.appendChild(chip);
    [].forEach.call(s.querySelectorAll('.pub-showcase__card'),function(c){tile.appendChild(c)});
    if(lk)tile.appendChild(lk);
    row.appendChild(tile);
  });
  [].forEach.call(first.querySelectorAll('.pub-showcase__items'),function(x){x.remove()});
  title.textContent='The Drops';
  first.id='the-drops';
  first.appendChild(row);
  var rail=document.createElement('div');rail.className='ds-drops__rail';first.appendChild(rail);
  if(drops.length>2){var hint=document.createElement('p');hint.className='ds-drops__hint';hint.textContent='Newest first. Scroll sideways for earlier months.';first.insertBefore(hint,row)}
  drops.slice(1).forEach(function(s){s.remove()});
  if(desc&&desc.parentNode!==first){first.insertBefore(desc,row)}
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
