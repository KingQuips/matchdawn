// Buttons lean toward a nearby mouse and spring back. Touch and reduced motion are left alone.
const reach=36,still=matchMedia('(prefers-reduced-motion: reduce)'),springs=new Map()
let mouse=null,frame=0,last=0
function nearest(){
 if(!mouse||still.matches)return
 let best,gap=reach
 for(const el of (document.querySelector('dialog[open]')??document).querySelectorAll('button:not(:disabled)')){
  const r=el.getBoundingClientRect()
  if(!r.width)continue
  // Measure from where the button rests, or it would chase its own movement.
  const s=springs.get(el),x=mouse.x-(r.left+r.width/2-(s?.x??0)),y=mouse.y-(r.top+r.height/2-(s?.y??0))
  const d=Math.hypot(Math.max(Math.abs(x)-r.width/2,0),Math.max(Math.abs(y)-r.height/2,0))
  if(d<gap){gap=d;best={el,r,x,y}}
 }
 if(!best)return
 const {el,r,x,y}=best,pull=Math.min(14,r.height*.24)*(1-gap/reach),lean=(v,size)=>pull*Math.max(-1,Math.min(1,v/(size/2)))
 return {el,x:lean(x,r.width),y:lean(y,r.height)}
}
function step(now){
 const dt=Math.min(.033,(now-last)/1000)/4,goal=nearest();last=now;frame=0
 if(goal&&!springs.has(goal.el)){
  springs.set(goal.el,{x:0,y:0,vx:0,vy:0})
  // Its own layer, so moving it slides a finished picture instead of redrawing it every frame.
  goal.el.style.willChange='translate'
 }
 let moving=false
 for(const [el,s] of springs){
  const on=goal?.el===el,tx=on?goal.x:0,ty=on?goal.y:0
  // Pulled in without overshoot; let go with a little bounce. X and Y are separate springs.
  const w=2*Math.PI/(on?.28:.42),c=2*(on?1:.55)*w
  for(let i=0;i<4;i++){
   s.vx+=(w*w*(tx-s.x)-c*s.vx)*dt;s.x+=s.vx*dt
   s.vy+=(w*w*(ty-s.y)-c*s.vy)*dt;s.y+=s.vy*dt
  }
  const rest=Math.abs(tx-s.x)+Math.abs(ty-s.y)<.05&&Math.abs(s.vx)+Math.abs(s.vy)<.5
  if(!el.isConnected||(rest&&!on)){el.style.translate=el.style.willChange='';springs.delete(el);continue}
  el.style.translate=s.x.toFixed(2)+'px '+s.y.toFixed(2)+'px'
  moving||=!rest
 }
 if(moving)frame=requestAnimationFrame(step)
}
function wake(){if(!frame&&(mouse||springs.size)){last=performance.now();frame=requestAnimationFrame(step)}}
export function magnet(){
 addEventListener('pointermove',e=>{mouse=e.pointerType==='mouse'?{x:e.clientX,y:e.clientY}:null;wake()},{passive:true})
 document.documentElement.addEventListener('pointerleave',()=>{mouse=null;wake()})
 addEventListener('scroll',wake,{passive:true,capture:true})
}
