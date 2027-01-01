import test from 'node:test';
import assert from 'node:assert/strict';
import {currentSeason,seasonStatus} from './seasonTiming.ts';
import data from './data/theater-lineups.json' with {type:'json'};

const previous={startsAt:'2026-10-01T04:00:00.000Z',endsAt:'2026-11-01T03:59:59.000Z'};
const next={startsAt:'2026-11-01T04:00:00.000Z',endsAt:'2026-12-01T03:59:59.000Z'};

test('Season 31 publication switches at 10pm UK on December 31',()=>{
  const december={startsAt:'2026-12-01T04:00:00.000Z',endsAt:'2027-01-01T03:59:59.000Z'};
  const january={startsAt:'2027-01-01T04:00:00.000Z',endsAt:'2027-02-01T03:59:59.000Z'};
  const release=Date.parse('2026-12-31T22:00:00Z');
  assert.equal(currentSeason([december,january],release-1),december);
  assert.equal(currentSeason([december,january],release),january);
  assert.equal(seasonStatus(december,release),'Past');
  assert.equal(currentSeason([december,january],Date.parse(january.startsAt)),january);
});

test('upcoming season becomes current at its start, and previous becomes past',()=>{
  const reset=Date.parse(next.startsAt);
  assert.equal(seasonStatus(next,reset-1),'Upcoming');
  assert.equal(seasonStatus(previous,reset-1),'Current');
  assert.equal(seasonStatus(next,reset),'Current');
  assert.equal(seasonStatus(previous,reset),'Past');
  assert.equal(currentSeason([previous,next],reset),next);
});

test('expired bundled data does not claim that a season is current',()=>{
  const seasons=[data.current,data.next].filter(Boolean);
  const after=Math.max(...seasons.map(season=>Date.parse(season.endsAt)))+1000;
  assert.ok(seasons.length>0);
  assert.ok(seasons.every(season=>seasonStatus(season,after)==='Past'));
  assert.equal(currentSeason(seasons,after),null);
});

test('Season 30 is current for early publication and remains current at reset',()=>{
  const november={startsAt:'2026-11-01T04:00:00.000Z',endsAt:'2026-12-01T03:59:59.000Z'};
  const december={startsAt:'2026-12-01T04:00:00.000Z',endsAt:'2027-01-01T03:59:59.000Z'};
  assert.equal(currentSeason([november,december],Date.parse('2026-11-29T23:59:59Z')),november);
  for(const time of ['2026-11-30T00:00:00Z','2026-12-01T04:00:00Z']){
    assert.equal(currentSeason([november,december],Date.parse(time)),december);
    assert.equal(seasonStatus(november,Date.parse(time)),'Past');
  }
  assert.equal(currentSeason([november,december],Date.parse('2027-01-01T04:00:00Z')),null);
});
