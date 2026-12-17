import React, {useState} from 'react';
import {Game} from './sprintEngine';
import './slow.css';

export default function SlowDemo({frames}:{frames:Game[]}){
 const [step,setStep]=useState(0);
 const [replay,setReplay]=useState(0);
 const state=frames[step];
 const login=frames[0].board[0],api=state.board[2];
 const left=step===2?[0,1]:login.marks;
 const title=['I start Login Form.','You start REST Endpoint.','You finish Login Form.'][step];
 const detail=['One green marker. One empty space.','Your orange marker goes on the right.','QA gives you an extra move. We each score one point. The company gets one FE and one flexible credit.'][step];
 return <main className="slow">
 <div className="slowwrap">
 <div className="slowtop"><span>DEADLINE &nbsp; / &nbsp; ONE TURN</span><a href="./">Overview ↗</a></div>
 <div className="slowplayers"><span>● &nbsp; Me &nbsp; {state.scores[0]}</span><span>● &nbsp; You &nbsp; {state.scores[1]}</span></div>
 <div aria-live="polite"><h1>{title}</h1><p>{detail}</p></div>
 <div className="slowgrid">{[left,api.marks].map((marks,j)=><section key={j} className={step%2===j?'spot':''}>
 <h2>{j?api.name:login.name}</h2>
 <div className="holes">{marks.map((m,k)=><div className="hole" key={k}>{m<0?'':<b key={step+'-'+replay} className={'chip who'+m+(step%2===j&&k===(step===2?1:0)?' entering':'')}>{m?'You':'Me'}</b>}</div>)}</div>
 <div className="count">{marks.every(m=>m>=0)?'✓ Complete  ·  1 point each':marks.filter(m=>m>=0).length+' of 2 filled'}</div>
 </section>)}</div>
 <div className="slowbuttons"><button disabled={!step} onClick={()=>setStep(step-1)}>← Back</button><button onClick={()=>setReplay(replay+1)}>Replay move</button><button onClick={()=>setStep((step+1)%3)}>{step===2?'Start over':'Next →'}</button></div>
 <div className="slowsteps">{step+1} / 3 &nbsp; · &nbsp; Paused after each move</div>
 </div></main>
}
