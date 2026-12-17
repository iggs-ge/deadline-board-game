import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import draft from './game_description.md?raw';
import './rulebook.css';

export default function Rulebook() {
  React.useEffect(() => {
    document.title = 'S.D. DEADLINE | Rulebook';
    document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: 'instant'});
  }, []);
  return (
    <main className="book">
      <header><a href="?classic#rules">← Game site</a><a href="#top">Start</a><a href="#winning">Winning</a></header>
      <article id="top">
        <Markdown remarkPlugins={[remarkGfm]} components={{
          h2: ({children}) => <h2 id={children === 'Final Scoring' ? 'winning' : undefined}>{children}</h2>,
          table: ({children}) => <div className="scroll-table"><table>{children}</table></div>,
        }}>{draft}</Markdown>
      </article>
    </main>
  );
}
