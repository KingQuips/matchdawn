import {landscape} from './landscape.js'
import {words,extract,pattern,evaluate} from './score.js'
import {rewrite} from './rewrite.js'
import {read} from './read.js'
import {odo,roll} from './odometer.js'
import {magnet} from './magnet.js'
import {play,setSound,soundOn,warm} from './sound.js'
import {esc,button,icon,report,rubric,context} from './ui.js'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), field=id=>$('#'+id)
const job=field('job'),cv=field('cv'),modal=field('modal'),kind=field('kind'),results=field('report')
const sampleJob=`Product Designer

What you’ll do
• Create user flows and prototypes in Figma.
• Conduct user research and usability testing.
• Work with cross-functional teams to improve our onboarding experience.

Required skills
• Product design, interaction design, and design systems
• Understanding of accessibility and responsive design

Preferred
• Experience with HTML and CSS
• Familiarity with A/B testing`
const sampleCV=`Jordan Lee
Product Designer

EXPERIENCE
Product Designer, Harbor Studio | 2023 – Present
• Designed checkout prototypes in Figma for 3 mobile products.
• Responsible for user research and usability testing.
• Helped improve the onboarding experience.
• Was responsible for creating 18 components across 2 design systems.
• Created user flows for 4 checkout journeys with cross-functional teams.

SKILLS
Product design, Figma, HTML, responsive design`
const samplePortfolio=`Harbor Studio — Checkout redesign

Challenge
• Identified navigation issues in 3 checkout journeys through user research.
• Responsible for usability testing.

Approach
• Worked on prototypes in Figma.
• Designed user flows for 2 mobile platforms.

Outcome
• Reduced onboarding time by 18% in follow-up tests. `
let terms=[],previousJob='',previousCV='',result,drafts={},history=[],editing=[],inputId,timer,confirmFn,busy=false
all('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
landscape();magnet()
for(const id of ['job','cv'])field(id+'Count').innerHTML=odo(0)+' <span>words</span>'
// The dialog grows from the button that opened it.
let source
function soundButton(){
 const b=$('[data-act="sound"]')
 b.innerHTML=icon(soundOn()?'Volume2':'VolumeX');b.ariaPressed=soundOn();b.ariaLabel='Sound effects';b.title='Sound effects: '+(soundOn()?'on':'off')
}
soundButton()
// A mouse press sounds at once. A finger may be starting a scroll, so it waits for the finished tap.
let finger=false
document.addEventListener('pointerdown',e=>{finger=e.pointerType!=='mouse';if(!finger&&e.target.closest('button'))play.press()})
document.addEventListener('click',e=>{if((finger||!e.detail)&&e.target.closest('button'))play.press()})
function toast(msg){
 clearTimeout(timer);field('toast').textContent=msg;field('toast').hidden=false
 timer=setTimeout(()=>field('toast').hidden=true,3500)
}
function issue(msg='',target){
 field('error').hidden=!msg;field('error').textContent=msg
 if(target)target.focus()
 if(msg){play.error();field('error').scrollIntoView({block:'nearest'})}
}
function sync(){
 for(const el of [job,cv]){
   const n=words(el.value)
   const box=field(el.id+'Count')
   roll(box.firstChild,n);box.lastChild.textContent=n===1?'word':'words'
   $('.clear[data-id="'+el.id+'"]').hidden=!el.value
 }
 issue();nextStep()
}
// The main button always names the next step.
function nextStep(){
 const todo=!job.value.trim()?'Add job description':!cv.value.trim()?'Add your '+kind.value.toLowerCase():''
 field('next').textContent=todo||'Analyze match'
 $('.analyze').classList.toggle('wait',!!todo)
}
function updateKind(){
 field('kindText').textContent=kind.value
 cv.setAttribute('aria-label',kind.value)
 cv.placeholder=kind.value==='Resume'?'Paste your resume here, or drop a PDF, DOCX or TXT file…':'Paste your portfolio case studies or project descriptions here, or drop a PDF, DOCX or TXT file…'
 nextStep()
}
kind.onchange=updateKind
// Building and drawing a page takes a while, longer on slow devices. Motion waits until the browser
// has drawn quickly for 50ms, or for 600ms at most.
let turn=0
function settle(run){
 const mine=++turn,start=performance.now(),still=matchMedia('(prefers-reduced-motion: reduce)').matches
 let last=start,calm=start
 document.body.classList.remove('go')
 requestAnimationFrame(function wait(now){
  if(mine!==turn)return
  if(now-last>25)calm=now
  last=now
  if(!still&&now-calm<50&&now-start<600)return requestAnimationFrame(wait)
  document.body.classList.add('go');run?.()
 })
}
function page(show){
 if(results.hidden===show)window.scrollTo(0,0)
 field('entry').hidden=show;results.hidden=!show;field('example').hidden=show;field('reset').hidden=!show
 document.body.classList.remove('intro')
 field('entry').classList.add('return')
 document.body.classList.toggle('view',show)
 if(!show)settle(()=>results.hidden&&document.body.style.removeProperty('--score'))
}
function open(title,body,footer=''){
 $('.modalInner').innerHTML=`<div class="row split modalHead"><h2 id="modalTitle">${title}</h2>${button('close','','X','dismiss','aria-label="Close"')}</div><div class="modalBody">${body}</div>${footer?'<div class="actions">'+footer+'</div>':''}`
 if(!modal.open){
   play.open();modal.showModal()
   const from=source?.getBoundingClientRect(),w=modal.offsetWidth,h=modal.offsetHeight
   modal.style.transformOrigin=from?.width?(from.x+from.width/2-(innerWidth-w)/2)+'px '+(from.y+from.height/2-(innerHeight-h)/2)+'px':''
 }
 modal.scrollTop=0
}
function confirmChange(title,msg,go,fn){
 confirmFn=fn
 open(title,'<p>'+esc(msg)+'</p>',button('close','Cancel','','secondary')+button('confirm',go,'','primary'))
}
function replace(el,text){
 if(!text.trim())return issue('There’s no text to insert.',el)
 if(text.length>80000)return issue('Use up to 80,000 characters per document.',el)
 const insert=()=>{el.value=text;el.scrollTop=0;sync();el.focus()}
 if(el.value.trim())confirmChange('Replace current text?','This will replace the text in the '+(el===cv?kind.value.toLowerCase():'job description')+' field.','Replace',insert)
 else insert()
}
async function upload(id,file){
 if(!file||busy)return
 busy=true;issue();field('review').querySelector('button.analyze').disabled=true
 const btn=$('.filebtn[data-id="'+id+'"]'),old=btn.innerHTML
 btn.textContent='Reading…'
 try{const text=await read(file);replace(field(id),text);if(!modal.open){play.done();toast('File loaded. Check the extracted text before reviewing.')}}
 catch(e){issue(e.message.length<105?e.message:'File unreadable. Paste the text instead.')}
 finally{busy=false;btn.innerHTML=old;field('review').querySelector('button.analyze').disabled=false}
}
field('file').onchange=e=>{upload(inputId,e.target.files[0]);e.target.value=''}
for(const el of [job,cv]){
 el.oninput=sync
 el.addEventListener('paste',e=>{
   const text=e.clipboardData?.getData('text/plain')
   if(text && text.length+el.value.length-(el.selectionEnd-el.selectionStart)>80000){e.preventDefault();issue('Use up to 80,000 characters per document.',el)}
 })
 const box=field(el.id+'Card')
 box.ondragover=e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();box.classList.add('drag')}}
 box.ondragleave=e=>{if(!box.contains(e.relatedTarget))box.classList.remove('drag')}
 box.ondrop=e=>{box.classList.remove('drag');if(e.dataTransfer.files.length){e.preventDefault();upload(el.id,e.dataTransfer.files[0])}}
}
// Browsers with field-sizing do this in CSS. For the rest, measure every box before changing any.
function resize(...boxes){
 if(CSS.supports('field-sizing','content'))return
 for(const el of boxes)el.style.height='auto'
 const heights=boxes.map(el=>el.scrollHeight+2)
 boxes.forEach((el,i)=>el.style.height=heights[i]+'px')
}
const sizeAll=()=>resize(...all('[data-draft]'))
window.addEventListener('resize',()=>{if(!results.hidden)sizeAll()})
results.oninput=e=>{if(e.target.hasAttribute('data-draft')){drafts[result.rows[+e.target.dataset.draft].idx]=e.target.value;resize(e.target)}}
function count(from){
 const first=!from,to=result.score
 for(const el of results.querySelectorAll('.odo')){
   const big=el.closest('.total')
   roll(el,undefined,first?1100:700,first&&big?1:0)
 }
 const quiet=from?.score===to||matchMedia('(prefers-reduced-motion: reduce)').matches
 play.score(from?.score??0,to,quiet?0:first?1.1:.7)
}
function render(){
 const from=results.hidden?null:result
 result=evaluate(cv.value,terms)
 for(const row of result.rows)if(row.reasons.length&&drafts[row.idx]===undefined)drafts[row.idx]=rewrite(row)
 previousJob=job.value;previousCV=cv.value
 results.classList.toggle('enter',!from)
 results.innerHTML=report(result,kind.value,job.value,drafts,history.length,from)
 field('toast').hidden=true
 page(true);sizeAll();$('#reportTitle').focus({preventScroll:true})
 settle(()=>{
  if(results.hidden)return
  document.body.style.setProperty('--score',result.score/100)
  count(from)
 })
}
function analyze(){
 if(busy)return
 if(!job.value.trim())return job.focus()
 if(!cv.value.trim())return cv.focus()
 if(/^https?:\/\/\S+$/i.test(cv.value.trim())||/^https?:\/\/\S+$/i.test(job.value.trim()))return issue('Paste the page text instead of a URL. Matchdawn works offline.')
 if(job.value!==previousJob){terms=extract(job.value);history=[];drafts={}}
 if(cv.value!==previousCV){drafts={};history=[]}
 if(!terms.length)return editor()
 render()
}
field('review').onsubmit=e=>{e.preventDefault();analyze()}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!modal.open&&results.hidden){e.preventDefault();analyze()}})
function termList(){
 field('termList').innerHTML=editing.map(({term,weight},i)=>`<div class="row termrow"><span>${esc(term)}</span>
 <select data-weight="${i}" aria-label="Weight for ${esc(term)}"><option value="2" ${weight===2?'selected':''}>Core · 2×</option><option value="1" ${weight===1?'selected':''}>Preferred · 1×</option></select>
 ${button('remove','','X','dismiss','data-i="'+i+'" aria-label="Remove '+esc(term)+'"')}</div>`).join('')
 field('saveTerms').disabled=!editing.length
}
function editor(){
 editing=terms.map(t=>({...t}))
 open('Edit keywords',`<p>${editing.length?'Check the suggested terms and weights.':'No keywords detected. Add at least one exact phrase from the posting.'} Only include requirements that matter for this role.</p>
 <details class="source"><summary>Show job description ${icon('ChevronDown')}</summary><div class="excerpt">${esc(job.value)}</div></details>
 <form id="addTerm" class="row"><input aria-label="Exact keyword" maxlength="110" placeholder="Exact word or phrase" id="newTerm" autocomplete="off"><button class="primary">${icon('Plus')}Add</button></form><p id="termError" role="alert"></p>
 <div id="termList"></div>`,button('restore','Reset terms','RotateCcw','plain')+button('saveTerms','Save & rescore','','primary','id="saveTerms"'))
 termList()
 field('termList').onchange=e=>{editing[+e.target.dataset.weight].weight=+e.target.value}
 field('addTerm').onsubmit=e=>{
   e.preventDefault()
   const t=field('newTerm').value.trim().replace(/\s+/g,' ')
   const match=t&&pattern(t).exec(job.value)
   let error=''
   if(!match)error='Enter an exact word or phrase from the job description.'
   else if(editing.some(a=>a.term.toLowerCase().replace(/\s+/g,' ')===t.toLowerCase()))error='That keyword is already included.'
   else if(editing.length>=50)error='Remove a term before adding another. The limit is 50.'
   if(!error){
     editing.unshift({term:match[0].replace(/\s+/g,' '),weight:2});termList();field('newTerm').value=''
   }
   field('termError').textContent=error;field('newTerm').focus()
 }
}
function inspect(t){
 open(esc(t.term),`<p class="inspection">${t.match?'Matched':'Missing'} · ${t.weight===2?'Core':'Preferred'} · ${t.match?t.weight:0} of ${t.weight} weight points</p><h3>Job description</h3><p class="excerpt">${context(job.value,t)}</p><h3>${kind.value}</h3><p class="excerpt">${context(cv.value,t)}</p>${t.match?'':'<p>Only use this wording if it describes experience you actually have.</p>'}`,button('terms','Edit keywords','SlidersHorizontal','secondary')+button('close','Done','','primary'))
}
function apply(i){
 const row=result.rows[i],text=drafts[row.idx].trim()
 const el=$('[data-draft="'+i+'"]')
 if(!text||/[\[\]]/.test(text)||text===row.s){
   el.focus();play.error()
   const m=/\[[^\]]*\]/.exec(text)
   if(m)el.setSelectionRange(m.index,m.index+m[0].length)
   return toast(!text?'Enter your revised bullet first.':text===row.s?'Edit the bullet before applying.':'Replace all brackets with details you can verify.')
 }
 const old=result.score,top=el.closest('article').getBoundingClientRect().top,change=text.length-row.s.length
 if(cv.value.length+change>80000)return toast('This would exceed 80,000 characters.')
 history.push({text:cv.value,drafts})
 const next={}
 for(const r of result.rows)if(r.idx!==row.idx)next[r.idx+(r.idx>row.idx?change:0)]=drafts[r.idx]
 drafts=next
 cv.value=cv.value.slice(0,row.idx)+text+cv.value.slice(row.idx+row.s.length)
 sync();render();toast('Applied. Score '+old+' → '+result.score+' / 100')
 // Keep the reader's place: the next bullet to fix takes the spot of the one just applied.
 const left=all('.rewrites article'),spot=left.find(a=>+a.id.slice(4)>=i)??left.at(-1)??$('#rewrites h2')
 spot.tabIndex=-1;spot.focus({preventScroll:true});window.scrollBy(0,spot.getBoundingClientRect().top-top)
}
function save(){
 const {score,breakdown,items,rows}=result
 const text=['MATCHDAWN  /  '+kind.value.toUpperCase()+' REVIEW',score+' / 100','',
 ...breakdown.map(b=>b.name+'   '+b.pts+'/'+b.max+'  ('+b.num+'/'+b.den+')\n'+b.desc),
 'Bullet categories use at least 3 as the denominator. Each category rounds to the nearest point.','',
 'MISSING TERMS',...items.filter(t=>!t.match).map(t=>t.term+' · '+t.weight+'×'),'','MATCHED TERMS',...items.filter(t=>t.match).map(t=>t.term+' · '+t.weight+'×'),'',
 'BULLET REVIEW','Check facts and replace bracketed prompts before using any suggestion.','',
 ...rows.map((r,i)=>[i+1+'. '+r.s,r.reasons.join(' · ')||'All bullet checks passed',r.reasons.length?'Draft: '+drafts[r.idx]:'',''].join('\n')),
 'JOB DESCRIPTION',job.value,'',kind.value.toUpperCase(),cv.value].join('\n')
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));link.download='Matchdawn-'+kind.value+'-review.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
async function copy(text){
 try{await navigator.clipboard.writeText(text);play.done();toast('Copied to clipboard')}
 catch{
   open('Copy text','<textarea id="manualCopy" readonly>'+esc(text)+'</textarea><p>Press Ctrl+C or ⌘C to copy.</p>')
   field('manualCopy').select()
 }
}
function reset(){
 job.value=cv.value=previousCV=previousJob='';terms=[];drafts={};history=[];result=null;results.replaceChildren();kind.selectedIndex=0;updateKind();sync();page(false);job.focus()
}
function example(){
 const load=()=>{job.value=sampleJob;cv.value=kind.value==='Portfolio'?samplePortfolio:sampleCV;previousJob='';sync();analyze();setTimeout(()=>results.hidden||toast('Sample report. Start a new review to use your own documents.'),1300)}
 if(job.value||cv.value)confirmChange('Load the example?','This will replace both input fields with sample text.','Load example',load)
 else load()
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]')
 if(!el)return
 const {act,id,i}=el.dataset
 source=el
 switch(act){
 case 'close':modal.close();break
 case 'confirm':modal.close();confirmFn();break
 case 'sound':setSound(!soundOn());soundButton();play.done();break
 case 'rubric':open('Scoring rubric',rubric,button('close','Got it','','primary'));break
 case 'example':example();break
 case 'file':inputId=id;field('file').click();break
 case 'paste':
   try{replace(field(id),await navigator.clipboard.readText())}
   catch{field(id).focus();toast('Use Ctrl+V, ⌘V or your device’s Paste command.')}break
 case 'clear':field(id).value='';sync();field(id).focus();break
 case 'back':page(false);break
 case 'go':{
   const box=field(el.dataset.to)
   box.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});box.querySelector('h2').focus({preventScroll:true});break
 }
 case 'reset':if(job.value===sampleJob&&[sampleCV,samplePortfolio].includes(cv.value)){reset();break}
   confirmChange('Start a new review?','This clears both documents, edits and the current report.','Start over',reset);break
 case 'terms':editor();break
 case 'remove':editing.splice(+i,1);termList();break
 case 'saveTerms':terms=editing;modal.close();render();toast('Keyword weights updated');break
 case 'restore':editing=extract(job.value);termList();break
 case 'inspect':inspect(result.items[+i]);break
 case 'export':save();break
 case 'apply':apply(+i);break
 case 'undo':{
   const prev=history.pop();cv.value=prev.text;drafts=prev.drafts;sync();render();toast('Previous text restored');break
 }
 case 'copy':copy(drafts[result.rows[+i].idx]);break
 case 'copyall':copy(result.rows.filter(r=>r.reasons.length).map(r=>'• '+drafts[r.idx]).join('\n'));break
 }
})
window.addEventListener('beforeunload',e=>{if(job.value||cv.value)e.preventDefault()})
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
modal.addEventListener('close',play.close)
updateKind()
sync()
warm()
settle()
