"use strict";
(()=>{
 const root=document.documentElement,bar=document.getElementById("bar");
 let tabs;
 function measure(){
  root.style.setProperty("--bar-h",bar.offsetHeight+"px");
  if(tabs)root.style.setProperty("--tabs-h",tabs.offsetHeight+"px");
 }
 const watch=typeof ResizeObserver==="function"?new ResizeObserver(measure):null;
 function bind(){
  const next=document.querySelector(".tabs");
  if(tabs===next)return;
  if(watch&&tabs)watch.unobserve(tabs);
  tabs=next;
  if(watch&&tabs)watch.observe(tabs);
  measure();
 }
 if(watch)watch.observe(bar);
 bind();
 new MutationObserver(bind).observe(document.getElementById("main"),{childList:true});
 window.addEventListener("resize",measure);
})();