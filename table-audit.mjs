// Independently count pieces, scoring and launch credits during random legal play.
import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
const mod={exports:{}}
Function('module',buildSync({entryPoints:['sprintEngine.ts'],bundle:true,write:false,format:'cjs'}).outputFiles[0].text)(mod)
const E=mod.exports
const runs=Number(process.argv[2]||8)
assert(Number.isSafeInteger(runs)&&runs>0)
const names=E.deck.map(c=>c.name).sort()
const totals={games:0,actions:0,cuts:0,reviews:0,fixes:0,reshuffles:0,mostPieces:0}
function audit(s){
 const board=s.board.map(c=>c.review?.card||c)
 const jobs=board.concat(s.completed.map(d=>d.card))
 assert.deepEqual(jobs.concat(s.pile,s.discard).map(c=>c.name).sort(),names)
 assert.equal(s.board.filter(c=>!c.review).length,E.finished(s)?0:E.size(s.scores.length))
 const held=s.scores.map(()=>0)
 for(const c of jobs)for(const p of c.marks)if(p!==-1)held[p]++
 totals.mostPieces=Math.max(totals.mostPieces,...held)
 assert(totals.mostPieces<=24)
 assert(s.completed.length<=24)
}
function checkScore(s,next,j,kind){
 const n=s.scores.length,p=E.actor(s),jobs=s.completed.slice(),open=s.board.slice()
 const scores=s.scores.slice(),tracks=s.release.tracks.slice()
 let flex=s.release.flex
 if(j>=0&&kind!=='review'){
  const card=structuredClone(open[j])
  open[j]=card
  const k=E.slot(s,j,kind)
  card.marks[k]=p
  if(kind==='cut'||!card.marks.includes(-1)){
   if(card.review){jobs.push({...card.review,resolver:p});totals.fixes++}
   else jobs.push({card,cut:kind==='cut',finisher:p})
   open[j]=null
  }
 }
 if(kind==='review'){
  jobs.splice(j,1)
  totals.reviews++
 }
 const due=next.turn>s.turn&&next.turn%(2*n)===0
 if(!due){
  assert.deepEqual(next.scores,s.scores)
  assert.deepEqual(next.release,s.release)
  return
 }
 for(const d of jobs){
  const {marks,cost}=d.card
  const by=scores.map((_,i)=>marks.filter(k=>k===i).length)
  const teams=by.filter(Boolean).length
  const types=new Set(cost.filter((_,i)=>marks[i]!==-1))
  for(const t of types){
   if(t==='Any')flex++
   else tracks[['FE','BE','DB','DO'].indexOf(t)]++
  }
  by.forEach((v,i)=>{
   scores[i]+=v
   if(!d.cut&&cost.length>=3&&v>=2&&by.every((x,k)=>k===i||x<v))scores[i]++
  })
  if(!d.cut&&teams>1){
   flex++
   if(teams>=3||by[d.finisher]>=2)scores[d.finisher]++
  }
  if(d.reviewer!==undefined){
   scores[d.reviewer]++
   scores[d.resolver]++
   flex+=n<=5?2:1
  }
 }
 if(next.turn%(6*n)===0){
  const low=scores.indexOf(Math.min(...scores))
  let keep=null,best=0
  if(!E.finished(next)&&scores.lastIndexOf(scores[low])===low){
   for(const card of open){
    if(!card||card.review)continue
    const cnt=scores.map((_,i)=>card.marks.filter(m=>m===i).length)
    const gap=cnt[low]-Math.max(...cnt.filter((_,i)=>i!==low))
    if(gap>best){keep=card;best=gap}
   }
  }
  if(keep)assert(next.board.some(c=>c.name===keep.name))
  let lost=0
  for(const c of open){
   if(!c||c===keep)continue
   if(c.review){if(E.finished(next))lost+=c.review.card.marks.length}
   else lost+=c.marks.filter(i=>i>=0).length
  }
  flex+=Math.floor(lost/2)
 }
 assert.deepEqual(next.scores,scores)
 assert.deepEqual(next.release.tracks,tracks)
 assert.equal(next.release.flex,flex)
 assert.equal(next.release.shipped,s.release.shipped+jobs.length)
}
for(let n=2;n<=8;n++)for(let seed=1;seed<=runs;seed++){
 let x=(seed*7337+n)>>>0
 const choose=a=>a[(x=Math.imul(x,1664525)+1013904223>>>0)%a.length]
 let s=E.begin(n,seed*101099+n,false,true)
 audit(s)
 while(!E.finished(s)){
  const before=JSON.stringify(s)
  let next
  if(E.planning(s))next=E.planRoles(s,choose([true,false]))
  else{
   const moves=[]
   for(const j of s.board.keys())for(const a of ['cut','work','power'])if(E.slot(s,j,a)>=0)moves.push([j,a])
   for(const i of s.completed.keys())if(E.canReview(s,i))moves.push([i,'review'])
   if(E.blocked(s)||s.pending>=0&&!E.required(s))moves.push([-1,'pass'])
   assert(moves.length)
   const [j,kind]=choose(moves)
   next=E.move(s,j,kind)
   if(kind==='cut')totals.cuts++
   checkScore(s,next,j,kind)
   if(seed===1)assert.deepEqual(E.move(s,j,kind),next)
  }
  assert.equal(JSON.stringify(s),before,'Undo state changed')
  audit(next)
  totals.actions++
  s=next
 }
 totals.reshuffles+=s.cycles
 totals.games++
}
console.log(totals)
