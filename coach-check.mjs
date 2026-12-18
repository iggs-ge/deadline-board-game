import {buildSync} from 'esbuild'
import assert from 'node:assert/strict'
const mod={exports:{}}
Function('module',buildSync({stdin:{contents:"export * from './scoreHistory';export * from './reverseCoach';export * from './sprintEngine'",resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,format:'cjs'}).outputFiles[0].text)(mod)
const E=mod.exports,count=Number(process.argv[2]||20)
assert(Number.isSafeInteger(count)&&count>0)
const stats={}
for(let seed=0;seed<count;seed++){
 let s=E.lessonDeal(seed)
 assert.equal(E.actor(s),0)
 assert.equal(E.role(s,0),0)
 const actions=[],history=[s]
 while(!E.finished(s)){
  assert.equal(E.coachSeat(s),0)
  const a=E.recommend(s)
  assert.deepEqual(a,E.recommend({...s,pile:[],discard:[],seed:-1}))
  const next=E.advanceLesson(s)
  const seq=[s,next,...E.untilPlayer(next)]
  for(let i=0;i<seq.length-1;i++){
   const choice=E.recommend(seq[i])
   const gap=E.queuedGap(seq[i])
   assert(gap>=0&&gap<=E.progress(seq[i].release,4).missing)
   if(choice.action==='review')assert(E.queuedGap(seq[i+1])>=gap)
   if(choice.action==='pass'&&seq[i+1].turn!==seq[i].turn&&seq[i+1].turn%8===0&&seq[i+1].turn%24!==0)
    assert.equal(E.progress(seq[i+1].release,4).missing,gap)
   if(seed===0)assert.deepEqual(E.advanceLesson(seq[i]),seq[i+1])
   stats[choice.action]=(stats[choice.action]||0)+1
   actions.push(choice.label);history.push(seq[i+1])
  }
  s=seq.at(-1)
  assert(actions.length<=148)
 }
 const rows=E.scoreHistory(history)
 assert.equal(rows.length,9)
 assert.equal(E.scoreHistory(history.slice(0,-1)).length,8)
 assert.deepEqual(rows.map(row=>row.sprint),[1,2,3,4,5,6,7,8,9])
 assert.equal(rows.reduce((sum,r)=>sum+r.jobs,0),s.release.shipped)
 assert.equal(rows.reduce((sum,r)=>sum+r.flex,history[0].release.flex),s.release.flex)
 for(let i=0;i<4;i++){
   assert.equal(rows.reduce((sum,r)=>sum+r.gain[i],0),s.scores[i])
   assert.equal(rows.reduce((sum,r)=>sum+r.direct[i],0),s.release.tracks[i])
 }
 assert.equal(s.turn,72)
 assert.equal(E.recommend(s),null)
 assert.deepEqual(E.untilPlayer(s),[])
 assert(E.outcome(s).length)
}
console.log('Practice games',count,stats)
for(const seed of [9]){
 let s=E.lessonDeal(seed)
 const login=s.board.findIndex(c=>c.name==='Login Form')
 assert(login>=0&&E.recommend(s).index===login&&s.order[1]===1)
 const seq=[s]
 for(let i=0;i<9;i++)seq.push(E.advanceLesson(seq.at(-1)))
 assert(seq.some(s=>s.completed.some(d=>d.card.name==='Login Form'&&d.card.marks.includes(1))))
 assert.equal(E.queuedGap(seq[3]),79)
 assert.equal(E.queuedGap(seq[4]),79)
 assert(E.queuedGap(seq[6])>E.queuedGap(seq[5]))
 assert(seq.some(s=>s.board.some(c=>c.review&&c.name==='Login Form')))
 console.log('Teaching deal',seed,seq.map(s=>E.recommend(s).label))
}
