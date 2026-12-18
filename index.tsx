import React from 'react';
import ReactDOM from 'react-dom/client';
import './src/index.css';
import Landing from './Landing';
const Practice=React.lazy(()=>import('./Practice'));
const Sprint=React.lazy(()=>import('./Sprint'));
const params=new URLSearchParams(location.search);
const view=params.get('view');
const section=view==='roles'?'roles':view==='rules'||params.has('rulebook')?'playbook':null;
if(section)history.replaceState(null,'',(params.has('standard')?'?standard':'./')+'#'+section);
// Old tutorial bookmarks should open the current guided match.
if(!section&&(view==='tour'||params.has('qa')||params.has('step'))){
 history.replaceState(null,'','?view=lesson');
 params.set('view','lesson');
}
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Keep recovery independent of route bundles so a failed import leaves a way back.
class GameBoundary extends React.Component<React.PropsWithChildren, {failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    if(!this.state.failed)return this.props.children;
    const standard=params.has('standard')||params.get('view')==='practice';
    return <main className="game-recovery" role="alert">
      <h1>Deadline could not open this screen</h1>
      <p>Check your connection and reload this tab. If a local match was saved, choose Resume match in the same mode. Practice starts over.</p>
      <button onClick={()=>location.reload()}>Reload this tab</button>
      <a href={standard?'?standard':'./'}>Game overview</a>
      {!standard&&<a href="./Deadline-rules.pdf">Reverse Deadline rules</a>}
    </main>;
  }
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <GameBoundary>
    {!section&&params.get('view')==='practice'
      ? <React.Suspense fallback={<p>Loading practice…</p>}><Practice /></React.Suspense>
      : !section&&['play','lesson'].includes(params.get('view')||'')
      ? <React.Suspense fallback={<p>Loading…</p>}><Sprint /></React.Suspense>
      : <Landing />}
      </GameBoundary>
  </React.StrictMode>
);