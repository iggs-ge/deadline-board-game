// node balance.mjs [games per cell] [first seed] [comma separated policies]
import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import {createHash} from 'node:crypto'
const {outputFiles}=buildSync({entryPoints:['sprintEngine.ts'],bundle:true,write:false,format:'cjs',platform:'node'})
const mod={exports:{}}
Function('module',outputFiles[0].text)(mod)
const E=mod.exports
const {role,roleAt,round,actor,remaining,slot,move,progress,deliver,points,finished,required,planning,planRoles,begin,outcome}=E
function rulesCheck(){
 for(let n=2;n<=8;n++){
  const s=begin(n,15,false,true)
  const fixed={...s,schedule:E.roles.map((_,i)=>i),ring:E.roles.map((_,i)=>i),order:s.scores.map((_,i)=>i)}
  const card=(...cost)=>({name:'Test',cost,marks:cost.map(()=>-1)})
  const b={...fixed,board:[card('FE','FE'),card('BE','BE')],ring:[1,0,2,3,4,5,6,7,8],turn:n}
  assert.equal(slot(b,0,'work'),-1)
  assert.throws(()=>move(b,-1,'pass'))
  const first=move(b,1,'work')
  assert(required(first))
  assert.throws(()=>move(first,-1,'pass'))
  assert.equal(slot(first,0,'power'),-1)
  const held=move(first,1,'power')
  assert.equal(held.scores[0],0)
  assert.equal(E.payout(held.completed[0],n)[0],2)
  const review={...held,turn:1,pending:0,spent:fixed.spent}
  assert(E.canReview(review,0))
  assert(!E.canReview({...review,turn:n},0))
  assert(!E.canReview({...review,turn:0},0))
  const requested=move(review,0,'review')
  assert.equal(requested.board.at(-1).cost[0],'BE')
  assert.equal(review.completed.length,1)
  assert.equal(requested.completed.length,0)
  const close={...requested,turn:2*n-1,order:[...fixed.order.slice(1),0],spent:s.scores.map(()=>true)}
  const paid=move(close,close.board.length-1,'work')
  assert.equal(paid.scores[0],3)
  assert.equal(paid.scores[1],1)
  assert.equal(paid.release.flex,s.release.flex+(n>=6?1:2))
  assert.equal(paid.board.length,2)
  assert.equal(paid.completed.length,0)
  assert.equal(close.scores[0],0)
  const junior={...b,ring:[7,0,1,2,3,4,5,6,8]}
  assert.throws(()=>move(junior,-1,'pass'))
  const stuck={...b,board:[card('FE','FE')]}
  assert(E.blocked(stuck))
  assert.equal(move(stuck,-1,'pass').turn,n+1)
  const end={...s,turn:18*n,scores:s.scores.map((_,i)=>i%2)}
  assert.deepEqual(outcome(end),end.order.filter(i=>i%2===0))
  assert.deepEqual(outcome({...end,release:{...end.release,flex:999}}),end.order.filter(i=>i%2===1))
  assert.deepEqual(outcome({...end,release:E.emptyRelease()}),[])
  const a=card('BE','BE','BE'),d=card('FE','FE')
  d.marks[0]=0
  const last={...fixed,turn:18*n-1,board:[a,d],spent:s.scores.map(()=>true),order:[...fixed.order.slice(1),0],ring:b.ring.slice()}
  last.ring[8]=1;last.ring[0]=8
  const after=move(last,0,'work')
  assert.equal(after.release.flex,s.release.flex+1)
  assert.equal(after.board.length,0)
  assert.throws(()=>move(after,-1,'pass'))
 }
}
rulesCheck()

