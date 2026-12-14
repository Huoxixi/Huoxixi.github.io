'use strict';

// Preserve the gallery position when a reader follows “全部项目”.
// The browser handles normal Back/Forward navigation and fragment links.
const galleryKey='dxy.portfolio.gallery';
document.querySelectorAll('.tile-link').forEach(link=>{
  link.addEventListener('click',()=>{
    try{
      sessionStorage.setItem(galleryKey,JSON.stringify({
        scroll:window.scrollY,
        width:innerWidth,
        id:link.closest('.tile').id
      }));
    }catch{ /* Storage may be disabled for local pages. */ }
  });
});
window.addEventListener('pageshow',event=>{
  try{
    const saved=JSON.parse(sessionStorage.getItem(galleryKey));
    if (!saved) return;
    sessionStorage.removeItem(galleryKey);
    if (location.hash || event.persisted || performance.getEntriesByType('navigation')[0]?.type!=='navigate') return;
    if (saved.width===innerWidth) window.scrollTo(0,saved.scroll);
    else document.getElementById(saved.id)?.scrollIntoView({block:'center'});
  }catch{ /* Keep native history behaviour. */ }
});
