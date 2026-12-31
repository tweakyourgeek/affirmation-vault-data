/* Preview only: a member who joined in July 2027, one year in. Same markup as the real page, one section per month. */
var YQ=/[?&]year=([13])/.exec(location.search);if(YQ){(function(){var N=YQ[1]=='3'?37:13,J=YQ[1]=='3'?19:7;
var p=document.querySelector('.pub-showcase'),all=[].slice.call(p.querySelectorAll('.pub-showcase__section')),
ds=all.filter(function(s){return /^The Drops/.test(s.querySelector('h2').textContent)}),ref=ds[ds.length-1].nextElementSibling;
ds.forEach(function(s){s.remove()});
var M=['January','February','March','April','May','June','July','August','September','October','November','December'],
I=['al3zceve3o7oye1zlbdhso53uaqc','7s4bmo68h2s1tk5qev4112dutla3'];
for(var i=0;i<N;i++){var mi=(11+i)%12,y=2026+Math.floor((11+i)/12),n=M[mi]+' '+y,lock=i<J;
var s=document.createElement('section');s.className='pub-showcase__section';
s.innerHTML='<h2 class="pub-showcase__section-title">The Drops: '+n+'</h2>'+(i==0?'<p class="pub-showcase__section-description">One course per month. Every month you\'re a member is yours to keep.</p>':'')+
(lock?'<div class="pub-showcase__locked"><span class="pub-showcase__locked-badge"><i class="icon-lock"></i> Locked</span><span class="pub-showcase__locked-message">Before you joined</span><a class="pub-btn pub-btn--outline pub-btn--sm" href="#">Unlock</a></div>':'')+
'<div class="pub-showcase__items pub-showcase__items--grid"><article class="pub-showcase__card pub-showcase__card--shape-full"><img alt="" class="pub-showcase__card-image" src="https://d2t2dci1xo5aii.cloudfront.net/'+I[i%2]+'"><div class="pub-showcase__card-body"><div class="pub-showcase__card-text"><h3 class="pub-showcase__card-title">'+n+' Drop</h3></div></div></article></div>';
p.insertBefore(s,ref)}})()}
