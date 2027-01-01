import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import strategy from './data/theater-strategy.json' with {type:'json'};
import {TRIAL_EQUIPMENT_ICONS,trialEquipmentName} from './trialEquipment.ts';

test('every published trial weapon and artifact has a bundled icon',()=>{
 for(const [season,builds]of Object.entries(strategy.trialBuilds))for(const [character,build]of Object.entries(builds))for(const field of ['weapon','artifactSet'])for(const label of build[field].split(' + ')){
  const name=trialEquipmentName(label),icon=TRIAL_EQUIPMENT_ICONS[name];
  assert.ok(icon,season+' '+character+' '+name+' has no icon mapping');
  assert.ok(existsSync(new URL('./assets/trial-equipment/'+icon+'.png',import.meta.url)),name+' has no bundled image');
 }
 assert.equal(strategy.trialBuilds['31'].Sandrone.artifactSet,'4-piece Disenchantment in Deep Shadow');
});
