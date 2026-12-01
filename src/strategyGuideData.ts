import published from './data/theater-strategy.json' with {type:'json'};

export const guideCategories=['blessings','caches','tips'] as const;
export type GuideCategory=typeof guideCategories[number];
export const guideRanks=['High priority','Situational','Low priority','Unranked'] as const;
export type GuideRank=typeof guideRanks[number];
export type StrategyEntry={id:string;title:string;rank:GuideRank;effect:string;notes:string;tags:string[];season?:number};
export type TrialBuild={weapon:string;artifactSet:string;note?:string};
export type StrategyData={version:1;sections:Record<GuideCategory,{intro:string;entries:StrategyEntry[]}>;trialBuilds:Record<string,Record<string,TrialBuild>>};
const record=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
export function isStrategyData(v:unknown):v is StrategyData {
  if(!record(v)||v.version!==1||!record(v.sections)||!record(v.trialBuilds))return false;
  const ids=new Set<string>();
  for(const category of guideCategories){
    const section=v.sections[category];
    if(!record(section)||typeof section.intro!=='string'||!Array.isArray(section.entries))return false;
    for(const entry of section.entries){
      if(!record(entry)||typeof entry.id!=='string'||!entry.id.trim()||ids.has(entry.id)||typeof entry.title!=='string'||typeof entry.effect!=='string'||typeof entry.notes!=='string'||!guideRanks.includes(entry.rank as GuideRank)||!Array.isArray(entry.tags)||!entry.tags.every(t=>typeof t==='string')||(entry.season!==undefined&&(!Number.isInteger(entry.season)||Number(entry.season)<1)))return false;
      ids.add(entry.id);
    }
  }
  return Object.entries(v.trialBuilds).every(([season,builds])=>/^\d+$/.test(season)&&record(builds)&&Object.values(builds).every(build=>record(build)&&typeof build.weapon==='string'&&typeof build.artifactSet==='string'&&(build.note===undefined||typeof build.note==='string')));
}
if(!isStrategyData(published))throw new Error('Invalid published Theater strategy data.');
export const publishedStrategy:StrategyData=published;
export function visibleStrategyEntries(data:StrategyData,category:GuideCategory,season?:number,query='',rank='all'):StrategyEntry[]{
  const search=query.trim().toLocaleLowerCase();
  return data.sections[category].entries.filter(entry=>(entry.season===undefined||entry.season===season)&&(rank==='all'||entry.rank===rank)&&(!search||[entry.title,entry.effect,entry.notes,...entry.tags].join(' ').toLocaleLowerCase().includes(search)));
}
export function trialBuildFor(data:StrategyData,season:number|undefined,name:string):TrialBuild|undefined {
  return season===undefined?undefined:data.trialBuilds[String(season)]?.[name];
}
