import {useEffect,useState,type CSSProperties} from 'react';
import './designPreview.css';
import './hybridPreview.css';
import './refinementPreview.css';

const designs=[
  {id:'theater',name:'Theater',description:'Restrained gold, open surfaces, and portrait-led selection.'},
  {id:'playbill',name:'Playbill',description:'An illustrated program, larger portraits, and warm paper tones.'},
  {id:'workbench',name:'Workbench',description:'Compact, borderless rows with Theater colours and Workbench typography.'},
  {id:'theater-desk',name:'Theater desk',description:'Workbench rows with Theater artwork, serif headings, and gold details.'},
  {id:'compact-cast',name:'Compact cast',description:'Smaller portrait cards with Workbench density and a restrained Theater header.'},
  {id:'fine-lines',name:'Fine lines',description:'Tighter rows and fine dividers make the roster easy to scan.'},
  {id:'portrait-focus',name:'Portrait focus',description:'Larger portraits, quieter controls, and five compact columns on desktop.'},
  {id:'inline-levels',name:'Inline levels',description:'Level and element sit below each name, fitting more characters across the page.'},
] as const;
type Design=typeof designs[number]['id'];

function initialDesign():Design {
  const requested=new URL(window.location.href).searchParams.get('design');
  return designs.find(design=>design.id===requested)?.id??'workbench';
}

export default function DesignPreview(){
  const [design,setDesign]=useState<Design>(initialDesign);
  const [minimized,setMinimized]=useState(false);
  useEffect(()=>{
    const root=document.documentElement;
    const hybrid=!['theater','playbill','workbench'].includes(design);
    root.dataset.design=hybrid?'workbench':design;
    if(hybrid)root.dataset.layout=design;
    else delete root.dataset.layout;
    return ()=>{delete root.dataset.design;delete root.dataset.layout;};
  },[design]);
  useEffect(()=>{
    const update=()=>setDesign(initialDesign());
    window.addEventListener('popstate',update);
    return ()=>window.removeEventListener('popstate',update);
  },[]);
  const choose=(next:Design)=>{
    setDesign(next);
    const url=new URL(window.location.href);
    url.searchParams.set('design',next);
    window.history.replaceState(null,'',url);
  };
  const selected=designs.find(item=>item.id===design)!;
  const latest=['workbench','fine-lines','portrait-focus','inline-levels'];
  const visibleDesigns=latest.includes(design)?designs.filter(item=>latest.includes(item.id)):designs.slice(0,5);
  if(minimized)return <button className="design-preview-reopen" onClick={()=>setMinimized(false)}>Compare designs</button>;
  return <aside className="design-preview-picker" aria-label="Local design previews">
    <div className="design-preview-caption"><strong>Local design previews</strong><span>Same planner. Compare the layouts.</span></div>
    <div className="design-preview-options" style={{'--preview-count':visibleDesigns.length} as CSSProperties} role="group" aria-label="Choose a design">{visibleDesigns.map((item,index)=><button key={item.id} aria-pressed={design===item.id} onClick={()=>choose(item.id)}><span aria-hidden="true">0{index+1}</span> {item.name}</button>)}</div>
    <p aria-live="polite">{selected.description}</p>
    <button className="design-preview-hide" onClick={()=>setMinimized(true)} aria-label="Hide design picker">Hide picker</button>
  </aside>;
}
