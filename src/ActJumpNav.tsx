import {useState} from 'react';
import {stageLabel} from './stageOrder';

export function ActJumpNav({acts,onNavigate}:{acts:number[];onNavigate:(act:number)=>void}){
  const [open,setOpen]=useState(false);
  return <aside className={`act-jump-nav${open?' is-open':''}`} aria-label="Act navigation" onMouseEnter={()=>setOpen(true)} onMouseLeave={event=>{
    if(!event.currentTarget.contains(document.activeElement))setOpen(false);
  }} onFocusCapture={()=>setOpen(true)} onBlurCapture={event=>{
    if(!event.currentTarget.contains(event.relatedTarget as Node|null))setOpen(false);
  }} onKeyDown={event=>{
    if(event.key==='Escape'){
      (event.currentTarget.querySelector('.act-jump-tab') as HTMLButtonElement)?.focus();
      setOpen(false);
    }
  }}>
    <button className="act-jump-tab" type="button" aria-label="Jump to act" aria-expanded={open} aria-controls="act-jump-links" onClick={()=>setOpen(!open)}>Acts <span aria-hidden="true">›</span></button>
    <div className="act-jump-panel" id="act-jump-links" role="navigation" aria-label="Jump to act">
      <strong>Jump to Act</strong>
      <div className="act-jump-links">{acts.map(act=><a key={act} href={`#act-details-act-${act}`} className={act>10?'is-arcana':undefined} onClick={event=>{
        event.preventDefault();
        onNavigate(act);
        setOpen(false);
      }}>{stageLabel(act)}<span aria-hidden="true">↗</span></a>)}</div>
    </div>
  </aside>;
}
