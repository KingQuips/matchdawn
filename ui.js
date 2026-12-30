import {rules,pattern,openers} from './score.js'
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
export const icon=n=>icons[n]
export const button=(act,label,im,cls='secondary',data='')=>`<button class="${cls}" data-act="${act}" type="button" ${data}>${im?icon(im):''}${label}</button>`
const pill=(t,idx)=>`<button class="chip ${t.match?'yes':'no'}" data-act="inspect" data-i="${idx}" style="--i:${idx}" title="See in context · ${t.weight===2?'Core':'Preferred'}">${icon(t.match?'Check':'X')}${esc(t.term)}${t.weight===1?'<small>1×</small>':''}</button>`
const summary=`<p>Keyword checks ignore case and extra whitespace. Singular and plural forms match, and so do common equivalents such as JavaScript and JS. Other synonyms and related skills don’t count. Phrases such as “no experience with” are skipped where detected.</p>
<p>Bullets and unmarked work statements are detected from individual lines. Each of the last three scores divides by the number of detected statements, with a minimum denominator of 3. Each category rounds to the nearest whole point.</p>`
export const rubric=`<p class="intro">Four checks add up to 100 points. The same rules apply to resumes and text from portfolio case studies.</p>
${rules.map(([n,m,d])=>`<section class="criteria"><h3>${n} <strong>${m} pts</strong></h3><p>${d}</p></section>`).join('')}
<div class="note">${summary}<p>Matchdawn suggests up to 28 terms using a skills list, wording and repetition. It flags preferred language when detected. Review these choices in <b>Edit keywords</b> after scoring.</p><p>This local text analysis can miss context, negation and qualifications. It does not predict a hiring decision.</p></div>
<details class="source"><summary>Common opening verbs ${icon('ChevronDown')}</summary><p class="excerpt">Most other past-tense verbs ending in “-ed” also count. ${openers.join(', ')}</p></details>`
export function marked(s,items){
 const spans=[]
 for(const t of items)for(const m of s.matchAll(pattern(t.term)))spans.push({start:m.index,end:m.index+m[0].length,match:t.match})
 spans.sort((a,b)=>a.start-b.start||b.end-a.end)
 let last=0,h=''
 for(const r of spans){
   if(r.start<last)continue
   h+=esc(s.slice(last,r.start))+`<mark class="${r.match?'yes':'no'}">${esc(s.slice(r.start,r.end))}</mark>`
   last=r.end
 }
 return h+esc(s.slice(last))
}
export function context(s,item){
 const m=pattern(item.term).exec(s)
 if(!m)return 'No match.'
 const from=Math.max(0,m.index-130),to=m.index+m[0].length+130
 return (from?'…':'')+marked(s.slice(from,to),[item])+(s.length>to?'…':'')
}
const yn=v=>`<span class="flag ${v?'yes':'no'}">${v?'Yes':'No'}</span>`
// from is the result being replaced, so a rescore animates from the old values.
export function report(result,kind,job,drafts,undo,from){
 const {items,rows,score,breakdown}=result
 const missing=items.filter(t=>!t.match).length
 const weak=rows.map((r,i)=>({...r,i})).filter(r=>r.reasons.length)
 return `<div class="bar row">${button('back','Edit inputs','ArrowLeft','plain')}
 <div class="tools">${undo?button('undo','Undo rewrite','Undo2','plain'):''}${button('export','Save report','Download','secondary')}</div></div>
 <section class="panel score">
 <div class="overview">
 <div class="ring" role="img" aria-label="${score} out of 100" style="--progress:${score}%;--from:${from?.score??0}%"><div><strong>${score}</strong><span>/ 100</span></div></div>
 <div><p class="kicker">${kind} match</p><h1 tabindex="-1" id="reportTitle">Your <em>review.</em></h1>
 <p class="muted">${items.length-missing} of ${items.length} terms matched<br>${weak.length} of ${rows.length} bullets to refine</p></div>
 </div>
 <div class="breakdown">
 ${breakdown.map(({name,max,num,den,pts},i)=>`<div><div class="row"><b>${name}</b><span class="fraction">${num}/${den} ${i?'bullets':'weight'}</span><strong>${pts} <small>/ ${max}</small></strong></div><div class="meter"><div style="width:${100*pts/max}%;--from:${100*(from?.breakdown[i].pts??0)/max}%"></div></div></div>`).join('')}
 </div>
 </section>
 <details class="panel evidence"><summary>${icon('LineChart')}How your score was calculated ${icon('ChevronDown')}</summary>
 <div class="detailbody"><p>${breakdown.map(b=>`<b>${b.name}</b> &nbsp; ${b.max} × ${b.num}/${b.den||1} = ${b.pts} pts (rounded)`).join('<br>')}</p>${summary}
 ${rows.length?`<div class="tbl"><table><thead><tr><th>Statement</th><th>Action</th><th>Words</th><th>Skills in use</th><th>Clarity</th><th>Number</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${marked(r.s,items)}</td><td>${yn(r.action)}</td><td>${r.count}</td><td>${yn(r.applied)}</td><td>${yn(r.clear)}</td><td>${yn(r.hasMetric)}</td></tr>`).join('')}</tbody></table></div>`:''}
 ${button('rubric','Read scoring rubric','BookOpen','plain')}</div></details>
 <section class="panel block">
 <div class="row split"><h2>Keyword match</h2>${button('terms','Edit keywords','SlidersHorizontal','mini')}</div>
 <p class="muted desc">Select a term to see it in context. Core terms count twice. Preferred terms are labeled 1×.</p>
 ${[false,true].map(m=>`<h3 class="subhead">${m?'Matched':'Missing'} <span>${m?items.length-missing:missing}</span></h3>
 <div class="chips">${items.map((t,i)=>t.match===m?pill(t,i):'').join('')||`<span class="muted">${m?'No selected terms found.':'Every selected term is present.'}</span>`}</div>`).join('')}
 <details class="source"><summary>${icon('Eye')}Highlighted job description ${icon('ChevronDown')}</summary><div class="excerpt">${marked(job,items)}</div></details>
 </section>
 <section class="panel block rewrites"><div class="row split"><h2>Bullet rewrites <span class="badge">${weak.length}</span></h2>${weak.length?button('copyall','Copy drafts','Copy','mini'):''}</div>
 <p class="muted desc">${weak.length?'Edit the suggestions directly. Replace brackets with verified details and check every claim before applying.':rows.length?'All detected statements pass the bullet checks.':'No work statements detected. Add action-led bullets or separate project statements with line breaks, then review again.'}</p>
 ${rows.length<3?'<p class="warn">At least three statements are needed for full bullet points.</p>':''}
 ${weak.map(r=>`<article id="row-${r.i}">
 <div class="reasons"><b>${String(r.i+1).padStart(2,'0')}</b>${r.reasons.map(reason=>`<span>${reason}</span>`).join('')}</div>
 <div class="pair"><div class="original"><h4>Original</h4><p>${esc(r.s)}</p></div>
 <div class="suggested"><h4>${icon('Sparkles')}Suggested rewrite</h4>
 <textarea data-draft="${r.i}" aria-label="Suggested rewrite for bullet ${r.i+1}" maxlength="2400">${esc(drafts[r.idx])}</textarea></div></div>
 <div class="row apply">${button('copy','Copy','Copy','plain','data-i="'+r.i+'"')}${button('apply','Apply & rescore','Check','mini','data-i="'+r.i+'"')}</div></article>`).join('')}
 </section>
 <p class="endnote">Local, rule-based analysis. Check suggested terms and facts against the original documents.</p>`
}
