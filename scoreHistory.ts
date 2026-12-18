import {awards,emptyRelease,team,skills,type Delivery,progress,deliver,reviewCredits,type Game} from './sprintEngine'

// Select only the state immediately after each sprint settles. A planning decision
// or bonus can create additional history entries without advancing the turn.
export function scoreHistory(history:Game[]){
 const start=history[0]
 if(!start)return []
 const n=start.scores.length
 const rows=[]
 let before=start
 let jobsPaid:Delivery[]=[]
 for(let i=1;i<history.length;i++){
   const s=history[i]
   if(s.credited)jobsPaid.push(...s.credited)
   if(s.turn===history[i-1].turn||s.turn%(2*n)!==0)continue
   const gain=s.scores.map((v,i)=>v-before.scores[i])
   const direct=s.release.tracks.map((v,i)=>v-before.release.tracks[i])
   const flex=s.release.flex-before.release.flex
   const jobs=s.release.shipped-before.release.shipped
   const deficit=progress(s.release,n).missing
   const credits=jobsPaid.map(d=>shipment(d,n,!!s.schedule))
   const cleanup=flex-credits.reduce((sum,b)=>sum+b.flex,0)
   rows.push({sprint:s.turn/(2*n),gain,direct,flex,jobs,deficit,credits,cleanup})
   before=s
   jobsPaid=[]
 }
 return rows
}

// Count only queued jobs. Never guess at future placements, cuts, fixes or cleanup.
export function queuedGap(s:Game){
 const n=s.scores.length
 const projected=s.completed.reduce((current,d)=>{
  const next=deliver(current,d.card,d.cut)
  if(d.resolver!==undefined)next.flex+=reviewCredits(n)
  return next
 },s.release)
 return progress(projected,n).missing
}

// Show points per team, then company credits. A reviewed job pays only after a fix.
export function shipment(d:Delivery,n:number,reverse:boolean){
 const {counts,lead,finish}=awards(d.card,d.finisher,d.cut,n,reverse)
 const scores=counts.map((count,i)=>{
   const parts:string[]=[]
   if(count)parts.push(count+(count===1?' marker':' markers'))
   if(i===lead)parts.push('1 lead')
   if(i===finish)parts.push('1 finish')
   if(i===d.reviewer&&d.resolver!==undefined)parts.push('1 request')
   if(i===d.resolver)parts.push('1 fix')
   const total=count+Number(i===lead)+Number(i===finish)+Number(i===d.resolver)+Number(i===d.reviewer&&d.resolver!==undefined)
   return {total,line:total?team(i)+' +'+total+' · '+parts.join(' + '):''}
 })
 const company=deliver(emptyRelease(),d.card,d.cut)
 const flexBonus=d.resolver===undefined?0:reviewCredits(n)
 const direct=skills.filter((_,i)=>company.tracks[i]>0).map(x=>x+' +1')
 if(company.flex>company.joint)direct.push('Flex +1 (Any)')
 if(company.joint)direct.push('Flex +1 (shared)')
 if(flexBonus)direct.push('Flex +'+flexBonus+' (review)')
 return {name:d.card.name,cut:d.cut,scores,tracks:company.tracks,flex:company.flex+flexBonus,company:direct.join(' · ')}
}
