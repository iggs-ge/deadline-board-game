import {actor,begin,blocked,canReview,deliver,finished,lastTurn,move,planning,planRoles,points,progress,remaining,required,reviewCredits,roleAt,skills,slot,team,type Game,type Action} from './sprintEngine'

// Practice uses visible jobs and scores only. Advice never reads the pile or seed.
type Step={action:Action|'keep'|'swap',index:number,label:string,why:string,weight:number}
export const coachSeat=(s:Game)=>s.planner??actor(s)

export function lessonDeal(seed=9){
  const s=begin(4,seed,false,true)
  const chosen=[0,4,1,7]
  s.ring=[...chosen,...s.ring.filter(id=>!chosen.includes(id))]
  s.order=[0,...s.order.filter(i=>i!==0)]
  return s
}

export function recommend(s:Game):Step|null{
  if(finished(s))return null
  const p=coachSeat(s),n=s.order.length,bonus=s.pending>=0
  if(planning(s)){
    const r=Math.floor(s.turn/(2*n))
    function openings(index:number){
      const type=skills[roleAt(s,p,index)]
      return s.board.filter(c=>!type||c.cost.some((t,i)=>c.marks[i]<0&&(t===type||t==='Any'))).length
    }
    const difference=openings(r+1)-openings(r)
    return difference>0
      ? {action:'swap',index:-1,label:'Reverse order',weight:0,why:'The second role can work on more jobs right now. Move it up.'}
      : {action:'keep',index:-1,label:'Keep order',weight:0,why:'Swapping would give this team no more job choices on the current board.'}
  }
  if(blocked(s))return {action:'pass',index:-1,label:'Pass turn',why:'No open square fits this specialist.',weight:0}
  const options:Step[]=[]
  const deficit=progress(s.release,n).missing
  const behind=s.scores[p]===Math.min(...s.scores)&&s.scores[p]<Math.max(...s.scores)
  const cautious=p===3&&behind&&s.turn>=12*n&&deficit>0
  if(bonus){
    if(!required(s))options.push({action:'pass',index:-1,label:'End turn',weight:cautious?3:0,why:'Save the bonus for a better opening on the second pass.'})
    s.completed.forEach((d,i)=>{
      if(!canReview(s,i))return
      const repeat=d.card.cost[d.lastSlot]
      options.push({action:'review',index:i,label:'Review '+d.card.name,
        why:'Spend the bonus to reopen one '+repeat+' square. A fix earns the requester a point and helps launch. An open review delays scoring.',
        weight:cautious?-1:p===1?8:2.9})
    })
  }
  const actions:Action[]=bonus?['power']:lastTurn(s)?['work','cut']:['work']
  s.board.forEach((c,i)=>{
    for(const action of actions){
      const k=slot(s,i,action)
      if(k<0)continue
      const cut=action==='cut',closes=remaining(c)===1||cut
      const filled={...c,marks:c.marks.map((m,z)=>z===k?p:m)}
      const involved=c.marks.includes(p)
      const shared=c.marks.some(m=>m>=0&&m!==p)
      const earned=c.review?1+Number(c.review.reviewer===p):points(filled,p,cut,n,true)[p]
      const credits=c.review?reviewCredits(n):deficit-progress(deliver(s.release,filled,cut),n).missing
      const weight=cautious?(closes?-earned-credits:remaining(c)):
        closes?4+earned+credits*(p===1?1:0.4)+(c.review?1:0):
        2/remaining(c)+(shared ? 0.5 : 0)+(involved&&p===2?1:0)
      const why=cautious&&!closes?'The team is trailing. Leave the job open to keep its score low if launch fails.':
        cautious?'With a launch miss still possible, favor a finish with little immediate gain.':
        c.review?'Resolve the review to restore the original job and earn a fixer point.':
        cut?'Secure the marker points before cleanup. This gives up the bonuses.':
        closes?'Complete this job for '+team(p)+' to earn '+earned+' '+(earned===1?'point':'points')+' at sprint end if it stays finished.':
        shared?'Join another team. If the job finishes without a cut, sharing earns one flexible credit.':
        involved?'Add to the team’s lead before someone else finishes.':
        remaining(c)===2?'This leaves one open square. The next team could join or let you finish.':
        'This starts a job that other teams can join before cleanup.'
      const verb=c.review?'Resolve':cut?'Cut scope on':bonus?'Use power on':closes?'Finish':'Work on'
      options.push({action,index:i,label:verb+' '+c.name+' · '+c.cost[k],weight,why})
    }
  })
  const best=options.sort((a,b)=>b.weight-a.weight)[0]
  if(!best)throw Error('Practice has no legal action')
  return best
}

export function advanceLesson(s:Game):Game{
  const step=recommend(s)
  if(!step)return s
  if(step.action==='keep'||step.action==='swap')return planRoles(s,step.action==='swap')
  return move(s,step.index,step.action)
}

export function untilPlayer(s:Game):Game[]{
  const frames:Game[]=[]
  while(!finished(s)&&coachSeat(s)!==0){
    if(frames.length>=40)throw Error('Practice turn did not advance')
    s=advanceLesson(s)
    frames.push(s)
  }
  return frames
}
