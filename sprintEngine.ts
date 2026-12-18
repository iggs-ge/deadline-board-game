import features from './data/features.json';
export const roles=['Front-End','Back-End','Database','DevOps','QA','Product Owner','Team Lead','Junior Developer','Agile Coach'];
export const skills=['FE','BE','DB','DO'];
export const powers=[
 ...skills.map(x=>'Take the first open '+x+' slot. If none, take the first Any slot. No other slots are permitted.'),
 'Join a card with a rival marker. If none qualify, choose any other position.',
 'Choose a card with the fewest markers. Start fresh if possible.',
 'Push the card closest to completion. Choose the fewest open slots.',
 'Pair up on a card with exactly one marker. If none qualify, choose any other position.',
 'Start with the biggest workload. Choose the most open slots.'
];
export const deck=Object.values(features).flat().filter(c=>c.cost.length>1);
export type Delivery={card:Ticket,finisher:number,lastSlot:number,cut:boolean,reviewer?:number,resolver?:number};
export type Ticket={name:string,cost:string[],marks:number[],review?:Delivery};
// credited holds only deliveries scored on the transition into this frame.
// Undo or replay reconstructs these receipts without any separate saved ledger.
export type Game={credited?:Delivery[],completed:Delivery[],reviewed:boolean,schedule?:number[],planner?:number,release:Release,board:Ticket[],pile:Ticket[],discard:Ticket[],ring:number[],order:number[],turn:number,scores:number[],spent:boolean[],pending:number,log:string[],seed:number,cycles:number};
export type Action='review'|'work'|'power'|'cut'|'pass';
export const team=(i:number)=>'P'+(i+1);
export const size=(n:number)=>n<=4?4:5;
export const finished=(s:Game)=>s.turn>=18*s.scores.length;
export const round=(s:Game)=>Math.min(8,Math.floor(s.turn/(2*s.scores.length)));
export const actor=(s:Game)=>s.order[s.turn%s.order.length];
export const role=(s:Game,i:number)=>roleAt(s,i,round(s));
export const roleAt=(s:Game,i:number,r:number)=>s.ring[(i+(s.schedule?.[r]??r))%9];
export const planning=(s:Game)=>s.planner!==undefined;
export const required=(s:Game)=>!!s.schedule&&s.pending>=0&&s.turn%(2*s.order.length)>=s.order.length;
export function planRoles(s:Game,swap:boolean):Game{
 if(!s.schedule||s.planner===undefined)throw Error('No planning decision');
 const schedule=s.schedule.slice(),r=round(s);
 if(swap)[schedule[r],schedule[r+1]]=[schedule[r+1],schedule[r]];
 return {...s,schedule,credited:undefined,planner:undefined,log:[...s.log,team(s.planner)+(swap?' reversed':' kept')+' the next two role assignments']};
}
export const remaining=(c:Ticket)=>c.marks.filter(m=>m<0).length;
export const lastTurn=(s:Game)=>!finished(s)&&round(s)%3===2&&s.turn%(2*s.order.length)>=s.order.length;
function mix<T>(s:Game,a:T[]){
 for(let i=a.length-1;i;i--){
  s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;
  const j=Math.floor(s.seed/4294967296*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
export function begin(n=2,seed=Math.floor(Math.random()*4294967296),demo=false,reverse=false):Game{
 if(!Number.isInteger(n)||n<2||n>8)throw Error('Choose 2 to 8 players');
 const pile=deck.map(({name,cost})=>({name,cost,marks:cost.map(()=>-1)}));
 const s:Game={completed:[],reviewed:false,release:emptyRelease(),board:[],order:Array.from({length:n},(_,i)=>i),ring:roles.map((_,i)=>i),turn:0,scores:Array(n).fill(0),spent:Array(n).fill(false),pending:-1,log:[],seed,pile,discard:[],cycles:0};
 if(reverse){s.schedule=[0,...mix(s,[1,2,3,4,5,6,7,8])];s.release.reverse=true;s.release.flex=reserve(n)}
 if(demo){
  const names=['Login Form','User Portal','REST Endpoint','Cloud Migration'];
  const rank=(x:Ticket)=>names.includes(x.name)?names.indexOf(x.name):99;
  pile.sort((a,b)=>rank(a)-rank(b));s.ring=[0,4,2,5,3,1,6,7,8];
 }else{mix(s,pile);mix(s,s.ring);mix(s,s.order)}
 s.board=pile.splice(0,size(n));return s;
}
function draw(s:Game){
 if(!s.pile.length){s.pile=mix(s,s.discard);s.discard=[];s.cycles++}
 const x=s.pile.shift();if(!x)throw Error('Deck invariant');
 return {...x,marks:x.cost.map(()=>-1)};
}
export function workRule(r:number){
 return skills[r] ? 'Choose a job with an open '+skills[r]+' or Any square. Matching squares come first.' : 'Fill the first empty square on any job.';
}
export function blocked(s:Game){
 return !planning(s)&&!finished(s)&&s.pending<0&&!s.board.some((_,j)=>slot(s,j,'work')>=0);
}
export function slot(s:Game,j:number,a:Action){
 if(planning(s)||finished(s)||!s.board[j])return -1;
 const c=s.board[j],k=c.marks.indexOf(-1),p=actor(s);
 const r=role(s,p);
 if(a==='power'){
  if(s.pending<0||s.spent[p])return -1;
  if(j===s.pending){
   if(!s.schedule||!skills[r])return -1;
   if(s.board.some((other,i)=>i!==j&&other.cost.some((x,k)=>other.marks[k]<0&&(x===skills[r]||x==='Any'))))return -1;
  }
 }else if(s.pending>=0 || !(a==='work'||(a==='cut'&&lastTurn(s)&&remaining(c)===2)))return -1;
 // All placements, including cut scope, respect specialist eligibility.
 if(skills[r]){
  for(const type of [skills[r],'Any']){
   const at=c.cost.findIndex((t,i)=>t===type&&c.marks[i]<0);
   if(at>=0)return at;
  }
  return -1;
 }
 if(a!=='power')return k;

  const others=s.board.filter((_,i)=>i!==s.pending);
  const used=(x:Ticket)=>x.cost.length-remaining(x);
  const rival=(x:Ticket)=>x.marks.some(m=>m>=0&&m!==p);
  if(r===4)return rival(c)||!others.some(rival)?k:-1;
  if(r===5)return used(c)===Math.min(...others.map(used))?k:-1;
  if(r===6)return remaining(c)===Math.min(...others.map(remaining))?k:-1;
  if(r===7)return used(c)===1||!others.some(x=>used(x)===1)?k:-1;
  return remaining(c)===Math.max(...others.map(remaining))?k:-1;
}
// The score display and the rules use the same bonus decisions.
export function awards(c:Ticket,p:number,cut:boolean,n:number,reverse:boolean){
 const counts:number[]=Array(n).fill(0)
 for(const i of c.marks)if(i>=0)counts[i]++
 const max=Math.max(...counts),leader=counts.indexOf(max)
 const teams=counts.filter(Boolean).length
 const lead=!cut&&(!reverse||c.cost.length>=3)&&max>=2&&counts.lastIndexOf(max)===leader
 const finish=!cut&&teams>1&&(counts[p]>=2||teams>=3)
 return {counts,lead:lead?leader:-1,finish:finish?p:-1}
}
export function points(c:Ticket,p:number,cut=false,n=Math.max(2,p+1,...c.marks.map(x=>x+1)),reverse=false){
 const {counts,lead,finish}=awards(c,p,cut,n,reverse)
 if(lead>=0)counts[lead]++
 if(finish>=0)counts[finish]++
 return counts
}
// One review during the first lap. Unresolved reviews occupy a separate position.
export function canReview(s:Game,index:number){
 const d=s.completed[index];
 return !!(s.schedule && s.pending>=0 && d && !s.reviewed && !s.spent[actor(s)] &&
   s.turn%(2*s.order.length)<s.order.length && !s.board.some(c=>c.review) &&
   !d.cut && d.reviewer===undefined && (s.order.length===2?d.finisher!==actor(s):!d.card.marks.includes(actor(s))));
}
export function payout(d:Delivery,n:number){
 const pay=points(d.card,d.finisher,d.cut,n,true);
 if(d.reviewer!==undefined&&d.resolver!==undefined){
  pay[d.reviewer]++;pay[d.resolver]++;
 }
 return pay;
}
function settle(s:Game){
 if(s.schedule&&s.completed.length)s.credited=s.completed;
 for(const d of s.completed){
  const pay=payout(d,s.scores.length);
  s.scores=s.scores.map((v,i)=>v+pay[i]);
  s.release=deliver(s.release,d.card,d.cut);
  if(d.resolver!==undefined)s.release.flex+=reviewCredits(s.scores.length);
  s.discard.push(d.card);
  s.log.push(d.card.name+' · '+pay.map((v,i)=>v?team(i)+' +'+v:'').filter(Boolean).join(' / '));
 }
 s.completed=[];s.reviewed=false;
}
function endTurn(s:Game){
 s.pending=-1;s.turn++;
 if(s.turn%(2*s.scores.length))return;
 settle(s);
 s.spent.fill(false);
 if(s.turn%(6*s.scores.length)===0){
  const low=Math.min(...s.scores),p=s.scores.indexOf(low);
  let keep=-1,margin=0;
  if(!finished(s)&&s.scores.lastIndexOf(low)===p)s.board.forEach((c,j)=>{
   if(c.review)return;
   const counts=s.scores.map((_,i)=>c.marks.filter(m=>m===i).length);
   const diff=counts[p]-Math.max(...counts.filter((_,i)=>i!==p));
   if(diff>margin){keep=j;margin=diff}
  });
  if(s.schedule){
   const saved=s.board.reduce((v,c,i)=>v+(i===keep?0:c.review?(finished(s)?c.review.card.cost.length:0):c.cost.length-remaining(c)),0);
   const credits=Math.floor(saved/2);
   s.release={...s.release,flex:s.release.flex+credits};
   s.log.push('Review · '+credits+' flexible credits from unfinished work');
  }
  s.log.push('Release '+s.turn/(6*s.scores.length)+' · '+(finished(s)?'Final scores':keep<0?'Fresh board':'Carried '+s.board[keep].name));
  s.board.forEach((x,j)=>{if(x.review){if(finished(s))s.discard.push(x.review.card)}else if(j!==keep)s.discard.push(x)});
  s.board=finished(s)?[]:s.board.map((x,j)=>j===keep||x.review?x:draw(s));
 }
 if(!finished(s)){
  mix(s,s.order);
  const r=round(s);
  if(s.schedule&&r%2===1){
   const lead=s.scores.findIndex((_,i)=>roleAt(s,i,r-1)===6);
   if(lead>=0)s.planner=lead;
  }
 }
}
export function move(state:Game,j:number,kind:Action):Game{
 if(finished(state)||planning(state))throw Error("No active turn");
 const s:Game={...state,credited:undefined,completed:[...state.completed],scores:[...state.scores],spent:[...state.spent],board:[...state.board],order:[...state.order],pile:[...state.pile],discard:[...state.discard],log:state.log.slice(-12)};
 const p=actor(s);
 if(kind==='review'){
  if(!canReview(s,j))throw Error('Cannot review this feature');
  const [d]=s.completed.splice(j,1);
  s.board.push({name:d.card.name,cost:[d.card.cost[d.lastSlot]],marks:[-1],review:{...d,reviewer:p}});
  s.spent[p]=true;s.reviewed=true;
  s.log.push(team(p)+' requested review · '+d.card.name);
  endTurn(s);return s;
 }
 if(kind==='pass'){
  if(required(s))throw Error('Use your remaining power');
  if(s.pending<0){
   if(!blocked(s))throw Error('A legal move is available');
   s.log.push(team(p)+' · Passed · No matching square');
  }
  endTurn(s);return s
 }
 const k=slot(s,j,kind);if(k<0)throw Error('Illegal placement');
 const c={...s.board[j],marks:[...s.board[j].marks]};s.board[j]=c;c.marks[k]=p;
 let line=team(p)+' · '+(kind==='power'?roles[role(s,p)]+' · ':kind==='cut'?'Cut scope · ':'')+c.name;
 if(kind==='cut'||remaining(c)===0){
  if(s.schedule){
   if(c.review){
    s.completed.push({...c.review,resolver:p});
    s.board.splice(j,1);
    line+=' · review resolved';
   }else{
    s.completed.push({card:c,finisher:p,lastSlot:k,cut:kind==='cut'});
    s.board[j]=draw(s);
    line+=' · ready for sprint scoring';
   }
  }else{
  s.credited=[{card:c,finisher:p,lastSlot:k,cut:kind==='cut'}];
  s.release=deliver(s.release,c,kind==='cut');
  const pay=points(c,p,kind==='cut',s.scores.length,!!s.schedule);
  s.scores=s.scores.map((v,i)=>v+pay[i]);
  line+=' shipped · '+pay.map((v,i)=>v?team(i)+' +'+v:'').filter(Boolean).join(' / ');
  s.discard.push(c);s.board[j]=draw(s)
  }
 }
 s.log.push(line);
 if(kind==='power')s.spent[p]=true;
 if(kind==='work'&&!s.spent[p]){
  s.pending=j;
  if(s.board.some((_,idx)=>slot(s,idx,'power')>=0)||s.completed.some((_,i)=>canReview(s,i)))return s;
 }
 endTurn(s);return s;
}// Launch readiness is separate from individual credit.
export type Release={reverse?:boolean,tracks:number[],flex:number,shipped:number,joint:number};
export const target=(players:number)=>Math.max(8,6*players-5);
export const reviewCredits=(n:number)=>n>=6?1:2;
export const reserve=(n:number)=>[0,2,3,3,4,5,6][n-2];
export const reverseTarget=(n:number)=>target(n)+(n>=3&&n<=5?2:1);
export const emptyRelease=():Release=>({tracks:[0,0,0,0],flex:0,shipped:0,joint:0});
export function progress(release:Release,players:number){
 const goal=release.reverse?reverseTarget(players):target(players);
 const gaps=release.tracks.map(v=>Math.max(0,goal-v));
 const missing=Math.max(0,gaps.reduce((a,b)=>a+b,0)-release.flex);
 return {goal,gaps,missing,ready:missing===0};
}
export function deliver(release:Release,c:Ticket,cut=false):Release{
 const filled=new Set(c.cost.filter((_,k)=>c.marks[k]>=0));
 const shared=new Set(c.marks.filter(m=>m>=0)).size>=2;
 return {
  reverse:release.reverse,
  tracks:skills.map((skill,i)=>release.tracks[i]+Number(filled.has(skill))),
  flex:release.flex+Number(filled.has('Any'))+Number(shared&&!cut),
  shipped:release.shipped+1,joint:release.joint+Number(shared&&!cut)
 };
}
export function outcome(s:Game){
 if(!finished(s))return null;
 const ready=progress(s.release,s.scores.length).ready;
 if(!ready&&!s.release.reverse)return [];
 const best=ready?Math.max(...s.scores):Math.min(...s.scores);
 return s.order.filter(i=>s.scores[i]===best)
}
