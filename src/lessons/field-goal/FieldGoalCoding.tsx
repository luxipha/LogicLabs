import React, {useState} from 'react';
import manifest from './coding-stages.json';
import './field-goal-coding.css';

export function FieldGoalCoding() {
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [stack, setStack] = useState<'start' | 'forever' | 'button' | 'ending' | 'full'>('start');
  const level = Math.floor(page / 2);
  const reveal = page % 2 === 1;
  const stage = manifest.stages[level];
  const lastPage = manifest.stages.length * 2 - 1;
  const image = `assets/field-goal-code/${stack}-${level + 1}.png`;
  const go = (next: number) => {
    const target = Math.max(0, Math.min(lastPage, next));
    setPage(target);
    setStack(target < 4 ? 'start' : target < 6 ? 'forever' : target < 10 ? 'button' : 'ending');
    setZoom(1);
  };
  return <section className="fg-coding" aria-label="Field Goal coding" tabIndex={0} onKeyDown={event => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft') {event.preventDefault(); go(page - 1);}
    if (event.key === 'ArrowRight') {event.preventDefault(); go(page + 1);}
  }}>
    <header className="fg-coding__header">
      <span>FIELD GOAL · LEVEL {level + 1} OF {manifest.stages.length}</span>
      <span className="fg-coding__badge">{reveal ? 'Compare your code' : 'Try it first'}</span>
    </header>
    <h2>{stage.title}</h2>
    {reveal ? <>
      <div className="fg-coding__tools">
        <p>Keep every stack. Choose one to inspect, or see the full program.</p>
        <div role="group" aria-label="Block image size">
          <button onClick={() => setZoom(value => Math.max(0.5, value - 0.25))} disabled={zoom <= 0.5} aria-label="Make blocks smaller">−</button>
          <button onClick={() => setZoom(1)} aria-label="Fit blocks to panel">{zoom === 1 ? 'Fit' : `${Math.round(zoom * 100)}%`}</button>
          <button onClick={() => setZoom(value => Math.min(2, value + 0.25))} disabled={zoom >= 2} aria-label="Make blocks larger">+</button>
          <a href={image} target="_blank" rel="noreferrer">Open image ↗</a>
        </div>
      </div>
      <div className="fg-coding__stacks" role="group" aria-label="Program stacks">
        {(['start', ...(level >= 2 ? ['forever'] : []), ...(level >= 3 ? ['button'] : []), ...(level === 5 ? ['ending'] : []), 'full'] as Array<typeof stack>).map(item => <button key={item} aria-pressed={stack === item} onClick={() => {setStack(item); setZoom(1);}}>{item === 'start' ? 'on start' : item === 'button' ? 'Button A' : item === 'forever' ? 'Movement forever' : item === 'ending' ? 'Game over forever' : 'Full program'}</button>)}
      </div>
      <div key={`${page}-${stack}`} className="fg-coding__blocks" tabIndex={0} role="region" aria-label={`Level ${level + 1} MakeCode ${stack === 'full' ? 'complete program' : stack + ' stack'}`}>
        <div className="fg-coding__image-surface" style={{width: `${zoom * 100}%`, height: `${zoom * 100}%`}}>
        <img src={image} alt={`Level ${level + 1}: ${stage.title}. ${stack === 'full' ? 'Complete cumulative program' : `Complete ${stack} stack; retain the other stacks`} rendered by Microsoft MakeCode${level >= 3 ? ' with the Nezha2 timed M1 motor block' : ''}.`} draggable={false} />
        </div>
      </div>
      <p className="fg-coding__explain"><strong>Explain:</strong> {stage.question}</p>
    </> : <div key={page} className="fg-coding__instructions" tabIndex={0} role="region" aria-label={`Level ${level + 1} instructions`}>
      <p className="fg-coding__goal"><strong>Your goal</strong>{stage.concept}</p>
      <div className="fg-coding__predict"><strong>Predict before you build</strong><p>{stage.predict}</p></div>
      <h3>Build it yourself</h3>
      <ol>{stage.steps.map(instruction => <li key={instruction}>{instruction}</li>)}</ol>
      <div className="fg-coding__checkpoint"><strong>Run & observe</strong><p>{stage.run}</p><ul>{stage.observe.map(item => <li key={item}>{item}</li>)}</ul></div>
      {'note' in stage && <p className="fg-coding__note">{stage.note}</p>}
      <p className="fg-coding__hint">Try your idea in MakeCode first. The next page reveals the code.</p>
    </div>}
    <nav className="fg-coding__navigation" aria-label="Coding pages">
      <button onClick={() => go(page - 1)} disabled={page === 0}>← Previous</button>
      <span role="status" aria-live="polite">Page {page + 1} / {lastPage + 1} · {reveal ? 'Code' : 'Instructions'}</span>
      <button onClick={() => go(page + 1)} disabled={page === lastPage}>{reveal ? 'Next level →' : 'Reveal code →'}</button>
    </nav>
  </section>;
}
