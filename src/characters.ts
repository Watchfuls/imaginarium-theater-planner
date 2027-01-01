import releaseDates from './data/character-release-dates.json' with {type:'json'};

export const ELEMENTS = ['Pyro','Hydro','Electro','Cryo','Dendro','Anemo','Geo'] as const;
export type Element = typeof ELEMENTS[number];
export type Character = {name:string;element:Element;rarity:4|5;releaseDate:string|null};
export type CharacterSortOrder = 'name'|'game';
const characterNameAliases:Record<string,string>={
  'The Tsaritsa':'Anastasya',
  'Tsaritsa':'Anastasya',
  'Arataki Itto':'Itto',
  'Kaedehara Kazuha':'Kazuha',
  'Kamisato Ayaka':'Ayaka',
  'Kamisato Ayato':'Ayato',
  'Kujou Sara':'Sara',
  'Sangonomiya Kokomi':'Kokomi',
  'Shikanoin Heizou':'Heizou',
  'Yumemizuki Mizuki':'Mizuki'
};
export function plannerCharacterName(name:string):string {
  return characterNameAliases[name]??name;
}
export function characterMatchesSearch(name:string,query:string):boolean {
  const search=query.trim().toLocaleLowerCase();
  return name.toLocaleLowerCase().includes(search)
    || Object.entries(characterNameAliases).some(([alias,canonical])=>canonical===name&&alias.toLocaleLowerCase().includes(search));
}
const GAME_ELEMENT_ORDER:Element[]=['Geo','Electro','Hydro','Cryo','Anemo','Dendro','Pyro'];
const fourStarCharacters=new Set([
  'Aino','Alyosha','Amber','Barbara','Beidou','Bennett','Candace','Charlotte','Chevreuse','Chongyun','Collei','Dahlia','Diona','Dori','Faruzan','Fischl','Freminet','Ga Ming','Gorou','Heizou','Iansan','Ifa','Illuga','Jahoda','Kachina','Kaeya','Kaveh','Kirara','Kuki Shinobu','Lan Yan','Layla','Lisa','Lynette','Mika','Ningguang','Noelle','Ororon','Prune','Razor','Rosaria','Sara','Sayu','Sethos','Sucrose','Thoma','Valeriy','Xiangling','Xingqiu','Xinyan','Yanfei','Yaoyao','Yun Jin'
]);
// Editable starter roster. Extend this list as new characters release.
const roster: Record<Element,string> = {
Pyro:'Amber,Arlecchino,Bennett,Chevreuse,Dehya,Diluc,Durin,Ga Ming,Hu Tao,Klee,Lyney,Mavuika,Nicole,Pyro Traveler,Thoma,Xiangling,Xinyan,Yoimiya,Yanfei',
Hydro:'Aino,Ayato,Barbara,Candace,Columbina,Dahlia,Furina,Hydro Traveler,Kokomi,Mona,Mualani,Neuvillette,Nilou,Sigewinne,Tartaglia,Vodyanitsa,Xingqiu,Yelan',
Electro:'Alyosha,Danica,Beidou,Clorinde,Cyno,Dori,Electro Traveler,Fischl,Flins,Iansan,Ineffa,Keqing,Kuki Shinobu,Lisa,Ororon,Raiden Shogun,Razor,Sara,Sethos,Varesa,Yae Miko,Mitya,Valeriy',
Cryo:'Aloy,Anastasya,Charlotte,Chongyun,Citlali,Cryo Traveler,Diona,Eula,Escoffier,Freminet,Ganyu,Kaeya,Lohen,Layla,Mika,Odette,Qiqi,Rosaria,Sandrone,Shenhe,Skirk,Wriothesley,Ayaka',
Dendro:'Alhaitham,Baizhu,Collei,Dendro Traveler,Emilie,Kaveh,Kinich,Kirara,Lauma,Nahida,Nefer,Tighnari,Yaoyao',
Anemo:'Anemo Traveler,Chasca,Faruzan,Heizou,Ifa,Jahoda,Jean,Kazuha,Lan Yan,Lynette,Mizuki,Prune,Sayu,Sucrose,Varka,Venti,Vesna,Wanderer,Xianyun,Xiao',
Geo:'Albedo,Chiori,Gorou,Geo Traveler,Illuga,Itto,Kachina,Linnea,Navia,Ningguang,Noelle,Xilonen,Yun Jin,Zhongli,Zibai'
};
export const CHARACTERS: Character[] = ELEMENTS.flatMap(element=>roster[element].split(',').map(name=>({name,element,rarity:fourStarCharacters.has(name)?4 as const:5 as const,releaseDate:releaseDates[name as keyof typeof releaseDates]}))).sort((a,b)=>a.name.localeCompare(b.name));

export function sortCharacters(characters:Character[],order:CharacterSortOrder,lineupOrder:readonly string[]=[],levelOf:(character:Character)=>number=()=>90):Character[] {
  return [...characters].sort((a,b)=>{
    if(order==='name')return a.name.localeCompare(b.name);
    if(lineupOrder.length)return (lineupOrder.indexOf(a.name)<0?Infinity:lineupOrder.indexOf(a.name))-(lineupOrder.indexOf(b.name)<0?Infinity:lineupOrder.indexOf(b.name))||a.name.localeCompare(b.name);
    return b.rarity-a.rarity
      ||levelOf(b)-levelOf(a)
      ||GAME_ELEMENT_ORDER.indexOf(a.element)-GAME_ELEMENT_ORDER.indexOf(b.element)
      ||(b.releaseDate??'').localeCompare(a.releaseDate??'')
      ||a.name.localeCompare(b.name);
  });
}
