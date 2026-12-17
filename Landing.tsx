import {LaunchRules,LaunchExample} from './Launch';
import {roleGuide} from './roleGuide';
import {Handbook,Examples,Reference} from './Handbook';
import {target} from './sprintEngine';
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
 ['Finish alone','Login Form',[0,0],false,'Player 1 earns two points for work and one for the lead. There is no shared finish bonus.'],
 ['Finish together','User Portal',[0,0,1,1],false,'Both contributed twice. Player 2 filled the last slot, so earns one extra. The lead is tied.'],
 ['Earn both bonuses','User Portal',[0,1,0,0],false,'Player 1 has three markers, the lead and the shared finish bonus. Player 2 gets one for contributing.'],
 ['Three contributors','User Portal',[0,0,1,2],false,'Player 1 earns two for work and one for leading. Player 3 finishes a three-team job, so a single marker earns two.'],
 ['Cut scope','User Portal',[0,0,1,-1],true,'Player 2 fills the third slot and cancels the last one. Only markers score. This helps Player 1 more.']
] as const;
function Score(){
 const [i,set]=useState(0);
 const [,name,marks,cut,why]=examples[i],card=find(name);
 const pay=points({...card,marks:[...marks]},marks[cut?marks.length-2:marks.length-1],cut);
 return <div className="ld-ex"><div className="ld-options">{examples.map(([title],j)=><button key={title} aria-pressed={i===j} onClick={()=>set(j)}>{title}</button>)}</div>
 <div className="ld-result" aria-live="polite"><small>FINISHED FEATURE</small><h3>{name}</h3><div className="ld-slots">{marks.map((m,j)=><b key={j} className={'owner'+m}>{m<0?'×':'P'+(m+1)}</b>)}</div>
 <div className="ld-points">{pay.map((v,k)=><strong key={k}>Player {k+1} &nbsp; +{v}</strong>)}</div><p>{why}</p></div></div>
}
function Directory(){
 const [q,set]=useState(''),[size,filter]=useState(''),[all,expand]=useState(false);
 const results=deck.filter(c=>(!size||c.cost.length===Number(size))&&c.name.toLowerCase().includes(q.trim().toLowerCase()));
 return <><div className="ld-filter"><label><Search size={18}/><input type="search" aria-label="Find a Feature" value={q} placeholder="Find a Feature" onChange={e=>{set(e.target.value);expand(false)}}/></label>
 <select aria-label="Number of slots" value={size} onChange={e=>{filter(e.target.value);expand(false)}}><option value="">All sizes</option>{[2,3,4,5,6,7].map(n=><option key={n} value={n}>{n} slots</option>)}</select>
 <span aria-live="polite">{results.length} of 70</span></div>
 <div className="ld-deck">{(all||q||size?results:[sample[0],find('User Portal'),find('Cloud Migration'),find('Full Stack App')]).map(c=><Card key={c.name} card={c}/>)}</div>
 {!results.length&&<p>No matching cards. Clear the search or try a different size.</p>}
 {!q&&!size&&<button className="ld-link" onClick={()=>{if(all)document.getElementById('cards')?.scrollIntoView();expand(!all)}}>{all?'Show four examples':'Browse all 70 Features'} <ChevronDown size={17}/></button>}</>
}
export default function Landing(){
 return <div className="landing">
 <header><div className="ld-wrap ld-nav"><a className="ld-logo" href="#top"><Braces/> DEADLINE</a><nav>{[['playbook','How to play'],['roles','Roles'],['score','Scoring'],['release','Deadlines'],['launch','Launch'],['cards','Cards']].map(([id,t])=><a key={id} href={'#'+id}>{t}</a>)}</nav><a className="ld-btn" href="?view=play"><Play size={14}/> Play locally</a></div></header>
 <main id="top" className="ld-wrap">
 <div className="ld-hero"><div><div className="ld-tag">CARD GAME / 2–8 PLAYERS</div>
 <h1>DEADLINE<span>.</span></h1>
 <p>Each player leads a Scrum team at the same software company. Over nine rounds, called sprints, the teams work together to launch one product and compete for the highest score.</p>
 <p>Shared job cards form the board. On each turn, place a marker on a job. Your rotating role gives you one extra move per sprint. Finished jobs earn points for the people who helped and bring the company closer to launch.</p>
 <p><strong>If the company launches, the highest score wins. If it misses the deadline, everyone loses.</strong></p>
 <div className="ld-actions"><a className="ld-btn" href="#playbook">How to play <ArrowRight size={17}/></a><a className="ld-link" href="?view=practice">Practice with 3 computer players →</a></div></div>
 <div className="ld-showcase"><div className="ld-fan">{sample.map(c=><Card key={c.name} card={c}/>)}</div><div className="ld-label">EXAMPLE &nbsp; / &nbsp; SAMPLE JOB CARDS</div></div></div>
 <div className="ld-stats">{[[Users,'2–8 players','One team each'],[Layers,'70 Features','Shared job cards'],[Clock3,'9 Sprints','Two turns each per round'],[Flag,'3 releases','After rounds 3, 6 and 9']].map(([I,t,d]:any)=><div key={t}><I/><div><strong>{t}</strong><small>{d}</small></div></div>)}</div>
 <Handbook/>
 <section id="roles"><Heading n="04 / ROLES" title="Which role fits your first move?">Your team stays the same. Your role changes every sprint. Try Team Lead if you like finishing jobs, or QA if you want to join a rival. Your starting role lasts just one sprint. You’ll get to play all nine.</Heading>
 <div className="ld-note"><b>One extra marker per sprint.</b> Use it right after either normal move, on a different card position. A new card in the same spot is off limits. Save the power for your second turn or use it now. It expires at the end of the sprint.</div>
 <div className="ld-rolegrid">{roles.map((r,i)=>{const I=icons[i],g=roleGuide[i];return <div className={'tech'+i} key={r}><I/><h3>{r}{i<4?' · '+types[i]:i===4?' · Quality Assurance':''}</h3><p className="role-choice">{g.pick}</p><p><b>Power.</b> {g.skill}</p><p className="role-demo"><b>Example.</b> {g.example}</p></div>})}</div>
 <div className="ld-grid"><div><h3>What if my letters are missing?</h3><p>On every move, specialists fill the first open square matching their role, or the first Any square if no match is open on that card. Back-End cannot work on an FE-only job. If no card fits, pass.</p></div>
 <div><h3>What if two jobs qualify?</h3><p>The five other roles compare only the remaining card positions. Choose freely among ties. Fill the first empty square from the left. If nothing qualifies, keep your normal move and end your turn.</p></div></div>
 <a className="ld-link" href="?qa">Follow a QA turn step by step <ArrowRight size={17}/></a></section>
 <section id="score"><Heading n="05 / SCORING" title="Who gets credit?">Finish a job to earn one point for each marker you put on it. Then check two bonuses. A single player can earn both bonuses.</Heading>
 <div className="ld-grid"><div><h3>Lead the job · +1</h3><p>Place at least two markers and more than anyone else. A tie for the lead pays no lead bonus.</p></div><div><h3>Finish together · +1</h3><p>Place the last marker on a shared job. You need at least two markers of your own, or three different teams on the job. You can earn both bonuses.</p></div></div>
 <Examples/><Score/></section>
 <section id="release"><Heading n="06 / DEADLINES" title="Nine rounds. Three deadlines.">Each Sprint is a round. Every player gets 18 turns. The game never ends early because of a score.</Heading>
 <p>After everyone has taken two turns, move each role pawn one step clockwise. Refresh all powers and shuffle the player tokens for the next sprint. During ordinary sprints, leave unfinished jobs and markers in place. At a release, resolve the steps below before starting the next sprint.</p>
 <div className="ld-timeline">{[1,2,3,4,5,6,7,8,9].map(n=><div key={n}><b>{n}</b><small>{n%3===0?'Release '+n/3:'Sprint'}</small></div>)}</div>
 <p className="ld-note"><b>Cut scope.</b> On your second turn of Sprint 3, 6 or 9, you may replace your entire turn with a smaller shipment. Pick a Feature with two openings. Fill a square your role allows and cancel the other. Return all markers. Score one point per marker, with no bonuses. Count only filled specialties and any filled Any squares. No teamwork credit. Replace the card and skip your role move. You can do this even if you used your power earlier.</p>
 <div className="ld-grid"><div><h3>After Sprints 3 and 6</h3><p>Keep personal scores and all launch credits. The sole last-place player keeps the unfinished card with their largest positive marker lead over the next contributor, with all markers intact. Break equal margins left to right. Carry nothing if last place is tied or that player leads no card. Return the markers on all other jobs, discard those cards for zero and refill.</p></div><div><h3>After Sprint 9</h3><p>Discard unfinished work for zero. Check the company launch first. If even one space is still uncovered, everyone loses. Otherwise the highest personal score wins. Tied leaders share victory.</p></div></div></section>
 <section id="launch"><Heading n="07 / END OF GAME" title="One launch for everyone">Each finished job helps the product. Personal scores decide who wins only if all four tracks are covered. Use your player count to find the target per specialty.</Heading>
 <LaunchRules/><div className="ld-timeline launch-targets">{[2,3,4,5,6,7,8].map(n=><div key={n}><small>{n} players</small><b>{target(n)}</b><small>per track</small></div>)}</div>
 <p className="bk-aside"><b>Final check for four players.</b> Each target is {target(4)}. With FE {target(4)+1}, BE {target(4)-1}, DB {target(4)} and DO {target(4)-2}, the gaps are 0, 1, 0 and 2. The extra FE cannot transfer. Three flexible credits cover the three gaps. With only two flexible credits, everyone loses.</p><LaunchExample/><div className="ld-grid"><div><h3>When to share</h3><p>Check the company tracker before chasing points. Joining a rival can cover a missing specialty with a flexible credit. If a rival could finish alone next turn, joining now can also deny them the lead bonus on a two-square job.</p></div><div><h3>When to compete</h3><p>Once all targets are covered, focus on personal points. Before finishing a job, count what each team earns. Sometimes the leader gets more than you do.</p></div></div></section>
 <Reference/>
 <section id="cards"><Heading n="CARD LIBRARY" title="Explore the 70 Features">The letters show which specialists can help. Specialists need their own letters or Any. Other roles work left to right. Short cards ship quickly. Long cards give more teams time to compete for the lead. Points depend on contributions.</Heading>
 <div className="ld-key">{types.map((t,i)=><span className={'tech'+i} key={t}>{t}{i<4?' · '+labels[i]:' specialty'}</span>)}</div><Directory/></section>
 <div className="ld-actions"><a className="ld-btn" href="?view=practice">Try a practice game <ArrowRight size={17}/></a><a className="ld-link" href="?view=play">Play with friends →</a></div>
 </main></div>
}
