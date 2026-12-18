import React,{useState} from 'react';
import {ArrowRight,Braces,Check,ChevronRight,Layers,Undo2,RotateCcw,Flag} from 'lucide-react';
import {workRule,actor,finished,lastTurn,outcome,powers,progress,role,roles,round,skills,type Action} from './sprintEngine';
import {players,practiceDeal,play,suggest,choices,toHuman,type Frame} from './practiceEngine';
import './practice.css';

const first=(seed:number):Frame=>({s:practiceDeal(seed),notes:[]});
const labels=['Front-End','Back-End','Database','DevOps'];
export default function Practice(){
  const [seed,setSeed]=useState(3767);
  const [history,save]=useState(()=>[first(3767)]);
  const [hint,setHint]=useState(false);
  const [saved,setSaved]=useState<Frame[]|null>(null);
  const pin=saved?.at(-1);
  const frame=history.at(-1)!,{s,notes}=frame;
  const end=finished(s),p=actor(s),mine=p===0,extra=s.pending>=0;
  const plan=progress(s.release,4),best=suggest(s),available=choices(s);
  const who=players[p],r=role(s,p),winners=outcome(s);
  const stuck=!end&&!best;
  const phase=end?'Game over':extra?'Extra move':lastTurn(s)?'Deadline turn':'Normal move';
  const headline=end?(!winners?.length?'Launch missed':winners.length===1?(winners[0]===0?'You win!':players[winners[0]]+' wins!'):'Shared win · '+winners.map(i=>players[i]).join(' & ')):
    stuck?who+(mine?' have':' has')+' no matching job':mine?(extra?'Use your '+roles[r]+' power?':'Pick a job to work on'):who+' wants to '+(best.ships?'finish ':'work on ')+s.board[best.j].name;
  function advance(next:Frame){save([...history,next]);setHint(false)}
  function act(j:number,a:Action){advance(play(frame,j,a))}
  function restart(n:number){setSeed(n);save([first(n)]);setHint(false);setSaved(null)}
  const last=notes.find(x=>!x.startsWith('Release'));
  return <main className="lab">
    <header><a href="?standard" className="labbrand"><Braces/>DEADLINE</a><span>Practice · Standard rules</span>
      <a href="?standard#playbook" target="_blank" rel="noreferrer">Rules ↗</a><a href="?view=play&standard">Play with friends →</a></header>
    <div className="labbar"><b>SPRINT {round(s)+1} / 9</b><span>{end?'Final scores':'Turn '+(Math.floor(s.turn/4)%2+1)+' of 2 each'}</span>
      <div className="labticks">{roles.map((_,i)=><i key={i} className={i<=round(s)?'lit':''}/>)}</div>
      <button disabled={history.length===1} onClick={()=>{save(history.slice(0,-1));setHint(false)}}><Undo2 size={16}/> Undo</button>
      <button onClick={()=>restart(seed)}><RotateCcw size={16}/> Restart</button>
    </div>
    <div className="labplayers">{s.order.map(i=><div key={i} className={'labc'+i+(!end&&p===i?' active':'')}>
      <strong>{players[i]} <b>{s.scores[i]}</b></strong><small>{roles[role(s,i)]}{s.spent[i]?' · used':''}</small></div>)}</div>
    <section className="labcoach" aria-live="polite"><div>
      <small>{phase} {end?'':' · '+roles[r]}</small><h1>{headline}</h1>
      <p>{end?(plan.ready?'All four targets are covered. The highest score wins.':'The company needed '+plan.missing+' more credits. Everyone loses.'):
        stuck?'No '+skills[r]+' or Any square is open. Pass this turn.':!mine?best.why:extra?powers[r]+' Use a different card position.':
        !s.turn?'You control one team. Three computer teams take turns with you. Points come when the job is full. '+workRule(r):
        lastTurn(s)?'Last turn before release. Cut scope fills one of two openings and drops the other. No bonuses.':
        workRule(r)+' '+(s.spent[p]?'You used your power this sprint.':'Then you can use your power if another card qualifies.')}</p>
      {hint&&best&&mine&&<p className="labtip">{s.board[best.j].name} · {best.a==='cut'?'Cut scope. ':''}{best.why}</p>}
    </div><div className="labtools">
      {end?<button className="labmain" onClick={()=>restart(Math.floor(Math.random()*4294967296))}>New deal</button>:
       stuck?<button className="labmain" onClick={()=>act(-1,'pass')}>Pass turn</button>:mine?<>{extra&&<button onClick={()=>act(-1,'pass')}>{s.turn%8<4?'Save for turn two':'Skip power'}</button>}<button onClick={()=>setHint(!hint)}>{hint?'Hide hint':'Show hint'}</button></>:
       <><button className="labmain" onClick={()=>act(best.j,best.a)}>See {who}’s move <ChevronRight size={16}/></button><button onClick={()=>advance(toHuman(frame))}>Skip to my turn</button></>}
    </div></section>
    {!end&&<div className="labcards">{s.board.map((c,j)=>{
      const options=available.filter(o=>o.j===j),normal=options[0],focus=(!mine||hint)&&best?.j===j;
      return <article key={j} className={focus?'labfocus':''}>
        <small><Layers size={15}/> {c.marks.filter(x=>x<0).length} open</small><h2>{c.name}</h2>
        <div className="labmarks">{c.cost.map((t,k)=><span title={t} key={k} className={c.marks[k]>=0?'filled labc'+c.marks[k]:normal?.k===k?'next labc'+p:''}>{c.marks[k]>=0?players[c.marks[k]]:t}</span>)}</div>
        {mine&&options.map(o=><button key={o.a} aria-label={(o.a==='cut'?'Cut scope':extra?'Use power':'Work')+' on '+c.name} onClick={()=>act(j,o.a)}>
          {o.a==='cut'?'Cut scope':extra?'Use power':o.ships?'Finish job':'Add marker'}<ArrowRight size={16}/></button>)}
        <p>{!normal?(s.pending===j?'Already used this position':skills[r]?'Needs '+skills[r]+' or Any':'Power does not fit'):mine?normal.result:focus?best.result:''}</p>
        {mine&&options[1]&&<p>Cut scope · {options[1].result}</p>}
      </article>})}</div>}
    <div className="labsummary"><section>
      <h2><Flag size={20}/> Company launch <b>{plan.ready?'Ready':plan.missing+' needed'}</b></h2>
      <p>Reach {plan.goal} in each specialty by sprint 9 or everyone loses. Flexible credits cover any gaps.</p>
      {skills.map((v,i)=><div className="labtrack" key={v}><span>{labels[i]} ({v})</span><progress value={Math.min(plan.goal,s.release.tracks[i])} max={plan.goal}/><b>{s.release.tracks[i]} / {plan.goal}</b></div>)}
      <strong>{s.release.flex} flexible credits · {s.release.shipped} jobs finished</strong>
    </section><section aria-live="polite"><h2>Last move</h2><p>{last||(seed===3767?'Try Login Form. It takes two markers. Will another team help you finish it?':'Each marker is worth one point once the job is finished.')}</p>
      <button onClick={()=>setSaved(history)} disabled={pin===frame}>Save for comparison</button>
      {pin&&<div className="labcompare"><p>Saved at sprint {round(pin.s)+1} · Undo and try another move.</p>
      <p>{players.map((n,i)=>n+' '+pin.s.scores[i]+' → '+s.scores[i]).join('  ·  ')}</p>
      <p>Credits needed {progress(pin.s.release,4).missing} → {plan.missing}</p>
      <button disabled={pin===frame} onClick={()=>{save(saved!);setHint(false)}}>Restore saved position</button><button onClick={()=>setSaved(null)}>Clear comparison</button></div>}
      <details><summary>Move history ({notes.length})</summary>{notes.map((line,i)=><p key={i}>{line}</p>)}</details>
    </section></div>
    <details><summary>How do powers, points and deadlines work?</summary>
      <p>Specialists can fill only their own type or Any. If nothing fits, pass. You play twice per sprint. Once per sprint, after placing a marker, you can add one more on another card position. Roles rotate and turn order changes every sprint.</p>
      <p>A completed job pays one point per marker. The sole leader with at least two markers gets one extra. Finishing a shared job earns one extra if you contributed twice or three teams helped.</p>
      <p>Each different specialty on a completed card adds one company credit. Filled Any slots add one flexible credit per card. A shared finish adds another.</p>
      <p>After sprints 3, 6 and 9 unfinished jobs clear. A sole trailing team can carry one job it leads into the next release. Cutting scope cancels the last slot, skips bonuses and gives no teamwork credit.</p>
      {roles.map((name,i)=><p key={name}><b>{name}</b> · {powers[i]}</p>)}
    </details>
    <footer>Practice uses the same rules as local play. Computer teams use the visible board and launch progress. Leaving this page ends practice.</footer>
  </main>
}
