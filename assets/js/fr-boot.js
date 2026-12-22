/* below-the-fold background photos wait until their section is near (fr-main.js adds .bgr); without JS they load as usual */
document.documentElement.classList.add('lzbg');
/* Explorer tab: the opener passes "#tcx=<index>.<theme>" (or window.name "tcx:<index>:<theme>") */
(function(){var m=/tcx=(-?\d+)\.(light|dark)/.exec(location.hash)||/^tcx:(-?\d+):(light|dark)$/.exec(window.name||'');
  if(m){window.__EXPLORE=+m[1];window.__THEME=m[2];document.documentElement.setAttribute('data-theme',m[2]);document.documentElement.classList.add('ux-solo');}
  var l=document.querySelector('link[rel="preload"][as="style"][data-swap]');if(l)l.rel='stylesheet';})();
(function(){var t;try{t=localStorage.getItem('tc-theme')}catch(e){}t=window.__THEME||'light';document.documentElement.setAttribute('data-theme',t);var d=document.querySelector('.hbg-img.day'),n=document.querySelector('.hbg-img.night'),a=t==='light'?d:n,b=a===d?n:d;function set(i){if(i&&!i.getAttribute('srcset')&&i.dataset.srcset)i.setAttribute('srcset',i.dataset.srcset);}try{a.fetchPriority='high';a.loading='eager';}catch(e){}function later(){setTimeout(function(){set(b)},1500)}function go(){set(a);if(document.readyState==='complete')later();else addEventListener('load',later);}/* v86: the explorer tab (ux-solo) hides the hero, so its photos wait until the visitor leaves the explorer for the page */if(document.documentElement.classList.contains('ux-solo'))addEventListener('tc:solo-end',go,{once:true});else go();try{new MutationObserver(function(){var v=document.documentElement.getAttribute('data-theme');if(v===t)return;t=v;set(d);set(n)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});}catch(e){}})();
/* India / UAE switch (v83): the "See our UAE page" and "See our India page" links in the footer and the phone menu.
   The visitor's choice is kept for 180 days in a cookie, tc_uae or tc_india, which the rules in netlify.toml read
   before the country, so a visitor in the UAE who picks the India page isn't sent back to /ae. The link itself
   then opens the other page. This file runs early, so the cookie is set even if the page is still loading. */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-set-region]');if(!a)return;
  var ae=a.getAttribute('data-set-region')==='ae',end='; path=/; samesite=lax'+(location.protocol==='https:'?'; secure':'');
  try{document.cookie=(ae?'tc_uae':'tc_india')+'=1; max-age=15552000'+end;document.cookie=(ae?'tc_india':'tc_uae')+'=; max-age=0'+end;}catch(_){}},true);
