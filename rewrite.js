import {isAction} from './score.js'
const gerunds={
 managing:'Managed',building:'Built',developing:'Developed',analyzing:'Analyzed',analysing:'Analyzed',creating:'Created',writing:'Wrote',preparing:'Prepared',growing:'Grew',driving:'Drove',working:'Worked',conducting:'Conducted',organizing:'Organized',maintaining:'Maintained',optimizing:'Optimized',improving:'Improved',leading:'Led',implementing:'Implemented',supporting:'Supported',testing:'Tested',reporting:'Reported',presenting:'Presented',handling:'Handled',performing:'Performed',planning:'Planned',selling:'Sold',reviewing:'Reviewed',delivering:'Delivered',coordinating:'Coordinated',tracking:'Tracked',updating:'Updated',making:'Created',teaching:'Taught',providing:'Provided',running:'Ran',using:'Used',ensuring:'Ensured',increasing:'Increased',reducing:'Reduced',automating:'Automated',designing:'Designed',producing:'Produced',monitoring:'Monitored',deploying:'Deployed',researching:'Researched',training:'Trained',assisting:'Assisted',collaborating:'Collaborated',streamlining:'Streamlined',processing:'Processed',collecting:'Collected',editing:'Edited',serving:'Served',resolving:'Resolved',communicating:'Communicated',launching:'Launched',scheduling:'Scheduled',identifying:'Identified',recruiting:'Recruited',setting:'Set',organising:'Organized',cleaning:'Cleaned'
}
const capitalize=s=>s.charAt(0).toUpperCase()+s.slice(1)
function pastTense(gerund){
 if(gerunds[gerund])return gerunds[gerund]
 const past=gerund.replace(/ing$/,'ed')
 return past!==gerund&&isAction(past)?capitalize(past):''
}
const objectVerb=s=>{
 for(const [p,v] of [
   [/^(?:the )?(?:daily |weekly |monthly |sales |financial |status )?(?:reports?|presentations?|newsletters?|briefs?)\b/i,'Prepared'],
   [/^(?:customer|client|support|user) (?:requests|questions|complaints|tickets|inquiries|calls)/i,'Handled'],
   [/^(?:the )?(?:customer service|customer support|technical support|training|care|assistance)/i,'Provided'],
   [/^(?:the )?(?:team )?(?:meetings?|events?|scheduling|logistics)/i,'Coordinated'],
   [/^(?:data analysis|research|testing|interviews|audits|user research|usability testing|market research|reviews)/i,'Conducted'],
   [/^(?:a |an |the )?(?:new )?(?:website|app|dashboard|feature|product|landing page|prototype|design system|website redesign|mobile app)/i,'Developed'],
   [/^(?:the )?(?:social media|inventory|operations|accounts|projects|campaigns|a team|budgets|payroll|schedules)/i,'Managed'],
   [/^(?:data entry|administrative tasks|quality checks|maintenance)/i,'Performed']
 ])if(p.test(s))return v
 return ''
}
function scope(s){
 for(const [pattern,detail] of [
 [/user research|interview|usability|testing session/i,' with [number] participants to evaluate [feature or question]'],
 [/ticket|inquir|customer|support|help desk|complaint/i,', handling [number] requests per [time period]'],
 [/campaign|content|social media|marketing|email|SEO\b/i,', reaching [audience size] across [channels]'],
 [/onboarding/i,' for [number] new [users or employees]'],
 [/design systems?/i,' across [number] components for [product or team]'],
 [/dashboard|report/i,' for [number] stakeholders to track [key measure]'],
 [/software|deploy|automated|APIs?\b|app\b|application|code|feature|backend|front.end/i,', supporting [number] users or [volume] requests per day'],
 [/design|prototype|Figma|website|interface|wireframe/i,' across [number] screens for [target audience]'],
 [/data|analysis|SQL|Excel/i,' across [number] records to [purpose]'],
 [/sale|revenue|budget/i,', covering [number] accounts over [period]'],
 [/event|train|class|student|mentor|workshop/i,' for [number] participants over [time period]'],
 [/project|team|stakeholder/i,' across [number] workstreams over [time period]']
 ])if(pattern.test(s))return detail
 return ', covering [measurable scope] over [period]'
}
export function rewrite(row){
 const original=row.s.trim().replace(/\s+/g,' ').replace(/[.;,]+$/,'')
 let s=original.replace(/^(?:I |We )/i,'').replace(/^(?:was |am |were )/i,'')
 const shared=/^(?:helped|assisted|contributed|participated|involved|supported|took part|helping)\b/i.test(s)
 const vague=/^(?:worked|working)\s+(on|with)\b/i.test(s)
 const unprefixed=s
 s=s.replace(/^(?:responsible for|in charge of|tasked with|duties include[d]?|managed to|experience with|worked on|working on|worked with|working with|helped(?: to| with| in)?|assisted(?: with| in| on)?|contributed to|participated in|involved in|took part in|supported|helping(?: with)?|did|made)\s+/i,'')
 const head=s.split(' ')[0].toLowerCase(), rest=s.slice(head.length).trimStart()
 const direct=pastTense(head)
 let out
 const people=/^(?:(?:a|the|our|my) )?(?:customers?|clients?|patients?|students?|guests?|staff|users?|team|colleagues?|engineers?|designers?|developers?|managers?|sales team|marketing team)\b/i.exec(s)
 const tooling=/^(?:used|utilized|leveraged)\s+(.{1,55}?)\s+to\s+(build|create|deliver|automate|design|generate|develop|improve|analyze|manage|reduce|increase|test|deploy|monitor|optimize|track|write|implement|prepare|maintain|process|visualize)\s+(.+)$/i.exec(s)
 if(tooling){
   const v=tooling[2].toLowerCase()
   const past=({build:'Built',write:'Wrote'})[v]||capitalize(v)+(v.endsWith('e')?'d':'ed')
   out=past+' '+tooling[3]+' using '+tooling[1]
 }else if(shared&&people){
   const who=people[0]==='team'?'the team':people[0]
   const task=s.slice(people[0].length).trim().replace(/^(?:to )/i,'')
   const service=/customer|guest|student|user|patient|client/i.test(who)
   if(service)out='Guided '+who+' through '+(task.replace(/^(with|in) /i,'')||'[task or process]')
   else out='Partnered with '+who+' '+(!task?'on [your contribution]':/^with /i.test(task)?'on '+task.slice(5).replace(/^(?:various )?tasks$/,'[specific tasks]'):'to '+task)
 }else if(shared){
   const infinitive={build:'building',develop:'developing',manage:'managing',improve:'improving',create:'creating',design:'designing',write:'writing',analyze:'analyzing',implement:'implementing',reduce:'reducing',increase:'increasing',plan:'planning',test:'testing',prepare:'preparing',organize:'organizing',launch:'launching',maintain:'maintaining',deliver:'delivering',coordinate:'coordinating'}
   if(infinitive[head]) s=infinitive[head]+' '+rest
   if(/^(?:improving|increasing|reducing|growing)\b/i.test(s))out='Partnered with [team] to '+(/^(?:improve|increase|reduce|grow)$/.test(head)?head:({improving:'improve',increasing:'increase',reducing:'reduce',growing:'grow'})[head])+' '+rest+' by [your specific action]'
   else out='Collaborated on '+s+' by [your specific contribution]'
 }else if(vague&&/^(?:worked|working) with/i.test(original.replace(/^I /i,''))){
   out=(/team|client|stakeholder|engineer|designer|partner|manager|department|customer/i.test(s)?'Collaborated with ':'Used ')+s
 }else if(direct)out=direct+' '+rest
 else if(/^worked (?:as|in|at|for)\b/i.test(s))out='Served '+s.slice(7)+' with responsibility for [specific task]'
 else if(row.action||/^(?:led|built|wrote|created|ran|drove|grew|[a-z]+ed)\s/i.test(s)) out=capitalize(s)
 else if(/^made /i.test(original)) out='Created '+s
 else if(/^experience with /i.test(original))out='Used '+s+' to [task completed]'
 else if(vague)out='Implemented [your specific change] '+(/^(?:a |an |the )/i.test(s)?'in ':'for ')+s
 else{
   const verb=objectVerb(s)||(s===unprefixed?'':'Handled')
   // With no safe way to rephrase it, hand the statement back untouched.
   if(!verb)return row.s
   out=verb+' '+(/^[A-Z][a-z]+\b/.test(s)&&s===unprefixed?s[0].toLowerCase()+s.slice(1):s)
 }
 out=out.replace(/\bin order to\b/gi,'to').replace(/\bon a daily basis\b/gi,'daily').replace(/\bon a weekly basis\b/gi,'weekly').replace(/\b(?:successfully|very|various|effectively|proactively)\s+/gi,'').trim()
 if(row.count>32){
   const clauses=out.split(/(?<=[.!?])\s+|;\s+|,\s+(?=and |while |including )/)
   if(clauses.length>1){
     const key=clauses.slice(1).find(p=>/\d/.test(p))
     out=clauses[0].replace(/\.$/,'')+(key&&!/\d/.test(clauses[0])?' — '+key.replace(/^(and|while) /,''):'')
   }else out='[Action and main deliverable] — '+(original.match(/[^,]*\d[^,]*/)?.[0]?.trim() || '[key outcome]')
 }
 if(!row.hasMetric&&!out.includes('[key outcome]')){
   if(/^(increased|reduced|grew|improved|lowered|cut|boosted|decreased)\b/i.test(out)&&!/\bby\b/i.test(out))out+=' by [amount or percentage] over [period]'
   else if(/^used [\w.+#-]+$/i.test(out))out+=' to [specific task] for [number] [users, records or projects]'
   else out+=scope(original)
 }else if(row.count<6&&!out.includes('['))out+=/[%$]|\bsales\b/.test(out)?' over [time period]':' for [audience or purpose]'
 if(out===original || (!row.used.length&&row.clear&&row.hasMetric&&!out.includes('[')))out+=' using [relevant skill from the posting, if accurate]'
 return out.replace(/\s+/g,' ').trim()+'.'
}
