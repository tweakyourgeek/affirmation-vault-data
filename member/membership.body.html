<!-- The Deck Shoppe membership page: builds the section navigation from whatever sections are on the page. Nothing here stores or sends anything. -->
<script>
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
</script>
