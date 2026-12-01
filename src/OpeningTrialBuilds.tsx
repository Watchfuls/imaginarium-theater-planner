import {useState} from 'react';
import {CharacterBuildLink,CharacterIcon} from './CharacterVisuals';
import {trialBuildFor,type StrategyData} from './strategyGuideData';
import './strategyGuide.css';
const icons=import.meta.glob('./assets/trial-equipment/*.png',{eager:true,query:'?url',import:'default'}) as Record<string,string>;
const equipment:Record<string,string>={
 'Ballad of the Fjords':'UI_EquipIcon_Pole_Shanty','Sapwood Blade':'UI_EquipIcon_Sword_Arakalari','Fleuve Cendre Ferryman':'UI_EquipIcon_Sword_Machination','Sacrificial Sword':'UI_EquipIcon_Sword_Fossil','Tidal Shadow':'UI_EquipIcon_Claymore_Vorpal','Favonius Lance':'UI_EquipIcon_Pole_Zephyrus',
 'Fragment of Harmonic Whimsy':'UI_RelicIcon_15035_4','Noblesse Oblige':'UI_RelicIcon_15007_4','Golden Troupe':'UI_RelicIcon_15032_4','Heart of Depth':'UI_RelicIcon_15016_4','Nighttime Whispers in the Echoing Woods':'UI_RelicIcon_15034_4',"Silken Moon's Serenade":'UI_RelicIcon_15042_4',
};
function EquipmentIcons({value,kind}:{value?:string;kind:string}){
 if(!value)return <span className="equipment-unconfirmed">Not yet confirmed</span>;
 return <div className="equipment-icons">{value.split(' + ').map(label=>{const name=label.replace(/^\d-piece /,'').split(' \u00b7 ')[0];const icon=equipment[name];return icon?<span className="equipment-icon" key={label} tabIndex={0} role="img" aria-label={`${kind}: ${label}`} title={label}><img src={icons[`./assets/trial-equipment/${icon}.png`]} alt=""/><span className="equipment-tooltip" aria-hidden="true">{label}</span></span>:<span key={label}>{label}</span>;})}</div>;
}
export function OpeningTrialBuilds({names,season,data,onChange,onExport}:{names:string[];season?:number;data:StrategyData;onChange:(data:StrategyData)=>void;onExport:()=>void}){
 const [editing,setEditing]=useState(false);const [collapsed,setCollapsed]=useState(false);
 const update=(name:string,key:'weapon'|'artifactSet'|'note',value:string)=>{if(season===undefined)return;onChange({...data,trialBuilds:{...data.trialBuilds,[season]:{...data.trialBuilds[season],[name]:{weapon:'',artifactSet:'',...trialBuildFor(data,season,name),[key]:value}}}});};
 if(!names.length)return null;
 return <div className={`opening-trial-builds ${collapsed?'preview-collapsed':''}`}><div className="sectionhead preview-section-heading"><div><h3>Opening Character Trial Builds</h3><p className="preview-description">The weapon and artifact set equipped on each trial character{season?` in Season ${season}`:''}.</p></div><div className="actions"><button className="preview-toggle" type="button" title={collapsed?'Expand preview':'Minimize preview'} aria-expanded={!collapsed} aria-label={collapsed?'Expand trial preview':'Minimize trial preview'} onClick={()=>{setCollapsed(!collapsed);setEditing(false);}}><span aria-hidden="true">{collapsed?'\u25BE':'\u25B4'}</span></button>{import.meta.env.DEV&&!collapsed&&<><button disabled={season===undefined} onClick={()=>setEditing(!editing)}>{editing?'Preview trial builds':'Edit trial builds'}</button><button onClick={onExport}>Export strategy JSON</button></>}</div></div>
 {!collapsed&&<div className="trial-build-grid">{names.map(name=>{const build=trialBuildFor(data,season,name);return <article className="trial-build-card" key={name}><div className="trial-build-heading"><><CharacterIcon name={name}/><h4><CharacterBuildLink name={name}/></h4></></div><dl><div><dt>Trial weapon</dt><dd>{editing?<input aria-label={`${name} trial weapon`} value={build?.weapon??''} onChange={event=>update(name,'weapon',event.target.value)}/>:<EquipmentIcons value={build?.weapon} kind="Trial weapon"/>}</dd></div><div><dt>Artifact set</dt><dd>{editing?<input aria-label={`${name} trial artifact set`} value={build?.artifactSet??''} onChange={event=>update(name,'artifactSet',event.target.value)}/>:<EquipmentIcons value={build?.artifactSet} kind="Artifact set"/>}</dd></div></dl>{!collapsed&&(editing?<label className="strategy-field">Trial build note<textarea value={build?.note??''} onChange={event=>update(name,'note',event.target.value)}/></label>:build?.note&&<p className="trial-build-note">{build.note}</p>)}</article>;})}</div>}
 </div>;
}
