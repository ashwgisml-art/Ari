/* Data layer events are ready for an analytics property; no external analytics is enabled. */
window.dataLayer=window.dataLayer||[];
document.addEventListener('click',function(e){const a=e.target.closest('a');if(!a)return;if(a.hostname==='wa.me'){window.dataLayer.push({event:'whatsapp_click',page_path:location.pathname});}if(a.closest('.booking-menu-links'))a.closest('details').removeAttribute('open');});
document.addEventListener('submit',function(e){if(e.target.matches('.inquiry-form'))window.dataLayer.push({event:'whatsapp_inquiry_started',page_path:location.pathname});},true);