import {unzipSync,strFromU8} from 'fflate'
function docx(buffer){
 const wanted=['word/document.xml','word/header1.xml','word/footer1.xml']
 const zip=unzipSync(new Uint8Array(buffer),{filter:f=>wanted.includes(f.name)&&f.originalSize<18000000})
 if(!zip[wanted[0]])throw Error('This DOCX could not be read. Try exporting to plain text.')
 const lines=[]
 for(const path of [wanted[1],wanted[0],wanted[2]]){
   if(!zip[path])continue
   const xml=new DOMParser().parseFromString(strFromU8(zip[path]),'application/xml')
   for(const p of xml.getElementsByTagNameNS('*','p')){
     let s=p.getElementsByTagNameNS('*','numPr').length?'• ':''
     for(const node of p.getElementsByTagNameNS('*','*')){
       if(node.localName==='t')s+=node.textContent
       if(node.localName==='tab')s+=' '
       if(node.localName==='br')s+='\n'
     }
     lines.push(s)
   }
 }
 return lines.join('\n')
}
let library
async function pdf(buffer){
 if(!library){
   const urls=pdfSource().map(code=>URL.createObjectURL(new Blob([code],{type:'text/javascript'})))
   library=await import(urls[0])
   library.GlobalWorkerOptions.workerSrc=urls[1]
 }
 const task=library.getDocument({data:new Uint8Array(buffer),isEvalSupported:false,useSystemFonts:true,disableFontFace:true})
 try{
   const doc=await task.promise
   if(doc.numPages>60)throw Error('Use a PDF with 60 pages or fewer.')
   let text=''
   for(let num=1;num<=doc.numPages;num++){
     const page=await doc.getPage(num),content=await page.getTextContent()
     let end=null,y=null
     for(const item of content.items){
       if(item.str===undefined)continue
       const x=item.transform[4],top=item.transform[5]
       if(y!==null&&Math.abs(top-y)>Math.max(3,item.height*.55)&&!text.endsWith('\n'))text+='\n'
       else if(end!==null&&x-end>1.5&&!/\s$/.test(text))text+=' '
       text+=item.str
       if(item.hasEOL)text+='\n'
       end=x+item.width;y=top
     }
     text+='\n'
     page.cleanup()
   }
   return text
 }catch(e){
   if(e.name==='PasswordException')throw Error('This PDF is locked. Use an unlocked copy or paste the text.')
   if(e.message.includes('60 pages'))throw e
   throw Error('Unable to read this PDF. Try a text-based PDF or paste the text.')
 }finally{await task.destroy()}
}
export async function read(file){
 if(file.size>10485760)throw Error('Choose a file of 10 MB or less.')
 const ext=file.name.split('.').pop().toLowerCase()
 if(!['pdf','docx','txt','md'].includes(ext))throw Error('Upload a PDF, DOCX or TXT file.')
 const buffer=await file.arrayBuffer()
 const text=ext==='pdf'?await pdf(buffer):ext==='docx'?docx(buffer):new TextDecoder().decode(buffer)
 const value=text.replace(/\r\n?/g,'\n').replace(/\u0000/g,'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()
 if(!value)throw Error('No readable text found. For scans and images, paste the extracted text.')
 if(value.length>80000)throw Error('Use an excerpt under 80,000 characters.')
 return value
}
