// Birds sit above the canvas so they can move. Positions use the same 1440 × 940 frame as the painting.
const birds=[[118,358,1.05,-.17],[173,310,.86,.2],[205,348,.6,-.21],[75,324,.56,-.12],[1220,280,.76,.16],[1270,305,.53,-.2]]
const bird=([x,y,s,a],i)=>`<svg viewBox="-13 -7 27 10" style="left:${(x-13*s)/14.4}%;top:${(y-7*s)/9.4}%;width:${27*s/14.4}%;rotate:${a}rad;--i:${i}"><path d="M-12-4Q-5-4 0 0 5-6 13-6 4-3 1 2.5L-1 2Q-5-2-12-4"/></svg>`
export function landscape(){
  document.querySelector('.birds').innerHTML=birds.map(bird).join('')
  const canvas = document.querySelector('canvas')
  let last = '', queued
  function paint(){
    const width = canvas.clientWidth, height = canvas.clientHeight
    const ratio = Math.min(2, Math.max(window.devicePixelRatio, 1.25),2200/width)
    const w = Math.ceil(width*ratio), h = Math.ceil(height*ratio)
    if (last===w+' '+h || !w || !h) return
    last=w+' '+h
    canvas.width=w; canvas.height=h
    const c=canvas.getContext('2d',{alpha:false})
    let seed=5003
    const rand=()=> (seed=seed*16807%2147483647)/2147483647
    c.scale(w/1440,h/940)
    function grad(a,b,colors) {
      const g=c.createLinearGradient(0,a,0,b)
      colors.forEach(([pos,color])=>g.addColorStop(pos,color))
      return g
    }
    c.fillStyle=grad(0,940,[[0,'#fcfaf6'],[.26,'#fffaf3'],[.54,'#ffeed7'],[.77,'#ffdbac'],[1,'#fff4df']])
    c.fillRect(0,0,1440,940)
    function haze(x,y,sx,sy,color){
      c.save(); c.translate(x,y); c.scale(sx,sy)
      const g=c.createRadialGradient(0,0,0,0,0,1)
      g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
      c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
    }
    haze(720,635,790,550,'#fffdf7ff')
    haze(1310,478,250,255,'#ffbb6c66')
    c.save()
    c.translate(1333,462);c.scale(Math.min(1,1440*h/(940*w)),Math.min(1,940*w/(1440*h)))
    c.fillStyle=grad(-75,75,[[0,'#ffb268'],[.8,'#ffd18c'],[1,'#ffdfa8']])
    c.beginPath();c.arc(0,0,74,0,Math.PI*2);c.fill();c.restore()
    for(let [x,y,s] of [[-30,345,1.6],[150,445,1],[1450,425,1.35],[1290,487,1.2],[45,538,1.9],[1370,333,.8]]){
      for(let j=0;j<20;j++) haze(x+160*(rand()-.5)*s,y+rand()*12,rand()*200*s,rand()*13*s,'#fffcf42e')
    }
    // Silhouettes follow smooth ridgelines with progressively finer rock detail.
    function ridge(knots,rough,top,base,low){
      const noise=[]
      for (let step=65;step>0.45;step/=2) noise.push([step,Array.from({length:Math.ceil(1440/step)+2},()=>rand()-.5)])
      c.beginPath();c.moveTo(0,960)
      let m=0
      for(let i=0;i<=w;i++){
        const x=i*1440/w
        if (x>knots[m+1][0]) m++
        const [x0,y0]=knots[m], [x1,y1]=knots[m+1], t=(x-x0)/(x1-x0)
        let y=y0+(y1-y0)*(t*.4+.6*t*t*(3-2*t))
        for(const [s,f] of noise){
          const a=x/s,k=Math.floor(a)
          y+=rough*(f[k]+(a-k)*(f[k+1]-f[k]))*(s/65)**.74
        }
        c.lineTo(x,y)
      }
      c.lineTo(1440,960);c.closePath()
      c.fillStyle=grad(low,955,[[0,top],[1,base]])
      c.fill()
    }
    ridge([[0,447],[105,489],[150,480],[335,575],[700,790],[1010,600],[1180,560],[1250,490],[1300,515],[1440,453]],20,'#ffcf99','#ffeaca',465)
    ridge([[0,493],[65,523],[110,564],[200,591],[460,730],[630,824],[860,812],[1190,583],[1320,544],[1440,495]],18,'#ffba80','#ffedcd',509)
    ridge([[0,539],[70,594],[169,621],[320,710],[593,850],[750,875],[1020,763],[1180,617],[1283,602],[1380,580],[1440,557]],15,'#ffa56d','#ffddaf',557)
    ridge([[0,627],[108,651],[209,692],[363,796],[540,870],[734,896],[900,851],[1120,713],[1210,679],[1333,653],[1440,597]],13,'#ff8753','#ffcc96',610)
    ridge([[0,693],[90,733],[149,732],[259,777],[363,861],[488,891],[658,958],[740,955],[977,853],[1110,803],[1260,718],[1336,716],[1440,661]],13,'#fa6e41','#ffa76e',665)
    ridge([[0,735],[93,792],[186,806],[319,882],[480,940],[668,1000],[895,977],[1050,899],[1180,818],[1307,803],[1440,735]],11,'#df512c','#ff8851',745)
    ridge([[0,822],[103,840],[188,899],[370,975],[1080,975],[1190,926],[1255,900],[1388,838],[1440,828]],9,'#bd4128','#f45a30',824)
    haze(718,850,605,500,'#fff9eeff')
    haze(718,940,496,410,'#fff8eedd')
    const pixels=c.getImageData(0,0,w,h),p=pixels.data
    for(let i=0;i<p.length;i+=4){
      const mag=5+Math.min(38,(250-p[i+1])*.28)
      const n=mag*(rand()+rand()-1)
      p[i]+=n;p[i+1]+=n;p[i+2]+=n
    }
    c.putImageData(pixels,0,0)
  }
  paint()
  new ResizeObserver(()=>{clearTimeout(queued);queued=setTimeout(paint,100)}).observe(canvas)
}
