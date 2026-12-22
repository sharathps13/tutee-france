/* "Wait! Are you sure you want to go?" — a styled reminder card shown when a visitor heads for the exit.
   Browsers do not let any page restyle, reword or replace the built-in "Leave site?" dialog that appears on
   closing or reloading a tab, so this page does not ask for that dialog at all. Instead the card appears while
   the visitor heads for the close button: when the mouse leaves the page upwards, through the top edge, towards
   the tabs and the close button. Pages are never told when a tab is actually being closed, so that move is the
   signal. Phones have no such move, so the card never shows on them (v80; it used to show when a phone visitor
   came back to the tab). It shows at most once per visit, never in the first 6 seconds, never while a mouse
   button is held (dragging or selecting) and never after the profile review was requested. */
(function(){
  'use strict';
  var KEY='tc_fr_leave_shown',LEAD='tc_fr_lead_done',t0=Date.now(),shown=false,modal=null,lastFocus=null,engaged=false;
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return null;}}
  function sent(){try{var d=JSON.parse(localStorage.getItem(LEAD)||'null');return !!(d&&!d.preview&&Date.now()-d.at<30*864e5);}catch(e){return false;}}
  var form=document.getElementById('enq');
  if(form){['focusin','input','pointerdown'].forEach(function(ev){form.addEventListener(ev,function(){engaged=true;});});}
  function ok(){if(shown||ss(KEY))return false;if(Date.now()-t0<6000)return false;if(sent())return false;
    if(!document.getElementById('enq'))return false;     /* form already replaced by the thank-you card */
    var ux=document.getElementById('ux');if(ux&&!ux.hidden)return false;
    return true;}
  function close(){if(!modal)return;var m=modal;modal=null;m.classList.remove('on');document.removeEventListener('keydown',onKey,true);
    setTimeout(function(){m.remove();},260);if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true});}catch(e){}}
  function onKey(e){if(!modal)return;if(e.key==='Escape'){e.preventDefault();close();return;}
    if(e.key==='Tab'){var f=modal.querySelectorAll('button'),a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}}
  function finish(){close();
    var vis=function(el){return el&&!el.closest('[hidden]');},
        need=['f-name','f-phone','f-email'].map(function(id){return document.getElementById(id);}).filter(function(i){return vis(i)&&!i.value.trim();})[0]||document.getElementById('f-name');
    if(window.__goEnq)window.__goEnq();else{var sec=document.getElementById('enquire');if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'});}
    setTimeout(function(){try{need&&need.focus({preventScroll:true});}catch(e){}},900);}
  function show(){
    if(!ok())return;shown=true;ss(KEY,'1');lastFocus=document.activeElement;
    var nm=document.getElementById('f-name'),first=nm?(nm.value.trim().split(/\s+/)[0]||''):'';
    modal=document.createElement('div');modal.className='lv-wrap';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','lv-h');modal.setAttribute('aria-describedby','lv-p');
    modal.innerHTML='<div class="lv-card"><button class="lv-x" type="button" aria-label="Close">&times;</button>'
      +'<div class="lv-top"><div class="lv-ic" aria-hidden="true">&#9992;&#xFE0F;</div><h2 id="lv-h"></h2><p id="lv-p">Your free France profile review is just a few seconds away.</p></div>'
      +'<div class="lv-body"><ul class="lv-list"><li>A one-to-one call with a France advisor</li><li>Your shortlist, scholarships and visa steps, planned</li><li>No fees, and no obligation</li></ul>'
      +'<button class="lv-go" type="button"></button><button class="lv-no" type="button">No thanks, I’ll leave</button></div></div>';
    modal.querySelector('#lv-h').textContent=first?('Wait, '+first+'! Are you sure you want to go?'):'Wait! Are you sure you want to go?';
    modal.querySelector('.lv-go').textContent=engaged?'Finish my enquiry':'Request my France profile review';
    modal.addEventListener('click',function(e){if(e.target===modal)close();});
    modal.querySelector('.lv-x').addEventListener('click',close);
    modal.querySelector('.lv-no').addEventListener('click',close);
    modal.querySelector('.lv-go').addEventListener('click',finish);
    document.body.appendChild(modal);document.addEventListener('keydown',onKey,true);
    requestAnimationFrame(function(){requestAnimationFrame(function(){if(modal)modal.classList.add('on');});});
    modal.querySelector('.lv-go').focus({preventScroll:true});
  }
  /* exit intent, mouse only: the pointer leaves the page through the top edge while moving up */
  var fine=!window.matchMedia||matchMedia('(hover:hover) and (pointer:fine)').matches,lastY=null;
  document.addEventListener('mousemove',function(e){lastY=e.clientY;},{passive:true});
  document.addEventListener('mouseout',function(e){if(!fine||e.relatedTarget||e.buttons)return;
    if(e.clientY<=0&&(lastY===null||lastY<=80))show();});
  window.__tcLeave=show; /* for testing */
})();
