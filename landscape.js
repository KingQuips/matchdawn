// Paints first light over a dark horizon: tall curtains of colour, gold at the ground, blue at the top.
// Two paintings lie on top of each other and CSS moves them, so the browser never has to paint again.
export function landscape(){
 const land=document.querySelector('#land'),[one,two,front]=land.querySelectorAll('canvas')
 curtains(one,11);curtains(two,29)
 const w=front.width=900,h=front.height=520,c=front.getContext('2d'),noise=waves(11)
 c.moveTo(0,h)
 for(let x=0;x<=w;x++)c.lineTo(x,h*(1-.075-.035*noise(x/170+40)-.012*noise(x/31+90)-.003*noise(x/6)))
 c.lineTo(w,h);c.fill()
 // Rest while scrolled out of view, which saves a phone's battery.
 new IntersectionObserver(([e])=>land.classList.toggle('away',!e.isIntersecting)).observe(land)
}
function random(seed){return ()=>(seed=(seed*16807)%2147483647)/2147483647}
function waves(seed){
 const knots=Array.from({length:512},random(seed))
 return x=>{const i=Math.floor(x),f=x-i,t=f*f*(3-2*f);return knots[i&511]*(1-t)+knots[(i+1)&511]*t}
}
function curtains(canvas,seed){
 const w=canvas.width=780,h=canvas.height=300,c=canvas.getContext('2d'),img=c.createImageData(w,h),d=img.data
 const noise=waves(seed),rand=random(seed)
 // Colour by height above the ground, as [height, r, g, b].
 const ramp=[[0,255,206,128],[.1,250,150,84],[.26,206,84,82],[.45,122,58,120],[.68,48,48,116],[1,6,8,26],[9,0,0,0]]
 for(let px=0;px<w;px++){
  // The painting is half as wide again as the screen (0 to 900), to leave room for moving.
  const x=px/w*1350-225,glow=1-.42*((x-558)/558)**2
  for(let y=0;y<h;y++){
   const up=Math.max(0,.93-y/h),o=(y*w+px)*4
   const s=x+500+up*70 // the curtains lean a little
   const fold=.55*noise(s/120)+.3*noise(s/38+20)+.15*noise(s/11+60)
   const v=up/((.5+.75*fold)*Math.max(.3,glow)),i=ramp.findIndex(k=>k[0]>v),[a,b]=[ramp[i-1],ramp[i]],t=(v-a[0])/(b[0]-a[0])
   const light=(.5+.62*fold)*(1-.35*Math.min(1,v)*noise(s/7)),grit=(rand()-.5)*5
   // The page is black, so fading the top to black here saves the browser a mask on every frame.
   const fade=Math.min(1,y/h/.45)
   for(let k=0;k<3;k++)d[o+k]=((a[k+1]+(b[k+1]-a[k+1])*t)*light+grit)*fade
   d[o+3]=255
  }
 }
 c.putImageData(img,0,0)
}
