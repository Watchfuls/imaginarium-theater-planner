import {useState} from 'react';
import {guideCategories,guideRanks,visibleStrategyEntries,type GuideCategory,type StrategyData,type StrategyEntry,type GuideRank} from './strategyGuideData';
import './strategyGuide.css';

const titles:Record<GuideCategory,string>={blessings:'Reaction Blessings',caches:'Mystery Caches',tips:'General Tips'};
type Props={data:StrategyData;season?:number;onChange:(data:StrategyData)=>void;onExport:()=>void;draftStatus:string};
export function StrategyGuide({data,season,onChange,onExport,draftStatus}:Props){
  const [category,setCategory]=useState<GuideCategory>('blessings');
  const [query,setQuery]=useState('');
  const [rank,setRank]=useState('all');
  const [editing,setEditing]=useState(false);
  const canEdit=import.meta.env.DEV;
  const section=data.sections[category];
  const entries=visibleStrategyEntries(data,category,season,query,category==='tips'?'all':rank);
  const updateEntry=(id:string,patch:Partial<StrategyEntry>)=>onChange({...data,sections:{...data.sections,[category]:{...section,entries:section.entries.map(entry=>entry.id===id?{...entry,...patch}:entry)}}});
  return <section className="strategy-guide">
    <div className="sectionhead"><div><p className="strategy-eyebrow">WATCHFUL'S THEATER NOTES</p><h2>Strategy Guide</h2><p>Choose your upgrades, manage your cast, and plan for the later acts.</p></div>{canEdit&&<div className="actions"><button onClick={()=>setEditing(!editing)}>{editing?'Preview guidance':'Edit published guidance'}</button><button onClick={onExport}>Export strategy JSON</button></div>}</div>
    {canEdit&&draftStatus&&<p role="status">{draftStatus}</p>}
    <div className="strategy-tabs" role="tablist" aria-label="Strategy sections">{guideCategories.map(key=><button key={key} id={`strategy-tab-${key}`} role="tab" aria-selected={category===key} aria-controls="strategy-panel" tabIndex={category===key?0:-1} onKeyDown={event=>{const current=guideCategories.indexOf(key);let next=current;if(event.key==='ArrowRight')next=(current+1)%3;else if(event.key==='ArrowLeft')next=(current+2)%3;else if(event.key==='Home')next=0;else if(event.key==='End')next=2;else return;event.preventDefault();setCategory(guideCategories[next]);setQuery('');setRank('all');document.getElementById(`strategy-tab-${guideCategories[next]}`)?.focus();}} onClick={()=>{setCategory(key);setQuery('');setRank('all');}}>{titles[key]}</button>)}</div>
    <div role="tabpanel" id="strategy-panel" aria-labelledby={`strategy-tab-${category}`}>
      <h3 className="strategy-section-title">{titles[category]}</h3>
      {editing?<label className="strategy-field">Section introduction<textarea aria-label="Section introduction" value={section.intro} onChange={event=>onChange({...data,sections:{...data.sections,[category]:{...section,intro:event.target.value}}})}/></label>:<p className="strategy-intro">{section.intro}</p>}
      {category==='caches'&&<aside className="strategy-callout"><strong>You can exhaust the Mystery Cache pool.</strong><p>Cache options are finite. Once the remaining options are used up or unavailable, you can be left with only blessing levels to buy. Do not save all your Flowers expecting an unlimited supply of new caches; check the options left before spending more.</p></aside>}
      <div className="strategy-toolbar"><label>Search {titles[category].toLowerCase()}<input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search names, effects, or notes"/></label>{category!=='tips'&&<label>Priority<select aria-label="Priority filter" value={rank} onChange={event=>setRank(event.target.value)}><option value="all">All priorities</option>{guideRanks.map(value=><option key={value}>{value}</option>)}</select></label>}</div>
      <div className="strategy-card-grid">{entries.map(entry=><article className="strategy-card" key={entry.id}>
        <div className="strategy-card-top">{editing?<label className="strategy-field">Title<input value={entry.title} onChange={event=>updateEntry(entry.id,{title:event.target.value})}/></label>:<h4>{entry.title}</h4>}{category!=='tips'&&(editing?<label className="strategy-field">Priority<select value={entry.rank} onChange={event=>updateEntry(entry.id,{rank:event.target.value as GuideRank})}>{guideRanks.map(value=><option key={value}>{value}</option>)}</select></label>:<span className={`strategy-rank rank-${entry.rank.toLowerCase().replaceAll(' ','-')}`}>{entry.rank}</span>)}</div>
        {editing?<><label className="strategy-field">Effect / summary<textarea aria-label={`Effect for ${entry.title}`} value={entry.effect} onChange={event=>updateEntry(entry.id,{effect:event.target.value})}/></label><label className="strategy-field">Published notes<textarea aria-label={`Published notes for ${entry.title}`} value={entry.notes} onChange={event=>updateEntry(entry.id,{notes:event.target.value})}/></label><label className="strategy-field">Tags (comma-separated)<input value={entry.tags.join(', ')} onChange={event=>updateEntry(entry.id,{tags:event.target.value.split(',').map(t=>t.trim()).filter(Boolean)})}/></label><label className="strategy-field">Season (blank for all)<input type="number" min="1" value={entry.season??''} onChange={event=>{const n=Number(event.target.value);if(!event.target.value||Number.isInteger(n)&&n>0)updateEntry(entry.id,{season:event.target.value?n:undefined});}}/></label></>:<><p className="strategy-effect">{entry.effect}</p>{entry.notes&&<div className="strategy-notes">{entry.notes.split('\n').filter(Boolean).map((line,index)=><p key={index}>{line}</p>)}</div>}<div className="strategy-tags">{entry.tags.map(tag=><span key={tag}>{tag}</span>)}</div></>}
      </article>)}</div>
      {!entries.length&&<p className="strategy-empty">{query||rank!=='all'?'No guidance matches these filters.':'No published guidance for this rotation yet.'}</p>}
      {editing&&<button className="strategy-add" onClick={()=>onChange({...data,sections:{...data.sections,[category]:{...section,entries:[...section.entries,{id:`${category}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,title:'New entry',rank:'Unranked',effect:'',notes:'',tags:[],...(category==='blessings'&&season?{season}:{})}]}}})}>Add {category==='tips'?'tip':category==='caches'?'cache':'blessing'}</button>}
    </div>
  </section>;
}
