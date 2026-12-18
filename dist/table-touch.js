'use strict';
// Native scrolling owns the gesture. Only suppress a synthetic tap after a swipe;
// never capture pointers, prevent touchmove, or replace trackpad/wheel scrolling.
(()=>{
 const surfaces='.ops-table-scroll,.ops-mobile-list,.content .tablewrap,.atlas-route-list';
 let gesture=null;
 document.addEventListener('pointerdown',e=>{
  if(!['touch','pen'].includes(e.pointerType)){gesture=null;return}
  const surface=e.target.closest(surfaces);
  gesture=surface?{id:e.pointerId,x:e.clientX,y:e.clientY,surface,moved:false,ended:0}:null;
 },{passive:true,capture:true});
 document.addEventListener('pointermove',e=>{
  if(gesture?.id===e.pointerId&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>10)gesture.moved=true;
 },{passive:true,capture:true});
 const finish=e=>{if(gesture?.id===e.pointerId){if(Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>10)gesture.moved=true;gesture.ended=Date.now()}};
 document.addEventListener('pointerup',finish,{passive:true,capture:true});
 document.addEventListener('pointercancel',finish,{passive:true,capture:true});
 document.addEventListener('click',e=>{
  if(e.detail===0||!gesture?.moved||!gesture.ended||Date.now()-gesture.ended>650||!gesture.surface.contains(e.target))return;
  e.preventDefault();e.stopImmediatePropagation();gesture=null;
 },true);
})();
