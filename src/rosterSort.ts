import {ELEMENTS,sortCharacters,type Character} from './characters.ts';
import type {Ownership} from './plannerTypes';

export const ROSTER_SORT_OPTIONS=[
  {value:'name',label:'Name: A–Z'},
  {value:'name-desc',label:'Name: Z–A'},
  {value:'element',label:'Element'},
  {value:'level-desc',label:'Level: High to low'},
  {value:'level-asc',label:'Level: Low to high'},
  {value:'rarity',label:'Rarity: 5★ first'},
  {value:'owned',label:'Owned first'},
  {value:'game',label:'In-game order'},
] as const;
export type RosterSortOrder=typeof ROSTER_SORT_OPTIONS[number]['value'];

export function rosterSortOrder(value:string):RosterSortOrder {
  return ROSTER_SORT_OPTIONS.find(option=>option.value===value)?.value??'name';
}

export function sortRoster(characters:readonly Character[],order:RosterSortOrder,ownership:Ownership):Character[] {
  const level=(character:Character)=>ownership[character.name]?.level??90;
  if(order==='game')return sortCharacters([...characters],'game',[],level);
  return [...characters].sort((a,b)=>{
    const name=a.name.localeCompare(b.name);
    switch(order){
      case 'name-desc':return -name;
      case 'element':return ELEMENTS.indexOf(a.element)-ELEMENTS.indexOf(b.element)||name;
      case 'level-desc':return level(b)-level(a)||name;
      case 'level-asc':return level(a)-level(b)||name;
      case 'rarity':return b.rarity-a.rarity||name;
      case 'owned':return Number(Boolean(ownership[b.name]?.owned))-Number(Boolean(ownership[a.name]?.owned))||name;
      default:return name;
    }
  });
}
