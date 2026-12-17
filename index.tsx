import React from 'react';
import ReactDOM from 'react-dom/client';
import './src/index.css';
import Landing from './Landing';
const Practice=React.lazy(()=>import('./Practice'));
const Sprint=React.lazy(()=>import('./Sprint'));
const params=new URLSearchParams(location.search);
const App = React.lazy(() => import('./App'));

const Rulebook = React.lazy(() => import('./Rulebook'));
const section=({roles:'roles',rules:'playbook'} as Record<string,string>)[params.get('view')||''];
if(section){history.replaceState(null,'','./#'+section);requestAnimationFrame(()=>document.getElementById(section)?.scrollIntoView())}
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    {new URLSearchParams(location.search).has('rulebook')
      ? <React.Suspense fallback={<p>Loading rulebook…</p>}><Rulebook /></React.Suspense>
      : new URLSearchParams(location.search).has('classic')
      ? <React.Suspense fallback={<p>Loading…</p>}><App /></React.Suspense>
      : params.get('view')==='practice'
      ? <React.Suspense fallback={<p>Loading practice…</p>}><Practice /></React.Suspense>
      : !section&&['qa','step','view'].some(key=>params.has(key))
      ? <React.Suspense fallback={<p>Loading…</p>}><Sprint /></React.Suspense>
      : <Landing />}
  </React.StrictMode>
);