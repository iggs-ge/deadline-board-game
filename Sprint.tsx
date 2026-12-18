import {newRecord,readMatch,writeMatch,type Decision,type RecordOfPlay} from './localMatch';
import {queuedGap} from './scoreHistory';
import ScoreHistoryPanel from './ScoreHistoryPanel';
import {roleGuide} from './roleGuide';
import {LaunchMeter,LaunchRules} from './Launch';
import {reviewCredits,canReview,payout,reserve,reverseTarget,planning,planRoles,roleAt,required,blocked,workRule,skills,outcome,progress,target,deliver} from './sprintEngine';
import React,{useState} from 'react';
import {Braces,Undo2,RotateCcw,ArrowRight,Check} from 'lucide-react';
import {begin,move,Game,Action,team,actor,round,role,roles,powers,slot,lastTurn,finished,remaining,size,points} from './sprintEngine';

import {advanceLesson,coachSeat,lessonDeal,recommend,untilPlayer} from './reverseCoach';
import './sprint.css';
import './table.css';



function ReverseRules({n}:{n:number}){
 return <div className="launch-meter">
 <b>Reverse deadline · {reverseTarget(n)} credits per specialty</b>
 <p>After Sprint 9, the highest score wins if all four tracks are covered. If launch fails, the lowest score wins. Ties share the win. You can change strategy at any time.</p>
 <p><b>Company credits.</b> Start with {reserve(n)} flexible credits. Each distinct filled specialty earns one credit. One or more filled Any squares add one flexible credit per job. A shared finish adds one more unless you cut scope. After Sprints 3, 6 and 9, total the markers on discarded unfinished cards. Each pair adds one flexible credit before checking launch. Ignore a leftover marker. No personal points for discarded work.</p>
 <p><b>Code review.</b> Finished jobs wait beside the board for sprint scoring. After a normal move on your first turn, spend your bonus to challenge {n===2?'a job your opponent finished, even if you helped.':'one completed job you did not work on.'} One request per sprint. Any eligible player can repeat the final square. A fix earns one point each for requester and fixer plus {reviewCredits(n)} flexible {n>=6?"credit":"credits"}. Unresolved work waits without scoring.</p>
 <p><b>Scoring.</b> Only jobs with three or more squares qualify for the lead bonus. Completing a two-square job alone earns two points.</p>
 <p><b>Role powers.</b> You can save your bonus on turn one. Use it after your second normal move if still available and legal. Use a different card position. A specialist with no other eligible position may reuse the same position, even on its replacement card. Matching or Any squares only. A scope cut still ends your turn.</p>
 <p><b>Team Lead.</b> The game shuffles the remaining eight assignments after setup. After Sprints 1, 3, 5 and 7, the outgoing Lead may reverse the next two role assignments for everyone. If the Lead is in reserve, keep the order. Everyone still plays all nine roles.</p>
 </div>
}
function Setup({launch,reverse,setReverse}:{launch:(s:Game,seed:number)=>void,reverse:boolean,setReverse:(v:boolean)=>void}){
 const [n,count]=useState(()=>{const x=Number(new URLSearchParams(location.search).get('players'));return Number.isInteger(x)&&x>=2&&x<=8?x:4}),[pick,set]=useState<number[]>([]);
 function toggle(i:number){
   if(pick.includes(i))set(pick.filter(x=>x!==i));
   else if(pick.length<n)set([...pick,i])
 }
 function play(){
   const seed=Math.floor(Math.random()*4294967296);
   const s=begin(n,seed,false,reverse);
   s.ring=[...pick,...s.ring.filter(x=>!pick.includes(x))];
   launch(s,seed);
 }
 return <main>
 <div className="mono mint">LOCAL PLAY / ONE SHARED SCREEN</div>
 <h1>How many players?</h1>
 <div className="counts" role="group" aria-label="Player count">{[2,3,4,5,6,7,8].map(x=><button key={x} aria-pressed={x===n} onClick={()=>{count(x);set(pick.slice(0,x));history.replaceState(null,'','?view=play&'+(reverse?'reverse':'standard')+'&players='+x)}}>{x}</button>)}</div>
 <p className="caption">{n} players · {size(n)} shared Features · {n} distinct active roles · {9-n} in reserve. Each player uses every role once across nine sprints.</p>
 <div className="row controls" role="group" aria-label="Victory rules">
 <button className={!reverse?'primary':''} aria-pressed={!reverse} onClick={()=>{setReverse(false);history.replaceState(null,"","?view=play&standard&players="+n)}}>Standard</button>
 <button className={reverse?'primary':''} aria-pressed={reverse} onClick={()=>{setReverse(true);history.replaceState(null,"","?view=play&reverse&players="+n)}}>Reverse deadline</button></div>
 {reverse?<><p>Launch by sprint 9 and the highest score wins. Miss the launch and the lowest score wins. Tied winners share victory.</p><details><summary>Reverse Deadline · {reverseTarget(n)} per track · {reserve(n)} starting flexible credits</summary><ReverseRules n={n}/></details></>:<div className="launch-meter"><b>Shared deadline · {target(n)} credits per specialty</b><p>Fill all four tracks by Sprint 9 or everyone loses. Shared shipments earn flexible credits. If you launch, the highest score wins.</p></div>}<div className="row controls"><strong>Starting roles</strong><button className="primary" onClick={play}>Start game <ArrowRight size={17}/></button></div>
 <p>Start now for random roles, or choose below in player order before jobs appear. The game fills any gaps and draws the first player separately.</p>
 <p aria-live="polite" className="caption">{pick.length<n?team(pick.length)+' picks next · '+(n-pick.length)+' random if you start now':'All roles assigned'}. Select a chosen role again to remove it. Later picks move up.</p>
 <p><b>Two turns per sprint.</b> Place one marker per turn. After a normal move, you can add one bonus marker per sprint in another position. {reverse?'Use it by turn two if possible, or spend it on a first-turn review. A specialist may reuse a position if no other one fits.':'The bonus is optional.'}</p>
 <div className="roster">{roles.map((r,i)=><button key={r} disabled={pick.length===n&&!pick.includes(i)} aria-pressed={pick.includes(i)} onClick={()=>toggle(i)}><b>{pick.includes(i)?team(pick.indexOf(i))+' · ':''}{r}</b><span style={{color:"#80eec7",fontWeight:600}}>{roleGuide[i].pick}</span>{skills[i]?<span><strong>Normal and bonus</strong> · Fill the first open {skills[i]} on a job. If none, use its first Any. Pass if no job fits.</span>:<><span><strong>Normal</strong> · Fill the first opening on any job.</span><span><strong>Bonus</strong> · {roleGuide[i].skill} Fill the first opening.{reverse&&i===6?' After sprints 1, 3, 5 and 7 you may swap the next two role assignments for everyone.':''}</span></>}<span>Example · {reverse&&i===7?'Work elsewhere first, then finish a two-square card you started for two points.':roleGuide[i].example}</span></button>)}</div>
 <p className="caption">When several jobs qualify, choose freely. With browser storage enabled, you can resume a local game in this tab after a refresh.</p>
 {pick.length>0&&<p className="caption">{pick.map((r,i)=>team(i)+' · '+roles[r]).join(' / ')}{pick.length<n?' / Random roles for remaining players':''}</p>}
 <div className="row controls"><button className="primary" onClick={play}>{pick.length?'Play with these roles':'Play with random roles'} <ArrowRight size={17}/></button><button disabled={!pick.length} onClick={()=>set([])}>Clear choices</button></div></main>
}
// A normal move can turn the same button into a bonus or a rival's move.
// Ignore repeat clicks in one pointer gesture. Keyboard activation has detail 0.
function guardBoardClick(event:React.MouseEvent<HTMLElement>){
 if(event.detail>1 && event.target instanceof Element && event.target.closest('button')){
  event.preventDefault()
  event.stopPropagation()
 }
}
function Board({history,save,practice}:{history:Game[],save:(h:Game[],choice?:Decision)=>void,practice:boolean}){
 const s=history[history.length-1],n=s.scores.length,over=finished(s),p=actor(s),r=round(s),bonus=s.pending>=0;
 const winners=(outcome(s)??[]).map(team);
 const plan=progress(s.release,n);
 const forecast=queuedGap(s);
 const advice=practice?recommend(s):null;
 const bot=practice&&!over&&coachSeat(s)!==0;
 const action=(j:number,k:Action)=>{if(!bot)save([...history,move(s,j,k)],[k,j])};
 function locateSuggestion(){
   if(!advice||bot)return;
   const {action:a,index:i}=advice
   const select=a==='review'?'.queue > div':a==='pass'?'.live-status':a==='keep'||a==='swap'?'.roster':'.ticket'
   const box=document.querySelectorAll(select)[Math.max(i,0)]
   const button=box?.querySelectorAll<HTMLButtonElement>('button:enabled')[a==='swap'||a==='cut'?1:0]
   button?.focus({preventScroll:true})
   box?.scrollIntoView({block:'center'})
 }
 const coach=practice&&<section className="lesson-coach" aria-label="Practice coach" tabIndex={-1}>
 <strong>Reverse Deadline · Practice · You are P1</strong>
 {over?<p>Final scores include the last release. Undo to explore a different ending.</p>:<>
 {s.turn===0&&!bonus&&<p>You start as Front-End. Place a marker on Login Form. The second marker will finish it. Three computer teams take turns with you.</p>}
 {!bot&&!planning(s)&&s.turn===0&&bonus&&<p>Your first marker is down. A bonus lets you work again. Use it now or save it for your second turn.</p>}
 {!bot&&!planning(s)&&s.turn===4&&!bonus&&s.board.some(c=>c.review)&&<p>A rival requested a review. Fill the extra square to restore the job and earn a fixer point, or work elsewhere.</p>}
 {bot?<><p><b>{team(coachSeat(s))} · {advice!.label}</b><br/>{advice!.why}</p>
 <div className="row"><button className="primary" onClick={()=>save([...history,advanceLesson(s)])}>Play {team(coachSeat(s))}’s move</button>
 <button onClick={()=>save([...history,...untilPlayer(s)])}>Skip to my turn</button></div></>:
 <details key={history.length}><summary>Show a suggested move</summary><p><b>{advice!.label}.</b> {advice!.why}</p><button onClick={locateSuggestion}>Find this move</button></details>}
 </>}
 </section>;
 const stuck=blocked(s), specialty=skills[role(s,p)];
 const kind=bonus?'power':'work';
 const reviewOnly=bonus&&!s.board.some((_,j)=>slot(s,j,kind)>=0);
 const reverse=!!s.schedule, low=reverse&&!plan.ready;
 if(planning(s))return <main onClickCapture={guardBoardClick}>
 <div className="mono mint">REVERSE DEADLINE · TEAM LEAD</div>
 <h1>{team(s.planner!)} chooses the next two sprints</h1>{coach}
 <p>Choose one order for everyone. Read each row from Sprint {r+1} to Sprint {r+2}. This choice changes roles only. It does not change who goes first.</p>
 <div className="roster">{[false,true].map(flip=><button key={String(flip)} disabled={bot} onClick={()=>save([...history,planRoles(s,flip)],['plan',flip])}>
 <b>{flip?'Reverse order':'Keep order'}</b>{s.scores.map((_,i)=><span key={i}>{team(i)} · {roles[roleAt(s,i,r+Number(flip))]} → {roles[roleAt(s,i,r+Number(!flip))]}</span>)}</button>)}</div>
 <LaunchMeter release={s.release} n={n}/><ScoreHistoryPanel history={history}/>
 <p>Open work</p>{s.board.map(c=><p key={c.name}>{c.name} · {c.cost.filter((_,i)=>c.marks[i]<0).join(' / ')}</p>)}
 <button onClick={()=>save(history.slice(0,-1))}>Undo</button></main>
 const roster=over?[...s.order].sort((a,b)=> (low?-1:1)*(s.scores[b]-s.scores[a])):s.order;
 const inPlay=s.scores.map((_,i)=>role(s,i));
 return <main onClickCapture={guardBoardClick}>
 <div className="row intro"><div><div className="mono mint">{reverse?"REVERSE DEADLINE / ":""}{n} PLAYERS / RELEASE {Math.floor(r/3)+1} OF 3</div>
 <h1>{over?!winners.length?'Launch missed · everyone loses':winners.join(' + ')+(winners.length===1?' wins':' share victory'):team(p)+' · '+roles[role(s,p)]}</h1></div>
 <aside><div className="row mono"><span>SPRINT {r+1}/9</span><span>{over?'FINAL':'PASS '+(Math.floor(s.turn/n)%2+1)+'/2'}</span></div><div className="track">{roles.map((_,i)=><b key={i} className={r>=i?'filled':''}/>)}</div></aside></div>
 <p className="caption" aria-live="polite">{over?plan.ready?'The company launched. Highest score takes the win.':low?'Launch missed. The lowest score wins.':'Sprint 9 is over. The company missed its target, so personal scores cannot win.':stuck?'No '+specialty+' or Any squares are open. Pass this turn.':reviewOnly?'You can request a review or end your turn.':bonus?(required(s)?'Required extra move · ':'Optional extra move · ')+powers[role(s,p)]+(reverse&&specialty?' Reuse this position only if no other job fits.':' Use another position.'):(lastTurn(s)?'Deadline. You may cut scope if a job has two open squares and you can fill one. ':'')+workRule(role(s,p))+' '+(s.spent[p]?'Power already used.':'Power available. '+powers[role(s,p)])}</p>
 {reverse&&!over&&<p className="caption">{plan.ready?"Launch secured · highest score wins":"Launch → highest score wins · Miss → lowest score wins"}</p>}{coach}<LaunchMeter release={s.release} n={n} ended={over}/><section className="arena">
 {over&&<div className="round-summary"><strong>{plan.ready?'All four tracks covered':plan.missing+' credits short'}</strong> · {s.release.shipped} jobs shipped · {s.release.joint} shared</div>}
 <div className="mono">{over?'FINAL STANDINGS':'TURN ORDER →'}</div>
 <div className="order">{roster.map(i=><div key={i} className={'team p'+i+(!over&&p===i?' active':'')}><strong>{team(i)}{practice&&i===0?' · You':''} <b>{s.scores[i]}</b></strong><span>{roles[role(s,i)]}{!over&&s.spent[i]?' · used':''}</span></div>)}</div>
 <ScoreHistoryPanel history={history}/>
 {!over&&<div className="live-status row" role="status" tabIndex={-1} aria-live="polite"><b>{team(p)} · {roles[role(s,p)]} · {bonus?'Extra move':lastTurn(s)?'Release deadline':'Normal move'}</b>{stuck&&!bot&&<button onClick={()=>action(-1,'pass')}>Pass turn</button>}{bonus&&!bot&&!required(s)&&<button onClick={()=>action(-1,'pass')}>End turn</button>}</div>}
 {s.completed.length>0&&<section className="queue"><h2>Sprint {r+1} · awaiting scoring</h2>
 <p>Score these jobs at sprint end.{!plan.ready&&(' If they stand, '+(forecast===0?'the launch target is covered.':'the company still needs '+forecast+' more credit'+(forecast===1?'':'s')+'.'))}</p>
 {s.completed.map((d,i)=><div key={d.card.name}><b>{d.card.name}</b>
 <span>{payout(d,n).map((v,k)=>v?team(k)+' +'+v:'').filter(Boolean).join(' · ')}{d.cut?' · scope cut':d.resolver!==undefined?' · review passed':''}</span>
 {canReview(s,i)&&<button disabled={bot} onClick={()=>action(i,'review')}>Spend bonus · Request {d.card.cost[d.lastSlot]} review<span className="sr-only"> on {d.card.name}</span></button>}</div>)}
 </section>}
 {!over&&<div className={'tickets columns'+s.board.length}>{s.board.map((c,j)=>{
 const k=slot(s,j,kind),left=remaining(c);
 const impact=(cut:boolean)=>{
 if(reverse)return 'at sprint end';
 const change=deliver(s.release,{...c,marks:c.marks.map((m,z)=>z===(cut?slot(s,j,'cut'):k)?p:m)},cut);
 const delta=plan.missing-progress(change,n).missing;
 return plan.ready?'Launch ready':delta===plan.missing?'Secures launch':'Launch +'+delta;
 };
 const cost=(cut:boolean)=>{
 const pay=points({...c,marks:c.marks.map((m,z)=>z===(cut?slot(s,j,'cut'):k)?p:m)},p,cut,n,reverse);
 return pay.map((v,i)=>v?team(i)+' +'+v:'').filter(Boolean).join(' · ')
 };
 return <div className="ticket" key={c.name}>
 <small className={c.review?"fix":""}>{c.review?'CODE REVIEW · '+team(c.review.reviewer!):'FEATURE 0'+(j+1)+' / '+left+' open'}</small><h3>{c.name}</h3>
 {c.review&&<p>On hold · {payout(c.review,n).map((v,i)=>v?team(i)+' +'+v:'').filter(Boolean).join(' · ')}<br/>Fill this square to release those points at sprint end. Add 1 each for requester and fixer, plus {reviewCredits(n)} flexible {n>=6?"credit":"credits"}.</p>}
 <div className="slots">{c.cost.map((x,m)=><span key={m} className={c.marks[m]<0?(k===m?'target':''):'owned p'+c.marks[m]} role="img" aria-label={'Square '+(m+1)+' · '+x+' · '+(c.marks[m]<0?'open':team(c.marks[m]))} title={x}>{c.marks[m]<0?x:<><b>{team(c.marks[m])}</b><em>{x}</em></>}</span>)}</div>
 <button disabled={bot||k<0} onClick={()=>action(j,kind)}>{k<0?(s.pending===j?'Same position':specialty?'Needs '+specialty+' or Any':'Unavailable'):c.review?'Resolve review':left===1?(reverse?'Finish · ':'Ship · ')+cost(false)+' / '+impact(false):bonus?'Use power':'Add marker'}<span className="sr-only"> on {c.name}{k>=0?' · '+c.cost[k]+' square '+(k+1):''}</span></button>
 {slot(s,j,'cut')>=0&&<button disabled={bot} onClick={()=>action(j,'cut')}>Cut scope · {cost(true)} / {impact(true)}<span className="sr-only"> on {c.name}</span></button>}
 </div>})}</div>}
 {!over&&<div className="row legend"><span>Reserve · {roles.filter((_,i)=>!inPlay.includes(i)).join(' / ')}</span><span>Deck · {s.pile.length}</span></div>}
 </section>
 <div className="row controls"><button disabled={history.length<2} onClick={()=>save(history.slice(0,-1))}><Undo2 size={16}/>Undo</button>
 {practice?<button onClick={()=>{if(over||history.length===1||window.confirm("Restart this practice game?"))save([lessonDeal(9)])}}>Restart lesson</button>:<button onClick={()=>{if(over||history.length===1||window.confirm('Discard this match and choose players?'))save([])}}><RotateCcw size={15}/>New game</button>}
 {bonus&&!bot&&!required(s)&&<button className="primary" onClick={()=>action(-1,'pass')}>Skip bonus <Check size={16}/></button>}</div>
 <div className="record" aria-live="polite">{s.log.slice(-5).reverse().map((l,i)=><p key={i}>{l}</p>)}</div>
 {reverse&&<details><summary>Code review rules</summary>
 <p>Once per sprint, after a first-pass normal move, spend your bonus on {n===2?'a job your opponent finished, even if you helped.':'a finished job you did not help with.'} No cuts, second reviews or new requests while a fix is open. Only the review square reopens. Anyone, including the requester, can fill it using a legal move. Keep the original scoring. The requester and fixer each earn one extra point, even if they are the same team. Add {reviewCredits(n)} flexible {n>=6?"credit":"credits"}. Open reviews survive releases until the end of sprint nine, when only the original markers count toward discarded pairs.</p></details>}
 <details><summary>Rules and powers</summary>{reverse?<ReverseRules n={n}/>:<LaunchRules/>}<p>Specialists may only fill their own letters or Any, even when cutting scope. Pass if no job fits. Other roles make normal moves from left to right.</p><p>Follow the order twice each Sprint. {!reverse&&'Each player has one optional extra marker on a different position per Sprint.'} Turn order is reshuffled each sprint. Everyone moves to their next scheduled role.</p>
 <p>Each marker on a completed job earns 1 point. A unique leader with at least two gets +1{reverse?' on jobs of at least three squares':''}. The finisher gets +1 if at least two players helped and either the finisher put in at least two markers or at least three players contributed.</p>
 <p>On the second pass of Sprints 3, 6 and 9, cut scope on an eligible two-opening Feature to fill one and cancel the other. Markers only. No extra move. After 3 and 6, only the sole trailing player’s strongest positive lead carries over. Break equal margins left to right. {reverse?'After 9, the lowest score wins on a miss.':'After 9, everyone loses unless all tracks are covered.'} On a launch, highest score wins. Ties share victory.</p>
 {roles.map((v,i)=><p key={i}><b>{v}</b> · {powers[i]}</p>)}</details></main>
}
export default function Sprint(){
 const practice=new URLSearchParams(location.search).get('view')==='lesson';
 const params=new URLSearchParams(location.search);
 const [reverse,setReverse]=useState(practice||!params.has('standard'));
 const [h,setFrames]=useState<Game[]>(()=>practice?[lessonDeal(9)]:[]);
 const [canResume,setCanResume]=useState(true);
 const currentRecord=React.useRef<RecordOfPlay|null>(null);
 const stored=React.useMemo(()=>!practice&&h.length===0?readMatch(reverse):null,[reverse,practice,h]);
 const resumed=stored?.frames.at(-1);
 function store(record:RecordOfPlay|null){
   currentRecord.current=record;
   setCanResume(writeMatch(reverse,record));
 }
 function save(frames:Game[],choice?:Decision){
   const data=currentRecord.current;
   if(!practice&&data){
     if(!frames.length)store(null);
     else store({...data,moves:choice?[...data.moves,choice]:data.moves.slice(0,frames.length-1)});
   }
   setFrames(frames);
 }
 function launch(s:Game,seed:number){
   if(resumed&&!finished(resumed)&&!window.confirm('Replace your unfinished match in this mode?'))return;
   store(newRecord(s,seed));
   setFrames([s]);
 }
 // Move keyboard focus away from a reused action button before another player acts.
 const container=React.useRef<HTMLDivElement>(null);
 const last=React.useRef<Game|undefined>(undefined);
 React.useLayoutEffect(()=>{
   const prev=last.current, current=h.at(-1);
   last.current=current;
   if(current===prev)return;
   const phaseChange=!prev||!current||planning(prev)||planning(current)||finished(prev)||finished(current);
   if(!phaseChange&&!practice&&
      !container.current?.matches('[data-keyboard]'))return;
   const el=container.current?.querySelector<HTMLElement>(phaseChange?'main h1':practice?'.lesson-coach':'.live-status');
   if(!el)return;
   el.tabIndex=-1;
   if(!practice||container.current?.matches('[data-keyboard]'))el.focus({preventScroll:true});
   el.scrollIntoView({block:phaseChange?'start':'nearest'});
 },[h]);
 React.useEffect(()=>{
   if(!h.length||finished(h[h.length-1])||(!practice&&canResume))return;
   const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true};
   window.addEventListener('beforeunload',warn);
   return ()=>window.removeEventListener('beforeunload',warn);
 },[h,practice,canResume]);
 const home=reverse?'./':'?standard';

 return <div className="sprint tablegame" ref={container} onKeyDownCapture={e=>e.currentTarget.dataset.keyboard="true"} onPointerDownCapture={e=>delete e.currentTarget.dataset.keyboard}><header><a className="brand" href={home}><div><Braces/></div>DEADLINE</a><a href={home+'#playbook'} target="_blank" rel="noreferrer">How to play ↗</a>{practice?<a href="?view=play&reverse">Play with friends</a>:<a href={home}>← Overview</a>}</header>
 {stored&&resumed&&<section className="lesson-coach" aria-label="Saved match">
 <strong>{reverse?'Reverse Deadline':'Standard'} · {resumed.scores.length} players · {finished(resumed)?'Final scores':'Sprint '+(round(resumed)+1)+' of 9'}</strong>
 <p>Saved in this tab. Closing the tab may clear the game.</p>
 <div className="row"><button className="primary" onClick={()=>{currentRecord.current=stored.record;setFrames(stored.frames)}}>{finished(resumed)?'View result':'Resume match'}</button>
 <button onClick={()=>{if(window.confirm('Remove this saved game?')){store(null);setFrames([])}}}>Discard</button></div>
 </section>}
 {!practice&&h.length>0&&!canResume&&<p role="alert">The browser could not save this match. Keep this tab open and avoid refreshing.</p>}
 {h.length?<Board history={h} save={save} practice={practice}/>:<Setup reverse={reverse} setReverse={setReverse} launch={launch}/>}</div>
}
