// The Deck Shoppe shelves. Loaded by the Teachery page (LP 4005); reads decks.json for the deck list.
// Layout rules for this file: no viewport units (the page is shown inside an auto-height frame on the course
// overview), no modal dialogs (a deck opens in a panel right under its shelf), no text laid over artwork.
(async () => {
  'use strict';
  const SRC = document.currentScript.src||'';
  const BASE=(/affirmation-vault-data@[^/]+\//.test(SRC))?SRC.replace(/vault\.js.*$/,''):'https://cdn.jsdelivr.net/gh/tweakyourgeek/affirmation-vault-data@main/';
  const host = document.currentScript.previousElementSibling;
  const root = host.attachShadow({mode:'open'});
  let catalog = [];
  const DATA_URL = 'https://raw.githubusercontent.com/tweakyourgeek/affirmation-vault-data/main/decks.json';
  try { const r = await fetch(DATA_URL, {cache:'no-store'}); if (r.ok) { const fresh = await r.json(); if (Array.isArray(fresh) && fresh.length) catalog = fresh.map(d=>({...d,drawUrl:d.drawUrl||(d.widgetKey?'https://learn.tweakyourgeek.net/widget-decks?d='+encodeURIComponent(d.widgetKey):'')})); } } catch {}
  if (!catalog.length) { root.textContent = 'The deck list is taking a moment. Refresh the page to try again.'; return; }

  // ---- WHERE THINGS LIVE ----
  // lessons.json (same repo) holds every address below, so the course can be restructured without touching this file.
  // The values here are only the fallback if that file can't be read.
  let CFG = {
    signIn: 'https://decks.tweakyourgeek.net/deck-shoppe-members/session/new',
    join: 'https://decks.tweakyourgeek.net/join-the-deck-shoppe',
    free: ['gratitude','self-love','positivity-jar'],   // open draw pages for everyone
    anyDeck: 'https://decks.tweakyourgeek.net/start-here-the-deck-shoppe/lessons/draw-from-any-deck',
    lessons: {"anxiety":"https://decks.tweakyourgeek.net/the-core-collection/lessons/anxiety","birth":"https://decks.tweakyourgeek.net/the-core-collection/lessons/birth","business":"https://decks.tweakyourgeek.net/the-core-collection/lessons/business","creativity":"https://decks.tweakyourgeek.net/the-core-collection/lessons/creativity","fitness":"https://decks.tweakyourgeek.net/the-core-collection/lessons/fitness","funny":"https://decks.tweakyourgeek.net/the-core-collection/lessons/funny","gratitude":"https://decks.tweakyourgeek.net/the-core-collection/lessons/gratitude","growth-mindset":"https://decks.tweakyourgeek.net/the-core-collection/lessons/growth-mindset","habits":"https://decks.tweakyourgeek.net/the-core-collection/lessons/habits","healthy-eating":"https://decks.tweakyourgeek.net/the-core-collection/lessons/healthy-eating","love":"https://decks.tweakyourgeek.net/the-core-collection/lessons/love","manifestation":"https://decks.tweakyourgeek.net/the-core-collection/lessons/manifestation","mindfulness":"https://decks.tweakyourgeek.net/the-core-collection/lessons/mindfulness","new-mama":"https://decks.tweakyourgeek.net/the-core-collection/lessons/new-mama","positive-thought":"https://decks.tweakyourgeek.net/the-core-collection/lessons/positive-thought","purpose":"https://decks.tweakyourgeek.net/the-core-collection/lessons/purpose","reflection":"https://decks.tweakyourgeek.net/the-core-collection/lessons/reflection","self-care":"https://decks.tweakyourgeek.net/the-core-collection/lessons/self-care","self-love":"https://decks.tweakyourgeek.net/the-core-collection/lessons/self-love","sweet":"https://decks.tweakyourgeek.net/the-core-collection/lessons/sweet","intentions":"https://decks.tweakyourgeek.net/january-2027-drop/lessons/intentions","habit-formation":"https://decks.tweakyourgeek.net/january-2027-drop/lessons/habit-formation","mindset-shift":"https://decks.tweakyourgeek.net/january-2027-drop/lessons/mindset-shift","money":"https://decks.tweakyourgeek.net/january-2027-drop/lessons/money","self-esteem":"https://decks.tweakyourgeek.net/january-2027-drop/lessons/self-esteem","fear-conquering":"https://decks.tweakyourgeek.net/january-2027-drop/lessons/fear-conquering","burnout-recovery":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/burnout-recovery-affirmation-cards","caregiver":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/caregiver-affirmation-cards","gratitude-jar":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/gratitude-jar-prompt-cards","philanthropy":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/philanthropy-affirmations","positivity-jar":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/positivity-jar-affirmations","renewal":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/renewal-reflection-affirmation-cards","sarcastic":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/sarcastic-affirmation-cards","self-reflection":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/self-reflection-affirmations","word-of-the-year":"https://decks.tweakyourgeek.net/december-2026-drop/lessons/word-of-the-year-cards","abundance":"https://decks.tweakyourgeek.net/the-core-collection/lessons/abundance-manifestation-affirmation-cards","animal-wisdom":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/animal-wisdom-oracle-cards","business-mindset":"https://decks.tweakyourgeek.net/the-core-collection/lessons/business-mindset-affirmation-cards","cosmic-i-am":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/cosmic-i-am-affirmation-cards","daily-reflection":"https://decks.tweakyourgeek.net/the-core-collection/lessons/daily-reflection-prompt-cards","enneagram":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/enneagram-type-profile-cards","goddess":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/goddess-correspondence-cards","human-design":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/human-design-profile-cards","i-am":"https://decks.tweakyourgeek.net/the-core-collection/lessons/i-am-affirmation-cards","healing":"https://decks.tweakyourgeek.net/the-core-collection/lessons/i-am-healing-affirmation-cards","imbolc":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/imbolc-affirmation-cards","libra":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/libra-season-reflection-prompts","motherhood":"https://decks.tweakyourgeek.net/the-core-collection/lessons/motherhood-empowerment-affirmation-cards","ritual-bloom":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/ritual-bloom-beltane-cards","crystal-grid":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/sacred-geometry-crystal-grid-cards","shadow-work":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/shadow-work-cards","wheel-of-the-year":"https://decks.tweakyourgeek.net/seasonal-spirituality-woo/lessons/wheel-of-the-year-altar-cards"}  // widgetKey -> lesson address; lessons.json overrides
  };
  try { const r = await fetch('https://raw.githubusercontent.com/tweakyourgeek/affirmation-vault-data/main/lessons.json', {cache:'no-store'}); if (r.ok) { const j = await r.json(); CFG = {...CFG, ...j, lessons:{...CFG.lessons, ...(j.lessons||{})}}; } } catch {}
  const SIGN_IN = CFG.signIn, ANY_DECK_LESSON = CFG.anyDeck;

  const framed = (()=>{try{return window.self!==window.top}catch{return true}})();
  const lessonUrl = d => CFG.lessons[d.widgetKey] || '';
  const isFree = d => (CFG.free||[]).includes(d.widgetKey);
  const defaultSeason = 'Signature';
  const css = `
:host{all:initial;display:block;color-scheme:light}
.vault{--plum:#4a315d;--accent:#c87957;--paper:#fbf8f1;--ink:#302632;--soft:#e9dfd6;--muted:#695963;--tint:#ede2dc;--gold:#d9b66f;--serif:'Vault Cormorant','Cormorant Garamond',Georgia,serif;--sans:'Vault DM','DM Sans',Arial,sans-serif;container-type:inline-size;background:var(--paper);color:var(--ink);font:16px/1.5 var(--sans);text-align:left;direction:ltr;max-width:1600px;margin:auto}
.vault[data-palette=Spring]{--plum:#505741;--accent:#ba826f;--paper:#faf9ed;--tint:#e4eadb}.vault[data-palette=Summer]{--plum:#325755;--accent:#cd8767;--paper:#faf8eb;--tint:#deebe7}.vault[data-palette=Autumn]{--plum:#5e3842;--accent:#c87957;--paper:#fcf4e8;--tint:#f2e2d1}.vault[data-palette=Winter]{--plum:#433c5b;--accent:#ab8dba;--paper:#f8f6fb;--tint:#e8e4f0}
*,*:before,*:after{box-sizing:border-box}h1,h2,h3,p,dl,dd{margin:0}h1,h2,h3,.brand,.cardName,.tile strong{font-family:var(--serif);font-weight:500}button,input,select,a{font:inherit;color:inherit}button,select,a[href]{cursor:pointer}button{background:none;border:0}button:disabled{cursor:default}button:focus-visible,a:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #bd6a38;outline-offset:3px}[hidden]{display:none!important}
.bar,.main{padding-inline:clamp(16px,4.5cqw,76px)}
.bar,.barActions,.sectionHead,.searchbar,.views,.swatches,.pairBar,.actions,.signNav{display:flex;align-items:center;gap:12px}
.bar,.sectionHead{justify-content:space-between}.bar{min-height:68px;flex-wrap:wrap;padding-block:9px}
.brandWrap{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.tygLogo img{display:block;height:38px;width:auto;max-width:180px}.brandWrap .brand{border-left:1px solid var(--soft);padding-left:14px}
.brand{font-size:clamp(22px,3cqw,34px);color:var(--plum);line-height:1.15}.fanIcon{width:34px;height:34px;vertical-align:-7px;margin-right:9px}
.barActions{flex-wrap:wrap}.pill,.round,select,input{border:1px solid #baadb2;border-radius:22px;background:var(--paper);padding:8px 15px}
.pill{text-decoration:none;display:inline-flex;align-items:center}.pill[aria-pressed=true],.primary{background:var(--plum);color:#fff;border-color:var(--plum)}.palette{font-size:14px}.palette select{padding:5px 8px}
.topnav{display:flex;gap:4px 22px;flex-wrap:wrap;justify-content:center;padding:8px 18px 10px;border-bottom:1px solid var(--soft)}.topnav button{font:600 12px/1.4 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:var(--ink);padding:6px 2px}.topnav button:hover{color:var(--accent)}.topnav .hot{color:var(--accent)}

/* Storefront: the art sits alone, the hanging sign carries every word */
.shopfront{padding-bottom:6px}
.stage{position:relative;overflow:hidden;aspect-ratio:1792/480;width:100%;background:#fbefe6}
.stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
.stage:after{content:'';position:absolute;left:0;right:0;bottom:0;height:22%;background:linear-gradient(transparent,var(--paper))}
.sign{position:relative;z-index:2;width:min(580px,calc(100% - 32px));margin:clamp(-70px,-4cqw,-24px) 0 0 clamp(16px,5cqw,76px);padding:22px 26px 22px;border-radius:12px;color:#fff9ef;background:linear-gradient(180deg,color-mix(in srgb,var(--plum) 84%,#1b0f1f),color-mix(in srgb,var(--plum) 92%,#120a14));border:2px solid var(--gold);box-shadow:inset 0 0 0 4px color-mix(in srgb,var(--plum) 90%,#000),0 14px 28px #1d102244;transform-origin:50% -46px}
.sign:before,.sign:after{content:'';position:absolute;top:-46px;width:3px;height:46px;background:linear-gradient(var(--gold),#a9843f);border-radius:2px}.sign:before{left:15%}.sign:after{right:15%}
.sign.swing{animation:swing 2.8s ease-out 1}
@keyframes swing{0%{transform:rotate(-2.4deg)}18%{transform:rotate(1.7deg)}36%{transform:rotate(-1.1deg)}55%{transform:rotate(.6deg)}75%{transform:rotate(-.25deg)}100%{transform:rotate(0)}}
.eyebrow{font:700 12px/1.4 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.sign h1{font-size:clamp(30px,4.6cqw,54px);line-height:1.02;letter-spacing:-.02em;margin:6px 0 8px;overflow-wrap:anywhere}
.signNote{margin:0 0 16px;color:#f0e6dd;font-size:15px}
.signNav{flex-wrap:wrap;justify-content:space-between;gap:10px}
.signNav .primary{background:#fbf8f1;color:#422b50;border-color:#fbf8f1}
.pager{display:flex;align-items:center;gap:8px;font-size:14px}.pager .round{width:38px;height:38px;padding:0;border-color:#fff8;color:#fff;background:transparent}
.primary,.secondary{display:inline-flex;align-items:center;justify-content:center;border-radius:30px;padding:11px 22px;text-decoration:none;font-weight:500;border:1px solid var(--plum)}
.secondary{background:transparent;color:var(--plum)}
@media (prefers-reduced-motion:reduce){.sign.swing{animation:none}}

/* Finding decks */
.main{padding-block:10px 45px}
.path{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:26px 0 8px}.path>div{background:#fff;border:1px solid var(--soft);border-radius:10px;padding:14px 16px;display:grid;grid-template-columns:34px 1fr;gap:2px 12px;align-items:start}.path b{grid-row:span 2;width:34px;height:34px;border-radius:50%;background:var(--plum);color:#fff;display:grid;place-items:center;font:600 18px/1 var(--serif)}.path strong{font:500 21px/1.1 var(--serif)}.path span{font-size:14px;color:var(--muted)}
.find{margin-top:22px}.sectionHead{margin:26px 0 12px}.sectionHead h2,.results h2{font-size:clamp(29px,3.3cqw,44px);line-height:1.1}
.searchbar{flex-wrap:wrap}.searchbar input{flex:1;min-width:min(230px,100%)}.searchbar select{max-width:100%}.count,.muted{color:var(--muted);font-size:14px}.count{margin-left:auto}
.views{flex-wrap:wrap;gap:8px;margin:12px 0 4px}.views .label{font-size:13px;color:var(--muted)}
.chip{border:1px solid color-mix(in srgb,var(--plum) 35%,transparent);border-radius:20px;padding:6px 14px;font-size:14px;background:#fff9}.chip[aria-pressed=true]{background:var(--plum);color:#fff;border-color:var(--plum)}
.sub{margin:-6px 0 12px;color:var(--muted);font-size:14px}.themesHead{font-size:clamp(24px,2.6cqw,32px);margin:22px 0 10px}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(140px,46%),1fr));gap:12px}
.tile{display:flex;flex-direction:column;align-items:stretch;padding:0;background:#fff;border:1px solid var(--soft);border-radius:10px;overflow:hidden;text-align:left}
.tile .tImg{display:block;aspect-ratio:1.39;background:var(--tint);container-type:inline-size;position:relative;overflow:hidden}.tile .tImg img{width:100%;height:100%;object-fit:cover;display:block}.tile .tImg img.fit{position:absolute;inset:0;object-fit:contain;padding:6%}
.tile strong{font-size:20px;line-height:1.1;padding:9px 11px 0}.tile .muted{font-size:12.5px;padding:2px 11px 10px}.tile[aria-pressed=true]{border-color:var(--plum);box-shadow:0 0 0 3px var(--plum)}
.results{margin-top:26px;padding:clamp(14px,2cqw,24px);border-radius:14px;background:color-mix(in srgb,var(--plum) 7%,var(--paper));border:1px solid color-mix(in srgb,var(--plum) 18%,transparent);scroll-margin-top:14px}
.results .sectionHead{margin-top:0}.results.flash{animation:flash 1.2s ease-out 1}@keyframes flash{0%{box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 60%,transparent)}100%{box-shadow:0 0 0 0 transparent}}
.clear{color:var(--plum);text-decoration:underline;text-underline-offset:3px;padding:6px 4px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(190px,100%),1fr));gap:22px 16px}
.empty{padding:20px 3px}

/* Shelves and cards */
.rail{display:grid;grid-auto-flow:column;grid-auto-columns:clamp(165px,22%,300px);gap:16px;overflow-x:auto;padding:4px 2px 12px;scroll-snap-type:x proximity}
.card{position:relative;scroll-snap-align:start}.cardOpen{display:block;text-align:left;padding:0;width:100%}.cardOpen[aria-expanded=true] .art{box-shadow:0 0 0 3px var(--plum)}
.art{display:grid;place-items:center;aspect-ratio:1.39;border-radius:10px;background:linear-gradient(135deg,#fffc,transparent),var(--mat,var(--tint));overflow:hidden;position:relative;container-type:inline-size}
.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.art img.fit{object-fit:contain;padding:7% 8%;filter:drop-shadow(2px 6px 7px #2a182e40)}
.plainCover{display:block;width:51%;height:80%;border-radius:4px;background:#d4cbd0;border:1px solid #c5bac0}
.cardName{display:block;font-size:23px;line-height:1.04;margin:9px 0 3px}
.heart{position:absolute;right:8px;top:8px;background:var(--paper);color:var(--plum);border-radius:50%;height:38px;width:38px;font:24px/1 Arial}.heart[aria-pressed=true]{background:var(--plum);color:#fff}
.ribbon{position:absolute;left:-30px;top:14px;transform:rotate(-45deg);background:var(--accent);color:#fff;font:700 10.5px/1 var(--sans);letter-spacing:.12em;padding:5px 34px;box-shadow:0 2px 5px #0002}
.cardMeta{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap}
.tag{font:700 11px/1 var(--sans);letter-spacing:.04em;padding:5px 8px;border-radius:4px;white-space:nowrap}.tag.lesson{background:var(--plum);color:#fff}.tag.free{background:var(--accent);color:#fff}.tag.draw{background:var(--tint);color:var(--plum)}
.fan{position:relative;display:block;width:100%;height:100%}.mini{position:absolute;top:8%;height:84%;aspect-ratio:2.5/3.5;border-radius:7px;background:#fff center/cover no-repeat;display:grid;place-items:center;padding:18% 13%;box-shadow:2px 6px 12px #2a182e38;overflow:hidden}.mini:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 62% 48% at 50% 50%,#fffdf8a8,#fffdf800)}.mini span{position:relative;font:700 4.6cqw/1.12 'Cormorant Garamond',Georgia,serif;color:#33263d;text-align:center;overflow-wrap:break-word}.m1{left:56%;transform:translateX(-50%) rotate(5deg)}.m2{left:40%;transform:translateX(-50%) rotate(-7deg);top:6%}
.tile .tImg .mini span{font-size:4.8cqw}
.season{margin:28px 0 6px;border-radius:14px;padding:clamp(16px,2.4cqw,28px);background:linear-gradient(120deg,color-mix(in srgb,var(--accent) 22%,#fff) 0%,color-mix(in srgb,var(--accent) 10%,var(--paper)) 55%,color-mix(in srgb,var(--plum) 12%,var(--paper)) 100%)}
.seasonHead{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;justify-content:space-between}.season h2{font:600 clamp(28px,3.4cqw,44px)/1.05 var(--serif);color:var(--plum)}.season h2 em{font:600 13px/1 var(--sans);font-style:normal;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);margin-left:10px;vertical-align:middle}.season .note{margin:6px 0 14px;color:var(--muted)}.chips{display:flex;gap:6px;flex-wrap:wrap}.season .rail{padding-bottom:4px}
.banner{display:block;width:100%;height:clamp(84px,13cqw,165px);object-fit:cover;border-radius:12px;margin:34px 0 -14px}
.round{width:38px;height:38px;padding:0}

/* The panel a deck opens in */
.sheet{grid-column:1/-1;margin:10px 0 18px;padding:clamp(16px,2.6cqw,30px);background:#fff;border:2px solid var(--plum);border-radius:14px;scroll-margin-top:14px;position:relative;box-shadow:0 10px 30px #3a24441a}
.sheetGrid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:clamp(18px,3cqw,40px)}
.sheetArt{background:var(--tint);border-radius:10px;aspect-ratio:1.39;display:block;overflow:hidden;position:relative;container-type:inline-size}.sheetArt img{width:100%;height:100%;object-fit:contain;padding:6%}.sheetArt .fan{height:100%}
.sheet h3{font-size:clamp(30px,3.6cqw,46px);line-height:1.02;padding-right:46px}
.themeLink{color:var(--plum);text-decoration:underline;text-underline-offset:3px;padding:0;margin-top:6px}
.access{margin:12px 0;padding:12px 14px;border-radius:10px;background:var(--tint);font-size:15px}.access strong{display:block;font:600 21px/1.15 var(--serif);margin-bottom:2px}
.actions{flex-wrap:wrap;gap:10px;margin:14px 0}
.favDetail{color:var(--plum);text-decoration:underline;text-underline-offset:3px;padding:6px 4px}
.details{margin:12px 0}.details div{display:grid;grid-template-columns:82px 1fr;border-bottom:1px solid var(--soft);padding:4px 0;font-size:14px}.details dt{color:var(--muted)}
.dot{width:25px;height:25px;border:1px solid #57495655;border-radius:50%}.pairs{margin-top:20px;padding-top:14px;border-top:1px solid var(--soft)}.pairs h4{font:500 26px/1.1 var(--serif);margin:0 0 10px}.pairBar{flex-wrap:wrap;align-items:stretch}.pairBar button{padding:7px 12px;background:var(--tint);border-radius:6px;display:flex;align-items:center;gap:8px;text-align:left}
.closeX{position:absolute;right:12px;top:12px}

/* License band and footer */
.useBand{background:#2b2230;color:#f4ede6;padding:clamp(28px,5cqw,64px) clamp(18px,4.5cqw,76px) 18px;margin-top:10px}.useInner{display:grid;grid-template-columns:minmax(170px,240px) 1fr;gap:clamp(20px,4cqw,56px);max-width:1180px;margin:auto}.useMark{display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:6px}.useBy{font:600 11px/1 var(--sans);letter-spacing:.2em;text-transform:uppercase;opacity:.75}.useName{font:600 clamp(30px,3.4cqw,42px)/1.02 var(--serif);margin:6px 0 4px}.useLib{font:italic 18px/1.2 var(--serif);opacity:.85}.useBand h2{font:600 clamp(28px,3.2cqw,40px)/1.1 var(--serif);margin:0 0 8px;color:#fff9ef}.useLead{margin:0 0 22px;opacity:.85;max-width:60ch}.useGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:18px 26px}.useGrid>div{border-top:1px solid #ffffff2e;padding-top:14px}.useGrid p{margin:10px 0 0;font-size:14.5px;line-height:1.55;opacity:.9}.useTag{display:inline-block;font:700 11px/1 var(--sans);letter-spacing:.09em;text-transform:uppercase;padding:6px 8px;border-radius:4px;color:#fff}.t1{background:#6f8a6a}.t2{background:#b06a52}.t3{background:#7a5a9a}.useFoot{max-width:1180px;margin:30px auto 0;border-top:1px solid #ffffff2e;padding-top:12px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:13px;opacity:.8}.useFoot a{color:inherit}

@container(max-width:700px){
  .stage{aspect-ratio:2/1}.sign{margin-top:-14px;padding:18px 18px 16px;width:calc(100% - 24px);margin-left:12px}.sign:before,.sign:after{top:-30px;height:30px}.sign{transform-origin:50% -30px}
  .path{grid-template-columns:1fr}.tygLogo img{height:30px}.brandWrap .brand{border-left:0;padding-left:0}
  .grid{grid-template-columns:1fr 1fr;gap:16px 10px}.rail{grid-auto-columns:62%}
  .sheetGrid{grid-template-columns:1fr}.useInner{grid-template-columns:1fr}
  .topnav{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;gap:18px;scrollbar-width:none}.topnav button{white-space:nowrap}
  .tiles{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:42%;overflow-x:auto;padding-bottom:6px}
  .count{width:100%;margin:0}.searchbar select{flex:1;min-width:0}.searchbar input{flex-basis:100%}
  .season{margin-inline:-6px}.cardName{font-size:21px}
}`;
  root.innerHTML = `<style>${css}</style><div class="vault"><header class="bar"><div class="brandWrap"><a class="tygLogo" href="https://tweakyourgeek.net/shop/" target="_top" aria-label="Tweak Your Geek shop"><img src="https://tweakyourgeek.net/wp-content/uploads/2026/11/Tweak-Your-Geek-Transparent-Logo-1.png" alt="Tweak Your Geek"></a><div class="brand"><img class="fanIcon" alt="" width="34" height="34">The Deck Shoppe</div></div><div class="barActions"><label class="palette">Page colors <select class="seasonSelect"></select></label><a class="pill signIn" href="${SIGN_IN}" target="_top" hidden>Member sign-in</a><button class="pill favorites" aria-pressed="false">♡ Favorites</button></div></header><nav class="topnav" aria-label="Shop sections"></nav>
<section class="shopfront" aria-label="Featured decks"><div class="stage"><img alt="A wooden shelf of card decks in teal, green, purple, gold and rose, with plants, crystals and a lit candle" width="1792" height="480"></div><div class="sign"><div class="eyebrow featureLabel"></div><h1></h1><p class="signNote"></p><div class="signNav"><button class="primary heroOpen">See this deck</button><div class="pager"><button class="round previous" aria-label="Previous feature">‹</button><span class="position" aria-live="polite"></span><button class="round next" aria-label="Next feature">›</button></div></div></div></section>
<main class="main"><div class="path"><div><b>1</b><strong>Pick a deck</strong><span>Search, or browse by theme.</span></div><div><b>2</b><strong>Open its lesson</strong><span>${catalog.every(lessonUrl)?'Every deck has its own page in your course':'Decks tagged Lesson have their own page in your course'}, with the card draw, ideas for using the cards, and more.</span></div><div><b>3</b><strong>${catalog.every(lessonUrl)?'Come back any time':'Draw a card'}</strong><span>${catalog.every(lessonUrl)?'The shelves are always here, and every lesson has a button back to them.':'Every other deck opens a card draw. Come back here any time.'}</span></div></div>
<section class="find" id="v-find"><div class="sectionHead"><h2>Find a deck</h2></div><div class="searchbar"><input type="search" placeholder="Search decks…" aria-label="Search decks"><select class="themeSelect" aria-label="Filter by theme"></select><span class="count" role="status"></span></div><div class="views" role="group" aria-label="Show"><span class="label">Show:</span></div><h3 class="themesHead" id="v-themes">Browse by theme</h3><div class="tiles"></div></section>
<section class="results" id="v-results" tabindex="-1" aria-label="Results" hidden><div class="sectionHead"><h2></h2><button class="clear">Clear filters</button></div><div class="grid"></div></section>
<div class="rows"></div></main>
<section class="useBand" aria-labelledby="vault-use-title"><div class="useInner"><div class="useMark"><span class="useBy">from</span><span class="useName">Tweak Your Geek</span><span class="useLib">The Deck Shoppe</span></div><div><h2 id="vault-use-title">How you can use your decks</h2><p class="useLead">Every deck in this library comes with the same simple license, so you never have to guess.</p><div class="useGrid"><div><span class="useTag t1">Use anywhere</span><p>Personal or business. Print the cards, put them on your socials, in your planner, on your wall, or embed a deck on your own website.</p></div><div><span class="useTag t2">No resale</span><p>Please don't resell the cards or bundle them inside a product or membership of your own. Sharing them free is fine.</p></div><div><span class="useTag t3">Members only</span><p>Your access lasts as long as your membership. New decks land here every month, and they show up on this page on their own.</p></div></div></div></div><div class="useFoot"><span>The Deck Shoppe · from <a href="https://tweakyourgeek.net/shop/" target="_top">Tweak Your Geek</a></span><span><a href="https://tweakyourgeek.net/shop/" target="_top">Visit the shop</a> · <a href="https://app.teachery.co/site?a=FMMJFJ7G" target="_blank" rel="noopener">Powered by Teachery</a></span></div></section></div>`;

  const $ = s => root.querySelector(s);
  const node = (tag, cls, label) => {const e=document.createElement(tag); if(cls)e.className=cls;if(label!==undefined)e.textContent=label;return e};
  const button = (cls,label,fn) => {const b=node('button',cls,label);b.type='button';b.onclick=fn;return b};
  const option = (select,value,label=value) => select.add(new Option(label,value));
  const read = (key,fallback) => {try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
  const write = (key,value) => {try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
  const favKey='tyg:affirmation-vault:favorites:v1', paletteKey='tyg:affirmation-vault:palette';
  const stored=read(favKey,[]), legacyIds={"recPIw1ewQzDMDLis": "rec5ed3bKMjlfl8LN", "recemotun2kXXYGZu": "rec4WyXehQDlcQowU", "recH82c2JDg4vZXwy": "recSQsQOY4mxoWhD8", "recM6bbBug0HP1c1P": "rec3j4q7Wh1sSy8Ra", "recMiaQW30LXfnuv3": "rec3xZzu8XWYhEz2u", "recTUrHVG3uwff9tT": "reco1pCgXulP1D3oX", "recECH36FvV5yL3gf": "recXq20CzvfWofyJF", "recnXu6j0Ndyh4ofn": "recRZ4ATjQgbkCPqC", "recpOaXw99ohB6BAe": "reczWgY9msOMNaZxT", "recaKiZ08L1HsZeHF": "recV0cAjXrdNVlahb", "recWqm6OLWCZWh2MU": "rec84afZ4t7zMYa76", "recgVc18MZF9MOk43": "recUooX4P6TczicTs", "rectVBOJ6KsGQg3pI": "recbwSDLGXEWXwSNb", "recyovUYwTlnOyUro": "recwCVY18dai0cU4n", "rec63OSN1gyrB5dlY": "rectCNAHN0dGs9sWs", "recOPQjM87Z5x0eat": "recfkfdXxNO53LeUz", "recwppfd5TlN8izNO": "rec7nfZ8JRbWhZNGH", "reco5lcwEzXCLM0No": "recsiHKxhAAsO31zT", "reck17ECWlvTg2JmQ": "rec7gNBTYCh2nUiIK", "recaZKNwlUUDjTbZ2": "recpskh1wIjhaMZN2"}, saved=new Set((Array.isArray(stored)?stored:[]).map(id=>legacyIds[id]||id));
  const sorted=[...catalog].sort((a,b)=>b.added.localeCompare(a.added)||a.name.localeCompare(b.name));
  const themes=[...new Set(catalog.map(d=>d.theme||'Uncategorized'))].sort();
  const search=$('input'),theme=$('.themeSelect'),results=$('#v-results');
  let onlySaved=false,view='',sheet=null,sheetOpener=null;
  const themeSetting=$('.seasonSelect'),paletteNames=['Signature','Auto','Spring','Summer','Autumn','Winter'];
  for(const n of paletteNames)option(themeSetting,n);
  const preferred=read(paletteKey,defaultSeason);themeSetting.value=paletteNames.includes(preferred)?preferred:defaultSeason;
  function applyPalette(){const n=themeSetting.value;$('.vault').dataset.palette=n==='Auto'?['Winter','Spring','Summer','Autumn'][Math.floor(((new Date().getMonth()+1)%12)/3)]:n}
  themeSetting.onchange=()=>{write(paletteKey,themeSetting.value);applyPalette()};applyPalette();$('.fanIcon').src=BASE+'icons/deck-fan-180.png';
  if(!framed)$('.signIn').hidden=false;

  // ---- storefront ----
  // Storefront paintings (heroes/storefront-*.webp) stay in the repo for the public front page. The shelves wear the shelf banner.
  $('.stage img').src=BASE+'heroes/shelf-banner.webp';
  const now=new Date(),month=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  const spotlight=sorted.filter(d=>d.spotlight), drops=sorted.filter(d=>d.dropMonth===month);
  const slides=[...spotlight.map(d=>['Spotlight',d]),...drops.filter(d=>!spotlight.includes(d)).map(d=>['This month’s drop',d])];
  if(!slides.length)slides.push(['Welcome',null]);
  let index=0;
  const accessLine=d=>lessonUrl(d)?(isFree(d)?'Lesson in your course · free sample':'Lesson in your course'):(isFree(d)?'Free sample · open card draw':'Card draw for members');
  function showSlide(first){
    const [label,d]=slides[index],sign=$('.sign');$('.featureLabel').textContent=label;
    $('.sign h1').textContent=d?d.name:'The Deck Shoppe';
    $('.signNote').textContent=d?d.theme+' · '+accessLine(d):'Browse the collection by theme, or search for a deck.';
    $('.heroOpen').textContent=d?'See this deck':'Find a deck';
    $('.heroOpen').onclick=()=>d?openDeck(d,$('.shopfront'),$('.heroOpen')):scrollTo($('#v-find'));
    $('.position').textContent=slides.length>1?(index+1)+' / '+slides.length:'';$('.pager').hidden=slides.length<2;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){sign.classList.remove('swing');void sign.offsetWidth;sign.classList.add('swing')}
  }
  $('.previous').onclick=()=>{index=(index+slides.length-1)%slides.length;showSlide()};$('.next').onclick=()=>{index=(index+1)%slides.length;showSlide()};showSlide(true);

  // ---- filters ----
  option(theme,'','All themes');for(const t of themes)option(theme,t);
  const VIEWS=[['','All decks'],['lesson','Has a lesson'],['free','Free samples']];
  for(const [k,label] of VIEWS){if(k==='lesson'&&catalog.every(lessonUrl))continue;const n=k==='lesson'?catalog.filter(lessonUrl).length:k==='free'?catalog.filter(isFree).length:catalog.length;const c=button('chip',label+' ('+n+')',()=>{view=k;render(true)});c.dataset.view=k;$('.views').append(c)}
  function scrollTo(el){el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
  const FACES={"anxiety":["q7xadrodn0r39qj4s6f2tw22vhay","I am safe and protected in this moment.","I am in control of my breathing and can calm myself."],"creativity":["sra5yi9hdnueb283rcgfrtdq1x1c","Creativity flows through me effortlessly.","I am open to endless possibilities and ideas."],"business":["orvqb70zvhiun41pocevdlcgww3z","Every challenge I face makes my business stronger.","My business is constantly growing and evolving."],"gratitude":["wig4r1udzkitkp6mwdbztx7vt7vl","I am deeply grateful for the abundance in my life.","Every day brings new blessings to be thankful for."],"funny":["jbzwy5ii4a9aadi3qqfnh7om56qb","I'm so fabulous, unicorns are jealous of my sparkle.","I don't need caffeine; I wake up this fabulous."],"fitness":["ouaevng3l9e1jt0b3ibm41d3j198","Each workout is an investment in my well-being.","Consistency is the key, and I possess it."],"healthy-eating":["95l3fcxnvjxzraq0tscbgri1vgft","I nourish my body with healthy choices.","I prioritize foods that fuel my well-being."],"habits":["qgvtukvo3xo34zbgxqti08r2vkp0","I am in control of my actions and habits.","Every day, I am more disciplined and focused."],"growth-mindset":["je4hdivn83r9sl9a1m4v3r1rxlms","Every challenge is an opportunity for growth.","I embrace change and continually evolve."],"new-mama":["iamq3pe4tx0ovm613z8jx3w6jgrn","I am enough for my baby.","My love for my child is infinite and powerful."],"mindfulness":["eyleovyaxs8om5xvgw15txbjcmpc","In this moment, I am fully present.","Each breath brings me to the present moment."],"manifestation":["kuquf0esrmbdhed04yiyvxn6rqwj","I am the architect of my reality.","Every thought I think creates my future."],"love":["5qckqx2b7ltrqrykk9ofrxiisq7o","Our love story is my favorite chapter.","With you, every place feels like home."],"purpose":["sgn72ug803htc11ul2f8x0h0yews","My life's purpose is clear and attainable.","My intuition leads me towards my life's mission."],"positive-thought":["gzgkkoplr2vj14alyw29t9427zf0","I attract positive energy and good vibes.","I am deserving of happiness, love, and abundance."],"self-love":["z2gqvrnuapusqyiyj3r2purihu89","I am enough just as I am.","I embrace my unique qualities that make me who I am."],"self-care":["w5jtedqjpo6oit7axlndm35ew2cf","I prioritize my well-being because I deserve it.","Every act of self-care is an act of self-love."],"reflection":["x960ujubhkqeioa9u9xewq4iuov9","How do you show yourself love on challenging days?","How have you grown emotionally over the past year?"],"sweet":["h0y2bif1yp6s9zznvhkaitlwc00c","When you laugh, the world seems a little brighter.","You have a heart made of pure gold."],"birth":["1ahkqkque7l2vsdvx4mede26qi4t","I trust my body to create and nurture life.","My body knows exactly what to do during birth."],"burnout-recovery":["w5jtedqjpo6oit7axlndm35ew2cf","Small, gentle steps are more than enough for today.","I release the guilt of pausing. My body and mind deserve time to recover."],"caregiver":["iamq3pe4tx0ovm613z8jx3w6jgrn","I cannot pour from an empty cup.","My needs are valid, even when theirs seem bigger."],"positivity-jar":["gzgkkoplr2vj14alyw29t9427zf0","I am enough, exactly as I am right now.","Progress, not perfection, is what matters."],"gratitude-jar":["wig4r1udzkitkp6mwdbztx7vt7vl","A small joy that brightened my day...","A personal strength I'm grateful for is..."],"self-reflection":["x960ujubhkqeioa9u9xewq4iuov9","I trust my intuition to guide me toward the answers I seek.","I am open to learning more about myself with each passing day."],"philanthropy":["sgn72ug803htc11ul2f8x0h0yews","I am a compassionate and generous giver.","My acts of philanthropy align with my core values and beliefs, creating meaningful change."],"sarcastic":["jbzwy5ii4a9aadi3qqfnh7om56qb","I deserve nice things.","I trust the process."],"intentions":["eyleovyaxs8om5xvgw15txbjcmpc", "I choose to prioritize what is meaningful over what is merely loud.", "I am the architect of my day, building it one thoughtful step at a time."],"habit-formation":["qgvtukvo3xo34zbgxqti08r2vkp0", "I believe in the transformative impact of small, daily actions.", "I am patient with myself as I work on forming new habits."],"mindset-shift":["je4hdivn83r9sl9a1m4v3r1rxlms", "I welcome challenges as opportunities to learn and evolve.", "I am mindful of my self-talk, choosing words that empower and uplift me."],"money":["kuquf0esrmbdhed04yiyvxn6rqwj", "There is always more than enough money in my life.", "Money is a neutral tool that I use to create good in my life and the lives of others."],"self-esteem":["z2gqvrnuapusqyiyj3r2purihu89", "My value does not decrease when I say \"no.\"", "I can be a good person and still put myself first."],"fear-conquering":["q7xadrodn0r39qj4s6f2tw22vhay", "Fear is just a feeling, and I am stronger than any fear I encounter.", "I embrace discomfort as a stepping stone to personal growth."]};
  const BANNERS=['mindfulness','love','fitness','purpose','new-mama','gratitude-alt','manifestation','reflection','growth-mindset'];
  function img(d){if(!d.cover){const tile=node('span','plainCover');tile.setAttribute('aria-hidden','true');return tile}const el=node('img');el.alt='';el.src=d.cover;el.loading='lazy';return el}
  function cardArt(d){const f=FACES[d.widgetKey];if(!f){const el=img(d);if(d.cover)el.className='fit';return el}const fan=node('span','fan');for(const i of [2,1]){const c=node('span','mini m'+i);c.style.backgroundImage='url(https://d2t2dci1xo5aii.cloudfront.net/'+f[0]+')';if(i===1)c.append(node('span','',f[i]));fan.append(c)}return fan}
  for(const t of themes){const tile=button('tile','',()=>{theme.value=theme.value===t?'':t;render(true)});tile.value=t;const first=catalog.find(d=>(d.theme||'Uncategorized')===t),n=catalog.filter(d=>(d.theme||'Uncategorized')===t).length,ti=node('span','tImg');if(first)ti.append(cardArt(first));tile.append(ti,node('strong','',t),node('span','muted',n+(n===1?' deck':' decks')));$('.tiles').append(tile)}
  const hearts=new Map();
  function syncHeart(b,id){const active=saved.has(id);b.setAttribute('aria-pressed',String(active));b.textContent=active?'♥':'♡'}
  function updateSaved(d){if(saved.has(d.id))saved.delete(d.id);else saved.add(d.id);write(favKey,[...saved]);
    if(onlySaved){closeSheet();render()}else{for(const b of hearts.get(d.id)||[])syncHeart(b,d.id);if(sheet&&sheet.deck.id===d.id)syncFav()}}
  const isNew=d=>d.added&&(now-new Date(d.added+'T12:00:00Z'))<1000*60*60*24*45;
  const COLLECTIONS=[['Calm & clear mind','Quiet the noise and come back to yourself.',['Anxiety','Mindfulness','Reflection','Positive Thought','Healing','Burnout Recovery','Positivity Jar','Self-Reflection','Fear Conquering']],['Heart & home','Love notes for you and your people.',['Love','Self Love','I Am','Sweet','Gratitude','Gratitude Jar','Caregiver','Philanthropy','Funny','Sarcastic','Self Esteem']],['Body & habits','Small daily wins that add up.',['Fitness','Healthy Eating','Habits','Self Care']],['Big goals','For the dreamers, doers and side hustlers.',['Business','Purpose','Manifestation','Growth Mindset','Creativity','Money','Mindset Shift']],['Mama & baby','Gentle words for the biggest season.',['New Mama','Birth','Motherhood']],['Spirit & seasons','Sabbats, rituals and the wild, wise stuff.',['Wheel of the Year','Imbolc','Beltane','Shadow Work']],['Oracle cards','Goddesses, spirit animals and messages from the wise.',['Goddess','Animal Spirit']],['Reference cards','Quick-look cards for Human Design, the Enneagram and crystal grids.',['Human Design','Enneagram','Crystal Grid']],['Fresh starts & prompts','Reset, reflect and pick your word.',['New Year','Journal Prompts','Intentions','Habit Formation']]];
  const MOMENTS=[[0,'New year, new habits','Fresh starts, small steps.',['New Year','Intentions','Habit Formation','Mindset Shift','Habits','Growth Mindset','Money','Self Esteem','Fear Conquering','Fitness','Healthy Eating','Purpose','Manifestation'],['Winter','New Year']],[1,'Self love season','Love notes, starting with you.',['Love','Self Love','Self Esteem','Sweet','Funny','Imbolc'],['Valentine','Imbolc']],[2,'Spring reset','Clear the clutter, plant something new.',['Growth Mindset','Creativity','Mindfulness','Habits'],['Spring']],[3,'Spring reset','Clear the clutter, plant something new.',['Growth Mindset','Creativity','Mindfulness','Habits'],['Spring']],[4,'Mamas & mothering','For mamas, mamas-to-be and the women who mother us.',['Motherhood','New Mama','Birth','Beltane','Love','Self Care','Gratitude'],['Spring','Beltane']],[5,'Summer glow','Sunny, playful and a little bit extra.',['Fitness','Funny','Creativity','Self Love'],['Summer']],[6,'Summer glow','Sunny, playful and a little bit extra.',['Fitness','Funny','Creativity','Self Love'],['Summer']],[7,'Back to routines','New calendars, steady hearts.',['Habits','Purpose','Anxiety','Business','Growth Mindset'],['Fall','Autumn']],[8,'Back to routines','New calendars, steady hearts.',['Habits','Purpose','Anxiety','Business','Growth Mindset'],['Fall','Autumn']],[9,'The Ber months','Cozy season. Slow down, light a candle, count the good stuff.',['Shadow Work','Goddess','Journal Prompts','Reflection','Self Care','Mindfulness','Gratitude','Positive Thought','Love'],['Fall','Autumn']],[10,'The Ber months','Cozy season. Slow down, light a candle, count the good stuff.',['Gratitude','Reflection','Love','Self Care','Positive Thought','Shadow Work','Goddess','Journal Prompts','Mindfulness'],['Fall','Autumn','Thanksgiving']],[11,'Winter calm','Stay calm, cozy and kind to yourself.',['Burnout Recovery','Caregiver','New Year','Self Care','Positivity Jar','Anxiety','Gratitude','Love','Sweet'],['Winter','Holiday','Christmas','Yule']]];
  function momentDecks(m){const [mi,,,ths,seasons]=m,mo=now.getFullYear()+'-'+String(mi+1).padStart(2,'0');return sorted.filter(d=>d.dropMonth===mo||seasons.some(x=>(d.season||'').toLowerCase().includes(x.toLowerCase()))||ths.includes(d.theme)).sort((a,b)=>(b.dropMonth===mo)-(a.dropMonth===mo)||(ths.indexOf(a.theme)+99*!ths.includes(a.theme))-(ths.indexOf(b.theme)+99*!ths.includes(b.theme)))}
  function seasonBand(){const cur=now.getMonth(),list=[];for(let i=0;i<12&&list.length<4;i++){const m=MOMENTS[(cur+i)%12];if(!list.some(x=>x[1]===m[1]))list.push(m)}
    const box=node('section','season');box.id='v-season';const head=node('div','seasonHead'),h=node('h2'),chips=node('div','chips'),note=node('p','note'),rail=node('div','rail');
    function show(m,first){closeSheet();h.textContent=m[1];if(first)h.append(node('em','','this month'));note.textContent=m[2];rail.replaceChildren(...momentDecks(m).slice(0,10).map(card));chips.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',String(c.textContent===m[1]||(first&&c.dataset.first==='1'))))}
    list.forEach((m,i)=>{const c=button('chip',i?m[1]:'Now',()=>show(m,i===0));if(!i)c.dataset.first='1';chips.append(c)});
    head.append(h,chips);box.append(head,note,rail);$('.rows').append(box);show(list[0],true);sizes.observe(rail)}
  function tags(d){const out=[];if(lessonUrl(d)&&!catalog.every(lessonUrl))out.push(node('span','tag lesson','Lesson'));if(isFree(d))out.push(node('span','tag free','Free sample'));return out}
  function card(d){const el=node('article','card'),open=button('cardOpen','',()=>openDeck(d,el,open)),art=node('span','art');open.setAttribute('aria-expanded','false');if(d.swatches.length)art.style.setProperty('--mat',d.swatches[0]);art.append(cardArt(d));if(isNew(d))art.append(node('span','ribbon','NEW'));const meta=node('span','cardMeta');meta.append(node('span','muted',d.theme),...tags(d));open.append(art,node('span','cardName',d.name),meta);const heart=button('heart','',()=>updateSaved(d));heart.setAttribute('aria-label','Favorite '+d.name);syncHeart(heart,d.id);if(!hearts.has(d.id))hearts.set(d.id,[]);hearts.get(d.id).push(heart);el.append(open,heart);return el}
  const sizes=new ResizeObserver(entries=>entries.forEach(({target:r})=>{const nav=r.closest('section')?.querySelector('.sectionHead')?.lastElementChild;if(nav&&nav.tagName==='DIV')nav.hidden=r.scrollWidth<=r.clientWidth+2}));
  function shelf(title,items,sub,id,banner){if(!items.length)return;const section=node('section'),head=node('div','sectionHead'),nav=node('div'),rail=node('div','rail');nav.style.cssText='display:flex;gap:8px';for(const [symbol,n] of [['‹',-1],['›',1]]){const b=button('pill round',symbol,()=>rail.scrollBy({left:n*rail.clientWidth*.82}));b.setAttribute('aria-label',(n<0?'Previous':'Next')+' decks in '+title);nav.append(b)}head.append(node('h2','',title),nav);rail.append(...items.map(card));if(id)section.id=id;if(banner){const bi=node('img','banner');bi.src=BASE+'banners/'+banner+'.webp';bi.alt='';bi.loading='lazy';bi.width=1400;bi.height=375;section.append(bi)}section.append(head);if(sub)section.append(node('p','sub',sub));section.append(rail);$('.rows').append(section);sizes.observe(rail)}

  // ---- the page ----
  function render(jump){
    closeSheet();
    const term=search.value.trim().toLocaleLowerCase();
    const matches=sorted.filter(d=>(!onlySaved||saved.has(d.id))&&(!theme.value||theme.value===(d.theme||'Uncategorized'))&&(!view||(view==='lesson'?lessonUrl(d):isFree(d)))&&[d.name,d.theme,d.season].join(' ').toLocaleLowerCase().includes(term));
    hearts.clear();sizes.disconnect();$('.rows').replaceChildren();$('.favorites').setAttribute('aria-pressed',String(onlySaved));
    $('.count').textContent=matches.length+' of '+catalog.length+' decks';
    root.querySelectorAll('.tile').forEach(b=>b.setAttribute('aria-pressed',String(b.value===theme.value)));
    root.querySelectorAll('.views .chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    const filtering=!!(term||theme.value||view||onlySaved);
    results.hidden=!filtering;
    if(filtering){
      const parts=[onlySaved?'Your favorites':'',theme.value,view==='lesson'?'Has a lesson':view==='free'?'Free samples':'',term?'“'+search.value.trim()+'”':''].filter(Boolean);
      results.querySelector('h2').textContent=(parts.join(' · ')||'Your matches')+' · '+matches.length+(matches.length===1?' deck':' decks');
      const g=results.querySelector('.grid');g.replaceChildren();
      if(matches.length)g.append(...matches.map(card));else g.append(node('p','empty',onlySaved?'No favorites match yet. Tap the heart on a deck to save it.':'No matching decks. Try another theme, or clear your filters.'));
      if(jump){scrollTo(results);results.classList.remove('flash');void results.offsetWidth;results.classList.add('flash')}
      return}
    seasonBand();
    const fav=sorted.filter(d=>saved.has(d.id));
    if(fav.length){const f=fav[0],more=[];for(const x of fav)for(const n of x.pairsWith){const m=catalog.find(c=>c.name.toLowerCase()===n.toLowerCase());if(m&&!saved.has(m.id)&&!more.includes(m))more.push(m)}shelf('Because you saved '+f.theme,more,'Kindred decks to your favorites.','v-picks')}
    else{const picks=[];for(const d of [...spotlight,...drops])for(const x of [d,...d.pairsWith.map(n=>catalog.find(c=>c.name.toLowerCase()===n.toLowerCase()))])if(x&&!picks.includes(x))picks.push(x);shelf('Our picks this month',picks,'Where we’d start if we were you.','v-picks')}
    shelf('Just landed',sorted.filter(d=>d.added).slice(0,10),'The newest decks in the library.','v-new');
    shelf('Exclusives',sorted.filter(d=>d.exclusive),'Made by Tweak Your Geek. You won’t find these anywhere else.','v-excl');
    const used=new Set();COLLECTIONS.forEach(([t,sub,ths],i)=>{const items=sorted.filter(d=>ths.includes(d.theme));items.forEach(d=>used.add(d.id));shelf(t,items,sub,'v-c'+i,BANNERS[i])});
    shelf('More to explore',sorted.filter(d=>!used.has(d.id)),'','v-more');
  }
  search.oninput=()=>render(false);theme.onchange=()=>render(true);
  $('.favorites').onclick=()=>{onlySaved=!onlySaved;render(true)};
  $('.clear').onclick=()=>{search.value=theme.value='';view='';onlySaved=false;render(false);scrollTo($('#v-find'))};

  // ---- a deck opens in a panel under its own shelf ----
  function closeSheet(refocus){if(!sheet)return;sheet.remove();if(sheetOpener){sheetOpener.setAttribute?.('aria-expanded','false');if(refocus&&sheetOpener.isConnected)sheetOpener.focus()}sheet=null;sheetOpener=null}
  function placeSheet(panel,anchor){
    const grid=anchor.closest('.grid'),rail=anchor.closest('.rail');
    if(grid){const kids=[...grid.children].filter(k=>k!==panel),i=kids.indexOf(anchor.closest('.card')||anchor);let end=i;if(i>=0)while(end+1<kids.length&&kids[end+1].offsetTop===kids[i].offsetTop)end++;(kids[end]||grid.lastElementChild).after(panel);return}
    if(rail){rail.after(panel);return}
    anchor.after(panel)}
  function syncFav(){const b=sheet.querySelector('.favDetail'),on=saved.has(sheet.deck.id);b.textContent=on?'♥ Saved to favorites':'♡ Save to favorites';b.setAttribute('aria-pressed',String(on))}
  function openDeck(d,anchor,opener){
    const keep=sheet&&sheet.anchor===anchor?sheet:null;
    if(sheet&&!keep&&sheet.deck===d&&sheetOpener===opener){closeSheet(true);return}
    const lesson=lessonUrl(d),free=isFree(d),panel=node('section','sheet');panel.deck=d;panel.anchor=anchor;panel.tabIndex=-1;panel.setAttribute('aria-label',d.name+' details');
    const art=node('span','sheetArt');if(d.swatches.length)art.style.background=d.swatches[0];art.append(cardArt(d));
    const info=node('div'),title=node('h3','',d.name),themeBtn=button('themeLink',d.theme,()=>{onlySaved=false;view='';search.value='';theme.value=d.theme;render(true)});themeBtn.title='See every deck in this theme';
    const access=node('div','access'),acts=node('div','actions');
    let why='',head='';
    if(lesson){head='This deck has a lesson in your course.';why='The lesson holds the card draw, ideas for using the cards, and a place to listen.';const a=node('a','primary','Open the lesson');a.href=lesson;a.target='_top';acts.append(a);if(free){const b=node('a','secondary','Draw a free card');b.href=d.drawUrl;b.target='_blank';b.rel='noopener';acts.append(b)}}
    else if(free){head='A free sample. Anyone can draw from it.';why='Open to everyone.';const a=node('a','primary','Draw a free card');a.href=d.drawUrl;a.target='_blank';a.rel='noopener';acts.append(a)}
    else if(ANY_DECK_LESSON){head='Members draw from this deck inside the course.';why='Open the draw lesson and pick this deck. Sign in first if asked.';const a=node('a','primary','Members: open in the course');a.href=ANY_DECK_LESSON+'?deck='+encodeURIComponent(d.widgetKey||'');a.target='_top';acts.append(a)}
    else{head='This deck opens as a card draw.';why='';const a=node('a','primary','Draw from this deck');a.href=d.drawUrl;a.target='_blank';a.rel='noopener';acts.append(a)}
    access.append(node('strong','',head));if(why)access.append(why);
    const fav=button('favDetail','',()=>updateSaved(d));acts.append(fav);
    const dl=node('dl','details'),date=d.added?new Date(d.added+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'}):'';
    for(const [k,v] of [['Added',date],['Theme',d.theme],['Season',d.season]]){if(!v)continue;const row=node('div');row.append(node('dt','',k),node('dd','',v));dl.append(row)}
    const sw=node('div','swatches');sw.setAttribute('aria-label','Deck colors');for(const hex of d.swatches){const s=node('span','dot');s.style.backgroundColor=hex;s.title=hex;s.setAttribute('role','img');s.setAttribute('aria-label',hex);sw.append(s)}
    info.append(title,themeBtn,access,acts,dl,sw);
    const grid=node('div','sheetGrid');grid.append(art,info);panel.append(grid);
    const pairs=d.pairsWith.map(name=>catalog.find(x=>x.name.toLowerCase()===name.toLowerCase()&&x.id!==d.id)).filter(Boolean);
    if(pairs.length){const p=node('div','pairs');p.append(node('h4','','Kindred decks'));const bar=node('div','pairBar');for(const x of pairs){const b=button('','',()=>openDeck(x,anchor,opener));b.append(node('span','',x.name));const t=tags(x)[0];if(t)b.append(t);bar.append(b)}p.append(bar);panel.append(p)}
    const x=button('pill round closeX','×',()=>closeSheet(true));x.setAttribute('aria-label','Close deck details');panel.append(x);
    if(keep){const at=keep.nextSibling,parent=keep.parentNode;keep.replaceWith(panel)}else{closeSheet();placeSheet(panel,anchor)}
    sheet=panel;sheetOpener=opener||sheetOpener;if(opener)opener.setAttribute?.('aria-expanded','true');syncFav();
    scrollTo(panel);panel.focus({preventScroll:true});
  }
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet)closeSheet(true)});

  for(const [label,id,hot] of [['This season','v-season',1],['Our picks','v-picks'],['Just landed','v-new'],...(sorted.some(d=>d.exclusive)?[['Exclusives','v-excl']]:[]),...COLLECTIONS.map(([t],i)=>[t,'v-c'+i]),['All themes','v-themes']]){const b=button(hot?'hot':'',label,()=>{if(search.value||theme.value||view||onlySaved){search.value=theme.value='';view='';onlySaved=false;render(false)}const el=root.getElementById(id);if(el)scrollTo(el)});$('.topnav').append(b)}
  render(false);
})();
