import { useRef, useState } from 'react';
import Button from '@/components/common/Button/Button';
import ChapterLabel from '@/components/common/ChapterLabel/ChapterLabel';
import CountUp from '@/components/common/CountUp/CountUp';
import Reveal from '@/components/common/Reveal/Reveal';
import { AUDIENCES, FEATURES, GAINS, PAINS, PRINCIPLES, PRIVACY_FLOW, PRODUCT, STATS, STEPS } from '@/data/product';
import { scrollToTarget } from '@/utils/smoothScroll';
import ChatMock from './ChatMock/ChatMock';
import './Product.css';

const FEATURE_ICONS = {
  courses: <><path d="M3 7l9-4 9 4-9 4-9-4z" /><path d="M7 9v5c0 1.7 2.2 3 5 3s5-1.3 5-3V9" /><path d="M21 7v6" /></>,
  personal: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></>,
  research: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.3-4.3" /><path d="M11 8v6M8 11h6" /></>,
  forms: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16l1.5 1.5L14 14" /></>,
};
const LOCK = <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>;
const PRINCIPLE_ICONS = [
  <><path d="M7 11V6a1.5 1.5 0 0 1 3 0v5M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.4-1.8L7 13.5" /></>,
  <><path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8M12 18v3M7 9h4M7 13h7" /></>,
  <><path d="M4 12a8 8 0 0 1 14-5.3L20 8" /><path d="M20 4v4h-4" /><path d="M20 12a8 8 0 0 1-14 5.3L4 16" /><path d="M4 20v-4h4" /></>,
];

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

