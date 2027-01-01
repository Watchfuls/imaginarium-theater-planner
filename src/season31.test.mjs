import {CHARACTERS} from './characters.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import raw from './data/theater-act-details.json' with {type:'json'};
import lineups from './data/theater-lineups.json' with {type:'json'};
import enemies from './data/theater-enemies.json' with {type:'json'};
import {expandActDetails} from './actDetailsStorage.ts';
const data=expandActDetails(raw).seasons['31'];
const encounter=(mode,act,id)=>data[mode][act].encounters.find(e=>e.enemyIds.includes(id));

test('approved video mechanics retain correct resistances and exclude held narration claims',()=>{
 const lion=data.Lunar[6].encounters[0];
 assert.match(lion.resistances,/Electro and Anemo -20%/);
 assert.match(lion.mechanics,/Galeforce absorption.*15% of its maximum HP/);
 assert.match(lion.mechanics,/12U of Electro gauge/);
 assert.doesNotMatch(lion.mechanics,/corresponding amounts|requires 24U/);
 const husks=data.Lunar[7].encounters.find(e=>e.name.includes('Xuanwen Beast'));
 assert.match(husks.mechanics,/6U of Pyro gauge/);
 assert.match(husks.mechanics,/resets their durability/);
 assert.doesNotMatch(husks.mechanics,/6U of Hydro gauge|12U of Electro gauge/);
 const whelps=encounter('Lunar',5,'20401');
 assert.match(whelps.notes,/six Whelps/);
 assert.doesNotMatch(whelps.requirements,/Active enemies: 6/);
 assert.doesNotMatch(whelps.notes,/damage while Frozen/);
 const pma=data.Lunar[10].encounters[0];
 assert.match(pma.notes,/finish spawning and become vulnerable/);
 assert.doesNotMatch(pma.mechanics+pma.notes,/35%|30% HP/);
 const lunar=data.Lunar[11].encounters[0];
 assert.match(lunar.mechanics,/Pyro Scorpion/);
 assert.match(lunar.notes,/final two enemies simultaneously/);
});

test('Hunter-Seeker explains the useful laser window without verbose elemental Ward counter lists',()=>{
 for(const mode of ['Easy','Normal','Hard','Visionary','Lunar']){
  const hunter=encounter(mode,2,'40901');
  assert.match(hunter.mechanics,/15-point increments/);
  assert.match(hunter.mechanics,/100 points.*5s/);
  assert.match(hunter.mechanics,/lower-resistance/);
  assert.match(hunter.resistances,/4s afterwards: all damage types 10%/);
 }
 for(const acts of Object.values(data))for(const act of Object.values(acts))for(const e of act.encounters){
  assert.doesNotMatch(e.mechanics??'',/Breaking it requires 4U|corresponding amounts|1,333 blunt Poise/);
 }
 const slime=encounter('Lunar',5,'109');assert.match(slime.mechanics,/8U of Cryo gauge/);
});

