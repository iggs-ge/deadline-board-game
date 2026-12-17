import React from 'react';
import {Printer} from 'lucide-react';
import {size,target} from './sprintEngine';
import './handbook.css';

const contents=[['table','What’s on the table'],['setup','Setup'],['turn','Your turn'],['roles','Roles & powers'],['score','Scoring'],['release','Deadlines'],['launch','End of game'],['quick','Quick reference']];
const counts=[2,3,4,5,6,7,8];
function Print(){return <button className="ld-btn paper-button" onClick={()=>window.print()}><Printer size={17}/>Print rulebook</button>}
function Strip({slots}:{slots:string}){
 return <div className="bk-strip">{slots.split(' ').map((t,i)=><span key={i} className={t==='A'?'bk-a':t==='B'?'bk-b':t==='C'?'bk-c':''}>{t}</span>)}</div>
}
function SetupTable(){
 return <table className="bk-matrix"><tbody>
  <tr><th>Players</th>{counts.map(n=><th key={n}>{n}</th>)}</tr>
  <tr><th>Jobs face up</th>{counts.map(n=><td key={n}>{size(n)}</td>)}</tr>
  <tr><th>Target per track</th>{counts.map(n=><td key={n}>{target(n)}</td>)}</tr>
 </tbody></table>
}
function Chapter({n}:{n:number}){return <div className="ld-tag">DEADLINE &nbsp; / &nbsp; {String(n).padStart(2,'0')} &nbsp; / &nbsp; {contents[n-1][1]}</div>}
export function Handbook(){
 return <>
 <section id="playbook" className="book-page">
 <div className="bk-top"><div className="ld-tag">DEADLINE &nbsp; / &nbsp; 2–8 PLAYERS</div><Print/></div>
 <h2>How to play</h2>
 <p className="bk-lede">You each lead a Scrum team at one software company. Together you have nine rounds to launch one product. If the company launches, the player with the most points wins. If the launch fails, everyone loses.</p>
 <nav className="bk-index" aria-label="Rulebook contents">{contents.map(([id,name],i)=><a href={'#'+id} key={id}><b>0{i+1}</b> {name}</a>)}</nav>
 <div className="bk-flow">
 <h3>How a game unfolds</h3>
 <ol className="bk-list">
 <li><b>Take 24 markers in your color.</b> They come with the game. Each one shows who did a piece of work. You never buy them, earn them or pay them to another player. In the browser, the game places them for you.</li>
 <li><b>Set out the shared jobs.</b> Deal four cards face up for 2–4 players or five for 5–8 players. Give each player one role and draw the turn order. The jobs are already available. No one holds a hand of cards.</li>
 <li><b>Pick one job on your turn.</b> Specialists fill their first matching square or, if none is open on that job, its first Any square. Other roles fill the first empty square. Pass only if no job fits. Start an untouched job, continue your own work or join another team. This uses your normal move. Your marker stays there until that job leaves the table.</li>
 <li><b>Check whether the job is full.</b> If a square is still empty, nobody scores yet. If you filled the last one, everyone who helped earns points. Record the company’s progress, give everyone their markers back and deal a replacement into the same spot.</li>
 <li><b>Use your role or stop.</b> Once per round, your role lets you put an extra marker on a different job position. Check for a finish again. Then the next person plays.</li>
 <li><b>Go around twice.</b> Each player takes one turn, then a second in the same order. This completes one sprint. Normally, cards and markers stay where they are. Rotate roles, refresh powers and shuffle the turn order for the next sprint.</li>
 <li><b>Check the deadline.</b> After sprints 3, 6 and 9, most unfinished jobs leave the table for zero points. Return their markers. After sprint 9, check the company’s four targets first, then compare personal scores if the launch succeeded.</li>
 </ol>
 </div>
 </section><section className="book-page" id="table"><Chapter n={1}/><h3>Where your markers go</h3><p>You are A. Your rival is B. Both start with 24 markers. Here’s what happens when you work on the same two-square job.</p> <div className="bk-cycle"><div><strong>24 in your supply</strong><Strip slots="FE FE"/><span>Two empty spaces</span></div><b>→</b><div><strong>23 in your supply</strong><Strip slots="A FE"/><span>You place one. No points yet.</span></div><b>→</b><div><strong>Back to 24</strong><Strip slots="A B"/><span>B finishes. Score one each, then take both markers back.</span></div></div>
 <p><b>What did you spend?</b> One turn’s normal move. You could have worked on a different job instead. If B had stayed away, you could have finished alone next turn for three points. Sharing earns a flexible company credit that fills a missing space at launch.</p>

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
 <p><b>Read the diagram.</b> Circles are A’s markers. Diamonds are B’s. The dashed squares are spaces left to fill. Only a few spare markers are shown. Nobody has scored yet because all four jobs are unfinished.</p>
 </section>
 <section id="setup" className="book-page"><Chapter n={2}/><h2>Set up the game</h2>
 <p>Use the column for your table size to decide how many jobs are available. The target is how many credits the company needs in <b>each</b> of four types of work.</p>
 <SetupTable/>
 <ol className="bk-list">
 <li><b>Choose a color.</b> Give each player 24 matching markers, one pawn and a numbered turn token. Coins or colored counters work. Everyone starts with all their markers. They are reusable and have no special values.</li>
 <li><b>Lay out the jobs.</b> Shuffle the 70 job cards, called Features. Deal the number shown above face up in the center. Put the remaining cards face down as a draw pile. Leave space for discards. Nobody gets a private hand.</li>
 <li><b>Assign roles.</b> Shuffle the nine role cards into a circle. Choose a starting card at random. In seating order, put one pawn on each consecutive card. Empty roles stay in the circle. To choose your own starting roles, arrange the chosen cards consecutively first and shuffle the rest into the remaining spaces.</li>
 <li><b>Start the score sheet.</b> Give one person a pencil. Record zero personal points for everyone. Start the four company tracks and the flexible credit pool at zero. Write down your target.</li>
 <li><b>Set turn order.</b> Shuffle the numbered tokens and lay them out in a line. Go through the line twice. That’s one round, called a sprint. Everyone takes two turns per sprint, eighteen in total.</li>
 </ol>
 <h3>What do the letters mean?</h3>
 <div className="bk-key">{[['FE','Front-End','What users see'],['BE','Back-End','What runs behind the screen'],['DB','Database','Where data is stored'],['DO','DevOps','Keeping the product running'],['Any','Flexible','Any specialist can use it']].map(([id,title,detail])=><div key={id}><b>{id}</b><strong>{title}</strong><span>{detail}</span></div>)}</div>
 <p>The name identifies the job. Its icon represents the first kind of work. Count the squares to see how many markers it takes. The card number identifies the card and gives no points.</p>
 <p className="bk-aside"><b>For four players</b> lay out four jobs and give each person a different role. Five roles sit empty. The company needs {target(4)} credits per track. If the turn order is C, A, D, B, play C, A, D, B twice.</p>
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
 <li><b>Check for a finish immediately.</b> A full job is “shipped.” Score it for all contributors and the company, return markers, discard the card and refill its spot. Shuffle discards into a new deck when needed.</li>
 <li><b>Decide on an extra move.</b> Once per sprint, right after your normal move, you may use your role in a different card position. Score any finish immediately. You can save your power for your second turn. Mark it used when you spend it.</li>
 <li><b>Pass to the next player.</b> You may discuss plans, but cannot trade points or markers. At a deadline, you also have a special option called Cut scope. See chapter 6.</li></ol>
 </section></>
}
export function Examples(){
 return <div className="bk-example"><h3>Count the markers, then the bonuses</h3>
 <p>Read left to right. In these examples the rightmost marker finished the job.</p>
 {[
 ['A B','A gets 1 · B gets 1','A tie for the lead. B only placed one marker and just two teams helped.'],
 ['A A','A gets 3','Two markers plus the lead. The job was completed alone.'],
 ['A B A A','A gets 5 · B gets 1','A gets three marker points and both bonuses. B gets one for helping.'],
 ['A A B C','A gets 3 · B gets 1 · C gets 2','A leads. C finishes with only one marker, but three teams helped.']
 ].map(([m,t,d])=><div key={m} className="bk-row"><Strip slots={m}/><div><b>{t}</b><p>{d}</p></div></div>)}
 <h3>Company credits are separate</h3>
 <p>Each different specialty filled on a shipped job gives one credit to its track. One or more filled Any squares give one flexible credit. A normal finish shared by two or more teams adds one more flexible credit. These help the whole company, regardless of who scored.</p>
 <div className="bk-pair"><div><Strip slots="FE FE BE BE"/><p>Four filled squares on this job earn one FE and one BE. If two teams helped, also record one flexible credit.</p></div><div><Strip slots="Any Any"/><p>Two players fill one square each. Record one flexible credit for Any and one for teamwork. No direct specialty credit.</p></div></div>
 </div>
}
export function Reference(){
 return <section id="quick" className="book-page"><Chapter n={8}/><h2>Quick reference</h2>
 <SetupTable/>
 <div className="bk-pair"><div><h3>Start a sprint</h3><p>Setup · 24 markers per player, one pawn, one order token and a role each. Deal the jobs above. Start all scores at zero.</p><p>Shuffle the turn tokens. Play the line twice. Specialists fill their type or Any. Other roles fill the first opening. Pass only if blocked. Afterward, you may use your power once per sprint on a different position.</p></div>
 <div><h3>Finish a job</h3><p>One point per marker. Add one for a sole leader with at least two. On a shared job, add one for a finisher with two or more markers or at least three contributing teams.</p><p>Record one credit per distinct specialty, one for any filled Any squares and one for teamwork. Return markers and replace the job.</p></div></div>
 <p><b>Sprints 3, 6 and 9.</b> On your second turn you may cut scope on a job with two openings. Fill a legal square, cancel the other. No extra move, bonuses or teamwork credit. At release, clear unfinished jobs except the eligible carryover after 3 or 6. See chapter 6.</p>
 <h3>Score sheet · cumulative totals</h3>
 <p>Target per specialty ______ &nbsp;·&nbsp; Write each player’s name or color. Circle a round number when you complete it.</p>
 <table className="bk-sheet"><thead><tr><th>Round</th>{[1,2,3,4,5,6,7,8,9].map(i=><th key={i}>{i}</th>)}</tr></thead>
 <tbody>{['A','B','C','D','E','F','G','H','Front-End','Back-End','Database','DevOps','Flexible'].map((v,i)=><tr key={v}><th>{v}{i<8?' __________':''}</th>{Array.from({length:9},(_,j)=><td key={j}/>)}</tr>)}</tbody></table>
 <p><b>After sprint 9</b> add up the gaps below target. Ignore surpluses. If flexible credits cover the gaps, highest score wins. Share ties. Otherwise everyone loses.</p><Print/>
 </section>
}
