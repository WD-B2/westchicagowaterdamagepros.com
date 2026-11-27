(function(){
'use strict';
var root=document.documentElement;
var tog=document.getElementById('mob-toggle');
var drawer=document.getElementById('mob-drawer');
var overlay=document.querySelector('.mob-overlay');
var closeBtn=document.querySelector('.mob-close');
function openMenu(){drawer.hidden=false;void drawer.offsetWidth;drawer.classList.add('open');overlay.classList.add('open');tog.setAttribute('aria-expanded','true');root.style.overflow='hidden';if(closeBtn){closeBtn.focus();}}
function closeMenu(){drawer.classList.remove('open');overlay.classList.remove('open');tog.setAttribute('aria-expanded','false');root.style.overflow='';setTimeout(function(){if(!drawer.classList.contains('open')){drawer.hidden=true;}},280);}
if(tog&&drawer&&overlay){
tog.addEventListener('click',function(){if(drawer.classList.contains('open')){closeMenu();}else{openMenu();}});
overlay.addEventListener('click',closeMenu);
if(closeBtn){closeBtn.addEventListener('click',closeMenu);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('open')){closeMenu();tog.focus();}});
drawer.addEventListener('click',function(e){if(e.target.tagName==='A'){closeMenu();}});
window.addEventListener('resize',function(){if(window.innerWidth>768&&drawer.classList.contains('open')){closeMenu();}});
}
var qs=document.querySelectorAll('.faq-q');
for(var i=0;i<qs.length;i++){(function(q){
var a=q.nextElementSibling;
q.addEventListener('click',function(){
var open=q.getAttribute('aria-expanded')==='true';
q.setAttribute('aria-expanded',open?'false':'true');
if(open){a.classList.remove('open');a.style.maxHeight='';}else{a.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}
});})(qs[i]);}
if(qs.length){qs[0].click();}
})();
