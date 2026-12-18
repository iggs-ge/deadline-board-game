import fs from 'node:fs'
import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import crypto from 'node:crypto'
const data=JSON.parse(fs.readFileSync('print-manifest.json','utf8'))
const mod={exports:{}}
const {outputFiles}=buildSync({entryPoints:['sprintEngine.ts'],bundle:true,write:false,platform:'node',format:'cjs'})
Function('module',outputFiles[0].text)(mod)
const e=mod.exports
assert.deepEqual(e.deck.map(({name,cost})=>({name,cost})),data.jobs)
assert.equal(new Set(data.jobs.map(c=>c.name)).size,70)
assert.deepEqual(e.roles,data.roles)
// One unfinished job and one review may cross a release. They are distinct.
// Then at most three placements per team in each of the next three sprints.
const sizes=e.deck.map(c=>c.cost.length).sort((a,b)=>b-a)
assert(sizes.at(-1)>=2,'Recheck the sprint sheet for one-square jobs')
const markerLimit=sizes[0]+sizes[1]-1+3*3
assert(markerLimit<=24,'The paper marker supply needs review')
for(let n=2;n<=8;n++){
 assert.deepEqual([e.size(n),e.reverseTarget(n),e.reserve(n),e.reviewCredits(n)],data.setup[n-2])
 // A sprint can inherit one review. At most size(n) original jobs and n
 // cuts could take a single placement. Other new jobs require at least two.
 const oneMove=e.size(n)+n
 const rows=1+Math.floor((3*n+oneMove)/2)
 assert(rows<=24,'Check the number of rows on the sprint sheet')
 assert(rows+e.size(n)<e.deck.length,'Check the discard and refill rule')
 const s=e.begin(n,491731,false,true)
 const card={name:'Login Form',cost:['FE','FE'],marks:[0,0]}
 const closed={card,finisher:0,cut:false,lastSlot:1}
 const pending={...s,pending:0,turn:1,completed:[closed],order:s.scores.map((_,i)=>i)}
 assert.equal(e.canReview(pending,0),true)
 const shared={...closed,card:{...card,marks:[1,0]}}
 assert.equal(e.canReview({...pending,completed:[shared]},0),n===2)
 assert.equal(e.canReview({...pending,completed:[{...shared,finisher:1}]},0),false)
 assert.equal(e.canReview({...pending,reviewed:true},0),false)
 assert.equal(e.canReview({...pending,completed:[{...closed,cut:true}]},0),false)
 assert.equal(e.canReview({...pending,turn:n+1},0),false)
 const after=e.move(pending,0,'review')
 assert.equal(after.spent[1],true)
 assert.equal(after.board.at(-1).cost[0],'FE')
 assert.equal(after.completed.length,0)
 assert.equal(pending.completed.length,1)
 // The previous sprint's request stays open. The original requester can
 // fix it next sprint and then use the returned piece for a different job.
 const next={...after,turn:2*n+1,reviewed:false,spent:s.spent.map(()=>false),
   ring:e.roles.map((_,i)=>i),schedule:e.roles.map((_,i)=>i),
   completed:[{...closed,card:{...card,name:'Modal Dialog'}}]}
 ;[next.ring[2],next.ring[4]]=[next.ring[4],next.ring[2]]
 assert.equal(e.actor(next),1)
 assert.equal(e.canReview({...next,pending:0},0),false)
 const fixed=e.move(next,next.board.length-1,'work')
 assert.equal(e.canReview(fixed,1),false)
 assert.equal(e.canReview(fixed,0),true)
 assert.deepEqual(e.payout(fixed.completed[1],n),[2,2,...Array(n-2).fill(0)])
 const again=e.move(fixed,0,'review')
 assert.equal(again.board.filter(c=>c.review).length,1)
 assert.equal(again.board.at(-1).name,'Modal Dialog')
 assert.equal(again.completed[0].card.name,'Login Form')
 assert.equal(again.spent[1],true)
 const last={...after,turn:6*n-1,spent:s.scores.map(()=>true),ring:e.roles.map((_,i)=>i),schedule:e.roles.map((_,i)=>i)}
 const order=last.order.slice()
 const j=order.indexOf(2<n?2:1)
 ;[order[n-1],order[j]]=[order[j],order[n-1]]
 last.order=order
 const k=last.board.findIndex((c,i)=>!c.review&&e.slot(last,i,'work')>=0)
 const general={...last,ring:last.ring.slice()}
 const idx=(e.actor(last)+2)%9
 ;[general.ring[idx],general.ring[4]]=[general.ring[4],general.ring[idx]]
 const carry=e.move(general,k>=0?k:0,'work')
 assert.equal(carry.board.filter(c=>c.review).length,1)
 assert(carry.scores.every(v=>v===0))
 const end=e.move({...general,turn:18*n-1,ring:Array(9).fill(4)},0,'work')
 assert.equal(end.board.length,0)
 assert.equal(end.release.flex,s.release.flex+1)
 assert.equal(end.release.shipped,0)
 const ready={...general,turn:18*n-1,ring:Array(9).fill(4)}
 const resolved=e.move(ready,ready.board.length-1,'work')
 assert.equal(resolved.release.shipped,1)
 assert.equal(resolved.release.flex,s.release.flex+e.reviewCredits(n))
 assert.equal(resolved.scores.reduce((a,b)=>a+b),4)
}
for(const [file,hash] of Object.entries(data.assets)){
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),hash,file+' changed. Check the print proofs and update the manifest.')
}
console.log('Release checks passed for 70 jobs, 9 roles, 7 sizes, review restrictions, release carryover, final scoring and print assets.')
