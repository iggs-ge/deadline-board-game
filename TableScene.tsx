import React from 'react'
import {Layers,Server,Database,ClipboardCheck,RotateCcw} from 'lucide-react'
import {deck} from './sprintEngine'
import './scene.css'

const inks=['#72e8ba','#8dbbff','#c3a3ff','#ffbd70']
const jobs=['Login Form','REST Endpoint','Table Schema','Unit Tests'].map(name=>deck.find(c=>c.name===name)!)
const symbols=[Layers,Server,Database,ClipboardCheck]
function Seat({i,x,y,angle}:{i:number,x:number,y:number,angle:number}){
 const hair=['#37242e','#1a202c','#773e27','#232037'][i],skin=['#ffbc8b','#ba7451','#edb38f','#975a43'][i]
 return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
 <rect x="-67" y="-40" width="134" height="70" rx="29" fill="#060b11" stroke="#34495a" strokeWidth="4"/>
 <path d="M-74 22 Q-71 -26 -35 -24 H35 Q71 -26 74 22 L61 48 L39 36 L32 18 H-32 L-39 36 L-61 48Z" fill={inks[i]}/>
 {[-1,1].map(k=><g key={k} transform={`scale(${k} 1)`}><path d="M44 36 L59 18 L66 30 L60 44Z" fill="#000" opacity=".18"/><rect x="41" y="36" width="22" height="25" rx="11" fill={skin}/><circle cx="41" cy="47" r="5" fill={skin}/></g>)}
 <ellipse cy="6" rx="39" ry="36" fill={skin}/>
 <ellipse cy="-4" rx="40" ry="36" fill={hair}/>
 {i===1||i===3?Array.from({length:9},(_,k)=><circle key={k} cx={Math.cos(k*.7)*32} cy={Math.sin(k*.7)*29-5} r="11" fill={hair}/>):<path d="M-33 6Q-25 -40 20 -26Q-15 -24 -33 6" fill="#fff" opacity=".15"/>}
 {i===2&&<circle cy="-24" r="19" fill={hair} stroke="#9f5838" strokeWidth="3"/>}
 </g>
}
export function TableScene(){
 const [move,replay]=React.useState(0)
 return <figure className="scene">
 <svg viewBox="0 0 680 592" role="img" aria-label="Four players around four shared job cards. Front-End places the first green marker on Login Form. One FE square remains.">
 <defs>
 <linearGradient id="felt" x2="0.8" y2="1"><stop stopColor="#203d3e"/><stop offset="1" stopColor="#101c2b"/></linearGradient>
 <linearGradient id="stock" x2="0.65" y2="1"><stop stopColor="#304055"/><stop offset="1" stopColor="#111a25"/></linearGradient>
 <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="white" opacity=".13"/></pattern>
 </defs>
 <rect x="81" y="70" width="518" height="452" rx="110" fill="url(#felt)" stroke="#304855" strokeWidth="10"/>
 <rect x="92" y="81" width="496" height="430" rx="102" fill="url(#dots)" stroke="#54716f" strokeDasharray="5 6"/>
 {[[340,48,0],[635,294,90],[340,543,180],[45,294,270]].map(([x,y,a],i)=><Seat key={i} i={i} x={x} y={y} angle={a}/>)}
 {[[214,115],[550,212],[457,475],[130,390]].map(([x,y],i)=><g key={i} fill={inks[i]} transform={`translate(${x} ${y})`}>
 {[0,1,2].map(k=><circle key={k} cx={k*17} cy={k===1?8:0} r="11" stroke="#102331" strokeWidth="2"/>)}</g>)}
 {['Front-End','Back-End','Database','QA'].map((t,i)=><text key={t} x={[340,532,340,142][i]} y={[125,264,479,348][i]} fill={inks[i]} fontWeight="bold" fontSize="18" textAnchor="middle">{t}</text>)}
 {jobs.map((c,i)=>{
 const Icon=symbols[i],ink=inks[i]
 return <g key={c.name} transform={`translate(${197+i%2*149} ${139+Math.floor(i/2)*161})`}>
 <rect y="6" width="137" height="151" rx="12" fill="#060e17"/>
 <rect y="2" width="137" height="151" rx="12" fill="#8c9dac"/>
 <rect width="137" height="151" rx="12" fill="url(#stock)" stroke={ink}/>
 <text x="10" y="18" fontSize="11" letterSpacing="1" fill={ink}>FEATURE</text>
 <text x="125" textAnchor="end" y="18" fontSize="11" fill={ink}>#{deck.indexOf(c)+1}</text>
 <Icon x={48} y={29} width={41} height={41} color={ink} strokeWidth={1.6}/>
 <text x="68" y="92" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">{c.name}</text>
 {c.cost.map((v,k)=><g key={k} transform={`translate(${30+k*42} 105)`}><rect width="35" height="33" rx="7" strokeDasharray="4 3" stroke={ink} fill="#0c1520"/><text x="17" y="22" fill={ink} fontSize="15" textAnchor="middle">{v}</text></g>)}
 </g>})}
 <g key={move} className="scene-token"><circle cx="244" cy="264" r="15" fill="#17715a"/><circle cx="244" cy="260" r="15" fill={inks[0]} stroke="#acffe1" strokeWidth="2"/><circle cx="244" cy="260" r="10" fill="none" stroke="#359c80"/></g>
 </svg>
 <figcaption>Four players share four jobs. Front-End places one marker on Login Form. One square remains, so nobody scores yet.</figcaption>
 <button className="ld-link" onClick={()=>replay(move+1)}><RotateCcw size={14}/> Replay placement</button>
 </figure>
}
