import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
const mod={exports:{}}
Function('module',buildSync({stdin:{contents:"export * from './scoreHistory';export * from './localMatch';export * from './sprintEngine'",resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'cjs'}).outputFiles[0].text)(mod)
const E=mod.exports
const count=Number(process.argv[2]||1)
assert(Number.isInteger(count)&&count>0)
let receipts=0, longest=0,games=0,restores=0
for(const reverse of [true,false])for(let n=2;n<=8;n++)for(let seed=1;seed<=count;seed++){
 let state=E.begin(n,seed,false,reverse)
 state.ring.reverse()
 const data=E.newRecord(state,seed)
 let x=seed*9000+n
 const pick=arr=>arr[(x=Math.imul(x,1664525)+1013904223>>>0)%arr.length]
 const frames=[state]
 function verify(){
  const text=JSON.stringify(data)
  longest=Math.max(longest,text.length)
  const next=E.restore(text,reverse)
  assert.equal(next.frames.length,frames.length)
  assert.deepEqual(next.frames.at(-1),state)
  assert.deepEqual(next.frames.at(-2),frames.at(-2))
  restores++
 }
 verify()
 while(!E.finished(state)){
  const steps=[]
  if(E.planning(state))steps.push(['plan',true],['plan',false])
  else{
    for(const i of state.board.keys())for(const k of ['work','power','cut'])if(E.slot(state,i,k)>=0)steps.push([k,i])
    for(const i of state.completed.keys())if(E.canReview(state,i))steps.push(['review',i])
    if(E.blocked(state)||state.pending>=0&&!E.required(state))steps.push(['pass',-1])
  }
  const choice=pick(steps)
  data.moves.push(choice)
  state=choice[0]==='plan'?E.planRoles(state,choice[1]):E.move(state,choice[1],choice[0])
  frames.push(state)
  if(frames.length%13===0||E.planning(state)||choice[0]==='review')verify()
 }
 verify()
 assert.deepEqual(E.restore(JSON.stringify(data),reverse).frames,frames)
 const rows=E.scoreHistory(frames)
 assert.equal(rows.length,9)
 for(const row of rows){
   receipts+=row.jobs
   assert.equal(row.credits.length,row.jobs)
   assert.equal(new Set(row.credits.map(d=>d.name)).size,row.jobs)
   for(const [i,earned] of row.gain.entries()){
     assert.equal(row.credits.reduce((sum,d)=>sum+d.scores[i].total,0),earned)
   }
   for(const [i,direct] of row.direct.entries()){
     assert.equal(row.credits.reduce((sum,d)=>sum+d.tracks[i],0),direct)
   }
   assert(row.cleanup>=0)
   if(!reverse||row.sprint%3!==0)assert.equal(row.cleanup,0)
   else{
     const settled=frames.find(s=>s.turn===row.sprint*n*2)
     assert(settled.log.includes('Review · '+row.cleanup+' flexible credits from unfinished work'))
   }
 }
 for(const bad of [{reverse:!reverse},{n:9},{n:1},{edition:1},{seed:-1},{ring:Array(9).fill(1)},{moves:[['unknown',1]]},{moves:[['work',-1]]},{moves:[['plan',false]]},{moves:[['work',500]]},{moves:[...data.moves,['pass',-1]]}]){
  assert.throws(()=>E.restore(JSON.stringify({...data,...bad}),reverse))
 }
 games++
}
console.log({games,restores,longest,receipts})
