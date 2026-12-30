export const rules = [
 ['Keyword coverage',50,'Earn 50 × the share of keyword weight found anywhere in your document. Core terms count twice and preferred terms count once. Repetition earns nothing extra.'],
 ['Skills in use',20,'Earn 20 × the share of bullets that start with an action verb and contain at least one selected job term. A skills list alone earns no points here.'],
 ['Bullet clarity',15,'Earn 15 × the share of bullets that open with a recognized action verb and contain 6–32 words.'],
 ['Measurable evidence',15,'Earn 15 × the share of bullets with a number showing scale or impact. Standalone years, date ranges, version numbers and years of experience are excluded where detected.']
]
const catalog = (
'responsive web design|ETL pipelines|stakeholder communication|verbal communication|web applications|business analysis|financial statements|business requirements|unit tests|database management|query optimization|version control|web development|back-end development|front-end development|software development|mobile development|performance tuning|statistical modeling|business analytics|object-oriented design|data science|database design|full-stack development|software engineering|event-driven architecture|technical documentation|test cases|code quality|pair programming|functional testing|testing frameworks|computer science|Google Cloud Platform|Adobe Photoshop|Adobe Illustrator|UI design|UX strategy|technical SEO|ad campaigns|paid campaigns|brand strategy|brand identity|visual storytelling|customer experience|client relationships|client management|public speaking|stakeholder relations|vendor management|cash registers|cash register|store displays|stocking shelves|sales goals|order processing|customer orders|transactions|stock control|cleanliness|guest service|customer inquiries|conflict resolution|upselling|B2B sales|cold calling|sales targets|retail sales|RN|patient assessments|medication administration|wound care|vital signs|clinical skills|medical coding|patient education|medical billing|care coordination|'+
'JavaScript|TypeScript|Python|Java|C++|C#|.NET|ASP.NET|VB.NET|F#|Go|Golang|Rust|Ruby|Scala|PHP|Kotlin|Swift|Dart|Perl|R|MATLAB|SAS|Julia|Bash|PowerShell|Linux|Unix|HTML|HTML5|CSS|CSS3|SCSS|Sass|Tailwind CSS|Tailwind|Bootstrap|React|React.js|ReactJS|React Native|Angular|AngularJS|Vue|Vue.js|Svelte|Next.js|NextJS|Nuxt.js|Redux|Node.js|NodeJS|Express.js|jQuery|Webpack|Vite|Flutter|Android|iOS|Spring Boot|Spring|Django|Flask|FastAPI|Ruby on Rails|Rails|Laravel|REST APIs|RESTful APIs|REST API|REST|GraphQL|gRPC|APIs|microservices|distributed systems|system design|object-oriented programming|data structures|algorithms|unit testing|integration testing|test automation|automated testing|Jest|Cypress|Playwright|Selenium|JUnit|Git|GitHub Actions|GitHub|GitLab|Bitbucket|Docker|Kubernetes|K8s|Terraform|Ansible|Jenkins|CI/CD|continuous integration|AWS|Amazon Web Services|Azure|Google Cloud|GCP|Lambda|EC2|S3|cloud computing|DevOps|DevSecOps|site reliability|observability|Datadog|Prometheus|Grafana|networking|cybersecurity|information security|risk assessment|incident response|TCP/IP|DNS|VMware|Windows Server|Active Directory|technical support|troubleshooting|ITIL|Jira|Confluence|Agile|Scrum|Kanban|SDLC|code reviews|code review|responsive design|web accessibility|accessibility|WCAG|performance optimization|'+
'SQL|NoSQL|PostgreSQL|Postgres|MySQL|SQL Server|Oracle|SQLite|MongoDB|DynamoDB|Redis|Snowflake|BigQuery|Redshift|Databricks|Apache Spark|Spark|Hadoop|Kafka|Airflow|dbt|ETL|data pipelines|data modeling|data modelling|data engineering|data analysis|data analytics|data visualization|data visualisation|data quality|data governance|data warehousing|data cleaning|statistics|statistical analysis|regression analysis|predictive modeling|machine learning|ML|AI|artificial intelligence|generative AI|deep learning|natural language processing|NLP|LLMs|LLM|RAG|computer vision|PyTorch|TensorFlow|scikit-learn|pandas|NumPy|MLOps|Power BI|PowerBI|Tableau|Looker Studio|Looker|Excel|Microsoft Excel|VBA|pivot tables|Power Query|Google Sheets|business intelligence|dashboards|reporting|A/B testing|experimentation|hypothesis testing|forecasting|'+
'Figma|FigJam|Sketch|Adobe XD|Adobe Creative Suite|Adobe Creative Cloud|Photoshop|Illustrator|InDesign|After Effects|Premiere Pro|Canva|Blender|Webflow|Framer|Miro|UI/UX|UX/UI|UX design|UI design|product design|graphic design|visual design|interaction design|user experience|user interface|design systems|design system|design thinking|human-centered design|user-centered design|user research|UX research|usability testing|user testing|user interviews|wireframes|wireframing|prototypes|prototyping|information architecture|user flows|user journeys|journey mapping|typography|branding|motion design|video editing|photography|content design|UX writing|storytelling|'+
'project management|program management|product management|stakeholder management|stakeholder engagement|stakeholders|cross-functional collaboration|cross-functional teams|cross-functional|collaboration|leadership|communication skills|communication|written communication|presentation skills|presentations|time management|attention to detail|problem-solving|problem solving|teamwork|critical thinking|mentoring|coaching|training|documentation|technical writing|strategic planning|roadmap|roadmaps|product strategy|product discovery|market research|customer research|competitive analysis|requirements gathering|user stories|prioritization|backlog|KPIs|OKRs|go-to-market|GTM|business development|account management|lead generation|B2B|B2C|SaaS|CRM|Salesforce|HubSpot|sales|negotiation|customer service|customer support|customer success|customer satisfaction|customer retention|onboarding|Zendesk|Intercom|Google Analytics|GA4|Google Ads|Meta Ads|SEO|SEM|PPC|search engine optimization|social media|digital marketing|content strategy|content marketing|email marketing|marketing automation|paid media|campaign management|copywriting|content creation|WordPress|Shopify|e-commerce|Mailchimp|conversion rate optimization|'+
'Microsoft Office|Microsoft 365|PowerPoint|Word|Outlook|Google Workspace|Asana|Trello|Notion|Slack|SAP|ERP|QuickBooks|bookkeeping|accounting|accounts payable|accounts receivable|financial reporting|financial modeling|financial analysis|budgeting|reconciliation|auditing|GAAP|IFRS|CPA|payroll|compliance|risk management|process improvement|quality assurance|quality control|Lean Six Sigma|Six Sigma|PMP|procurement|supply chain|logistics|inventory management|inventory control|inventory|order fulfillment|warehouse management|cash handling|point of sale|POS|scheduling|data entry|office management|administrative support|human resources|recruiting|recruitment|talent acquisition|employee relations|HRIS|Workday|event planning|fundraising|lesson planning|classroom management|curriculum development|teaching|special education|tutoring|patient care|patient safety|medical terminology|medical records|EHR|EMR|HIPAA|CPR|BLS|ACLS|first aid|nursing|clinical research|AutoCAD|Revit|SolidWorks|CAD|CNC|manufacturing|preventive maintenance|safety procedures|OSHA|food safety|food preparation|cleaning|Spanish|French|German|Mandarin|Japanese|English'
).split('|').sort((a,b)=>b.length-a.length)
const verbs = ('accelerated achieved acquired activated adapted administered advised advocated aligned allocated analyzed analysed applied architected arranged assembled assessed audited authored automated balanced boosted budgeted built calculated captured championed closed coached co-led collaborated collected communicated compared completed conducted configured connected consolidated constructed consulted coordinated created curated cut decreased defined delivered deployed designed detected developed directed documented drafted drove edited educated eliminated enabled enforced engineered enhanced established evaluated executed expanded facilitated finalized fixed forecasted founded generated grew guided handled identified implemented improved increased initiated inspected installed integrated introduced interviewed launched led maintained managed mapped measured mentored migrated modeled modelled monitored negotiated onboarded operated optimized optimised organized organised oversaw partnered performed piloted planned prepared presented prioritized processed produced programmed promoted proposed prototyped provided published raised redesigned reduced refactored released reported researched resolved reviewed revised ran scaled scheduled secured served shipped simplified sold solved spearheaded standardized started streamlined strengthened supervised taught tested tracked trained transformed translated updated validated visualized won wrote accelerated build create design develop deliver implement lead manage maintain coordinate analyze improve drive launch optimize provide research run conduct organize teach write collaborate test perform monitor oversee plan produce automate train operate resolve serve handle deploy prepare track direct execute support increased saved generated lowered achieved facilitated recruited diagnosed researched restructured shortened integrated collaborated edited established pitched illustrated documented completed reconciled evaluated crafted orchestrated owned expanded converted modernized engineered synthesized ranked eliminated leveraged utilized used implemented selected designed delivered increased led').split(' ')
const actions=new Set(verbs)
const weak = /^(?:i\s+|we\s+|was\s+|responsible\b|worked\b|working\b|helped\b|helping\b|involved\b|assisted\b|supported\b|participated\b|contributed\b|tasked\b|duties\b|managed to\b|in charge\b|experience with\b|did\b|made\b|took part\b)/i
const stop = new Set(('a an the and to is job title or of for has have be by from with on in our at via between using use uses used as must should will would can you your we are us team teams their this that who candidate candidates applying apply description duties role position work working works based company looking hiring seeking need needs needed want required requires require requirements preferred qualification qualifications minimum plus bonus nice good strong solid proven hands-on excellent demonstrated expert expertise technical skills skill ability knowledge familiarity experience understanding including include includes relevant related equivalent years year yrs more least ability proficient proficiency experienced highly such ideal able great new other tools tool professional senior junior manager engineer developer designer analyst data full stack product software responsibilities responsibility responsible key core essential background people also about environment across within join all into both help support providing provide create build develop implement manage drive design lead maintain write deliver ensure collaborate perform oversee conduct analyze improve make learn own solutions business high quality fast-paced projects project clients client users focused successful opportunity benefits location remote hybrid full-time time part per salary please what how day daily qualifications duties working various minimum degree bachelor bachelors master masters preferred required desirable additional and/or not only like e.g etc').split(' '))
export const words=s=>s.trim()?s.trim().split(/\s+/).length:0
const escapeRe=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&')
// Interchangeable names for the same skill. Go/Golang is left out because matching ignores case and "go" is a common verb.
const groups=('JavaScript|JS,Kubernetes|K8s,PostgreSQL|Postgres,React|React.js|ReactJS,Vue|Vue.js|VueJS,Node.js|NodeJS,Next.js|NextJS,Express.js|ExpressJS,HTML|HTML5,CSS|CSS3,Tailwind CSS|Tailwind,Ruby on Rails|Rails,REST APIs|RESTful APIs,CI/CD|continuous integration,Amazon Web Services|AWS,Google Cloud Platform|Google Cloud|GCP,machine learning|ML,artificial intelligence|AI,natural language processing|NLP,large language models|LLMs,scikit-learn|sklearn,Power BI|PowerBI,Microsoft Excel|Excel,Adobe Photoshop|Photoshop,Adobe Illustrator|Illustrator,data visualization|data visualisation,data modeling|data modelling,A/B testing|A/B tests|split testing,user testing|usability testing,wireframes|wireframing,prototypes|prototyping,user experience|UX,user interface|UI,UI/UX|UX/UI,user-centered design|human-centered design,search engine optimization|SEO,go-to-market|GTM,point of sale|POS,quality assurance|QA,registered nurse|RN,electronic health records|EHR,KPIs|key performance indicators,Google Analytics|GA4').split(',').map(g=>g.split('|'))
const singular=w=>/(?:ss|us|is|[Rr]ails|ics)$/.test(w)?w:w.replace(/ies$/,'y').replace(/([A-Za-z])s$/,'$1')
const norm=s=>singular(s.trim().replace(/[\s-]+/g,' ')).toLowerCase()
const groupOf=new Map(groups.flatMap(g=>g.map(name=>[norm(name),g])))
// One key per skill, so a posting that says both "JavaScript" and "JS" counts it once.
const keyOf=term=>norm(groupOf.get(norm(term))?.[0]??term)
function flexible(name){
 const parts=name.trim().split(/[\s-]+/),last=parts.at(-1),base=singular(last)
 let end=escapeRe(last)
 if(/[^aeiou]y$/.test(base))end=escapeRe(base.slice(0,-1))+'(?:y|ies)'
 // A lone capitalized word may be a product, so "Excel" must not match the verb "excels".
 else if(base!==last||((parts.length>1||/^[a-z]/.test(last))&&/[a-zA-Z]{3}$/.test(last)&&!/(?:s|ics)$/i.test(last)))end=escapeRe(base)+'s?'
 return [...parts.slice(0,-1).map(escapeRe),end].join('[\\s-]+')
}
export function pattern(term){
 const source='(?:'+[term,...(groupOf.get(norm(term))??[])].sort((a,b)=>b.length-a.length).map(flexible).join('|')+')'
 return new RegExp('(?<![\\p{L}\\p{N}_+#])(?<![\\p{L}\\p{N}]\\.)'+source+'(?![\\p{L}\\p{N}_+#]|\\.[\\p{L}\\p{N}])','giu')
}
const dict = new RegExp('(?<![\\p{L}\\p{N}_+#])(?<![\\p{L}\\p{N}]\\.)(?:'+catalog.map(escapeRe).join('|')+')(?![\\p{L}\\p{N}_+#]|\\.[\\p{L}\\p{N}])','giu')
const clean=s=>s.toLowerCase().trim().replace(/\s+/g,' ')
for(const word of 'll do doing re ve s employer equal opportunity understand applicant applicants talent portfolio particularly following field familiar those clear passionate hands industry education certifications basic technologies level offering competitive comfortable outstanding actively example keen benefits applications frameworks goals customers pipelines plus required preferred manager role willingness junior must excited engineering prior expertise tools similar successful depth record alongside demonstrated etc'.split(' '))stop.add(word)
for(const word of 'advanced set cleaned aided adapted represented constructed shaped generated planned guided visualized validated demonstrated provided facilitated promoted aided accompanied arranged coached completed defined introduced investigated prioritized coordinated consulted negotiated restructured responded resolved implemented audited'.split(' '))actions.add(word)
export const openers=[...actions].filter(a=>!weak.test(a)).sort()
export function extract(text){
 const found=new Map()
 let optional=false, pos=0
 for(const original of text.split(/[\n;]+|(?<=[.!?])\s+/)){
   const line=original.trim().replace(/^[•●*–—\-\s]+/,'')
   if (!line) continue
   const label=line.split(':')[0]
   const nice=/\b(preferred|desirable|optional|bonus|a plus|nice[ -]to[ -]have|ideally|a plus|an advantage)\b/i
   const core=/\b(required|requirements?|must[ -]have|responsibilities|essential|minimum|qualifications|what you.ll do)\b/i
   if(words(label)<7 && (nice.test(label)||core.test(label)) && (line.includes(':')||/^(?:mandatory|preferred|desirable|optional|bonus|nice[ -]to[ -]have|key|required|requirements?|must[ -]have|responsibilities|essential|minimum|qualifications|what you.ll do)/i.test(label))) optional=nice.test(label)
   const skip=/^(?:benefits|compensation|about us|perks|what we offer|equal opportunity|pay range|salary|location|how to apply)\b/i
   if(skip.test(line))continue
   const add=(term,rank,index)=>{
     const key=keyOf(term)
     const before=line.slice(0,index)
     const lastNice=Math.max(...[...before.matchAll(new RegExp(nice.source,'gi'))].map(m=>m.index),-1)
     const lastCore=Math.max(...[...before.matchAll(new RegExp(core.source,'gi'))].map(m=>m.index),-1)
     const clause=line.slice(index+term.length).split(/[,;]|\bbut\b/i)[0]
     const soft=/^\s+(?:is |are )?(?:preferred|optional|a plus|desirable|a bonus)\b/i.test(clause)?true:/^\s+(?:is |are )?(?:required|essential|mandatory)\b/i.test(clause)?false:lastNice>=0||lastCore>=0?lastNice>lastCore:(optional||nice.test(clause))
     const old=found.get(key),weight=soft?1:2
     if(old){old.hits++;old.weight=Math.max(old.weight,weight);old.rank=Math.max(rank,old.rank);return}
     found.set(key,{term:term.trim(),rank,weight,hits:1,pos:pos++})
   }
   const masked=line.replace(dict,(term,index)=>{
     if(/^(go|r|word|spring|rest|ai|ml|pos|sas|sketch)$/i.test(term)&&term===term.toLowerCase()&&!/^(ai|ml|sas)$/.test(term))return term
     add(term,5,index)
     return '|'.repeat(term.length)
   })
   for(const m of masked.matchAll(/[A-Za-zÀ-ž][\w+#.-]*(?:[ \t]+[A-Za-zÀ-ž][\w+#.-]*)*/g)){
     let group=[]
     const flush=()=>{
       if(!group.length)return
       const phrase=group.join(' ')
       if(group.length<=3 && pattern(phrase).test(line)){
         const spec=/\b[A-Z]{2,}|[a-z][A-Z]|[+#\d]/.test(phrase)
         const signal=core.test(line)||nice.test(line)||/experience|proficien|familiar|knowledge|skills/i.test(line)
         if(spec||signal||group.length===2||words(line)<5)add(phrase,spec?4:signal?3:1,m.index)
       }else for(const item of group) if(/[a-z][A-Z]|^[A-Z]{2,}/.test(item))add(item,4,m.index)
       group=[]
     }
     for(const part of m[0].split(/\s+/)){
       const tok=part.replace(/[.-]+$/,'')
       if(stop.has(clean(tok))||actions.has(clean(tok))||tok.length<2||tok.length>110||/(?:ing|ed)$/.test(tok))flush()
       else group.push(tok)
     }
     flush()
   }
 }
 const terms=[...found.values()]
 let selected=terms.filter(t=>t.rank>=3||t.hits>1)
 if(selected.length<3)selected=terms
 return selected.sort((a,b)=>(b.rank+Math.min(b.hits,3))-(a.rank+Math.min(a.hits,3))||a.pos-b.pos).filter(t=>pattern(t.term).test(text)).slice(0,28).sort((a,b)=>a.pos-b.pos).map(({term,weight})=>({term,weight}))
}
const rebuilt=new Set('rebuilt rewrote began brought drew held kept met overcame sent spoke spun undertook'.split(' '))
const adjective=/^(?:experienced|skilled|dedicated|motivated|talented|certified|detailed|based|located|interested|determined|driven|limited|related|required|educated|qualified|accomplished|seasoned|unmatched|licensed|registered|united|varied|red|bed|.*eed)$/
export function isAction(s){
 const w=s.split(/[\s,.:]/)[0].toLowerCase()
 if(weak.test(s)||adjective.test(w))return false
 return actions.has(w)||rebuilt.has(w)||/^[a-z]{2,}ed$/.test(w)||[/s$/,/es$/].some(end=>end.test(w)&&actions.has(w.replace(end,'')))||actions.has(w.replace(/ies$/,'ied'))
}
const count='\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundreds?|thousands?|millions?|dozens?)\\b'
const counted=new RegExp(count+'|\\b(?:doubled|tripled|quadrupled|halved)\\b','i')
const tenure=new RegExp('(?:\\d+\\+?|'+count+')\\s*(?:years?|yrs?)\\s+(?:of\\s+)?experience','gi')
const marker=/^(?:[•●◦▪‣►◆–—*·✓✔-]|\d{1,2}[.)])\s*/
const isHeading=/^(?:skills|tech stack|tools|education|contact|technologies|languages|certifications|summary|profile|experience|work experience|references|interests|projects|employment|professional experience|key skills|technical skills)\s*[:|–-]|^(?:https?:|www\.)/i
function metric(s){
 const stripped=s.replace(/\[[^\]]*\]/g,'').replace(/\b(?:19|20)\d{2}\b(?!\s*(?:%|customers|users|sales|orders))/g,'').replace(/\b(?:version|v|python|node|react|java|angular|sql server|windows|office|html|css|ios|php|figma)\s*\d+(?:\.\d+)*\b/gi,'').replace(tenure,'')
 return counted.test(stripped)||/(?:^|[^\p{L}\d])\d+(?:[.,]\d+)*(?:[%xkmb+]|\b)/iu.test(stripped)
}
export function lines(text){
 let parts=[],list=false
 for(const m of text.matchAll(/[^\n•●▪‣]+|[•●▪‣][^•●▪‣\n]*/g)){
   const line=m[0].trim()
   const s=line.replace(marker,'').trim()
   if(/^(?:(?:technical|core|key|professional|relevant|soft) )?(skills|tools|technologies|education|certifications|languages|interests|contact|tech stack)\s*:?$/i.test(s)){list=true;continue}
   if(/^(?:(?:professional|relevant|work|project) )?(?:experience|employment|projects|history|accomplishments|case studies|results|impact|outcomes?|approach)\s*:?$/i.test(s)){list=false;continue}
   if(!s || isHeading.test(s)||/^\S+@\S+$/.test(s))continue
   const marked=marker.test(line)
   const idx=m.index+m[0].lastIndexOf(s)
   const active=isAction(s)
   const looks=weak.test(s)||active||/^\w{3,}(ed|ing)\s/i.test(s)
   if(looks)list=false
   if(list||(!looks&&s.split(/[,|]/).length>=3&&!/[.!?]$/.test(s)))continue
   if(!marked&&!looks&&/^[a-z]/.test(s)&&parts.length && !/[.!?]$/.test(parts.at(-1).s)&&/^[ \t]*\r?\n[ \t]*$/.test(text.slice(parts.at(-1).idx+parts.at(-1).s.length,idx))){
     const prev=parts.at(-1)
     prev.s=text.slice(prev.idx,idx+s.length)
   }else if(marked||looks||(words(s)>=6&&!/^[^:]{1,28}:/.test(s)&&!(/^[^a-z]+$/.test(s))&&s.split(/[,|]/).length<=4&&!/\b(?:19|20)\d\d\s*[-–—]/.test(s)))parts.push({s,idx,marked})
 }
 return parts
}
// Skips "I have no experience with X" but not "trained staff with no experience in X".
const until='(?:(?!\\bbut\\b|[;\\n]|\\.(?:\\s|$)).)*'
const negated=new RegExp('(?<!\\bwith\\s)\\b(?:(?:no|without|lack|lacks|lacking)\\s+(?:\\w+\\s+){0,3}?(?:experience|knowledge|familiarity|exposure|background)|(?:not(?! only)|never|(?:have|do|did)n[’\']t)\\s+(?:\\w+\\s+){0,2}?(?:used?|worked|familiar|experienced|proficient|know|learned))\\b'+until,'gi')
export function evaluate(text,terms){
 const claimed=text.replace(negated,'\n')
 const items=terms.map(t=>({...t,match:pattern(t.term).test(claimed)}))
 const rows=lines(text).map(({s,idx})=>{
   const action=isAction(s)
   const count=words(s),clear=action&&count>=6&&count<=32
   const hasMetric=metric(s),used=items.filter(t=>t.match&&pattern(t.term).test(s)).map(t=>t.term)
   const reasons=[]
   if(!action)reasons.push('Weak opener')
   if(count<6)reasons.push('Too short')
   if(count>32)reasons.push('Too long')
   if(!hasMetric)reasons.push('No measurable detail')
   if(!used.length)reasons.push('No job term')
   return {s,idx,action,count,clear,hasMetric,used,reasons,applied:action&&used.length>0}
 })
 const totalWeight=items.reduce((n,t)=>n+t.weight,0), got=items.reduce((n,t)=>n+(t.match?t.weight:0),0)
 const denom=Math.max(rows.length,3)
 const breakdown=rules.map(([name,max,desc],i)=>{
   const num=i?rows.filter(r=>r[['','applied','clear','hasMetric'][i]]).length:got
   const den=i?denom:totalWeight
   return {name,max,desc,num,den,pts:Math.round(max*num/(den||1))}
 })
 return {items,rows,breakdown,score:breakdown.reduce((a,b)=>a+b.pts,0)}
}
