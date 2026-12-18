import {LaunchRules,LaunchExample} from './Launch';
import {roleGuide} from './roleGuide';
import {Handbook,Examples,Reference} from './Handbook';

import {TableScene} from './TableScene';
const reverse=!new URLSearchParams(location.search).has('standard');

const play=reverse?'?view=play&reverse':'?view=play&standard';
import React,{useState} from 'react';
import {ArrowRight,Braces,Layers,Server,Database,Settings,ClipboardCheck,ListPlus,UserCheck,GraduationCap,Compass,Users,Clock3,Play,Search,ChevronDown,Check,Flag} from 'lucide-react';
import {deck,roles,points} from './sprintEngine';
import './landing.css';
import './table.css';

const types=['FE','BE','DB','DO','Any'];
const labels=['Front-End','Back-End','Database','DevOps','Any'];
const icons=[Layers,Server,Database,Settings,ClipboardCheck,ListPlus,UserCheck,GraduationCap,Compass];
const find=(name:string)=>deck.find(c=>c.name===name)!;
const sample=['Login Form','REST Endpoint','Table Schema'].map(find);
function Slots({cost,marks=[]}:{cost:string[],marks?:number[]}){
 return <div className="ld-slots">{cost.map((t,i)=>marks[i]>=0?<b key={i} className={'owner'+marks[i]}>P{marks[i]+1}</b>:<b key={i} className={'tech'+types.indexOf(t)} title={labels[types.indexOf(t)]}>{t}</b>)}</div>;
}
function Card({card}:{card:typeof deck[number]}){
 const id=types.indexOf(card.cost[0]),Icon=icons[id]||Layers;
 return <div className={'ld-card tech'+id}>
 <div className="ld-line"><span>FEATURE</span><span>#{String(deck.indexOf(card)+1).padStart(2,'0')}</span></div>
 <div className="ld-art"><Icon strokeWidth={1.5}/></div>
 <h3>{card.name}</h3><Slots cost={card.cost}/><small>{card.cost.length} work slots</small>
 </div>
}
function Heading({n,title,children}:{n:string,title:string,children:React.ReactNode}){
 return <div className="ld-heading"><div className="ld-tag">{n}</div><h2>{title}</h2><p>{children}</p></div>
}
const examples=[
 ['Share the work','Login Form',[0,1],false,'Each player filled one slot. No one leads, and the finisher only placed one marker.'],
 ['Finish alone','Login Form',[0,0],false,reverse?'Two markers earn two points. A two-square job has no lead bonus.':'Two markers plus one point for the lead.'],
 ['Finish together','User Portal',[0,0,1,1],false,'Both contributed twice. Player 2 filled the last slot, so earns one extra. The lead is tied.'],
 ['Earn both bonuses','User Portal',[0,1,0,0],false,'Player 1 has three markers, the lead and the shared finish bonus. Player 2 gets one for contributing.'],
 ['Three contributors','User Portal',[0,0,1,2],false,'Player 1 earns two for work and one for leading. Player 3 finishes a three-team job, so a single marker earns two.'],
 ['Cut scope','User Portal',[0,0,1,-1],true,'Player 2 fills the third slot and cancels the last one. Only markers score. This helps Player 1 more.']
] as const;
function Score(){
 const [i,set]=useState(0);
 const [,name,marks,cut,why]=examples[i],card=find(name);
 const pay=points({...card,marks:[...marks]},marks[cut?marks.length-2:marks.length-1],cut,undefined,reverse);
 return <div className="ld-ex"><div className="ld-options">{examples.map(([title],j)=><button key={title} aria-pressed={i===j} onClick={()=>set(j)}>{title}</button>)}</div>
 <div className="ld-result" aria-live="polite"><small>FINISHED FEATURE</small><h3>{name}</h3><div className="ld-slots">{marks.map((m,j)=><b key={j} className={'owner'+m}>{m<0?'×':'P'+(m+1)}</b>)}</div>
 <div className="ld-points">{pay.map((v,k)=><strong key={k}>Player {k+1} &nbsp; +{v}</strong>)}</div><p>{why}</p></div></div>
}
function Directory(){
 const [q,set]=useState(''),[size,filter]=useState(''),[all,expand]=useState(false);
 const filtered=!!(q.trim()||size);
 const results=deck.filter(c=>(!size||c.cost.length===Number(size))&&c.name.toLowerCase().includes(q.trim().toLowerCase()));
 const cards=all||filtered?results:[sample[0],find('User Portal'),find('Cloud Migration'),find('Full Stack App')];
 return <><div className="ld-filter"><label><Search size={18}/><input id="find-job" type="search" aria-label="Find a Feature" value={q} placeholder="Find a Feature" onChange={e=>{set(e.target.value);expand(false)}}/></label>
 <select aria-label="Number of slots" value={size} onChange={e=>{filter(e.target.value);expand(false)}}><option value="">All sizes</option>{[2,3,4,5,6,7].map(n=><option key={n} value={n}>{n} slots</option>)}</select>
 <span aria-live="polite">Showing {cards.length} of {deck.length}</span>
 {filtered&&<button className="ld-link" onClick={()=>{set('');filter('');expand(false);document.getElementById('find-job')?.focus()}}>Clear filters</button>}</div>
 <div className="ld-deck">{cards.map(c=><Card key={c.name} card={c}/>)}</div>
 {!results.length&&<p>No matching cards. Clear the search or try a different size.</p>}
 {!filtered&&<button className="ld-link" onClick={()=>{if(all)document.getElementById('cards')?.scrollIntoView();expand(!all)}}>{all?'Show four examples':'Browse all 70 Features'} <ChevronDown size={17}/></button>}</>
}
export default function Landing(){
 React.useEffect(()=>{
  function openSection(){
   const target=document.getElementById(location.hash.slice(1));
   if(!target)return;
   if(target.id==='cards')document.querySelector<HTMLDetailsElement>('#library')!.open=true;
   target.scrollIntoView({block:'start'});
  }
  const frame=requestAnimationFrame(openSection);
  window.addEventListener('hashchange',openSection);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',openSection)};
 },[]);
 return <div className="landing">
 <a href="#playbook" className="skip-rules">Skip to rules</a>
 <header><div className="ld-wrap ld-nav"><a className="ld-logo" href="#top"><Braces/> DEADLINE</a><nav>{[['playbook','How to play'],['roles','Roles'],['score','Scoring'],['release','Deadlines'],['launch','Launch'],['cards','Library']].map(([id,t])=><a key={id} href={'#'+id} onClick={()=>{if(id==='cards')(document.getElementById('library') as HTMLDetailsElement).open=true}}>{t}</a>)}</nav><a className="ld-btn" href={play}><Play size={14}/> Play locally</a></div></header>
 <main id="top" className="ld-wrap">
 <div className="ld-hero"><div><div className="ld-tag">{reverse?'Reverse deadline':'Standard'} / 2–8 players</div>
 <h1>DEADLINE<span>.</span></h1>
 <p>In this card game, each player leads a Scrum team at one software company. You have nine rounds, called sprints, to launch a product together.</p>
 <p>The cards are shared jobs. Take turns placing markers to show who did the work. Each sprint gives you a different role. {reverse?'Use your bonus to do extra work or ask for a code review.':'Your role gives you one bonus move.'}</p>
 <p>Finished jobs earn points for the teams that helped and credits toward the company’s launch.</p>
 <p><strong>If you launch, the highest score wins. {reverse?'If you miss the deadline, the lowest score wins.':'If you miss the deadline, everyone loses.'}</strong></p>
 <div className="ld-actions"><a className="ld-btn" href="#playbook">How to play <ArrowRight size={17}/></a><a className="ld-link" href={reverse?'?view=lesson':'?view=practice'}>Guided practice</a><a className="ld-link" href={reverse?'?standard':'./'}>Switch to {reverse?'Standard':'Reverse Deadline'}</a></div></div>
 <TableScene/></div>
 <div className="ld-stats">{[[Users,'2–8 players','One team each'],[Layers,'70 Features','Shared job cards'],[Clock3,'9 Sprints','Two turns each per round'],[Flag,'3 releases','After rounds 3, 6 and 9']].map(([I,t,d]:any)=><div key={t}><I/><div><strong>{t}</strong><small>{d}</small></div></div>)}</div>
 <Handbook reverse={reverse}/>
 <section id="roles"><Heading n="04 / ROLES" title="Your role changes each sprint">Choose a starting role or take a random one. You’ll play all nine. The first four roles are specialists. The other five can work on any job.</Heading>
 <div className="ld-note"><b>One bonus marker per sprint.</b> Place it right after a normal move in another card position. {reverse?'On turn one, use it, request a review or wait. After your second normal move, use it if you still can. A specialist may reuse the same position, even a replacement card, only if no other job fits.':'You may skip it. A replacement in the same position is off limits.'}</div>
 <div className="ld-rolegrid">{roles.map((r,i)=>{const I=icons[i],g=roleGuide[i];return <div className={'tech'+i} key={r}><I/><h3>{r}{i<4?' · '+types[i]:i===4?' · Quality Assurance':''}</h3><p className="role-choice">{g.pick}</p><p><b>Power.</b> {g.skill}{reverse&&i===6?' After sprints 1, 3, 5 and 7, keep or swap the next two R tokens for everyone.':''}</p><p className="role-demo"><b>Example.</b> {reverse&&i===7?'After working elsewhere, finish a two-square job you started. You earn two points.':g.example}</p></div>})}</div>
 <div className="ld-grid"><div><h3>What if my letters are missing?</h3><p>On every move, specialists fill the first open square matching their role, or the first Any square if no match is open on that card. Back-End cannot work on an FE-only job. If no card fits, pass.</p></div>
 <div><h3>What if two jobs qualify?</h3><p>The five other roles compare only the remaining card positions. Choose freely among ties. Fill the first empty square from the left. {reverse?'For powers, a review counts as a separate job with one open square and no markers.':'Use a different position from your normal move.'}</p></div></div>
 </section>
 <section id="score"><Heading n="05 / SCORING" title="Who gets credit?">Every team on a completed job earns one point per marker. Then check two bonuses. A single player can earn both bonuses.</Heading>
 <div className="ld-grid"><div><h3>Lead the job · +1</h3><p>{reverse?'On jobs with at least three squares, place':'Place'} at least two markers and more than anyone else. A tie for the lead pays no lead bonus.</p></div><div><h3>Finish together · +1</h3><p>Place the last marker on a shared job. You need at least two markers of your own, or three different teams on the job. You can earn both bonuses.</p></div></div>
 {reverse&&<div className="review-flow"><h3>Code review · once per sprint for the whole table</h3>
 <ol><li><b>Request.</b> After your first normal move, spend your bonus to challenge a finished job you didn’t work on. In a duel, you may challenge any job your opponent finished, even if you helped. Use only jobs set aside this sprint. No scope cuts or repeat reviews.</li>
 <li><b>Fix.</b> Keep the markers. Place your ? beside the job. Its last square now counts as a separate job. Any team can repeat it with a legal move. Record the fixer. Return the extra marker and request piece.</li>
 <li><b>Score.</b> At sprint end, score the original job. Add one point each to requester and fixer, plus two flexible credits for 2–5 players or one for 6–8. If you do both, earn both points.</li></ol>
 <p>An open review earns nothing yet. It stays through releases and blocks new requests until resolved. After sprint 9, discard any unresolved job. Its original markers count toward discarded pairs.</p></div>}
 <Examples reverse={reverse}/><Score/></section>
 <section id="release"><Heading n="06 / DEADLINES" title="After each sprint">{reverse?'Score finished jobs without open reviews. Return their markers and discard those cards. ':''}Before the next sprint, reset powers and deal fresh turn tokens. {reverse?'Follow the role schedule. If Team Lead is in reserve, keep the planned order.':'Move each pawn one role clockwise.'} Keep unfinished jobs until a release.</Heading>

 <div className="ld-timeline">{[1,2,3,4,5,6,7,8,9].map(n=><div key={n}><b>{n}</b><small>{n%3===0?'Release '+n/3:'Sprint'}</small></div>)}</div>
 <p className="ld-note"><b>Cut scope.</b> On your second turn of Sprint 3, 6 or 9, you may replace your entire turn with a smaller shipment. Pick a Feature with two openings. Fill a legal square and cancel the other. Score one point per marker, with no bonuses. Count only filled specialties and any filled Any squares. No teamwork credit. Replace the card and skip your bonus. You can do this even if you used your power earlier.</p>
 <div className="ld-grid"><div><h3>After sprints 3 and 6</h3><p>The player alone in last place keeps one unfinished job where they have more markers than anyone else. Keep the largest lead, breaking ties from left to right. If nobody qualifies, keep none. Discard the rest and refill the board.{reverse?' Open reviews stay separate and do not use this carryover.':''}</p></div>
 <div><h3>After sprint 9</h3><p>Discard all unfinished jobs. {reverse?'Count the final flexible credits before checking launch.':''} Tied winners share victory.</p></div></div>
 <p>At every release, keep scores and credits. Discarded jobs give no personal points. {reverse?'Pool the markers on discarded unfinished jobs. Every pair earns one flexible company credit. Ignore any leftover marker.':''} Return discarded markers to their owners.</p></section>
 <section id="launch"><Heading n="07 / END OF GAME" title="Did the product launch?">Each of the four types of work has its own target. Check the setup table for your group.</Heading>
 <LaunchRules reverse={reverse}/>
 {reverse&&<div className="bk-aside"><b>Example · four players</b><p>Each track needs 21. Front-End has 18, Database has 19 and the others are full. You need 3 + 2 = 5 flexible credits. With only 4, the lowest score wins.</p></div>}<LaunchExample reverse={reverse}/></section>





 {reverse&&<div className="ld-actions"><a className="ld-btn" href="./Deadline-play-kit.pdf" download>Print the game · A4 PDF</a><a className="ld-link" href="./Deadline-rules.pdf" download>Full rules · 9 pages</a><a className="ld-link" href="./Deadline-table-guide.pdf" download>Table guide · 2 pages</a></div>}
 <Reference reverse={reverse}/>
 <section id="cards"><details id="library" open={location.hash==="#cards"}><summary className="ld-link" style={{cursor:'pointer'}}>Job card library · {deck.length} cards <ChevronDown size={16} aria-hidden="true"/></summary>
 <div className="ld-key">{types.map((t,i)=><span className={'tech'+i} key={t}>{t}{i<4?' · '+labels[i]:' specialty'}</span>)}</div><Directory/></details></section>
 <div className="ld-actions"><a className="ld-btn" href={play}>Play with friends →</a><a className="ld-link" href={reverse?'?view=lesson':'?view=practice'}>{reverse?'Practice with three computer teams':'Practice in Standard mode'}</a></div>
 </main></div>
}
