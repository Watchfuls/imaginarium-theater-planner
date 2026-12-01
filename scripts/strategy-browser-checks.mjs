import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer,preview} from 'vite';
import {mkdir} from 'node:fs/promises';

const out='F:/GenshinTemp/Graphics/IT/Season30/Codex/strategy-qa';
await mkdir(out,{recursive:true});
const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:0}});
let production,browser;
const setup={difficulty:'Lunar',seasonId:30,elements:['Pyro','Hydro','Geo'],opening:['Arlecchino','Bennett','Furina','Xingqiu','Navia','Illuga'],guests:['Chasca','Varesa','Kinich','Iansan']};
try{
  await server.listen();
  const base=`http://127.0.0.1:${server.httpServer.address().port}`;
  browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL??'chrome',headless:true});
  const context=await browser.newContext({viewport:{width:1440,height:1000}});
  await context.addInitScript(setup=>{Date.now=()=>Date.parse('2026-12-01T12:00:00Z');localStorage.setItem('itp-setup-v1',JSON.stringify(setup));},setup);
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);console.log('CHECK guide navigation and filters');await page.getByRole('button',{name:'6 Strategy Guide',exact:true}).click();
  await page.getByRole('heading',{name:'Reaction Blessings',exact:true}).waitFor();
  assert.ok(await page.locator('.strategy-card').count()>0);
  await page.getByRole('tab',{name:'Mystery Caches',exact:true}).click();
  await page.getByText('You can exhaust the Mystery Cache pool.',{exact:true}).waitFor();
  await page.getByLabel('Search mystery caches').fill('Vigor');
  assert.ok(await page.locator('.strategy-card').count()>0);
  await page.getByRole('combobox',{name:'Priority filter',exact:true}).selectOption('Low priority');
  await page.getByText('No guidance matches these filters.').waitFor();
  await page.getByRole('tab',{name:'General Tips',exact:true}).click();
  await page.getByRole('heading',{name:'Reserve the tools before spending the uses'}).waitFor();
  await page.getByRole('button',{name:'Edit published guidance',exact:true}).click();
  console.log('CHECK published author draft');const note=page.getByRole('textbox',{name:/^Published notes for /}).first();await note.fill('Author test note');
  await page.getByRole('button',{name:'Preview guidance',exact:true}).click();
  await page.getByText('Author test note',{exact:true}).waitFor();
  await page.reload();await page.getByRole('button',{name:'6 Strategy Guide',exact:true}).click();await page.getByRole('tab',{name:'General Tips',exact:true}).click();
  await page.getByText('Author test note',{exact:true}).waitFor();
  console.log('CHECK trial equipment cards');await page.getByRole('button',{name:'2 Challenge Setup',exact:true}).click();
  await page.getByRole('heading',{name:'Opening Character Trial Builds',exact:true}).waitFor();
  assert.equal(await page.locator('.trial-build-card').count(),6);
  await page.getByRole('button',{name:'Edit trial builds',exact:true}).click();
  await page.getByLabel('Furina trial weapon',{exact:true}).fill('Trial weapon test');
  await page.getByLabel('Furina trial artifact set',{exact:true}).fill('Trial set test');
  await page.getByRole('button',{name:'Preview trial builds',exact:true}).click();
  await page.getByText('Trial weapon test',{exact:true}).waitFor();
  await page.locator('.opening-trial-builds').screenshot({path:`${out}/opening-trial-builds.png`});
  await page.getByRole('button',{name:'6 Strategy Guide',exact:true}).click();await page.getByRole('tab',{name:'Mystery Caches',exact:true}).click();
  await page.screenshot({path:`${out}/mystery-caches-desktop.png`,fullPage:true});
  await page.setViewportSize({width:390,height:844});
  for(const name of ['Reaction Blessings','Mystery Caches','General Tips']){
    await page.getByRole('tab',{name,exact:true}).click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'strategy page fits mobile');
  }
  await page.screenshot({path:`${out}/general-tips-mobile.png`,fullPage:true});
  assert.deepEqual(errors,[]);
  await context.close();
  production=await preview({logLevel:'error',preview:{host:'127.0.0.1',port:0}});
  const productionContext=await browser.newContext();
  await productionContext.addInitScript(setup=>{Date.now=()=>Date.parse('2026-12-01T12:00:00Z');localStorage.setItem('itp-setup-v1',JSON.stringify(setup));localStorage.setItem('itp-strategy-editor-draft-v1',JSON.stringify({version:999}));},setup);
  const live=await productionContext.newPage();
  await live.goto(`http://127.0.0.1:${production.httpServer.address().port}`);
  await live.getByRole('button',{name:'6 Strategy Guide',exact:true}).click();
  assert.equal(await live.getByRole('button',{name:'Edit published guidance',exact:true}).count(),0);
  assert.equal(await live.locator('.strategy-guide textarea').count(),0);
  assert.equal(await live.locator('.strategy-card').count()>0,true);
  await live.getByRole('button',{name:'2 Challenge Setup',exact:true}).click();
  assert.equal(await live.getByRole('button',{name:'Edit trial builds',exact:true}).count(),0);
  assert.equal(await live.locator('.trial-build-card input').count(),0);
  for(const name of setup.opening){const link=live.locator('.trial-build-card').getByRole('link',{name:name+' build guide on CrimsonWitch (opens in a new tab)',exact:true});assert.equal(await link.getAttribute('href'),'https://www.crimsonwitch.com/'+encodeURIComponent(name));assert.equal(await link.getAttribute('target'),'_blank');assert.equal(await link.getAttribute('rel'),'noopener noreferrer');}
  await live.getByRole('img',{name:'Trial weapon: Ballad of the Fjords \u00b7 R1',exact:true}).waitFor();
  await live.getByRole('img',{name:'Artifact set: 2-piece Noblesse Oblige',exact:true}).waitFor();
  await live.getByRole('img',{name:'Artifact set: 2-piece Heart of Depth',exact:true}).waitFor();
  await live.getByText(/Illuga does not apply Geo from off-field until C2/).waitFor();
  for(const icon of await live.locator('.trial-build-card img').all()){await icon.evaluate(async image=>{image.loading='eager';await image.decode();});}
  await live.locator('.opening-trial-builds').evaluate(element=>window.scrollTo(0,element.getBoundingClientRect().top+scrollY-110));
  await live.locator('.opening-trial-builds').screenshot({path:out+'/confirmed-trial-builds-production.png'});
  await productionContext.close();
  console.log('PASS strategy filtering, author drafts, trial gear editing, mobile fit, production read-only guidance and season isolation.');
}finally{await browser?.close();await server.close();if(production)await new Promise(resolve=>production.httpServer.close(resolve));}
