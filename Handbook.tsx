import React from 'react';
import {Printer} from 'lucide-react';
import {size,target,reverseTarget,reserve} from './sprintEngine';
import './handbook.css';

const contents=[['table','What’s on the table'],['setup','Setup'],['turn','Your turn'],['roles','Roles & powers'],['score','Scoring'],['release','Deadlines'],['launch','End of game'],['quick','Quick reference']];
const counts=[2,3,4,5,6,7,8];
function Print(){return <button className="ld-btn paper-button" onClick={()=>window.print()}><Printer size={17}/>Print rulebook</button>}
function Strip({slots}:{slots:string}){
 return <div className="bk-strip">{slots.split(' ').map((t,i)=><span key={i} className={t==='A'?'bk-a':t==='B'?'bk-b':t==='C'?'bk-c':''}>{t}</span>)}</div>
}
function SetupTable({reverse}:{reverse:boolean}){
 return <table className="bk-matrix" aria-label="Game setup by player count"><thead>
  <tr><th scope="col">Players</th>{counts.map(n=><th scope="col" key={n}>{n}</th>)}</tr></thead><tbody>
  <tr><th scope="row">Jobs face up</th>{counts.map(n=><td key={n}>{size(n)}</td>)}</tr>
  <tr><th scope="row">Target per track</th>{counts.map(n=><td key={n}>{reverse?reverseTarget(n):target(n)}</td>)}</tr>
 {reverse&&<tr><th scope="row">Starting flexible credits</th>{counts.map(n=><td key={n}>{reserve(n)}</td>)}</tr>}
 </tbody></table>
}
function Chapter({n}:{n:number}){return <div className="ld-tag">DEADLINE &nbsp; / &nbsp; {String(n).padStart(2,'0')} &nbsp; / &nbsp; {contents[n-1][1]}</div>}
export function Handbook({reverse}:{reverse:boolean}){
 return <>
 <section id="playbook" tabIndex={-1} className="book-page">
 <div className="bk-top"><div className="ld-tag">{reverse?"REVERSE DEADLINE":"STANDARD"} &nbsp; / &nbsp; 2–8 PLAYERS</div><Print/></div>
 <h2>How to play</h2>
 <p className="bk-lede">You control one team. Everyone works on the same product. After nine sprints, the highest score wins on launch. {reverse?'If the company falls short, the lowest score wins.':'If the company falls short, everyone loses.'}</p>
 <nav className="bk-index" aria-label="Rulebook contents">{contents.map(([id,name],i)=><a href={'#'+id} key={id}><b>0{i+1}</b> {name}</a>)}</nav>
 <div className="bk-flow">
 <h3>How a game unfolds</h3>
 <ol className="bk-list">
 <li><b>Take 24 markers.</b> These reusable pieces in your color show your work. They come with the game. In the browser, use the button beneath a job to place one.</li>
 <li><b>Choose roles, then reveal jobs.</b> Each player gets a different role. Deal four jobs for 2–4 players or five for 5–8. Everyone shares them.</li>
 <li><b>Place one marker.</b> Start an empty card, continue your work or join a rival. Specialists fill their first matching square, or Any if that card has no match. Everyone else fills the first opening. Pass only when no job fits.</li>
 <li><b>Check the card.</b> Empty squares left? Leave the markers in place. Full? {reverse?'Set it aside with its markers and deal a replacement. Score it at sprint end unless a review is open.':'Score the job, return the markers and deal a replacement.'}</li>
 <li><b>Check your power.</b> One bonus per sprint lets you place an extra marker. {reverse?'On turn one, use it, request a review instead or wait. On turn two, use it if legal.':'You can skip it. Score any finish immediately.'}</li>
 <li><b>Finish two passes in the same order.</b> {reverse?'Score jobs without open reviews and return their markers. ':''}Change roles, reset powers and shuffle the order for the next sprint.</li>
 <li><b>Release after sprints 3, 6 and 9.</b> Clear unfinished jobs as explained in chapter 6. After sprint 9, check launch before comparing scores.</li>
 </ol>
 </div>
 </section><section className="book-page" id="table"><Chapter n={1}/><h3>Where your markers go</h3><p>You are A. Your rival is B. Both start with 24 markers. Here’s what happens when you work on the same two-square job.</p> <div className="bk-cycle"><div><strong>24 in your supply</strong><Strip slots="FE FE"/><span>Two empty spaces</span></div><b>→</b><div><strong>23 in your supply</strong><Strip slots="A FE"/><span>You place one. No points yet.</span></div><b>→</b><div><strong>Back to 24</strong><Strip slots="A B"/><span>B finishes. {reverse?'At sprint end, score one each and take the markers back.':'Score one each and take back both markers.'}</span></div></div>
 <p><b>Why join?</b> B can finish now for one point each and earn the company a flexible credit. If B works elsewhere, A could finish alone for {reverse?'two':'three'} points on a later turn.</p>

<h3>What’s on the table?</h3>
 <p>The cards in the middle form your board. They belong to everyone. Each card is a job you can start, help with or finish. Each player has their own supply of markers and one special ability.</p>
 <figure className="bk-board">
 <figcaption>Two players · Partway through a round</figcaption>
 <div className="bk-seat"><strong>A · Your team</strong><Strip slots="A A A"/><span>Role · Front-End</span></div>
 <div className="bk-center"><div className="bk-stack">Draw pile</div>
 <div className="bk-jobs">{[['Login Form','A FE'],['REST Endpoint','BE BE'],['Table Schema','B DB'],['Unit Tests','Any Any']].map(([name,slots])=><div key={name}><strong>{name}</strong><Strip slots={slots}/></div>)}</div>
 <div className="bk-stack">Discards</div></div>
 <div className="bk-seat"><strong>B · Rival team</strong><Strip slots="B B B"/><span>Role · QA</span></div>
 <div className="bk-ledger"><span>Personal points &nbsp; A 0 · B 0</span><span>Company credits &nbsp; FE 0 · BE 0 · DB 0 · DO 0 · Flexible 0</span></div>
 </figure>
 <p><b>Read the diagram.</b> Circles are A’s markers. Diamonds are B’s. The dashed squares are spaces left to fill. Only a few spare markers are shown. No job is full yet.</p>
 </section>
 <section id="setup" className="book-page"><Chapter n={2}/><h2>Set up the game</h2>
 <p>Use the column for your table size to decide how many jobs are available. The target is how many credits the company needs in <b>each</b> of four types of work.</p>
 <SetupTable reverse={reverse}/>
 <ol className="bk-list">
 <li><b>Choose a color.</b> Take 24 markers and a role pawn.{reverse?' Take the matching ? piece for review requests.':''}</li>
 <li><b>Assign roles.</b> Arrange chosen roles together in a circle and shuffle the others into the remaining places. Start with the first chosen role. For a random deal, shuffle all nine and start at the top. Place pawns clockwise on consecutive roles in player order.</li>
 <li><b>Reveal the jobs.</b> Shuffle the 70 Feature cards. Deal the jobs shown above. Keep the rest face down beside the discards.</li>
 <li><b>Keep score.</b> Start personal points and specialty tracks at zero. {reverse?'Add the starting flexible credits shown above.':'Start flexible credits at zero.'} In local play the browser tracks everything.</li>
 <li><b>Set turn order.</b> Shuffle turn tokens 1 through your player count. Deal one each. Play in number order twice per sprint. Deal again each sprint.{reverse?'  Keep pawns on starting roles. Shuffle R1–R8 and lay one face up for each sprint from 2 to 9. R2 means two steps clockwise from your starting role.':''}</li>
 </ol>
 <h3>What do the letters mean?</h3>
 <div className="bk-key">{[['FE','Front-End','What users see'],['BE','Back-End','What runs behind the screen'],['DB','Database','Where data is stored'],['DO','DevOps','Keeping the product running'],['Any','Flexible','Any specialist can use it']].map(([id,title,detail])=><div key={id}><b>{id}</b><strong>{title}</strong><span>{detail}</span></div>)}</div>
 <p>The name identifies the job. Its icon represents the first kind of work. Count the squares to see how many markers it takes. The card number identifies the card and gives no points.</p>
 <p className="bk-aside"><b>For four players</b> lay out four jobs and give each person a different role. Five roles sit empty. The company needs {reverse?reverseTarget(4):target(4)} credits per track. If the turn order is C, A, D, B, play C, A, D, B twice.</p>
 </section>
 <section id="turn" className="book-page"><Chapter n={3}/><h2>What can I do on my turn?</h2>
 <p className="bk-lede">Choose a job your role can work on. Front-End, Back-End, Database and DevOps must fill their first matching opening, or the first Any square if that job has no matching opening. The other five roles fill the leftmost opening. If no job fits, pass without using a power.</p>
 <h3>One action, four possible results for Front-End</h3>
 <div className="bk-moves">{[
 ['Start','FE FE','A FE','Put the first marker on an empty job already on the table. You never draw a card to start work.'],
 ['Continue','A FE BE BE','A A BE BE','Add another marker to a job you already worked on. More markers can earn you the lead.'],
 ['Join','B FE BE BE','B A BE BE','Work on a job your rival started. You don’t need permission. You both score if it gets finished.'],
 ['Finish','B FE','B A','Fill the last opening. This also counts as joining. Both teams get one point here.']
 ].map(([name,before,after,why])=><div key={name}><h3>{name}</h3><div className="bk-arrow"><Strip slots={before}/><b>→</b><Strip slots={after}/></div><p>{why}</p></div>)}</div>
 <h3>Where can Back-End work?</h3>
 <div className="bk-pair"><div><strong>✓ Legal normal move</strong><Strip slots="FE FE A BE"/><p>On User Portal, Back-End skips the two FE squares and fills the first BE square.</p></div><div><strong>× Illegal normal move</strong><Strip slots="A FE"/><p>Modal Dialog has only FE squares. Back-End cannot play here, even with a power or Cut scope.</p></div></div>
 <ol className="bk-list">
 <li><b>Check for a finish immediately.</b> {reverse?'Record the finisher and last square. Set the full card aside with its markers. Refill its spot. Score at sprint end.':'Score a full job, return markers, discard and refill.'} Shuffle discards into a new deck when needed.</li>
 <li><b>Use your power once per sprint.</b> Play an extra marker on another position after a normal move. {reverse?'You may wait on turn one. On turn two, use it if available. Specialists may reuse a position only if no other one fits.':'You may skip the bonus.'} {reverse?'On turn one, you can spend the bonus on a review instead.':'Score a finish immediately.'}</li>
 <li><b>Pass to the next player.</b> You may discuss plans, but cannot trade points or markers. At a deadline, you also have a special option called Cut scope. See chapter 6.</li></ol>
 </section></>
}
export function Examples({reverse}:{reverse:boolean}){
 return <div className="bk-example"><h3>Count the markers, then the bonuses</h3>
 <p>Read left to right. In these examples the rightmost marker finished the job.</p>
 {[
 ['A B','A gets 1 · B gets 1','A tie for the lead. B only placed one marker and just two teams helped.'],
 ['A A',reverse?'A gets 2':'A gets 3',reverse?'No lead bonus on a two-square job.':'Two markers plus the lead.'],
 ['A B A A','A gets 5 · B gets 1','A gets three marker points and both bonuses. B gets one for helping.'],
 ['A A B C','A gets 3 · B gets 1 · C gets 2','A leads. C finishes with only one marker, but three teams helped.']
 ].map(([m,t,d])=><div key={m} className="bk-row"><Strip slots={m}/><div><b>{t}</b><p>{d}</p></div></div>)}
 <h3>Company credits are separate</h3>
 <p>Each different specialty filled on a shipped job gives one credit to its track. One or more filled Any squares give one flexible credit. A normal finish shared by two or more teams adds one more flexible credit. These help the whole company, regardless of who scored.</p>
 <div className="bk-pair"><div><Strip slots="FE FE BE BE"/><p>Four filled squares on this job earn one FE and one BE. If two teams helped, also record one flexible credit.</p></div><div><Strip slots="Any Any"/><p>Two players fill one square each. Record one flexible credit for Any and one for teamwork. No direct specialty credit.</p></div></div>
 </div>
}
export function Reference({reverse}:{reverse:boolean}){
 return <section id="quick" className="book-page"><Chapter n={8}/><h2>Quick reference</h2>
 <SetupTable reverse={reverse}/>
 <div className="bk-pair"><div><h3>Start a sprint</h3><p>Setup · 24 markers per player, one pawn, one order token and a role each. Deal the jobs above. Personal scores start at zero.</p><p>Deal turn tokens. Play in number order twice. Specialists fill their type or Any. Other roles fill the first opening. Pass only if blocked. {reverse?'Use an available bonus by turn two. See role exceptions in chapter 4.':'Use your optional bonus on a different position.'}</p></div>
 <div><h3>Finish a job</h3><p>One point per marker. Add one for a sole leader with at least two markers{reverse?' on a job of three or more squares':''}. On a shared job, add one for a finisher with two or more markers or at least three contributing teams.</p><p>Each distinct specialty earns one credit. Add one flexible credit for any filled Any squares and one for a shared finish. {reverse?'Replace the card now. Score and return markers at sprint end.':'Return markers and replace the job.'}</p></div></div>
 <p><b>Sprints 3, 6 and 9.</b> On your second turn you may cut scope on a job with two openings. Fill a legal square, cancel the other. No extra move, bonuses or teamwork credit. At release, clear unfinished jobs except the eligible carryover after 3 or 6. {reverse?'Each pair of discarded markers earns one flexible credit.':''} See chapter 6.</p>
 {reverse&&<p><b>Review.</b> One per table per sprint. Spend a first-pass bonus on a job you didn’t help. In duels, a rival’s finish qualifies even if you helped. Repeat its last square. On resolution, +1 each to requester and fixer, +2 flexible credits at 2–5 players or +1 at 6–8.</p>}
 <h3>Score sheet · cumulative totals</h3>
 <p>Target per specialty ______ &nbsp;·&nbsp; Write each player’s name or color.</p>
 <table className="bk-sheet" aria-label="Cumulative scores and credits by round"><thead><tr><th>Round</th>{[1,2,3,4,5,6,7,8,9].map(i=><th scope="col" key={i}>{i}</th>)}</tr></thead>
 <tbody>{['A','B','C','D','E','F','G','H','Front-End','Back-End','Database','DevOps','Flexible'].map((v,i)=><tr key={v}><th scope="row">{v}{i<8?' __________':''}</th>{Array.from({length:9},(_,j)=><td key={j}/>)}</tr>)}</tbody></table>
 <p><b>After sprint 9</b> add up the gaps below target. Ignore surpluses. If flexible credits cover the gaps, highest score wins. Share ties. {reverse?'On a miss, lowest wins.':'Otherwise everyone loses.'}</p><Print/>
 </section>
}
