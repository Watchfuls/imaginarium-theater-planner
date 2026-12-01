import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'vite';
const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:0}});let browser;
try{
 await server.listen();browser=await chromium.launch({channel:'chrome',headless:true});const context=await browser.newContext();
 await context.route('https://www.crimsonwitch.com/**',r=>r.fulfill({body:'Build guide test'}));
 await context.addInitScript(()=>{Date.now=()=>Date.parse('2026-12-01T12:00:00Z');localStorage.setItem('itp-setup-v1',JSON.stringify({difficulty:'Lunar',seasonId:30,elements:['Pyro','Hydro','Geo'],opening:['Arlecchino','Bennett','Furina','Xingqiu','Navia','Illuga'],guests:['Chasca','Varesa','Kinich','Iansan']}));});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(`http://127.0.0.1:${server.httpServer.address().port}`);
 await page.evaluate(async()=>{const {CHARACTERS}=await import('/src/characters.ts');localStorage.setItem('itp-ownership-v1',JSON.stringify(Object.fromEntries(CHARACTERS.map(c=>[c.name,{owned:true,level:90}]))));});await page.reload();
 const links=page.locator('.character-build-link');assert.equal(await links.count(),129);
 const itto=links.filter({hasText:/^Itto$/});assert.equal(await itto.getAttribute('href'),'https://www.crimsonwitch.com/Arataki_Itto');
 async function guideOpensWithoutChangingState(link){const before=await page.evaluate(()=>JSON.stringify(localStorage));const mainUrl=page.url();const popupPromise=context.waitForEvent('page');await link.click();const popup=await popupPromise;await popup.waitForLoadState();await popup.close();assert.equal(page.url(),mainUrl);assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),before);}
 await guideOpensWithoutChangingState(itto);
 const card=page.getByRole('group',{name:'Itto. Click card to toggle owned.',exact:true});const before=await card.getAttribute('class');await card.focus();await page.keyboard.press('Enter');assert.notEqual(await card.getAttribute('class'),before);
 await page.getByRole('button',{name:'2 Challenge Setup',exact:true}).click();const navia=page.getByRole('checkbox',{name:'Navia',exact:true});const checked=await navia.getAttribute('aria-checked');await guideOpensWithoutChangingState(navia.getByRole('link'));assert.equal(await navia.getAttribute('aria-checked'),checked);await navia.focus();await page.keyboard.press('Enter');assert.notEqual(await navia.getAttribute('aria-checked'),checked);await navia.focus();await page.keyboard.press('Enter');
 await page.getByRole('button',{name:'3 Theater Planner',exact:true}).click();const slot=page.getByRole('button',{name:'Act 1, slot 1',exact:true});await slot.focus();await page.keyboard.press('Enter');const option=page.getByRole('option').filter({hasText:'Arlecchino'}).first();await guideOpensWithoutChangingState(option.getByRole('link'));await option.focus();await page.keyboard.press('Enter');await page.getByRole('button',{name:'Act 1, slot 1: Arlecchino',exact:true}).waitFor();assert.deepEqual(errors,[]);console.log('PASS all 129 links, aliases, new-tab isolation, ownership/setup selection and assignment keyboard controls');
}finally{await browser?.close();await server.close();}