/** askAcross product page (#askacross): what it is, what it does, how it works and why to trust it. */
export default function Product() {
  const [tab, setTab] = useState(0);
  const tabsRef = useRef(null);
  const feature = FEATURES[tab];
  const jump = (id) => scrollToTarget(document.getElementById(id));

  const onTabKey = (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let next = null;
    if (dir) next = (tab + dir + FEATURES.length) % FEATURES.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = FEATURES.length - 1;
    if (next === null) return;
    e.preventDefault();
    setTab(next);
    tabsRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  return (
    <main className="product" id="top">
      {/* Hero */}
      <section className="pp-hero" id="askacross" data-sec aria-labelledby="pp-title">
        <div className="wrap">
          <div className="pp-copy">
            <div className="kicker mono">Our Product · For The Across eCampus</div>
            <h1 id="pp-title"><span className="pp-name">{PRODUCT.name}</span><span className="thin">{PRODUCT.tagline}</span></h1>
            <p className="lede">{PRODUCT.lede}</p>
            <div className="row">
              <Button onClick={() => jump('pp-features')} arrow magnetic>See It In Action</Button>
            </div>
          </div>
          <div className="pp-visual">
            <span className="pp-glow" aria-hidden="true" />
            <ChatMock scenes={FEATURES} loop steps label="askAcross walkthrough: four example conversations" />
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="pp-stats" aria-label="askAcross in numbers">
        <div className="wrap">
          <ul>
            {STATS.map((s) => (
              <li key={s.label}>
                <span className="n">{s.prefix}<CountUp to={s.n} /></span>
                <span className="l">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before / after */}
      <section className="chapter" aria-labelledby="pp-why">
        <div className="wrap">
          <Reveal>
            <ChapterLabel n="01">Why askAcross</ChapterLabel>
            <h2 className="ch-title" id="pp-why">The eCampus Has Everything. <mark className="hl">Finding It</mark> Was The Hard Part.</h2>
            <p className="ch-intro">
              Nine universities offer courses, learning units, micro-credentials and research. Until now, finding the right
              one meant a lot of clicking, in a foreign language, across institutions.
            </p>
          </Reveal>
          <div className="pp-vs">
            <Reveal className="vs-col before">
              <span className="vs-k">Without askAcross</span>
              <ul>{PAINS.map((p) => <li key={p}>{p}</li>)}</ul>
            </Reveal>
            <span className="vs-arrow" aria-hidden="true">→</span>
            <Reveal className="vs-col after" delay={90}>
              <span className="vs-k">With askAcross</span>
              <ul>{GAINS.map((p) => <li key={p}>{p}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features with live demo */}
      <section className="chapter flush" id="pp-features" aria-labelledby="pp-feat-title">
        <div className="wrap">
          <Reveal>
            <ChapterLabel n="02">Features</ChapterLabel>
            <h2 className="ch-title" id="pp-feat-title">Four Assistants. One Button.</h2>
            <p className="ch-intro">Pick a feature to see how askAcross answers.</p>
          </Reveal>
          <div className="pp-feat">
            <div className="ftabs" role="tablist" aria-label="askAcross features" aria-orientation="vertical" ref={tabsRef} onKeyDown={onTabKey}>
              {FEATURES.map((f, i) => (
                <button
                  key={f.id} type="button" role="tab" id={`ft-${f.id}`} aria-controls="ft-panel" aria-selected={i === tab}
                  tabIndex={i === tab ? 0 : -1} className={`ftab${i === tab ? ' on' : ''}`} onClick={() => setTab(i)}
                >
                  <span className="fic"><Icon>{FEATURE_ICONS[f.id]}</Icon></span>
                  <span className="ftxt">
                    <span className="ft">{f.title}</span>
                    <span className="fp">{f.promise}</span>
                    <span className="fd">{f.text}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="fpanel" id="ft-panel" role="tabpanel" aria-labelledby={`ft-${feature.id}`}>
              <ChatMock key={feature.id} scenes={[feature]} label={`askAcross ${feature.title} example`} />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="chapter" aria-labelledby="pp-how">
        <div className="wrap">
          <Reveal>
            <ChapterLabel n="03">How It Works</ChapterLabel>
            <h2 className="ch-title" id="pp-how">Ask. Search. You Decide.</h2>
          </Reveal>
          <ol className="pp-steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 80}>
                <span className="sn">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Trust */}
      <section className="chapter flush" aria-labelledby="pp-trust">
        <div className="wrap">
          <Reveal>
            <ChapterLabel n="04">Built On Trust</ChapterLabel>
            <h2 className="ch-title" id="pp-trust">Smart, But Never In Charge.</h2>
            <p className="ch-intro">An assistant for a university has to be careful with people's data and honest about its answers. These rules are part of the design, not an add-on.</p>
          </Reveal>
          <Reveal className="privacy" aria-labelledby="pv-title">
            <div className="pv-head">
              <span className="pv-ic"><Icon>{LOCK}</Icon></span>
              <div>
                <h3 id="pv-title">Privacy By Design</h3>
                <p>Personal data never reaches the language model. This is what happens when you ask about researchers:</p>
              </div>
            </div>
            <ol className="pv-flow">
              {PRIVACY_FLOW.map((f, i) => (
                <li key={f.k} className={f.masked ? 'ai' : undefined}>
                  <span className="pn">{i + 1}</span>
                  <span className="pk">{f.k}</span>
                  <span className="pv">{f.v}{f.masked && <em>No Name</em>}</span>
                  {f.sub && <span className="ps">{f.sub}</span>}
                </li>
              ))}
            </ol>
          </Reveal>
          <ul className="tr-grid">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 60}>
                <span className="tic"><Icon>{PRINCIPLE_ICONS[i]}</Icon></span>
                <b>{p.t}</b>
                <span>{p.d}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Audiences */}
      <section className="chapter" aria-labelledby="pp-who">
        <div className="wrap">
          <Reveal>
            <ChapterLabel n="05">Made For</ChapterLabel>
            <h2 className="ch-title" id="pp-who">Everyone On The eCampus.</h2>
          </Reveal>
          <div className="pp-aud">
            {AUDIENCES.map((a, i) => (
              <Reveal key={a.who} className="aud" delay={i * 70}>
                <h3>{a.who}</h3>
                <blockquote>{a.q}</blockquote>
                <p>{a.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="chapter flush pp-cta-wrap" aria-labelledby="pp-cta">
        <div className="wrap">
          <Reveal className="pp-cta">
            <h2 id="pp-cta">Bring askAcross To Your Campus.</h2>
            <p>See it live at Pitch 3, or tell us what your students and teachers should be able to ask.</p>
            <div className="row">
              <Button href="#contact" arrow magnetic>Talk To Us</Button>
              <Button onClick={() => jump('pp-features')} variant="ghost">Try The Demo Again</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
