const {chromium}=require('playwright-core'), path=require('path')
async function launch(){
 const browser=await chromium.launch({executablePath:process.env.CHROME})
 const p=await browser.newPage({reducedMotion:'reduce'})
 p.on('pageerror',e=>console.error(e));p.on('console',msg=>console.log(msg.text().slice(0,200)))
 await p.goto(require('url').pathToFileURL(path.resolve('index.html')).href)
 return {browser,p}
}
async function grab(p,w,h,name){
 await p.setViewportSize({width:w,height:h})
 await p.waitForTimeout(350)
 await p.screenshot({path:name+'.png', fullPage:true})
}
module.exports={launch,grab}
if(require.main===module) (async()=>{const {browser,p}=await launch()
 await grab(p,1440,900,'desk')
 await grab(p,390,844,'mob')
 await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})

