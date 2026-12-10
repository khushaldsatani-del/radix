import { formatLong } from '@/utils/format';
import { daysLabel } from '@/utils/milestones';
import './FutureEntry.css';

/** Dashed "next up" entry with a live day countdown, plus the milestones after it. */
export default function FutureEntry({ milestone, later = [], side, lit }) {
  const { iso, title, text, days } = milestone;
  return (
    <div className={`ge future ${side}${lit ? ' lit' : ''}`} role="listitem">
      <span className="node" aria-hidden="true">→</span>
      <div className="card">
        <span className="k">Next Up</span>
        <h3>{title}</h3>
        <p>{formatLong(iso)}.{text ? ` ${text}` : ''}</p>
        <span className="days">{days}<small>{days === 1 ? 'Day To Go' : 'Days To Go'}</small></span>
        {later.length > 0 && (
          <ol className="later" aria-label="After that">
            {later.map((m) => (
              <li key={m.iso + m.title}>
                <span className="lt">{m.title}</span>
                <time className="ld" dateTime={m.iso}>{formatLong(m.iso)}</time>
                {m.text && <span className="lx">{m.text}</span>}
                <span className="lc">{daysLabel(m.days)}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="side"><span className="date">Still Growing</span></div>
    </div>
  );
}
