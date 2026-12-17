import {actor,begin,deliver,finished,lastTurn,move,points,progress,remaining,slot,type Action,type Game} from './sprintEngine';

export const players=['You','Ben','Cora','Dan'];
export function practiceDeal(seed=3767){
  const s=begin(4,seed);
  // The opening roles match the narrated browser game.
  s.ring=[0,4,1,7,...s.ring.filter(i=>![0,4,1,7].includes(i))];
  return s;
}

export function preview(s:Game,j:number,a:Action){
  const k=slot(s,j,a);
  if(k<0)return null;
  const p=actor(s), card=s.board[j], cut=a==='cut';
  const filled={...card,marks:card.marks.map((m,i)=>i===k?p:m)};
  const ships=cut||remaining(filled)===0;
  const scores=ships?points(filled,p,cut,4):[0,0,0,0];
  const release=ships?deliver(s.release,filled,cut):s.release;
  const gain=progress(s.release,4).missing-progress(release,4).missing;
  const split=scores.map((n,i)=>n?players[i]+' +'+n:'').filter(Boolean).join(' · ');
  const left=remaining(filled);
  const result=ships?split+' · '+gain+' closer to launch':left+' more '+(left===1?'marker':'markers')+' to finish';
  return {k,j,a,p,ships,scores,gain,result,filled};
}

export function choices(s:Game){
  if(finished(s))return [];
  const actions:Action[]=s.pending>=0?['power']:lastTurn(s)?['work','cut']:['work'];
  return s.board.flatMap((_,j)=>actions.map(a=>preview(s,j,a))).filter(x=>x!==null);
}

// These practice opponents only inspect the visible board. No draws or future order.
export function suggest(s:Game){
  const p=actor(s);
  const ranked=choices(s).map(c=>{
    const card=s.board[c.j], mine=card.marks.filter(m=>m===p).length;
    const other=card.marks.some(m=>m>=0&&m!==p);
    const projected=deliver(s.release,{...c.filled,marks:c.filled.marks.map(v=>v<0?p:v)});
    const potential=progress(s.release,4).missing-progress(projected,4).missing;
    const need=s.turn>=48?1.6:.65;
    const value=c.ships?4+c.scores[p]+need*c.gain-(c.a==='cut'?.5:0):
      (need*potential+1)/remaining(card)+(other?.4:0)+mine*.3;
    const why=c.a==='cut'?'Save points before the board clears.':
      c.ships?(c.gain>=2?'Finish now to help cover several launch gaps.':'Collect points before someone else finishes.'):
      other?'Join a rival to earn a flexible credit if this job ships normally.':
      mine?'Build a lead on a job already started.':
      remaining(card)===2?'Only one more marker will be needed.':'Start early so there is time to finish.';
    return {...c,value,why};
  });
  return ranked.sort((a,b)=>b.value-a.value)[0];
}

export type Frame={s:Game,notes:string[]};
export function play(frame:Frame,j:number,a:Action):Frame{
  const {s,notes}=frame, p=actor(s),next=move(s,j,a);
  const c=a==='pass'?null:preview(s,j,a);
  const line=players[p]+(c?' · '+(a==='power'?'Power on ':a==='cut'?'Cut scope on ':'')+s.board[j].name+' · '+c.result:(s.pending>=0?' · Skipped the extra move':' · Passed, no matching square'));
  const release=next.turn!==s.turn&&next.turn%24===0;
  return {s:next,notes:[...(release?[next.log.at(-1)!]:[]),line,...notes]};
}
export function toHuman(frame:Frame){
  let f=frame;
  while(!finished(f.s)&&actor(f.s)!==0){
    const c=suggest(f.s);
    f=c?play(f,c.j,c.a):play(f,-1,'pass');
  }
  return f;
}