test('Season 31 has the announced cast and all difficulty-specific acts',()=>{
  assert.equal(lineups.current.season,31);
  assert.deepEqual(lineups.current.elements,['Electro','Cryo','Anemo']);
  assert.deepEqual(lineups.current.openingCharacters,['Yae Miko','Beidou','Sandrone','Charlotte','Mizuki','Jahoda']);
  for(const[mode,count]of Object.entries({Easy:3,Normal:6,Hard:8,Visionary:10,Lunar:12}))assert.equal(Object.keys(data[mode]).length,count);
});
test('current Act 1 verifies two Skorps and the 80-second star target',()=>{
  const e=encounter('Visionary',1,'63108');assert.match(e.enemies,/2 x Chimeric Skorp/);assert.match(e.requirements,/1m 20s/);
});
test('current Monolith choices keep distinct countdowns and the 35-percent star',()=>{
  assert.match(encounter('Visionary',4,'30805').requirements,/3m countdown/);
  assert.match(encounter('Visionary',4,'51328').requirements,/4m 10s countdown/);
  for(const e of data.Visionary[4].encounters)assert.match(e.requirements,/35%/);
});
test('current Act 5 corrects the Ruin-machine quota without borrowing the old 4/5 target',()=>{
  const e=encounter('Visionary',5,'40101');assert.match(e.requirements,/at least 5 opponents within 2m/);assert.match(e.requirements,/Defeat 7 opponents/);
  const w=encounter('Visionary',5,'20401');assert.match(w.requirements,/at least 27 opponents/);assert.match(w.requirements,/Defeat 32 opponents/);
});
test('Hard final boss uses same-act Hard history rather than Visionary Act 10 timings',()=>{
  assert.deepEqual(data.Hard[8].encounters[0].enemyIds,['40211']);assert.match(data.Hard[8].encounters[0].requirements,/1m 25s/);
  assert.deepEqual(data.Visionary[8].encounters[0].enemyIds,['51346']);assert.match(data.Visionary[8].encounters[0].requirements,/1m 50s/);
  assert.match(data.Visionary[10].encounters[0].requirements,/1m 20s/);
});
test('Lunar challenges retain their own hazards and user-observed active counts',()=>{
  const one=data.Lunar[11].encounters[0],two=data.Lunar[12].encounters[0];
  assert.match(one.requirements,/6m/);assert.match(one.requirements,/18 opponents/);assert.match(one.stageEffects,/Electro Bursts/);
  assert.match(two.requirements,/10 opponents/);assert.match(two.stageEffects,/Cryo Bursts/);
  assert.match(one.requirements,/Active enemies: 2/);assert.match(two.requirements,/Active enemies: 1/);assert.match(one.requirements,/15-18s/);assert.match(two.requirements,/30s/);
});
test('public Season 31 has registered exact enemy IDs and excludes research payloads',()=>{
  assert.ok(expandActDetails(raw).seasons['29']);assert.ok(expandActDetails(raw).seasons['30']);
  for(const acts of Object.values(data))for(const act of Object.values(acts))for(const e of act.encounters){
    for(const id of e.enemyIds){const enemy=enemies[id];assert.ok(enemy,id);assert.equal(new URL(enemy.wikiUrl).hostname,'genshin-impact.fandom.com');if(enemy.icon)assert.ok(fs.existsSync(new URL('./assets/enemies/'+enemy.icon,import.meta.url)));else assert.equal(new URL(enemy.iconUrl).hostname,'static.wikia.nocookie.net');}
    for(const field of ['sources','status','inference','graphicSources'])assert.equal(e[field],undefined);
  }
  assert.doesNotMatch(JSON.stringify(data),/alioth|private-local|https:\/\//i);
});


test('Act 4 names eligible taunts, grouping options and the Aino Cryo Freeze pairing',()=>{
 for(const mode of ['Normal','Hard','Visionary','Lunar']){
  const act=data[mode]['4'];assert.deepEqual(act.keyRecommendations.map(x=>x.label),['Taunts','CC / Grouping','Freeze']);
  const names=act.notableCharacters.map(x=>x.name);
  for(const name of ['Ganyu','Lynette','Ororon','Alyosha','Kazuha','Venti','Sucrose','Aino','Charlotte']){
   assert.ok(names.includes(name),mode+' '+name);
   const character=CHARACTERS.find(c=>c.name===name);assert.ok(character,name);
   assert.ok(lineups.current.elements.includes(character.element)||lineups.current.specialGuests.includes(name),name+' is ineligible');
  }
 }
});


test('user observations supersede the shooter timer and preserve repeating quota cycles',()=>{
 const shooters=data.Lunar[7].encounters.find(e=>/Electro Hilichurl Shooter/.test(e.name));assert.match(shooters.requirements,/1m 20s/);assert.match(shooters.requirements,/Active enemies: 4/);
 const ruin=data.Lunar[5].encounters.find(e=>/Ruin Guard/.test(e.name));assert.match(ruin.enemies,/Wave 1: 2 x Ruin Guard/);assert.match(ruin.enemies,/Repeat Waves 1-2/);
 const whelps=data.Lunar[5].encounters.find(e=>/Rifthound/.test(e.name));assert.match(whelps.enemies,/Repeat Waves 1-5/);assert.match(whelps.enemies,/Wave 5: 2 x Large Hydro Slime \+ 2 x Cryo Slime/);
 const kairagi=data.Lunar[5].encounters.find(e=>/Kairagi/.test(e.name));assert.equal(kairagi.enemies,'');assert.match(kairagi.requirements,/Active enemies: 3/);
 const land=data.Lunar[4].encounters.find(e=>/Landcruiser/.test(e.name));assert.match(land.requirements,/3m countdown/);assert.match(land.requirements,/each defeat removes 5s/);assert.match(land.requirements,/Active enemies: 3/);
 const skorp=data.Lunar[1].encounters.find(e=>/Skorp/.test(e.name));assert.match(skorp.mechanics,/3 Dendro particles/);assert.match(skorp.mechanics,/cannot perform that attack again/);
});


test('Wavebinder Valiant resistances match the user-confirmed Abyss values',()=>{
 for(const mode of ['Visionary','Lunar']){const e=data[mode][8].encounters.find(e=>e.enemyIds.includes('51346'));assert.match(e.resistances,/Hydro 160%/);assert.match(e.resistances,/Electro 80%/);assert.match(e.resistances,/Geo 100%/);assert.doesNotMatch(e.resistances,/unconfirmed/);}
});


test('Wavebinder distinguishes non-applying hits, elemental application and Electro Stellar hits',()=>{for(const mode of ['Visionary','Lunar']){const e=data[mode][8].encounters.find(e=>e.enemyIds.includes('51346'));for(const amount of ['0.67%','1.67%','8.33%','0.53s','1.33s','6.67s'])assert.ok(e.mechanics.includes(amount),amount);assert.match(e.mechanics,/per 1U/);}});
