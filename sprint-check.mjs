import {createServer} from 'vite';
import assert from 'node:assert/strict';
const server=await createServer({optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'});
try{
const E=await server.ssrLoadModule('/sprintEngine.ts')
const {begin,move,finished,round,actor,role,slot,remaining,points,lastTurn,size,roles}=E;

const vec=n=>Array(n).fill(0)
function batch(n,seed,games,same){
 const data={n,games,same,seats:vec(n),first:0,wins:vec(5),plays:vec(5),avail:vec(9),use:vec(9),cycles:0,tie:0,mixed:0,ships:0,lost:0,placed:0,gap:0,dead:0}
 for(let g=seed;g<seed+games;g++){
 let r=(g*2917+77)>>>0
 function random(){r=(Math.imul(r,1664525)+1013904223)>>>0;return r/4294967296}
 let s=begin(n,(g*82711+n*100019)>>>0),initial=s.order[0],bots=vec(n).map(()=>same?g%5:Math.floor(random()*5)),appear=vec(n).map(()=>new Set()),op=vec(n),acts=0,paid=0,placed=0;
 while(!finished(s)){
  const p=actor(s),a=role(s,p),policy=bots[p],bonus=s.pending>=0,phase=round(s)
  assert(++acts<=36*n)
  if(!bonus&&s.turn%(2*n)===0){
   assert.equal(new Set(s.order).size,n)
   let rr=s.scores.map((_,i)=>role(s,i));assert.equal(new Set(rr).size,n);rr.forEach((id,i)=>appear[i].add(id));op=vec(n);
  }
  let best=bonus?(policy===4?-.2:-4):-Infinity,at=-1,what='pass',can=false,ship=false
  for(let j=0;j<s.board.length;j++){
    let c=s.board[j],left=remaining(c),mine=c.marks.filter(x=>x===p).length,other=c.marks.some(x=>x>=0&&x!==p)
    for(let k of (bonus?['power']:['work','cut'])){
     if(slot(s,j,k)<0)continue
     can=true
     let done=left===1||k==='cut';if(done)ship=true
     let score=[done?7:1/left,mine*2+(done?4:0),other?4+Number(done):Number(done),done?9+mine:left===2?-3:mine+1/left,done?6+mine:1/left][policy]
     if(policy===4&&done){
      const pay=points({...c,marks:[...c.marks,p]},p,k==='cut',n)
      score=pay[p]-Math.max(...pay.filter((_,i)=>i!==p))+.15*pay[p]
     }
     score+=random()*.08
     if(score>best){best=score;at=j;what=k}
    }
  }
  if(!bonus&&lastTurn(s)&&!ship)data.dead++
  if(bonus&&can&&!op[p]){op[p]=1;data.avail[a]++}
  if(what==='power'){data.use[a]++;assert(at!==s.pending&&!s.spent[p])}
  const c=s.board[at],done=c&&(remaining(c)===1||what==='cut')
  if(c){placed++;if(done){paid+=c.cost.length-remaining(c)+1;data.ships++;data.mixed+=c.marks.some(x=>x>=0&&x!==p)}}
  const next=move(s,at,what)
  assert.equal(next.pile.length+next.discard.length+next.board.length,70)
  if(next.turn!==s.turn&&next.turn%(2*n)===0)assert.equal(new Set([...next.pile,...next.discard,...next.board].map(x=>x.name)).size,70)
  assert(next.scores.every((v,i)=>v>=s.scores[i]))
  s=next
 }
 assert.equal(s.turn,18*n);assert(appear.every(a=>a.size===9));assert(placed>=18*n&&placed<=27*n&&paid<=placed)
 data.placed+=placed;data.lost+=placed-paid;data.cycles+=Number(s.cycles>0)
 let rank=s.scores.slice().sort((a,b)=>b-a),w=s.scores.filter(x=>x===rank[0]).length;data.gap+=rank[0]-rank[1];data.tie+=w>1
 s.scores.forEach((v,i)=>{let share=v===rank[0]?1/w:0;data.seats[i]+=share;data.plays[bots[i]]++;data.wins[bots[i]]+=share;if(i===initial)data.first+=share})
 }
 assert(Math.abs(data.seats.reduce((a,b)=>a+b)-games)<.001)
 return data
}
function run(seed,count){
 return [2,3,4,5,6,7,8].flatMap(n=>[batch(n,seed,count,false),batch(n,seed,count,true)])
}
for(const n of [1,9,3.2])assert.throws(()=>begin(n));
const pay=(marks,p,cut=false)=>points({marks},p,cut)
assert.deepEqual(pay([0,1],1),[1,1])
assert.deepEqual(pay([0,0],0),[3,0])
assert.deepEqual(pay([0,0,1,2],2),[3,1,2])
assert.deepEqual(pay([0,0,1,1],1),[2,3])
assert.deepEqual(pay([0,0,1,-1],1,true),[2,1])
assert.deepEqual(pay([1,2,7],7),[0,1,1,0,0,0,0,2])
let t=begin(8,458),p=actor(t)
assert.equal(slot(t,0,'cut'),-1)
assert.throws(()=>move(t,0,'pass'))
assert.equal(new Set(t.order).size,8)
assert.equal(size(8),5)
const counts=[2,3,4,5,6,7,8]
assert.deepEqual(counts.map(size),[4,4,4,5,5,5,5])
assert.deepEqual(counts.map(E.target),[8,13,19,25,31,37,43])
for(const count of counts)assert.equal(begin(count,123).board.length,size(count))
for(let n=2;n<=8;n++){
 let s=begin(n,4444)
 for(let k=0;k<18*n;k++){
  let before=s
  const j=s.board.findIndex((_,i)=>slot(s,i,'work')>=0);s=move(s,j,j<0?'pass':'work')
  if(s.pending>=0){assert.equal(slot(s,j,'power'),-1);s=move(s,-1,'pass')}
  assert.equal(before.turn,k)
 }
 assert(finished(s));assert.throws(()=>move(s,0,'work'))
}
// Specialist eligibility applies to all placement paths.
for (const n of [2,6]) {
 const s=begin(n,107)
 s.turn=5*n // second pass of sprint three
 const roleIndex=(actor(s)+round(s))%9
 const be=s.ring.indexOf(1)
 ;[s.ring[be],s.ring[roleIndex]]=[s.ring[roleIndex],s.ring[be]]
 const card=(name,cost)=>({name,cost,marks:cost.map(()=>-1)})
 s.board=s.board.map(()=>card('Modal Dialog',['FE','FE']))
 assert.equal(slot(s,0,'work'),-1)
 assert.equal(slot(s,0,'cut'),-1)
 assert.throws(()=>move(s,0,'work'))
 assert.throws(()=>move(s,0,'cut'))
 assert.equal(move(s,-1,'pass').turn,s.turn+1)
 s.board[1]=card('Mixed',['FE','BE'])
 assert.equal(slot(s,1,'work'),1)
 assert.equal(slot(s,1,'cut'),1)
 assert.throws(()=>move(s,-1,'pass'))
 s.pending=1
 assert.equal(slot(s,0,'power'),-1)
 s.board[0]=card('Large',['FE','FE','DB','DB'])
 assert.equal(slot(s,0,'power'),-1)
 s.board[0]=card('Flexible',['FE','Any'])
 assert.equal(slot(s,0,'power'),1)
}
const games=Number(process.argv[2]||50)
assert(Number.isInteger(games)&&games>0)
console.log(JSON.stringify(run(22000,games)))
}finally{await server.close()}
