import {useState} from 'react';

const chapters=[
  [0,'Intro'],[20,'Elements'],[60,'Blessings'],[116,'Opening Characters'],
  [294,'Guest Star Characters'],[353,'Strong/Weak Characters'],
  [525,'Important Tips & Planner'],[532,'Act 1'],[568,'Act 2'],
  [611,'Act 3'],[674,'Lunar Arcana 1'],[793,'Act 4 — Monolith'],
  [894,'Act 5'],[952,'Act 6'],[1071,'Lunar Arcana 2'],
  [1147,'Act 7'],[1305,'Act 8'],[1451,'Act 9'],[1528,'Act 10'],
] as const;

export function VideoGuide(){
  const [chapter,setChapter]=useState({seconds:0,play:false,revision:0});
  return <section className="video-guide">
    <div className="sectionhead"><h2>Video Guide</h2><a href="https://www.youtube.com/watch?v=RU6ICZ6rlis" target="_blank" rel="noreferrer">Watch on YouTube</a></div>
    <div className="video-guide-layout"><div className="video-guide-player"><iframe key={chapter.revision}
      title="Imaginarium Theater Video Guide by Watchful"
      src={`https://www.youtube-nocookie.com/embed/RU6ICZ6rlis?start=${chapter.seconds}&autoplay=${chapter.play?1:0}&rel=0`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
    /></div>
    <aside className="video-guide-index" aria-label="Video chapters"><h3>Timestamps</h3>
    <div className="video-guide-chapters">{chapters.map(([seconds,label])=><a key={seconds}
      href={`https://www.youtube.com/watch?v=RU6ICZ6rlis&t=${seconds}s`}
      onClick={event=>{if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();setChapter(current=>({seconds,play:true,revision:current.revision+1}));}}
      aria-current={chapter.seconds===seconds?'true':undefined}
    ><span className="video-guide-time">{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</span><span>{label}</span></a>)}</div></aside></div>
  </section>;
}
