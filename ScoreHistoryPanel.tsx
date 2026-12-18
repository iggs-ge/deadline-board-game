import React from 'react'
import {team,skills,type Game} from './sprintEngine'
import {scoreHistory} from './scoreHistory'

export default function ScoreHistoryPanel({history}:{history:Game[]}){
 const rows=scoreHistory(history)
 const last=rows.at(-1)
 if(!last)return null
 return <details className="score-history">
  <summary>Score history · Sprint {last.sprint} added {last.jobs} {last.jobs===1?'job':'jobs'}</summary>
  <p>Each row shows what was earned that sprint. “Still needed” is the company’s remaining gap after flexible credits.</p>
  <ol>{rows.slice().reverse().map(row=><li key={row.sprint}>
   <b>Sprint {row.sprint} · {row.jobs} {row.jobs===1?'job':'jobs'} · {row.deficit===0?'Launch secured':row.deficit+' still needed'}</b>
   <div>{row.gain.map((v,i)=><span key={i}>{team(i)} +{v}</span>)}</div>
   <div>{row.direct.map((v,i)=><span key={i}>{skills[i]} +{v}</span>)}<span>Flex +{row.flex}</span></div>
   {(row.credits.length>0||row.cleanup>0)&&<details className="score-lines">
    <summary>How Sprint {row.sprint} scored</summary>
    {row.credits.map(item=><section key={item.name}>
      <b>{item.name}{item.cut?' · scope cut':''}</b>
      {item.scores.map((score,i)=>score.total?<p key={i}>{score.line}</p>:null)}
      <p className="score-company">{item.company}</p>
    </section>)}
    {row.cleanup>0&&<p className="score-company">Flex +{row.cleanup} from {row.cleanup} discarded {row.cleanup===1?'pair':'pairs'}.</p>}
   </details>}
  </li>)}</ol>
 </details>
}
