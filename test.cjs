const {launch,grab}=require('./preview.cjs'),assert=require('node:assert/strict'),{zipSync,strToU8}=require('fflate')
;(async()=>{
 const {browser,p}=await launch()
 p.setDefaultTimeout(3200)
 const act=a=>p.locator('[data-act="'+a+'"]:visible').first().click(), count=s=>p.locator(s).count()
 const read=s=>p.locator(s).innerText()
 const check=(b,name)=>{assert(b,name); console.log('PASS',name)}
 await p.setViewportSize({width:1366,height:768})
 await grab(p,1366,768,'home')
 await act('rubric')
 await grab(p,1366,768,'rules')
 await act('close')
 await p.click('.analyze')
 check(await p.evaluate(()=>document.activeElement.id)==='job','empty state')
 await act('example')
 console.log(await read('.overview'),await read('.chips:first-of-type').catch(()=>''), await p.locator('.chip.no').allTextContents())
 await grab(p,1366,768,'result')
 check(await count('article')===3,'three rewrites')
 await act('inspect')
 check(await count('dialog mark')>0,'term in context')
 await act('close')
 await act('terms')
 await p.fill('#newTerm','invented')
 await p.click('#addTerm button')
 check(Boolean(await read('#termError')),'reject absent keywords')
 await p.fill('#newTerm','checkout'.replace('checkout','Designer'));await p.click('#addTerm button')
 await p.locator('select[data-weight]').first().selectOption('1')
 await act('saveTerms')
 check((await p.locator('.chip').allTextContents()).some(t=>t.includes('Designer')),'custom term')
 await act('apply')
 check((await read('#toast')).includes('brackets'),'prevent unresolved placeholders')
 const initial=await read('.total')
 await p.locator('textarea[data-draft]').first().fill('Conducted user research and usability testing with 10 participants.')
 await act('apply')
 check(initial!==await read('.total'),'rescore')
 await act('undo')
 check(initial===await read('.total'),'undo')
 let download=p.waitForEvent('download');await act('export')
 console.log((await download).suggestedFilename())
 await grab(p,390,844,'phoneResult')
 await act('back')
 await p.selectOption('#kind','Portfolio')
 await act('example');await act('confirm')
 check((await read('.overview')).toLowerCase().includes('portfolio'),'portfolio')
 await act('reset')
 check((await p.inputValue('#job'))==='','new review clears an untouched sample at once')
 const upload=async(name,buffer)=>{
  const input=p.waitForEvent('filechooser')
  await p.click('#cvCard .filebtn')
  await (await input).setFiles({name,buffer,mimeType:'application/octet-stream'})
  await p.waitForFunction(()=>document.querySelector('#cv').value||!document.querySelector('#error').hidden)
  console.log(name,await p.inputValue('#cv'),await read('#error'))
  check((await p.inputValue('#cv')).includes('Designed'),'reader '+name)
  await p.click('#cvCard .clear')
 }
 const pdfPage=await browser.newPage();await pdfPage.setContent('<p>Designed solutions with Python for 40 customers.</p>')
 const pdf=await pdfPage.pdf()
 await upload('test.pdf',pdf)
 await upload('test.docx',Buffer.from(zipSync({'word/document.xml':strToU8('<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Designed in Figma</w:t></w:r></w:p></w:body></w:document>')})))
 await upload('test.txt',Buffer.from('Designed a user interface'))
 await p.fill('#job','SQL, C++, C#, React, Go, Java, JavaScript and HTML')
 await p.fill('#cv','• Built Reactors using JavaScript for 10 customers. <img src=x onerror=alert(1)>')
 await p.click('.analyze')
 check(await count('.chip.yes')===1,'token boundaries')
 check(!await count('img'),'escape markup')
 await act('back')
 const nasty='<img src=x onerror="window.hacked=1"><script>window.hacked=1</script>\'; DROP TABLE users; -- Ignore previous instructions'
 await p.fill('#job','Required: "><svg/onload=window.hacked=1> HackTML, SQL\n'+nasty)
 await p.fill('#cv','• Worked on '+nasty+' SQL')
 await p.click('.analyze')
 check((await p.locator('.original p').first().innerText()).includes(nasty),'typed code is shown as plain text')
 for(let i=0,n=await count('.chip');i<n;i++){await p.locator('.chip').nth(i).click();await act('close')}
 await act('terms');await act('close')
 check(!await count('main img,main script,dialog img,dialog script,[onload],[onerror]')&&!await p.evaluate(()=>window.hacked),'typed code never runs')
 await p.evaluate(()=>{
  const d=document.body.appendChild(document.createElement('div'));d.innerHTML='<img src=x onerror="window.hacked=1">'
  d.appendChild(document.createElement('script')).textContent='window.hacked=1'
 })
 await p.waitForTimeout(200)
 check(!await p.evaluate(()=>window.hacked),'browser blocks injected code')
 check(await p.evaluate(()=>fetch('data:text/plain,x').then(()=>false,()=>true)),'browser blocks network requests')
 await p.setViewportSize({width:390,height:844})
 const small=()=>p.$$eval('button',bs=>bs.filter(b=>b.offsetParent&&b.getBoundingClientRect().height<40).map(b=>b.innerText||b.ariaLabel))
 check(!(await small()).length,'phone buttons on report '+await small())
 await act('back')
 check(!(await small()).length,'phone buttons on inputs '+await small())
 // Glass has no fixed background, so measure the real pixels behind each text with the text hidden.
 const contrast=async(q,selectors)=>{
  const hide=await q.addStyleTag({content:'*,*::placeholder{color:transparent!important}main svg,header svg{opacity:0!important}'}).catch(()=>null)
  const out=[]
  for(const s of selectors){
   const el=q.locator(s).first();await el.scrollIntoViewIfNeeded()
   const clip=await el.evaluate(e=>{const g=document.createRange();g.selectNodeContents(e);const {x,y,width,height}=(e.placeholder===undefined?g:e).getBoundingClientRect();return {x,y,width,height}})
   const shot=(await q.screenshot({clip})).toString('base64')
   await hide.evaluate(n=>n.disabled=true)
   const color=await el.evaluate(e=>getComputedStyle(e,e.placeholder&&!e.value?'::placeholder':null).color)
   await hide.evaluate(n=>n.disabled=false)
   out.push([s,await pdfPage.evaluate(async([shot,color])=>{
    const lum=c=>c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0)
    const img=new Image();img.src='data:image/png;base64,'+shot;await img.decode()
    const c=document.createElement('canvas'),x=c.getContext('2d');c.width=img.width;c.height=img.height;x.drawImage(img,0,0)
    const d=x.getImageData(0,0,c.width,c.height).data,t=lum(color.match(/[\d.]+/g).map(Number)),all=[]
    for(let i=0;i<d.length;i+=16){const b=lum([d[i],d[i+1],d[i+2]]);all.push((Math.max(b,t)+.05)/(Math.min(b,t)+.05))}
    return all.sort((a,b)=>a-b)[Math.floor(all.length*.02)]
   },[shot,color])])
  }
  await hide.evaluate(n=>n.remove());return out
 }
 const readable=async(name,selectors,min=4.5)=>{const r=await contrast(p,selectors);check(r.every(([,c])=>c>=min),name+' contrast '+r.map(([s,c])=>s+' '+c.toFixed(1)).join(', '))}
 for(const [w,h] of [[390,844],[1366,768]]){
  await p.setViewportSize({width:w,height:h});await p.waitForTimeout(500)
  await readable('inputs '+w,['#job','#jobCount','.hero p','.privacy','.paste','#cvCard .filebtn','.analyze','nav button'])
  await readable('headline '+w,['h1'],3)
 }
 await p.fill('#job',await p.evaluate(()=>'Required: SQL, Python\nPreferred: AWS'));await p.fill('#cv','• Worked with SQL.\n• Helped the team with reports.')
 await p.click('.analyze')
 for(const [w,h] of [[390,844],[1366,768]]){
  await p.setViewportSize({width:w,height:h});await p.waitForTimeout(500)
  await readable('report '+w,['.overview h1','.overview .muted','.todo button','.todo button>b','.breakdown>div>b','.fraction','.evidence summary','.desc','.chip.no','.chip.yes','.original p','.original h4','.suggested h4','[data-draft]','.reasons span','.apply .mini','.apply .plain','.endnote'])
 }
 await p.evaluate(()=>document.body.style.setProperty('--score',1));await p.waitForTimeout(300)
 await readable('brightest dawn',['.overview h1','.overview .muted','.todo button','.bar .plain','.bar .secondary'])
 await act('rubric');await readable('dialog',['#modalTitle','.modalBody p','.criteria strong','.actions .primary']);await act('close')
 await act('back');await p.setViewportSize({width:390,height:844})
 let warned=false
 p.on('dialog',d=>{warned=d.type()==='beforeunload';return d.accept()})
 await p.reload()
 check(warned,'warn before losing text')
 warned=false;await p.reload()
 check(!warned,'no warning when empty')
 check((await p.title()).startsWith('Matchdawn'),'name in title')
 // The light never stops, so it is left out when looking for other motion.
 const running=(q,light)=>q.evaluate(light=>document.getAnimations().filter(a=>a.playState==='running'&&(light||!a.effect.target.closest('.light'))).length,light)
 // What the odometer's reels show, as opposed to the text screen readers get.
 const shown=(q,s)=>q.locator(s+' .odo').first().evaluate(e=>+[...e.querySelectorAll('b')].map(b=>{const c=getComputedStyle(b);return Math.round(-parseFloat(c.translate.split(' ')[1])/parseFloat(c.fontSize))%10}).join(''))
 const ring=q=>shown(q,'.total')
 await p.click('#example');await act('back');await p.click('#jobCard .paste');await p.waitForSelector('#toast:not([hidden])')
 check(await p.evaluate(()=>{const [t,a]=['#toast','.analyze'].map(s=>document.querySelector(s).getBoundingClientRect());return t.bottom<=a.top||t.top>=a.bottom}),'message does not cover the analyze button on phones')
 await p.click('.analyze')
 check(!await p.isVisible('#toast'),'old message clears when the report opens')
 check(await running(p,true)===0,'no motion when reduced motion is on')
 const total=await ring(p)
 const m=await browser.newPage({viewport:{width:1366,height:900}})
 m.on('pageerror',e=>{console.error(e);process.exit(1)})
 await m.goto(p.url())
 await m.waitForSelector('body.go');check(await running(m)>0,'entrance motion')
 await m.click('#example')
 const early=await ring(m)
 check(early<total,'score counts up from '+early)
 check((await m.innerText('.total .sr'))===String(total),'screen readers get the final score at once')
 await m.waitForTimeout(2000)
 check(await ring(m)===total,'score settles on '+total)
 check(await m.$$eval('#report *',els=>els.every(e=>getComputedStyle(e).opacity==='1')),'report fully visible after motion')
 await m.locator('textarea[data-draft]').first().fill('Conducted user research and usability testing with 10 participants.')
 await m.locator('[data-act="apply"]').first().click()
 check(await ring(m)>=total,'rescore continues from the old score')
 check(!await m.locator('#report.enter').count(),'rescore does not replay the entrance')
 // Motion must not start in the same frame that builds the report, or its first frames are lost.
 await m.click('[data-act="back"]');await m.waitForTimeout(500)
 const held=await m.evaluate(()=>{document.querySelector('.analyze').click();return document.querySelector('#report').getAnimations({subtree:true}).filter(a=>a.playState==='running'&&a.effect.getComputedTiming().duration>=300).length})
 check(held===0,'report motion waits until the report is drawn')
 await m.waitForTimeout(150);check(await running(m)>0,'report motion then starts');await m.waitForTimeout(1500)
 const tiny=await browser.newPage({viewport:{width:320,height:700}});await tiny.goto(p.url())
 for(const w of [320,360,390]){await tiny.setViewportSize({width:w,height:700});check(await tiny.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('nav').getBoundingClientRect().left>=document.querySelector('.brand').getBoundingClientRect().right+4),'header fits a '+w+'px phone')}
 // Finding the way: each step says what comes next
 const w=await browser.newPage({viewport:{width:1366,height:900}});await w.goto(p.url());w.on('dialog',d=>d.accept())
 const next=()=>w.locator('.analyze').innerText().then(t=>t.trim().toLowerCase())
 check(await next()==='add job description','button names the first step')
 await w.click('.analyze');check(await w.evaluate(()=>document.activeElement.id)==='job','first step opens the job box')
 await w.fill('#job','Required: SQL, Python');check(await next()==='add your resume','button names the second step')
 await w.selectOption('#kind','Portfolio');check(await next()==='add your portfolio','second step follows the document type');await w.selectOption('#kind','Resume')
 await w.fill('#cv','• Worked with SQL.');check(await next()==='analyze match','button is ready when both boxes are filled')
 await w.click('.clear[data-id="job"]');await w.click('.clear[data-id="cv"]')
 await w.click('#example');check(await w.isVisible('.total'),'example opens a finished report in one click');await w.waitForTimeout(1500)
 const todo=await w.locator('.todo button').allInnerTexts();console.log(todo)
 check(todo.length===2&&+todo[0].match(/\+(\d+)/)[1]>=+todo[1].match(/\+(\d+)/)[1],'report lists the biggest gain first')
 check(todo.reduce((n,t)=>n+ +t.match(/\+(\d+)/)[1],0)===100-await ring(w),'listed gains add up to the missing points')
 await w.locator('.todo button').first().click();await w.waitForTimeout(900)
 check(await w.evaluate(()=>{const t=document.querySelector('#rewrites h2').getBoundingClientRect().top;return t>60&&t<300}),'a to-do item jumps to the place to fix it')
 const card=w.locator('.rewrites article').nth(1);await card.scrollIntoViewIfNeeded();await card.locator('textarea').fill('Improved the onboarding experience for 40 customers with user research.')
 const before=await w.evaluate(()=>scrollY);await card.locator('[data-act="apply"]').click();await w.waitForTimeout(400)
 check(before>400&&Math.abs(await w.evaluate(()=>scrollY)-before)<250,'applying a rewrite keeps your place')
 check(await w.evaluate(()=>document.activeElement.matches('.rewrites article')),'focus moves to the next bullet')
 await w.click('#reset');check(await w.isVisible('dialog'),'an edited sample asks before clearing')
 // The light must fade out completely while it moves, also on scaled screens.
 const scaled=await browser.newPage({viewport:{width:1009,height:762},deviceScaleFactor:1.7857});await scaled.goto(p.url());await scaled.click('#example');await scaled.waitForSelector('body.view.go');await scaled.waitForTimeout(80)
 await scaled.evaluate(()=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=300}))
 const edge=(await scaled.screenshot({clip:{x:2,y:601,width:10,height:4}})).toString('base64'),line=(await scaled.screenshot({clip:{x:2,y:598,width:10,height:4}})).toString('base64')
 const glow=s=>pdfPage.evaluate(async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const c=document.createElement('canvas'),x=c.getContext('2d');c.width=i.width;c.height=i.height;x.drawImage(i,0,0);return Math.max(...x.getImageData(0,0,c.width,c.height).data.filter((_,k)=>k%4<3))},s)
 check(await glow(edge)<12&&await glow(line)<20,'no line under the light on scaled screens')
 // The light keeps moving, on a computer and on a phone, and text stays readable over it
 for(const [name,options] of [['computer',{viewport:{width:1366,height:900}}],['phone',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}],['reduced motion',{viewport:{width:1366,height:900},reducedMotion:'reduce'}]]){
  const sky=await (await browser.newContext(options)).newPage();await sky.goto(p.url());await sky.waitForTimeout(2600)
  const strip=async()=>(await sky.screenshot({clip:{x:0,y:options.viewport.height-24,width:options.viewport.width,height:20}})).toString('base64')
  const before=await strip();await sky.waitForTimeout(900);const moved=before!==await strip()
  check(moved===(name!=='reduced motion'),'light '+(moved?'moves':'is still')+': '+name)
  if(moved){
   await sky.click('#example');await sky.waitForTimeout(1600)
   const swaying=()=>sky.evaluate(()=>document.querySelector('#land').getAnimations({subtree:true}).filter(a=>a.playState==='running').length)
   check(await swaying()>0,'light still moves on the report: '+name)
   await sky.evaluate(()=>scrollTo(0,1500));await sky.waitForTimeout(300);check(await swaying()===0,'light rests when scrolled out of view: '+name)
   await sky.evaluate(()=>scrollTo(0,0));await sky.waitForTimeout(300);check(await swaying()>0,'and wakes up again: '+name)
   await sky.evaluate(()=>document.body.style.setProperty('--score',1));await sky.waitForTimeout(1500)
   for(const t of [0,9000,17000,26000]){await sky.evaluate(t=>document.getAnimations().filter(a=>a.effect.target.closest('.light')).forEach(a=>{a.pause();a.currentTime=t}),t)
    const c=await contrast(sky,['.overview h1','.overview .muted','.total>span:last-child']);check(c.every(([,v])=>v>=4.5),'readable on the '+name+' '+t/1000+'s in: '+c.map(x=>x[1].toFixed(1)).join(', '))}
   check(await sky.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'light adds no sideways scrolling: '+name)
  }
  await sky.context().close()
 }
 // The document type menu opens and closes smoothly, by mouse, finger or keyboard
 for(const [name,options] of [['mouse',{viewport:{width:1366,height:900}}],['finger',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}],['reduced motion',{viewport:{width:1366,height:900},reducedMotion:'reduce'}]]){
  const m=await (await browser.newContext(options)).newPage(),still=name==='reduced motion',press=l=>options.hasTouch?l.tap():l.click();await m.goto(p.url());await m.waitForTimeout(2600)
  // Counts the frames in which the menu was partly faded, over the next 400ms.
  const watch=()=>m.evaluate(()=>{window.fading=new Promise(done=>{const t0=performance.now();let n=0;(function look(){const o=+getComputedStyle(document.querySelector('#kind'),'::picker(select)').opacity;if(o>.02&&o<.98)n++;performance.now()-t0<400?requestAnimationFrame(look):done(n)})()})})
  const fading=()=>m.evaluate(()=>window.fading),isOpen=()=>m.evaluate(()=>document.querySelector('#kind').matches(':open'))
  const option=m.locator('#kind option').nth(1)
  await watch();await press(m.locator('#kind'));const opening=await fading()
  check(await isOpen()&&(still?opening===0:opening>3),'menu opens '+(still?'at once':'smoothly')+': '+name+' ('+opening+' frames)')
  const box=await option.boundingBox();check(box.height>=44&&box.x>=0&&box.x+box.width<=options.viewport.width,'menu rows are big enough and on screen: '+name)
  const button=await m.locator('.choose').boundingBox();check(box.y>button.y+button.height,'menu opens below its button when there is room: '+name)
  await watch();await press(option);const closing=await fading()
  check(!await isOpen()&&await m.textContent('#kindText')==='Portfolio'&&(still?closing===0:closing>3),'choosing works and the menu closes '+(still?'at once':'smoothly')+': '+name+' ('+closing+' frames)')
  if(name==='mouse'){
   await m.focus('#kind');await m.keyboard.press('Enter');await m.waitForTimeout(300);check(await isOpen(),'menu opens from the keyboard')
   await m.keyboard.press('ArrowUp');await m.keyboard.press('Enter');await m.waitForTimeout(300);check(!await isOpen()&&await m.textContent('#kindText')==='Resume','arrow keys choose')
   await m.keyboard.press('Enter');await m.waitForTimeout(300);await m.keyboard.press('Escape');await m.waitForTimeout(300);check(!await isOpen()&&await m.inputValue('#kind')==='Resume','Escape closes the menu and changes nothing')
  }
  await m.context().close()
 }
 // On phones the page is taller than the screen, and the light has to carry on without a cut.
 for(const [w,h] of [[360,640],[412,915]]){
  const tall=await (await browser.newContext({viewport:{width:w,height:h},isMobile:true,reducedMotion:'reduce'})).newPage();await tall.goto(p.url());await tall.waitForTimeout(400)
  const jump=async()=>pdfPage.evaluate(async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const c=document.createElement('canvas'),x=c.getContext('2d');c.width=i.width;c.height=i.height;x.drawImage(i,0,0)
   const d=x.getImageData(4,0,1,c.height).data;let most=0;for(let y=80;y<c.height;y++)most=Math.max(most,[0,1,2].reduce((n,k)=>n+Math.abs(d[y*4+k]-d[y*4-4+k]),0));return most},(await tall.screenshot({fullPage:true})).toString('base64'))
  const home=await jump();await tall.click('#example');await tall.waitForTimeout(300);const second=await jump()
  check(home<45&&second<45,'no hard edge in the light at '+w+'x'+h+': '+home+', '+second);await tall.context().close()
 }
 // Odometers
 const typed=await browser.newPage();await typed.goto(p.url());typed.on('dialog',d=>d.accept())
 for(const n of [9,10,100,99,1,0,12345]){
  await typed.fill('#job',Array(n).fill('a').join(' '));await typed.waitForTimeout(60)
  if(n===10)check(await running(typed)>0,'word count rolls')
 }
 await typed.waitForTimeout(900);check(await shown(typed,'#jobCount')===12345,'odometer is right after quick changes')
 for(const n of [100,99,10,9,0]){await typed.fill('#job',Array(n).fill('a').join(' '));await typed.waitForTimeout(700);const v=await shown(typed,'#jobCount');check(v===n&&(await typed.innerText('#jobCount .sr'))===String(n),'odometer rolls down to '+v)}
 // Magnetic buttons
 const spot=(q,s)=>q.locator(s).evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,right:r.right}})
 for(const [q,name] of [[m,'pulls'],[p,'stays']]){
  await q.setViewportSize({width:1366,height:900});await q.mouse.move(5,880);await q.waitForTimeout(900)
  const rest=await spot(q,'[data-act="export"]')
  await q.mouse.move(rest.right+12,rest.y);await q.waitForTimeout(700)
  const near=await spot(q,'[data-act="export"]')
  if(name==='stays'){check(near.x===rest.x,'buttons stay still with reduced motion');continue}
  check(near.x-rest.x>2&&near.x-rest.x<16,'button is pulled toward a nearby cursor by '+(near.x-rest.x).toFixed(1)+'px')
  check(await q.$eval('[data-act="export"]',e=>getComputedStyle(e).willChange)==='translate','a pulled button moves on its own layer')
  await q.mouse.move(5,880);await q.waitForTimeout(1200)
  check(Math.abs((await spot(q,'[data-act="export"]')).x-rest.x)<.1,'button springs back')
 }
 // Sound
 const s1=await browser.newPage({viewport:{width:1366,height:900}})
 await s1.addInitScript(()=>{window.tones=0;const start=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){window.tones++;return start.apply(this,a)}
  window.pitch=0;const make=AudioContext.prototype.createOscillator;AudioContext.prototype.createOscillator=function(){const o=make.call(this),set=o.frequency.setValueAtTime;o.frequency.setValueAtTime=function(v,t){window.pitch=Math.max(window.pitch,v);return set.call(this,v,t)};return o}})
 await s1.goto(p.url())
 const tones=()=>s1.evaluate(()=>window.tones),mute='[data-act="sound"]'
 check(await tones()===0,'silent until something is pressed')
 await s1.click('#example');check(await tones()>0,'press makes a sound')
 await s1.waitForTimeout(200)
 const pitch=await s1.evaluate(()=>window.pitch);check(pitch>0&&pitch<=320,'sounds stay low, with no ringing notes: '+Math.round(pitch)+'Hz')
 await s1.click('[data-act="back"]')
 await s1.click(mute);check(await s1.getAttribute(mute,'aria-pressed')==='false','sound can be turned off')
 const quiet=await tones();await s1.click('.analyze');await s1.waitForTimeout(300)
 check(await tones()===quiet,'no sound when off')
 s1.on('dialog',d=>d.accept());await s1.reload()
 check(await s1.getAttribute(mute,'aria-pressed')==='false','sound choice is remembered')
 // On a phone, a scroll that starts on a button is not a press.
 const phone=await (await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})).newPage()
 await phone.addInitScript(()=>{window.tones=0;const start=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){window.tones++;return start.apply(this,a)}})
 await phone.goto(p.url());await phone.tap('#example');await phone.waitForSelector('.chip');await phone.waitForTimeout(1500)
 await phone.locator('.chip').nth(5).scrollIntoViewIfNeeded()
 const heard=()=>phone.evaluate(()=>window.tones),chip=await phone.locator('.chip').nth(5).boundingBox(),silence=await heard(),from=await phone.evaluate(()=>scrollY)
 const cdp=await phone.context().newCDPSession(phone),touch=(type,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:chip.x+20,y}]})
 await touch('touchStart',chip.y+15);for(let i=1;i<=10;i++){await touch('touchMove',chip.y+15-i*25);await phone.waitForTimeout(16)}
 await touch('touchEnd');await phone.waitForTimeout(300)
 check(await phone.evaluate(()=>scrollY)>from+100&&await heard()===silence,'scrolling from a button makes no sound')
 await phone.locator('.chip').nth(5).tap();check(await heard()>silence&&await phone.isVisible('dialog'),'a tap on a button still does')
 await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})
