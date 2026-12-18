import React,{useState} from 'react';
import {Flag,CheckCircle2,AlertTriangle} from 'lucide-react';
import {deliver,Release,progress,skills,target,reverseTarget} from './sprintEngine';
import './launch.css';

export function LaunchMeter({release,n,ended=false}:{release:Release,n:number,ended?:boolean}){
 const {goal,gaps,ready,missing}=progress(release,n);
 const Icon=ready?CheckCircle2:ended?AlertTriangle:Flag;
 return <div className={'launch-meter '+(ready?'achieved':ended?'failed':'')}>
  <div className="launch-title" aria-live="polite"><span><Icon size={18}/>Company launch</span>
   <b>{ready?(ended?'Launched':'Ready · keep playing'):missing+' more credit'+(missing===1?'':'s')+' needed'}</b></div>
  <div className="launch-bars">{skills.map((x,i)=><div key={x}>
    <span>{x} <b>{Math.min(release.tracks[i],goal)} / {goal}</b></span>
    <progress aria-label={x+' direct credits'} max={goal} value={Math.min(goal,release.tracks[i])}/>
  </div>)}</div>
  <div className="launch-bank">{gaps.reduce((x,y)=>x+y,0)} open spaces &nbsp;·&nbsp; {release.flex} flexible credits &nbsp;·&nbsp; {release.shipped} Features shipped</div>
  <small>Flexible credits cover any open spaces automatically. The bars show direct work only.</small>
 </div>
}
export function LaunchExample({reverse=false}:{reverse?:boolean}){
 const [choice,choose]=useState(0);
 const goal=reverse?reverseTarget(2):target(2);
 const before:Release={reverse,tracks:[goal-1,goal,goal,goal-2],flex:1,shipped:14,joint:1};
 const next=choice===0?before:deliver(before,{name:'Login Form',cost:['FE','FE'],marks:[0,choice===1?0:1]});
 return <div className="launch-demo">
  <div><h3>One last job. Two possible endings.</h3>
  <p>Two players are close to launch. Login Form has two Front-End slots. Assume no other work remains. Compare finishing alone with sharing the job.</p>
  <div className="launch-pick">{['Before','Solo finish','Shared finish'].map((name,i)=><button key={name} aria-pressed={choice===i} onClick={()=>choose(i)}>{name}</button>)}</div>
  <p aria-live="polite">{['Three spaces remain. One flexible credit covers one of them. You need two more credits.',reverse?'One FE credit leaves one gap. The solo team earns two points, but the lowest total wins.':'Two FE slots still give just one FE credit. The solo player earns three personal points, but the company is one credit short. Everyone loses.','The same job gives one FE credit plus one flexible credit for working together. Both teams earn one point. The product launches and the highest total wins.'][choice]}</p></div>
  <LaunchMeter n={2} release={next} ended={choice!==0}/>
 </div>
}
export function LaunchRules({reverse=false}:{reverse?:boolean}){
 return <div className="launch-rules">
 <p><b>Company goal.</b> Fill four tracks by the end of Sprint 9. FE means Front-End, BE Back-End, DB Database and DO DevOps. The target for each track depends on the number of players.</p>
 <p><b>Direct work.</b> For each shipped card, give one credit to each distinct specialty with a filled slot. Two FE slots count once. {reverse?'Discarded pairs count separately at releases.':'Unfinished work earns nothing.'}</p>
 <p><b>Flexible work.</b> A filled Any slot gives one flexible credit per card, even if several are filled. A normal shipment with two or more contributors gives one more flexible credit. Cutting scope skips the teamwork credit and ignores the canceled slot.</p>
 <p><b>Launch check.</b> Keep credits across releases. Add the gaps on all four tracks. Extra credits on one track cannot cover another. If the flexible credits cover them, the product is ready. Play all nine Sprints. At the end, the highest personal score wins only if the company launches. {reverse?'On a miss, the lowest score wins. Tied winners share victory.':'Tied leaders share a successful launch. If launch fails, everyone loses.'}</p>
 </div>
}
