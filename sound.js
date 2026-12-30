// Soft taps and breaths of air, made on the spot so there are no audio files to load.
// Nothing here holds a pitch: that is what makes a sound ring or twinkle.
const key='matchdawn-sound'
let audio,hiss,on=true
try{on=localStorage.getItem(key)!=='off'}catch{}
export const soundOn=()=>on
// Starting audio takes long enough to freeze a frame, so it happens while the page loads.
export function warm(){
 if(!on||audio)return
 audio=new AudioContext()
 hiss=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate)
 const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
}
function ready(){
 // Browsers hold audio until the first click or key, and would play it all at once later.
 if(!on||navigator.userActivation?.hasBeenActive===false)return false
 warm()
 if(audio.state==='suspended')audio.resume()
 return true
}
// Filtered noise that swells to its loudest point at `peak` (0 to 1) and fades out.
function air(from,to,length,volume,at=0,peak=.4){
 if(!ready())return
 const t=audio.currentTime+at,end=t+length,src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
 src.buffer=hiss;filter.type='lowpass';filter.Q.value=.5
 filter.frequency.setValueAtTime(from,t);filter.frequency.exponentialRampToValueAtTime(to,end)
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+length*peak);gain.gain.exponentialRampToValueAtTime(.0001,end)
 src.connect(filter).connect(gain).connect(audio.destination);src.start(t,Math.random());src.stop(end)
}
// A padded knock: a low note that drops away at once, plus a touch of contact noise.
function tap(freq,volume,at=0,length=.09){
 if(!ready())return
 const t=audio.currentTime+at,end=t+length,osc=audio.createOscillator(),gain=audio.createGain()
 osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(freq*.45,end)
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.004);gain.gain.exponentialRampToValueAtTime(.0001,end)
 osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(end)
 air(1400,500,.025,volume*.5,at,.1)
}
export const play={
 press:()=>tap(260,.11,0,.06),
 open:()=>air(250,1300,.26,.3),
 close:()=>air(1200,220,.2,.26,0,.2),
 done:()=>{tap(210,.13);tap(290,.13,.09)},
 error:()=>{tap(150,.2,0,.13);tap(120,.2,.13,.16)},
 // Air rises while the number counts, then the score lands.
 score(from,to,seconds){
  if(seconds)air(200,1500,seconds,.17,0,.75)
  tap(180,.2,seconds*.92,.2)
 }
}
export function setSound(value){
 on=value
 try{localStorage.setItem(key,on?'on':'off')}catch{}
}
