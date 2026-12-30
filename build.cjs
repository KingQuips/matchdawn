const fs = require('fs'), icons = require('lucide'), esbuild = require('esbuild')
const read = path => fs.readFileSync(path,'utf8')
const font = path => fs.readFileSync('node_modules/@fontsource'+path).toString('base64')
const names = 'BookOpen ArrowUpRight Clipboard BriefcaseBusiness FileText ChevronDown Upload ArrowRight ArrowLeft Sparkles LockKeyhole X Check CircleCheck CircleAlert Trash2 Copy Download SlidersHorizontal ChevronRight Plus RotateCcw Undo2 Pencil LineChart Layers FileUp Lightbulb Eye Files CheckCheck'.split(' ')
const svg = ([tag, props, children=[]]) => '<'+tag+' '+Object.entries(props).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+children.map(svg).join('')+'</'+tag+'>'
const imgs = Object.fromEntries(names.map(n=>[n,svg(icons[n]).replace('stroke-width="2"','stroke-width="1.8" aria-hidden="true"')]))
let css = (read('style.css')+read('report.css')).replace('DMFONT', font('-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2'))
for (const k of ['normal','italic']) css=css.replace('SERIF'+k,font('/instrument-serif/files/instrument-serif-latin-400-'+k+'.woff2'))
const modules = ['pdf','pdf.worker'].map(n=>JSON.stringify(read('node_modules/pdfjs-dist/build/'+n+'.min.mjs')))
const lib = esbuild.buildSync({entryPoints:['main.js'],bundle:true,write:false,format:'iife',target:'es2022',legalComments:'inline'}).outputFiles[0].text
const script = 'const icons='+JSON.stringify(imgs)+', pdfSource=()=>['+modules+'];\n'+lib
const licenses = ['pdfjs-dist/LICENSE','fflate/LICENSE','lucide/LICENSE','@fontsource-variable/dm-sans/LICENSE','@fontsource/instrument-serif/LICENSE'].map(p=>p+'\n'+read('node_modules/'+p)).join('\n\n')
const html = read('template.html').replace('/*css*/',()=>css).replace('/*js*/',()=>script.replace(/<\/script/gi,'<\\/script')).replace('<!--license-->',()=>'<script type="text/plain" id="licenses">'+licenses+'</script>')
fs.writeFileSync('index.html',html)



