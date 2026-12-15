/* Claim Checker icon registry — custom SVG icons, zero emoji UI (UMD). */
(function(root,factory){if(typeof module!=="undefined"&&module.exports)module.exports=factory();else root.ClaimIcons=factory();})(typeof self!=="undefined"?self:this,function(){
"use strict";var F=' fill="currentColor" stroke="none"';
var ICONS={
shield:'<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.6"/>',
shieldAlert:'<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="M12 8.2v4.4M12 15.8h.01" stroke-width="2.3"/>',
scanText:'<circle cx="10.8" cy="10.8" r="6.6"/><path d="m20.6 20.6-4.9-4.9"/><path d="M7.6 8.6h6.4M7.6 11.4h4.4M7.6 14.2h5.4"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
clipboard:'<rect x="5.5" y="4.5" width="13" height="17" rx="2.2"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0"/><path d="M9 11h6M9 14.5h4"/>',
listCheck:'<path d="m3.5 6 1.6 1.6L8.2 4.5M3.5 12.5l1.6 1.6 3.1-3.1M3.5 19l1.6 1.6 3.1-3.1"/><path d="M11.5 6h9M11.5 12.5h9M11.5 19h9"/>',
scale:'<path d="M12 4v16M8 20h8"/><path d="M12 6.5 5 8l7-1.5L19 8"/><path d="M5 8 2.8 13a3.4 3.4 0 0 0 4.4 0Z"/><path d="m19 8-2.2 5a3.4 3.4 0 0 0 4.4 0Z"/><circle cx="12" cy="4" r="1.3"/>',
stop:'<path d="M8.2 3.5h7.6l4.7 4.7v7.6l-4.7 4.7H8.2l-4.7-4.7V8.2Z"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>',
coins:'<circle cx="9" cy="9" r="5.5"/><path d="M14.8 5.6a5.5 5.5 0 1 1-4.6 8.9"/><path d="M9 6.8v4.4M7.6 8h2.8M7.6 10h2.8"/>',
coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.8 9.2c.6-.8 3.8-.8 4.4 0 .5.7-.2 1.6-2.2 2s-2.7 1.3-2.2 2c.6.8 3.8.8 4.4 0"/>',
eye:'<path d="M2.5 12S6 5.2 12 5.2 21.5 12 21.5 12 18 18.8 12 18.8 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="1"'+F+'/>',
flag:'<path d="M5 21V4"/><path d="M5 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',
book:'<path d="M5 3.5h13.5A1.5 1.5 0 0 1 20 5v14.5a1.5 1.5 0 0 1-1.5 1.5H5Z"/><path d="M5 3.5v17"/><path d="M9 8h7M9 11.5h5"/>',
copy:'<rect x="8.5" y="8.5" width="11" height="12" rx="2"/><path d="M15.5 8.5v-3A1.5 1.5 0 0 0 14 4H6A1.5 1.5 0 0 0 4.5 5.5v10A1.5 1.5 0 0 0 6 17h2.5"/>',
check:'<path d="m4.5 12.5 5 5L19.5 6.5"/>',
checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.4 9.5"/>',
xCircle:'<circle cx="12" cy="12" r="9"/><path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6"/>',
alert:'<path d="M12 3.5 2.8 20h18.4Z"/><path d="M12 9.5v5M12 17.4h.01" stroke-width="2.3"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01" stroke-width="2.3"/>',
trash:'<path d="M4 6.5h16M9.5 6V4.2A1.2 1.2 0 0 1 10.7 3h2.6a1.2 1.2 0 0 1 1.2 1.2V6"/><path d="M6 6.5 7 19a1.8 1.8 0 0 0 1.8 1.7h6.4A1.8 1.8 0 0 0 17 19l1-12.5"/><path d="M10 10.5v6M14 10.5v6"/>',
lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/><path d="M12 14.8v2"/>',
key:'<circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16.5 7l3 3M13.8 9.7l2.4 2.4"/>',
wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h12A1.5 1.5 0 0 1 20 6.5v1"/><path d="M4 7.5V18a2 2 0 0 0 2 2h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 19 9H6.5A2.5 2.5 0 0 1 4 6.5Z"/><circle cx="16.8" cy="14.2" r="1.15"'+F+'/>',
megaphone:'<path d="m3.5 10.5 13-5.5v13l-13-5.5Z"/><path d="M7 12.5v4a2 2 0 0 0 4 0v-2.6"/><path d="M19.5 9.5a4 4 0 0 1 0 5"/>',
timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.8v3.7l2.6 1.8M9.5 2.8h5M12 2.8v3.2"/>',
sparkles:'<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
arrow:'<path d="M4 12h15M14 6l6 6-6 6"/>'
};
function icon(name,size){return '<svg class="ic" width="'+(size||20)+'" height="'+(size||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(ICONS[name]||ICONS.shield)+'</svg>';}
function hydrate(scope){(scope||document).querySelectorAll('[data-icon]').forEach(function(el){el.innerHTML=icon(el.getAttribute('data-icon'),Number(el.getAttribute('data-icon-size'))||20);});}
return{ICONS:ICONS,icon:icon,hydrate:hydrate};
});
