import {roleGuide} from './roleGuide';
import {LaunchMeter,LaunchRules} from './Launch';
import {blocked,workRule,skills,outcome,progress,target,deliver} from './sprintEngine';
import React,{useState} from 'react';
import {Braces,Undo2,RotateCcw,ArrowRight,Check} from 'lucide-react';
import {begin,move,Game,Action,team,actor,round,role,roles,powers,slot,lastTurn,finished,remaining,size,points} from './sprintEngine';
import SlowDemo from './SlowDemo';
import './sprint.css';
import './table.css';

const start=begin(2,27,true);
const login=move(move(start,0,'work'),-1,'pass');
const join=move(login,2,'work');
const demo=[login,join,move(join,0,'power')];

function Setup({launch}:{launch:(s:Game)=>void}){
 const [n,count]=useState(()=>{const x=Number(new URLSearchParams(location.search).get('players'));return Number.isInteger(x)&&x>=2&&x<=8?x:4}),[pick,set]=useState<number[]>([]);
 function toggle(i:number){
   if(pick.includes(i))set(pick.filter(x=>x!==i));
   else if(pick.length<n)set([...pick,i])
 }
 function play(){
   const s=begin(n);
   s.ring=[...pick,...s.ring.filter(x=>!pick.includes(x))];
   launch(s);
 }
 return <main>
 <div className="mono mint">LOCAL PLAY / ONE SHARED SCREEN</div>
 <h1>How many players?</h1>
 <div className="counts">{[2,3,4,5,6,7,8].map(x=><button key={x} aria-pressed={x===n} onClick={()=>{count(x);set(pick.slice(0,x))}}>{x}</button>)}</div>
 <p className="caption">{n} players · {size(n)} shared Features · {n} distinct active roles · {9-n} in reserve. Each player uses every role once across nine Sprints.</p>
 <div className="launch-meter"><b>Shared deadline · {target(n)} credits per specialty</b><p>Fill all four tracks by Sprint 9 or everyone loses. Shared shipments earn flexible credits. If you launch, the highest score wins.</p></div><div className="row controls"><strong>Starting roles</strong><button className="primary" onClick={play}>Start game <ArrowRight size={17}/></button></div>
 <p>Choose in player order or leave roles blank for a random deal. Try Team Lead for quick finishes or QA to join rivals. Your role changes each sprint. The first player is drawn separately.</p>
 <div className="roster">{roles.map((r,i)=><button key={r} disabled={pick.length===n&&!pick.includes(i)} aria-pressed={pick.includes(i)} onClick={()=>toggle(i)}><b>{pick.includes(i)?team(pick.indexOf(i))+' · ':''}{r}</b><span style={{color:"#80eec7",fontWeight:600}}>{roleGuide[i].pick}</span><span>{roleGuide[i].skill}</span><span>Example · {roleGuide[i].example}</span></button>)}</div>
 <p className="caption">Use your power once per sprint after a normal move, on a different card. On every move, specialists fill their own type or Any if the card has no matching opening. Pass only if no job fits. Other roles use the first opening. Choose freely among ties.</p><button onClick={()=>set([])}>Clear choices</button></main>
}
function Board({history,save}:{history:Game[],save:(h:Game[])=>void}){
 const s=history[history.length-1],n=s.scores.length,over=finished(s),p=actor(s),r=round(s),bonus=s.pending>=0;
 const winners=(outcome(s)??[]).map(team);
 const plan=progress(s.release,n);
 const action=(j:number,k:Action)=>save([...history,move(s,j,k)]);
 const stuck=blocked(s), specialty=skills[role(s,p)];
 const kind=bonus?'power':'work';
 const roster=over?[...s.order].sort((a,b)=>s.scores[b]-s.scores[a]):s.order;
 const inPlay=s.scores.map((_,i)=>role(s,i));
 return <main>
 <div className="row intro"><div><div className="mono mint">{n} PLAYERS / RELEASE {Math.floor(r/3)+1} OF 3</div>
 <h1>{over?!winners.length?'Launch missed · everyone loses':winners.join(' + ')+(winners.length===1?' wins':' share victory'):team(p)+' · '+roles[role(s,p)]}</h1></div>
 <aside><div className="row mono"><span>SPRINT {r+1}/9</span><span>{over?'FINAL':'PASS '+(Math.floor(s.turn/n)%2+1)+'/2'}</span></div><div className="track">{roles.map((_,i)=><b key={i} className={r>=i?'filled':''}/>)}</div></aside></div>
 <p className="caption" aria-live="polite">{over?plan.ready?'The company launched. Highest score takes the win.':'Sprint 9 is over. The company missed its target, so personal scores cannot win.':stuck?'No '+specialty+' or Any squares are open. Pass this turn.':bonus?'Optional extra move · '+powers[role(s,p)]+' Use another position or end your turn.':(lastTurn(s)?'Deadline. You may cut scope instead of taking your turn. ':'')+workRule(role(s,p))+' '+(s.spent[p]?'Power already used.':'Power available. '+powers[role(s,p)])}</p>
 <LaunchMeter release={s.release} n={n} ended={over}/><section className="arena">
 <div className="mono">{over?'FINAL STANDINGS':'TURN ORDER →'}</div>
 <div className="order">{roster.map(i=><div key={i} className={'team p'+i+(!over&&p===i?' active':'')}><strong>{team(i)} <b>{s.scores[i]}</b></strong><span>{roles[role(s,i)]}{!over&&s.spent[i]?' · used':''}</span></div>)}</div>
 {!over&&<div className="live-status row" aria-live="polite"><b>{team(p)} · {roles[role(s,p)]} · {bonus?'Extra move':lastTurn(s)?'Release deadline':'Normal move'}</b>{stuck&&<button onClick={()=>action(-1,'pass')}>Pass turn</button>}{bonus&&<button onClick={()=>action(-1,'pass')}>End turn</button>}</div>}
 {!over&&<div className={'tickets columns'+s.board.length}>{s.board.map((c,j)=>{
 const k=slot(s,j,kind),left=remaining(c);
 const impact=(cut:boolean)=>{
 const change=deliver(s.release,{...c,marks:c.marks.map((m,z)=>z===(cut?slot(s,j,'cut'):k)?p:m)},cut);
 const delta=plan.missing-progress(change,n).missing;
 return plan.ready?'Launch ready':delta===plan.missing?'Secures launch':'Launch +'+delta;
 };
 const cost=(cut:boolean)=>{
 const pay=points({...c,marks:c.marks.map((m,z)=>z===(cut?slot(s,j,'cut'):k)?p:m)},p,cut,n);
 return pay.map((v,i)=>v?team(i)+' +'+v:'').filter(Boolean).join(' · ')
 };
 return <div className="ticket" key={c.name}>
 <small>FEATURE 0{j+1} / {left} open</small><h3>{c.name}</h3>
 <div className="slots">{c.cost.map((x,m)=><span key={m} className={c.marks[m]<0?(k===m?'target':''):'owned p'+c.marks[m]} title={x}>{c.marks[m]<0?x:team(c.marks[m])}</span>)}</div>
 <button disabled={k<0} onClick={()=>action(j,kind)}>{k<0?(s.pending===j?'Already used':specialty?'Needs '+specialty+' or Any':'Unavailable'):left===1?'Ship · '+cost(false)+' / '+impact(false):bonus?'Use power':'Add marker'}</button>
 {slot(s,j,'cut')>=0&&<button onClick={()=>action(j,'cut')}>Cut scope · {cost(true)} / {impact(true)}</button>}
 </div>})}</div>}
 {!over&&<div className="row legend"><span>Reserve · {roles.filter((_,i)=>!inPlay.includes(i)).join(' / ')}</span><span>Deck · {s.pile.length}</span></div>}
 </section>
 <div className="row controls"><button disabled={history.length<2} onClick={()=>save(history.slice(0,-1))}><Undo2 size={16}/>Undo</button>
 <button onClick={()=>{if(over||history.length===1||window.confirm('Leave this game and choose players?'))save([])}}><RotateCcw size={15}/>New game</button>
 {bonus&&<button className="primary" onClick={()=>action(-1,'pass')}>Skip bonus <Check size={16}/></button>}</div>
 <div className="record" aria-live="polite">{s.log.slice(-5).reverse().map((l,i)=><p key={i}>{l}</p>)}</div>
 <details><summary>Rules and powers</summary><LaunchRules/><p>Specialists may only fill their own letters or Any, even when cutting scope. Pass if no job fits. Other roles make normal moves from left to right.</p><p>Follow the order twice each Sprint. Each player has one optional extra marker on a different position per Sprint. The order is reshuffled and all players rotate to the next role each Sprint.</p>
 <p>Each shipped marker earns 1. A unique leader with at least two gets +1. The finisher gets +1 if at least two players helped and either the finisher put in at least two markers or at least three players contributed.</p>
 <p>On the second pass of Sprints 3, 6 and 9, cut scope on an eligible two-opening Feature to fill one and cancel the other. Markers only. No extra move. After 3 and 6, only the sole trailing player’s strongest positive lead carries over. Break equal margins left to right. After 9, everyone loses unless all tracks are covered. On a launch, highest score wins. Ties share victory.</p>
 {roles.map((v,i)=><p key={i}><b>{v}</b> · {powers[i]}</p>)}</details></main>
}
export default function Sprint(){
 const [h,save]=useState<Game[]>([]);
 const params=new URLSearchParams(location.search);
 const view=params.get('view');
 if(params.has('qa')||params.has('step')||view==='tour')return <SlowDemo frames={demo}/>;
 return <div className="sprint tablegame"><header><a className="brand" href="./"><div><Braces/></div>DEADLINE</a><a href="./#playbook" target="_blank" rel="noreferrer">How to play ↗</a><a href="./">← Overview</a></header>
 {h.length?<Board history={h} save={save}/>:<Setup launch={s=>save([s])}/>}</div>
}
