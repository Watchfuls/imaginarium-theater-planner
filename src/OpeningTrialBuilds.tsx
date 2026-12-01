import {useState} from 'react';
import {CharacterIcon} from './CharacterVisuals';
import {trialBuildFor,type StrategyData} from './strategyGuideData';
import './strategyGuide.css';

export function OpeningTrialBuilds({names,season,data,onChange,onExport}:{names:string[];season?:number;data:StrategyData;onChange:(data:StrategyData)=>void;onExport:()=>void}){
  const [editing,setEditing]=useState(false);
  const update=(name:string,key:'weapon'|'artifactSet'|'note',value:string)=>{if(season===undefined)return;onChange({...data,trialBuilds:{...data.trialBuilds,[season]:{...data.trialBuilds[season],[name]:{weapon:'',artifactSet:'',...trialBuildFor(data,season,name),[key]:value}}}});};
  if(!names.length)return null;
  return <div className="opening-trial-builds"><div className="sectionhead"><div><h3>Opening Character Trial Builds</h3><p>The weapon and artifact set equipped on each trial character{season?` in Season ${season}`:''}.</p></div>{import.meta.env.DEV&&<div className="actions"><button disabled={season===undefined} onClick={()=>setEditing(!editing)}>{editing?'Preview trial builds':'Edit trial builds'}</button><button onClick={onExport}>Export strategy JSON</button></div>}</div>
    <div className="trial-build-grid">{names.map(name=>{const build=trialBuildFor(data,season,name);return <article className="trial-build-card" key={name}><div className="trial-build-heading"><CharacterIcon name={name}/><h4><a className="character-build-link" href={`https://www.crimsonwitch.com/${encodeURIComponent(name)}`} target="_blank" rel="noopener noreferrer" aria-label={`${name} build guide on CrimsonWitch (opens in a new tab)`}>{name}<span aria-hidden="true" className="build-external-icon"> ↗</span></a></h4></div><dl><dt>Trial weapon</dt><dd>{editing?<input aria-label={`${name} trial weapon`} value={build?.weapon??''} onChange={event=>update(name,'weapon',event.target.value)}/>:build?.weapon||'Not yet confirmed'}</dd><dt>Artifact set</dt><dd>{editing?<input aria-label={`${name} trial artifact set`} value={build?.artifactSet??''} onChange={event=>update(name,'artifactSet',event.target.value)}/>:build?.artifactSet||'Not yet confirmed'}</dd></dl>{editing?<label className="strategy-field">Trial build note<textarea value={build?.note??''} onChange={event=>update(name,'note',event.target.value)}/></label>:build?.note&&<p className="trial-build-note">{build.note}</p>}</article>;})}</div>
  </div>;
}
