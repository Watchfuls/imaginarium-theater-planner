import test from 'node:test';
import assert from 'node:assert/strict';
import {CHARACTERS,sortCharacters} from './characters.ts';
import {rosterSortOrder,sortRoster} from './rosterSort.ts';

const characters=['Zhongli','Amber','Barbara','Aino'].map(name=>CHARACTERS.find(character=>character.name===name));
const ownership={Zhongli:{owned:false,level:80},Amber:{owned:true,level:20},Barbara:{owned:true,level:80}};
const names=order=>sortRoster(characters,order,ownership).map(character=>character.name);

test('roster sorting uses saved levels, defaults missing levels, and breaks ties by name',()=>{
  assert.deepEqual(names('level-desc'),['Aino','Barbara','Zhongli','Amber']);
  assert.deepEqual(names('level-asc'),['Amber','Barbara','Zhongli','Aino']);
  assert.deepEqual(names('owned'),['Amber','Barbara','Aino','Zhongli']);
});

test('roster sorting groups elements and rarity while retaining the existing game order',()=>{
  assert.deepEqual(names('element'),['Amber','Aino','Barbara','Zhongli']);
  assert.deepEqual(names('rarity'),['Zhongli','Aino','Amber','Barbara']);
  assert.deepEqual(names('game'),sortCharacters(characters,'game',[],character=>ownership[character.name]?.level??90).map(character=>character.name));
});

test('roster sorting preserves inputs, reverses names, and safely restores unknown preferences',()=>{
  const before=structuredClone({characters,ownership});
  assert.deepEqual(names('name'),['Aino','Amber','Barbara','Zhongli']);
  assert.deepEqual(names('name-desc'),['Zhongli','Barbara','Amber','Aino']);
  assert.deepEqual({characters,ownership},before);
  assert.equal(rosterSortOrder('level-desc'),'level-desc');
  assert.equal(rosterSortOrder('unknown'),'name');
});
