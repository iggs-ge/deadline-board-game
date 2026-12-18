import {createServer} from 'vite';
import assert from 'node:assert/strict';
const server=await createServer({optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'});
try {
const E=await server.ssrLoadModule('/sprintEngine.ts')
const {begin,move,role,actor,round,slot,remaining,finished,lastTurn,points,progress,deliver,outcome,target}=E

const sum=a=>a.reduce((x,y)=>x+y,0)
const zeros=n=>Array(n).fill(0)
function rnd(seed){return ()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
const styles=['newcomer','builder','closer','helper','planner','gambler']
function choose(s,person,group,noise){
 const n=s.order.length,p=actor(s),style=person.style,bonus=s.pending>=0
 const urgency=Math.min(1,(s.turn+1)/(18*n)),high=Math.max(...s.scores),lead=high===s.scores[p],lag=high-s.scores[p]
 const plan=progress(s.release,n),gap=plan.missing
 const risk=Math.min(1,Math.max(0,0.35+(gap/(4*plan.goal)-(1-urgency))*6))
 const focus=group==='points'?0:group==='team'?1:person.care
 const alarm=gap>0&&(risk>.52||round(s)>=7)
 const help=focus*(alarm?1.55:.54)*(lead?1.17:1)*(lag>5?.7:1)
 const choices=[]
 const disrupt=group==='holdout'&&p===0&&lag>=2&&round(s)>=6
 const heed=noise()<Math.min(.86,focus*.9)&&person.request

 if(bonus)choices.push({j:-1,a:'pass',v:(s.turn%(2*n)<n?.7:-.45)+person.hold})
 for(let j=0;j<s.board.length;j++){
  const c=s.board[j],left=remaining(c),mine=c.marks.filter(m=>m===p).length,others=c.marks.some(m=>m!==p&&m>=0)
  for(let a of (bonus?['power']:lastTurn(s)?['work','cut']:['work'])){
   let k=slot(s,j,a);if(k<0)continue
   const cut=a==='cut',done=cut||left===1
   const next={...c,marks:c.marks.map((m,i)=>k===i?p:m)}
   const pay=done?points(next,p,cut,n):zeros(n)
   const gain=pay[p],rival=Math.max(...pay.map((x,i)=>i===p?0:x)),exposure=left===2&&!cut
   const time=(3-round(s)%3)*2*n-s.turn%(2*n)
   let v=done?1.45+.85*gain-.35*rival:.32+.32*mine+.36/left
   if(style===0)v+=done?.6:1/left
   if(style===1)v+=mine*1.25+(others?0:.7)
   if(style===2)v+=done?1.2:exposure?-2:0
   if(style===3)v+=others?.9:0
   if(style===4)v+=done?.8*(gain-rival):exposure?-.95:.05
   if(style===5)v+=(left>=4?.8:0)+(lag>=4?noise()*2:0)
   if(c.cost.includes(person.favorite))v+=.25
   if(time<left&&!done)v-=1.1
   if(cut)v-=.25
   if(gap>0){
    const preview=done?next:{...next,marks:next.marks.map(x=>x<0?p:x)}
    const gainTeam=gap-progress(deliver(s.release,preview,cut),n).missing
    if(done&&gainTeam===gap&&!disrupt&&group!=='points')v+=3
    if(disrupt)v-=gainTeam*(done?5:1.5)
    if(heed&&person.request===c.name)v+=2
    v+=help*(done?gainTeam*.8:gainTeam/(left*.85))
    if(!done&&others)v+=help*.7
    if(cut&&left<=time)v-=help*1.25
   }
   if(!bonus&&!s.spent[p]&&cut)v-=.65
   choices.push({j,a,v})
  }
 }
 if(!choices.length)return {j:-1,a:'pass',err:false,alarm};
 const err=noise()<person.error
 const pick=err?choices[Math.floor(noise()*choices.length)]:choices.reduce((b,x)=>{let merit=x.v+noise()*person.scatter;return merit>b.merit?{...x,merit}:b},{merit:-Infinity})
 return {...pick,err,alarm}
}
function randomCall(g,t){const r=rnd((g*77777+t*34117)>>>0);r();return r()<.65}
function runs(n,group,seed,total){
 let out={n,group,total,launched:0,short:0,close:0,first:0,readyEarly:0,shared:0,shipped:0,errors:0,actions:0,alert:0,missed:0,cuts:0,ties:0,plays:zeros(6),wins:zeros(6),seats:zeros(n),recycle:0,calls:0}
 for(let g=seed;g<seed+total;g++){
 let s=begin(n,(g*44381+n*10987)>>>0),first=actor(s)
 const traits=rnd(g*74131+n*712),people=s.order.map((_,i)=>{
  let style=group==='rookies'?0:group==='same'?g%6:Math.floor(traits()*6)
  return {style,error:style===0?.22:style===5?.13:.04+traits()*.055,scatter:style===0?2.1:.6+traits()*.9,care:[.32,.42,.14,.98,.8,.26][style]*(.7+.6*traits()),hold:traits()-.5,favorite:['FE','BE','DB','DO'][Math.floor(traits()*4)]}
 })
 let steps=0,request=null
 while(!finished(s)){
  assert(++steps<=36*n)
  let p=actor(s),noise=rnd((g*911+s.turn*39119+(s.pending>=0?174291:0)+n*977)>>>0)
  noise();noise()
  if(s.turn===16*n&&s.pending<0)out.readyEarly+=progress(s.release,n).ready
  people[p].request=request?.by!==p?request?.name:null
  let x=choose(s,people[p],group,noise)
  let next=move(s,x.j,x.a)
  assert(next.scores.every((v,i)=>v>=s.scores[i]))
  if(s.pending<0&&s.turn%(2*n)===0){
   assert.equal(new Set(s.order.map(i=>role(s,i))).size,n)
   assert.equal(new Set([...s.pile,...s.discard,...s.board].map(c=>c.name)).size,70)
  }
  assert(next.pile.length+next.board.length+next.discard.length===70)
  assert(progress(next.release,n).missing<=progress(s.release,n).missing)
  if(!finished(next)&&actor(next)!==p){
    request=null
    if(x.alarm&&people[p].care>.4&&randomCall(g,s.turn)){
      const want=next.board.slice().sort((a,b)=>remaining(a)-remaining(b)).find(c=>c.marks.includes(p))
      if(want){request={name:want.name,by:p};out.calls++}
    }
  }
  out.cuts+=x.a==='cut';out.errors+=x.err;out.alert+=x.alarm;out.actions++;out.missed+=x.a==='pass'
  s=next
 }
 const winners=outcome(s),ready=winners.length>0,left=progress(s.release,n).missing
 assert.equal(ready,left===0)
 out.launched+=ready;out.short+=left;out.close+=left===1;out.shared+=s.release.joint;out.shipped+=s.release.shipped;out.ties+=winners.length>1;out.recycle+=s.cycles>0
 if(winners.includes(first))out.first+=1/winners.length
 for(let i=0;i<n;i++){let style=people[i].style;out.plays[style]++;if(winners.includes(i)){out.wins[style]+=1/winners.length;out.seats[i]+=1/winners.length}}

 }
 return out
}
function run(seed,count){return [2,3,4,5,6,7,8].flatMap(n=>['points','mixed','team','rookies','holdout'].map(group=>runs(n,group,seed,count)))}

for(let n=2;n<=8;n++){
 const s=begin(n,4),goal=target(n)
 const before=E.emptyRelease()
 const normal=deliver(before,{cost:['FE','FE','Any'],marks:[0,0,1]})
 assert.deepEqual(normal.tracks,[1,0,0,0]);assert.equal(normal.flex,2);
 const cut=deliver(before,{cost:['FE','FE','Any'],marks:[0,1,-1]},true)
 assert.equal(cut.flex,0);assert.equal(cut.tracks[0],1)
 assert.equal(deliver(before,{cost:['FE','Any','DO'],marks:[0,1,-1]},true).flex,1)
 assert.equal(deliver(before,{cost:['Any','Any'],marks:[0,0]}).flex,1)
 s.scores[0]=30;s.scores[1]=28
 s.release.tracks=[goal-2,goal+10,goal-1,goal]
 s.release.flex=2
 assert.equal(progress(s.release,n).missing,1)
 assert.equal(outcome(s),null)
 s.turn=n*18;assert.deepEqual(outcome(s),[])
 s.release.flex++;assert.deepEqual(outcome(s),[0])
 s.scores[1]=30;assert.deepEqual(outcome(s).sort(),[0,1])
 const test=begin(n,831)
 test.turn=18*n-1;const index=(actor(test)+round(test))%9,fe=test.ring.indexOf(0);[test.ring[index],test.ring[fe]]=[0,test.ring[index]]
 test.release.tracks=[goal-1,goal,goal,goal]
 test.board[0]={name:'Login Form',cost:['FE','FE'],marks:[-1,-1]}
 const win=move(test,0,'cut')
 assert.deepEqual(outcome(win),[actor(test)]);assert.equal(progress(test.release,n).missing,1)
 const lose=move({...test,spent:Array(n).fill(true)},0,'work')
 assert.deepEqual(outcome(lose),[])
}
const count=Number(process.argv[2]||50)
assert(Number.isInteger(count)&&count>0)
console.log(JSON.stringify(run(70100,count)))
}finally{await server.close()}
