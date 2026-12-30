// Paints first light over a dark horizon: tall curtains of colour, gold at the ground, blue at the top.
export function landscape(){
 const canvas=document.querySelector('#land canvas'),w=canvas.width=900,h=canvas.height=520
 const c=canvas.getContext('2d'),img=c.createImageData(w,h),d=img.data
 let seed=11
 const rand=()=>(seed=(seed*16807)%2147483647)/2147483647
 const knots=Array.from({length:512},rand)
 const noise=x=>{const i=Math.floor(x),f=x-i,t=f*f*(3-2*f);return knots[i&511]*(1-t)+knots[(i+1)&511]*t}
 // Colour by height above the ground, as [height, r, g, b].
 const ramp=[[0,255,206,128],[.1,250,150,84],[.26,206,84,82],[.45,122,58,120],[.68,48,48,116],[1,6,8,26],[9,0,0,0]]
 const hills=x=>.075+.035*noise(x/170+40)+.012*noise(x/31+90)+.003*noise(x/6)
 for(let x=0;x<w;x++){
  const ground=hills(x)
  for(let y=0;y<h;y++){
   const up=1-y/h-ground,o=(y*w+x)*4
   d[o+3]=255
   if(up<0)continue
   const s=x+up*70 // the curtains lean a little
   const fold=.55*noise(s/120)+.3*noise(s/38+20)+.15*noise(s/11+60)
   const tall=(.5+.75*fold)*(1-.42*((x-w*.62)/(w*.62))**2)
   const v=Math.max(0,up/tall),i=ramp.findIndex(k=>k[0]>v),[a,b]=[ramp[i-1],ramp[i]],t=(v-a[0])/(b[0]-a[0])
   const light=(.5+.62*fold)*(1-.35*Math.min(1,v)*noise(s/7)),grit=(rand()-.5)*5
   // The page is black, so fading the top to black here saves the browser a mask on every frame.
   const fade=Math.min(1,y/h/.45)
   for(let k=0;k<3;k++)d[o+k]=((a[k+1]+(b[k+1]-a[k+1])*t)*light+grit)*fade
  }
 }
 c.putImageData(img,0,0)
}
