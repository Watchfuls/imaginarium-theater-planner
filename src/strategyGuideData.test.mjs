import test from 'node:test';
import assert from 'node:assert/strict';
import {publishedStrategy,isStrategyData,visibleStrategyEntries,trialBuildFor} from './strategyGuideData.ts';


const populatedFixture=()=>{const data=structuredClone(publishedStrategy);data.sections.blessings.entries=[{id:'fixture-blessing',title:'Reaction blessing',rank:'High priority',effect:'Reaction effect',notes:'',tags:[],season:30}];data.sections.caches.entries=[{id:'fixture-cache',title:'Cache',rank:'Low priority',effect:'Recruitment restriction',notes:'',tags:[]}];return data;};

test('season-specific blessing guidance never leaks into a different or custom rotation',()=>{
  assert.ok(visibleStrategyEntries(populatedFixture(),'blessings',30).length>0);
  assert.equal(visibleStrategyEntries(populatedFixture(),'blessings',29).length,0);
  assert.equal(visibleStrategyEntries(populatedFixture(),'blessings',undefined).length,0);
  assert.ok(visibleStrategyEntries(populatedFixture(),'caches',29).length>0);
});
test('combined priority and text filters search published notes and tags',()=>{
  const result=visibleStrategyEntries(populatedFixture(),'caches',30,'  recruitment restriction  ','Low priority');
  assert.ok(result.length>0);
  assert.ok(result.every(entry=>entry.rank==='Low priority'));
  assert.equal(visibleStrategyEntries(publishedStrategy,'tips',30,'unmatched search term').length,0);
});
test('trial gear belongs to the exact season and character and never falls back to recommended gear',()=>{
  const data=structuredClone(publishedStrategy);
  data.trialBuilds['30'].Furina={weapon:'Confirmed trial weapon',artifactSet:'Confirmed trial set'};
  assert.equal(trialBuildFor(data,30,'Furina').weapon,'Confirmed trial weapon');
  assert.equal(trialBuildFor(data,29,'Furina'),undefined);
  assert.equal(trialBuildFor(data,undefined,'Furina'),undefined);
  assert.equal(trialBuildFor(data,30,'Unlisted character'),undefined);
});
test('the author draft validator rejects malformed sections, duplicate IDs, invalid ranks and wrong gear types',()=>{
  assert.equal(isStrategyData(publishedStrategy),true);
  for(const mutate of [
    data=>{delete data.sections.tips;},
    data=>{data.sections.caches.entries[0].id=data.sections.blessings.entries[0].id;},
    data=>{data.sections.blessings.entries[0].rank='unpublished rank';},
    data=>{data.trialBuilds['30'].Furina.weapon=123;},
    data=>{data.sections.blessings.entries[0].season=-1;},
  ]){const data=populatedFixture();mutate(data);assert.equal(isStrategyData(data),false);}
});

test('WIP publication leaves blessing and cache guidance empty while retaining Markdown-derived tips',()=>{assert.deepEqual(publishedStrategy.sections.blessings.entries,[]);assert.deepEqual(publishedStrategy.sections.caches.entries,[]);assert.ok(visibleStrategyEntries(publishedStrategy,'tips',30,'Favonius').length>0);assert.equal(visibleStrategyEntries(publishedStrategy,'tips',29,'Mountain King').length,0);});
