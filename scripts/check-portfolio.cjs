const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const {spawn} = require('node:child_process');
const assert = require('node:assert/strict');
const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));
(async () => {
 const dist=path.resolve('dist');
 const server=http.createServer((req,res)=>{
   const route=new URL(req.url,'http://localhost').pathname;
   const name=route.endsWith('/') ? route.slice(1)+'index.html' : route.slice(1);
   const file=path.join(dist,name);
   if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
   if(name.endsWith('.js'))res.setHeader('Content-Type','text/javascript');
   if(name.endsWith('html'))res.setHeader('Content-Type','text/html; charset=utf-8');
   fs.createReadStream(file).pipe(res);
 });
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'portfolio-chrome-'));
 const browser=spawn(process.env.CHROME_BIN || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome'),['--headless',...(process.platform==='linux'?['--no-sandbox']:[]),'--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
 let ws;
 try {
  let tab;
  for(let i=0;i<160&&!tab;i++){try{const port=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0];tab=(await(await fetch('http://127.0.0.1:'+port+'/json/list',{signal:AbortSignal.timeout(1500)})).json()).find(x=>x.type==='page');}catch{}if(!tab)await pause(250);}
  assert.ok(tab,'Chrome did not start');
  ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(ok=>ws.onopen=ok);
  let seq=0;const calls=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(calls.has(m.id)){calls.get(m.id)(m);calls.delete(m.id)}};
  const call=async(method,params={})=>{const id=++seq;const result=new Promise(ok=>calls.set(id,ok));ws.send(JSON.stringify({method,params,id}));const msg=await result;if(msg.error)throw Error(JSON.stringify(msg.error));return msg.result};
  const js=async(expression)=>(await call('Runtime.evaluate',{expression,returnByValue:true})).result.value;
  await call('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'});
  for(let i=0;i<120&&!await js('!!document.querySelector("#compass-title")');i++)await pause(120);
  assert.equal(await js('document.querySelector("#compass-title").textContent'),'Silverspark Compass');
  for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:false});
   const protruding=await js('[...document.body.querySelectorAll("*")].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,8).map(e=>e.tagName+"."+e.getAttribute("class"))');
   assert.equal(await js('document.documentElement.scrollWidth <= innerWidth'),true,'Overflow at '+width+' '+protruding.join(', '));
   assert.equal(await js('[...document.querySelectorAll(".project-links a")].every(a=>a.getBoundingClientRect().height>=44)'),true);
  }
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  assert.equal(await js('getComputedStyle(document.documentElement).scrollBehavior'),'auto');
  assert.equal(await js('document.querySelectorAll(".study").length'),3,'Expected three Job Radar artefacts');
  assert.deepEqual(await js('[...document.querySelectorAll(".study")].map(el=>el.open)'),[true,false,false]);
  assert.equal(await js('document.querySelector(".brand span").textContent'),'Executive Resume');
  assert.equal(await js('document.querySelectorAll(".delivery-timeline time").length'),5,'Expected dated milestones for both projects');
  assert.ok(await js('document.querySelector(".compass-film").loop && document.querySelector(".compass-film").muted'),'Expected a silent Compass loop');
  await js('document.querySelector(".command-trigger").click()');
  assert.ok(await js('document.querySelector("#commands").open'),'Navigation search did not open');
  await js('document.querySelector("#commands").close()');
  assert.equal(await js('getComputedStyle(document.querySelector(".role-cycle > span")).opacity'),'1','Primary title is hidden with reduced motion');
  assert.equal(await js('document.querySelector(".contact-email span").textContent.trim()'),'Email John');
  let found=false;
  for(let i=0;i<30;i++){
   await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',windowsVirtualKeyCode:9});await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',windowsVirtualKeyCode:9});
   if(await js('document.activeElement?.href==="https://jmw-117.github.io/compass-web/"')){found=true;break;}
  }
  assert.ok(found,'Compass link is unreachable by keyboard');
  assert.equal(await js('document.activeElement.matches(":focus-visible")'),true);
  assert.equal(await js('document.querySelector(".project-links a:last-child").href'),'https://github.com/jmw-117/compass-web');
  const cv=await js('document.querySelector(".actions a[type]").href');assert.equal((await fetch(cv)).status,200);
  const stories=await js('[...document.querySelectorAll(".story a")].map(link=>({href:link.href,title:link.querySelector("h3").textContent}))');
  assert.equal(stories.length,4,'Expected four original insights');
  for(const {href,title} of stories){
   const response=await fetch(href);
   assert.equal(response.status,200,href);
   const html=await response.text();
   assert.ok(html.includes('<h1>'+title+'</h1>'),title);
   assert.ok(html.includes('href="/#insights"'),'Missing return link in '+href);
   assert.equal((html.match(/<script\b/g)||[]).length,1,'Unexpected script count in '+href);
   assert.ok(html.includes('src="/resume.js"'),'Missing navigation enhancement');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:850,deviceScaleFactor:1,mobile:false});
  assert.ok(await js('[...document.querySelectorAll(".site-header a, .actions a[href^=\\"#\\"], footer a, #insights a, .discipline a")].every(a=>!a.target)'), 'RÃ©sumÃ© navigation should stay in the current tab');
  assert.ok(await js('[...document.querySelectorAll(".contact-links a, .project-links a, .actions a[type]")].every(a=>a.target==="_blank" && a.relList.contains("noopener"))'), 'Contact, CV and project link targets');
  assert.ok(await js('document.querySelector(".menu-trigger").getBoundingClientRect().width >= 44 && !document.querySelector(".command-trigger").getClientRects().length'));
  await js('document.querySelector(".menu-trigger").click()');
  assert.ok(await js('document.querySelector("#commands").open && !document.querySelector("#command-query").getClientRects().length'));
  await js(`document.querySelector('.command-results a[href="/#insights"]').click()`);
  await untilSection();
  assert.ok(await js('!document.querySelector("#commands").open'));
  await js('document.querySelector(".story a").click()');
  for(let i=0;i<50 && !await js('!!document.querySelector(".reader")');i++)await pause(100);
  assert.ok(await js('location.pathname.startsWith("/insights/") && [...document.querySelectorAll(".reader a")].every(a=>!a.target)'),'Insights reader same-tab navigation');
  await js('document.querySelector(".back-link").click()');
  await untilSection();
  async function untilSection(){
    for(let i=0;i<40;i++){
      if(await js('location.hash==="#insights" && Math.abs(document.querySelector("#insights").getBoundingClientRect().top-document.querySelector(".site-header").offsetHeight-16)<4'))return;
      await pause(100);
    }
    throw Error('Sticky menu covers the Insights target');
  }
  console.log('Portfolio passed at nine widths from 320 to 1920px. Keyboard, reduced motion, project links and CV download passed.');
  console.log('Four static insights, return links and mobile sticky menu passed.');
 }finally{ws?.close();browser.kill();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
