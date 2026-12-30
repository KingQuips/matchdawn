// Each digit is a reel of 0-9 printed four times over by CSS, and moves one em per digit.
const still=matchMedia('(prefers-reduced-motion: reduce)')
const reel=d=>`<b aria-hidden="true" style="translate:0 ${-10-d}em"></b>`
// Starts at `from`. Screen readers get the final number at once.
export const odo=(n,from=n)=>`<span class="odo" data-n="${from}" data-to="${n}"><span class="sr">${n}</span>${[...String(from).padStart(String(n).length,'0').slice(-String(n).length)].map(reel).join('')}</span>`
export function roll(el,n=+el.dataset.to,ms=450,turns=0){
 const digits=String(n),up=n>+el.dataset.n
 if(n===+el.dataset.n)return
 el.dataset.n=n;el.firstChild.textContent=n
 while(el.querySelectorAll('b').length>digits.length)el.querySelector('b').remove()
 while(el.querySelectorAll('b').length<digits.length)el.firstChild.insertAdjacentHTML('afterend',reel(0))
 el.querySelectorAll('b').forEach((b,i)=>{
  // Start from what is on screen, so a change halfway through never jumps. Only a moving reel needs
  // measuring: measuring all of them makes the browser redo its layout once per digit.
  let y=-parseFloat(b.style.translate.split(' ')[1])
  if(b.spin?.playState==='running'){const now=getComputedStyle(b);y=-parseFloat(now.translate.split(' ')[1])/parseFloat(now.fontSize)}
  if(Math.abs(y-Math.round(y))<.01)y=Math.round(y)
  const at=y%10+10;let to=10+ +digits[i]
  if(up&&to<at)to+=10
  if(!up&&to>at)to-=10
  if(up&&i===digits.length-1)to+=10*turns
  b.spin?.cancel()
  b.style.translate=`0 ${-to}em`
  b.spin=still.matches||at===to?null:b.animate({translate:[`0 ${-at}em`,`0 ${-to}em`]},{duration:ms*(.7+.3*(i+1)/digits.length),easing:'cubic-bezier(.23,1,.32,1)'})
 })
}
