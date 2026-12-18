import {begin,move,planRoles,type Game,type Action} from './sprintEngine'

// Store the deal and choices only. Restore through the same rule checks used for play.
export type Decision=[Action,number]|['plan',boolean]
export type RecordOfPlay={edition:2,reverse:boolean,n:number,seed:number,ring:number[],moves:Decision[]}
const key=(reverse:boolean)=>'deadline.rc2.'+(reverse?'reverse':'standard')
export function newRecord(s:Game,seed:number):RecordOfPlay{
 return {edition:2,reverse:!!s.schedule,n:s.scores.length,seed,ring:s.ring.slice(),moves:[]}
}
export function restore(text:string,reverse:boolean){
 if(text.length>16384)throw Error('Oversized game')
 const data:RecordOfPlay=JSON.parse(text)
 const {edition,n,seed,ring,moves}=data
 if(edition!==2||data.reverse!==reverse||!Number.isInteger(seed)||seed<0||seed>4294967295||
   !Number.isInteger(n)||n<2||n>8||!Array.isArray(ring)||ring.length!==9||
   !ring.every(x=>Number.isInteger(x)&&x>=0&&x<9)||new Set(ring).size!==9||
   !Array.isArray(moves)||moves.length>36*n+4)throw Error('Invalid deal')
 const first=begin(n,seed,false,reverse)
 first.ring=ring.slice()
 const frames=[first]
 for(const step of moves){
  if(!Array.isArray(step)||step.length!==2)throw Error('Invalid decision')
  const [kind,arg]=step
  const last=frames[frames.length-1]
  if(kind==='plan'){
   if(typeof arg!=='boolean')throw Error('Invalid role order')
   frames.push(planRoles(last,arg))
  }else{
   if(!['work','power','cut','review','pass'].includes(kind)||!Number.isInteger(arg)||(kind==='pass'?arg!==-1:arg<0))throw Error('Invalid move')
   frames.push(move(last,arg,kind))
  }
 }
 return {record:data,frames}
}
export function readMatch(reverse:boolean){
 try{
  const text=sessionStorage.getItem(key(reverse))
  return text?restore(text,reverse):null
 }catch{return null}
}
export function writeMatch(reverse:boolean,data:RecordOfPlay|null){
 try{
  if(data)sessionStorage.setItem(key(reverse),JSON.stringify(data))
  else sessionStorage.removeItem(key(reverse))
  return true
 }catch{
  try{sessionStorage.removeItem(key(reverse))}catch{}
  return false
 }
}
