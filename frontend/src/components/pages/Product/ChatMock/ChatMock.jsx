import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';
import './ChatMock.css';

// Phases of one scene, in order
const ORDER = ['idle', 'q', 'send', 'think', 'a', 'cards', 'note', 'hold', 'out'];
const at = (phase, p) => ORDER.indexOf(phase) >= ORDER.indexOf(p);
const jitter = (min, spread) => min + Math.random() * spread;

/** Next player state and how long to wait before it; null = stop. */
function step(s, scene, loop, count) {
  const { q, a, cards, note } = scene.demo;
  const words = a.split(' ').length;
  switch (s.phase) {
    case 'idle': return [{ ...s, phase: 'q', n: 0 }, 650];
    case 'q': return s.n < q.length ? [{ ...s, n: s.n + 1 }, jitter(26, 46)] : [{ ...s, phase: 'send' }, 420];
    case 'send': return [{ ...s, phase: 'think' }, 380];
    case 'think': return [{ ...s, phase: 'a', n: 0 }, 1500];
    case 'a': return s.n < words ? [{ ...s, n: s.n + 1 }, jitter(38, 50)] : [{ ...s, phase: 'cards', n: 0 }, 260];
    case 'cards': return s.n < cards.length ? [{ ...s, n: s.n + 1 }, 300] : [{ ...s, phase: note ? 'note' : 'hold' }, 260];
    case 'note': return [{ ...s, phase: 'hold' }, 200];
    case 'hold': return loop ? [{ ...s, phase: 'out' }, 3600] : null;
    case 'out': return [{ d: (s.d + 1) % count, phase: 'idle', n: 0 }, 450];
    default: return null;
  }
}

const DONE = { phase: 'hold', n: 9999 };

/**
 * Animated preview of the askAcross chat window. Types the question, sends it, shows the
 * search status, streams the answer and drops in the result cards. `loop` cycles through all
 * scenes like a product walkthrough; `steps` shows the scene switcher under the window.
 * Plays only while visible. With reduced motion the finished conversation is shown.
 */
export default function ChatMock({ scenes, loop = false, steps = false, label = 'Example askAcross conversation' }) {
  const ref = useRef(null);
  const [reduced] = useState(prefersReducedMotion);
  const [visible, setVisible] = useState(false);
  const [s, setS] = useState(() => ({ d: 0, ...(reduced ? DONE : { phase: 'idle', n: 0 }) }));
  const scene = scenes[s.d];
  const { q, a, cards, note } = scene.demo;

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return undefined;
    const next = step(s, scene, loop, scenes.length);
    if (!next) return undefined;
    const t = setTimeout(() => setS(next[0]), next[1]);
    return () => clearTimeout(t);
  }, [s, scene, loop, scenes.length, reduced, visible]);

  const go = (d) => setS({ d, ...(reduced ? DONE : { phase: 'idle', n: 0 }) });

  const typing = s.phase === 'q';
  // the input shows the end of what is typed, like a real text field
  const typedAll = typing ? q.slice(0, s.n) : '';
  const typed = typedAll.length > 40 ? `…${typedAll.slice(-40)}` : typedAll;
  const answer = s.phase === 'a' ? a.split(' ').slice(0, s.n).join(' ') : a;
  const shownCards = s.phase === 'cards' ? s.n : at(s.phase, 'note') ? cards.length : 0;

  return (
    <div className="cm-wrap" ref={ref}>
      <figure className={`cmock${s.phase === 'out' ? ' out' : ''}`} aria-label={label}>
        <div className="cm-top">
          <span className="cm-av" aria-hidden="true">aA</span>
          <span className="cm-name">askAcross<small>{at(s.phase, 'think') && !at(s.phase, 'a') ? 'Typing…' : 'Across eCampus Assistant'}</small></span>
          <span className="cm-dot" aria-hidden="true" />
        </div>
        {/* screen readers get the whole conversation at once */}
        <figcaption className="sr-only">You ask: {q} askAcross answers: {a} {cards.map((c) => `${c.k}: ${c.t}.`).join(' ')} {note}</figcaption>
        <div className="cm-body" aria-hidden="true">
          {s.phase === 'idle' || typing ? (
            <p className="cm-hello">Hi! Ask me about courses, research or forms on the eCampus.</p>
          ) : (
            <p className="cm-msg me">{q}</p>
          )}
          {s.phase === 'think' && (
            <div className="cm-think"><span className="cm-dots"><i /><i /><i /></span>{scene.tool}…</div>
          )}
          {at(s.phase, 'a') && <p className="cm-msg bot">{answer}{s.phase === 'a' && <span className="cm-caret" />}</p>}
          {shownCards > 0 && (
            <ul className="cm-cards">
              {cards.slice(0, shownCards).map((c) => (
                <li key={c.t}>
                  <span className="ck">{c.k}</span>
                  <span className="ct">{c.t}</span>
                  <span className="cmeta">{c.m}</span>
                </li>
              ))}
            </ul>
          )}
          {note && at(s.phase, 'note') && s.phase !== 'out' && <p className="cm-note">{note}</p>}
        </div>
        <div className={`cm-input${typing ? ' on' : ''}${s.phase === 'send' ? ' sent' : ''}`} aria-hidden="true">
          <span className={typed ? 'txt' : ''}>{typed || 'Ask about courses, research or forms…'}{typing && <i className="cm-caret" />}</span>
          <b>↑</b>
        </div>
      </figure>
      {steps && (
        <div className="cm-steps" role="group" aria-label="Show an example">
          {scenes.map((sc, i) => (
            <button key={sc.id} type="button" className={i === s.d ? 'on' : ''} aria-pressed={i === s.d} onClick={() => go(i)}>
              {sc.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