const count=+(process.argv[2]||100),seed=+(process.argv[3]||120000)
const scenarios=(process.argv[4]||'same,mix,points,build,close,assist,random,low,deny,pivot,stall,two,half,all,team,greedy,holdout,soloHigh,pickLead,pickJunior,pickBlocked,always,avoid,attack').split(',')
const rng=x=>()=> (x=Math.imul(x,1664525)+1013904223>>>0)/4294967296
const styles=['points','build','close','assist','random']
function policy(name,i,n,g){
 if(name==='attack'||!i&&['always','avoid'].includes(name))return name
 if(name==='greedy')return 'close';if(!i&&name.startsWith('pick'))return name==='pickBlocked'?'low':'points'
 if(name==='soloHigh')return i?'low':'assist';if(name==='same')return 'points'
 if(name==='team')return 'assist'
 if(name==='all'||name==='half'&&i<Math.ceil(n/2)||name==='two'&&i<2)return i%2?'deny':'low'
 if(!i&&!['mix','half','two'].includes(name))return name
 return styles[Math.floor(rng(Math.imul(g+1,141079)+i*27673)()*5)]
}
function choose(s,style,rand){
 const n=s.order.length,p=actor(s),bonus=s.pending>=0
 const gap=progress(s.release,n).missing
 const low=(style==='holdout'&&round(s)>=5&&s.scores[p]<Math.max(...s.scores))||style==='stall'||style==='low'||style==='deny'||(style==='pivot'&&round(s)>=6&&gap>0&&s.scores[p]===Math.min(...s.scores))
 const moves=[]
 if(bonus){
  const j=s.completed.findIndex((_,i)=>E.canReview(s,i))
  const rate=style==='attack'||style==='always'?1:style==='avoid'?0:low?.03:style==='assist'?.8:style==='random'?.45:.32
  if(j>=0&&rand()<rate)return [j,'review']
 }
 for(const [j,c] of s.board.entries()){
  const left=remaining(c),mine=c.marks.filter(x=>x===p).length,rival=c.marks.some(x=>x>=0&&x!==p)
  for(const a of bonus?['power']:E.lastTurn(s)?['work','cut']:['work']){
   const k=slot(s,j,a)
   if(k<0)continue
   const cut=a==='cut',done=left===1||cut
   const card={...c,marks:c.marks.map((m,i)=>i===k?p:m)}
   const gain=c.review?1:done?points(card,p,cut,n,true)[p]:0
   const credit=c.review?E.reviewCredits(n):done?gap-progress(deliver(s.release,card,cut),n).missing:0
   let v=done?2+gain+credit*.4:1/left+mine*.45+Number(rival)*.3
   if(style==='build')v+=mine*1.45-Number(rival)
   if(style==='close')v+=done?3:left===2?-2:0
   if(style==='assist')v+=credit*2+Number(rival)+Number(!cut&&left===2)
   if(style==='random')v=0
   if(low)v=style==='deny'?-5*credit-3*gain+left-Number(rival)-mine:left-2*mine-Number(rival)-(done?7:0)
   if(style==='stall')v=-credit*4-gain*2-Number(rival)*2+Number(cut&&!s.spent[p])*4+left
   moves.push({j,a,v:v+rand()*.8})
  }
 }
 if(!moves.length||bonus&&!required(s)&&low)return [-1,'pass']
 const best=rand()<.045?moves[Math.floor(rand()*moves.length)]:moves.reduce((a,b)=>a.v>b.v?a:b)
 return [best.j,best.a]
}
function run(n,g,name,t){
 const rand=rng(g*977+193*n),index=g%n
 let s=begin(n,(g*44381+n*10987)>>>0,false,true),first=actor(s)
 if(name==='pickLead'||name==='pickJunior'||name==='pickBlocked'){
  const pick=name==='pickLead'?6:name==='pickJunior'?7:[0,1,2,3].sort((a,b)=>{
   const jobs=r=>s.board.filter(c=>c.cost.some(x=>x===E.skills[r]||x==='Any')).length
   return jobs(a)-jobs(b)
  })[0]
  const at=s.ring.indexOf(pick)
  s.ring[at]=s.ring[index];s.ring[index]=pick
 }
 const bots=s.scores.map((_,i)=>policy(name,(i+n-index)%n,n,g))
 const seen=bots.map(()=>new Set())
 let steps=0
 while(!finished(s)){
  assert(++steps<=36*n+4)
  if(planning(s)){
   const p=s.planner,r=round(s),neg=['deny','low','stall'].includes(bots[p])
   function options(d){
    const type=E.skills[roleAt(s,p,r+d)]
    return s.board.filter(c=>!type||c.cost.some((v,k)=>c.marks[k]<0&&(type===v||v==='Any'))).length
   }
   const flip=(options(1)-options(0))*(neg?-1:1)>0
   t.plans++;t.flips+=+flip;s=planRoles(s,flip);continue
  }
  const p=actor(s),r=role(s,p),[j,a]=choose(s,bots[p],rand)
  seen[p].add(r)
  if(a==='power')t.powers[r]++
  if(a==='pass'&&s.pending<0)t.blocked[r]++
  if(j>=0&&a!=="review"&&E.skills[r])assert([E.skills[r],'Any'].includes(s.board[j].cost[slot(s,j,a)]))
  if(a==='review'){assert(s.turn%(2*n)<n);t.reviews++}
  else if(j>=0&&s.board[j].review)t.resolved++
  s=move(s,j,a)
  if(s.turn%(2*n)===0&&s.pending===-1){
   assert.equal(s.completed.length,0)
   assert.equal(s.board.length+s.pile.length+s.discard.length,E.deck.length)
   assert(s.board.filter(c=>c.review).length<=1)
  }
 }
 assert.equal(s.turn,18*n)
 for(const roles of seen)assert.equal(roles.size,9)
 const w=outcome(s),ready=progress(s.release,n).ready
 const best=(ready?Math.max:Math.min)(...s.scores)
 assert.deepEqual(w,s.order.filter(i=>s.scores[i]===best))
 t.launch+=+ready;t.tie+=+(w.length>1);t.spread+=Math.max(...s.scores)-Math.min(...s.scores)
 for(const i of w){
  t.seats[i]+=1/w.length;t.first+=+(i===first)/w.length;t.focus+=+(i===index)/w.length
  t.low+=+['low','deny','stall'].includes(bots[i])/w.length
 }
}
console.error('deck',createHash('sha256').update(JSON.stringify(E.deck)).digest('hex'),seed,count)
console.log('reviewsPerGame,resolvedPerGame,players,policy,games,firstSeed,target,launchPct,focusShare,lowGroupShare,starterShare,tiePct,meanSpread,minSeatPct,maxSeatPct,plans,flips,'+['powerPct','blockedPerSprint'].flatMap(k=>E.roles.map(r=>k+'_'+r)).join(','))
for(let n=2;n<=8;n++)for(const name of scenarios){
 const t={reviews:0,resolved:0,seats:Array(n).fill(0),launch:0,first:0,focus:0,tie:0,low:0,spread:0,plans:0,flips:0,powers:E.roles.map(()=>0),blocked:E.roles.map(()=>0)}
 for(let g=seed;g<seed+count;g++)run(n,g,name,t)
 console.log([t.reviews/count,t.resolved/count,n,name,count,seed,E.reverseTarget(n),...[t.launch,t.focus,t.low,t.first,t.tie].map(v=>100*v/count),t.spread/count,100*Math.min(...t.seats)/count,100*Math.max(...t.seats)/count,t.plans,t.flips,...t.powers.map(v=>100*v/(n*count)),...t.blocked.map(v=>v/(n*count))].map(v=>typeof v==='number'?+v.toFixed(3):v).join(','))
}
