import Notice from '../components/common/Notice.jsx';

export default function HomePage({ error, busy, onCreate, onDemo }) {
  return (
    <>
      <Notice>{error}</Notice>
      <section className="home-hero">
        <div className="home-copy">
          <div className="eyebrow"><span className="eyebrow-rule" /> YOUR NEXT GREAT DETECTIVE STORY</div>
          <h1>A mystery made<br />for <em>your mind.</em></h1>
          <p>Step into a world of secrets, follow the clues, and decide what really happened. Every case is yours to shape and solve.</p>
          <button className="primary-button home-cta" onClick={onCreate}><span>Create a mystery</span><b aria-hidden="true">→</b></button>
          <div className="home-proof"><span>✦</span> Build a case in minutes <i /> No experience needed <i /> Just curiosity</div>
        </div>
        <div className="home-art">
          <img src="/media/investigation-desk.svg" alt="A detective's desk with case notes and a magnifying glass" />
          <span className="art-caption"><span className="live-dot" /> CASE 01 · THE FIRST CLUE IS YOURS</span>
        </div>
      </section>
      <section className="home-intro">
        <div><span className="step-tag">A ROOM FULL OF POSSIBILITIES</span><h2>Think like a detective.<br /><em>Play like it matters.</em></h2></div>
        <p>Invent a strange disappearance, a suspicious heist, or a secret hiding in plain sight. Casefile turns your idea into a story with people to question, evidence to inspect, and an answer waiting at the end.</p>
      </section>
      <section className="home-features">
        <article className="feature-card">
          <img src="/media/cctv-simulation.svg" alt="A fictional CCTV-style clue from a mystery case" />
          <div><span className="step-tag">01 / SET THE SCENE</span><h3>Your idea starts it all.</h3><p>Choose a premise, mood, and challenge. Your imagination sets the investigation in motion.</p></div>
        </article>
        <article className="feature-card feature-text-card">
          <div className="feature-number">02</div>
          <div><span className="step-tag">FOLLOW THE TRAIL</span><h3>Every detail can matter.</h3><p>Read witness statements, compare timelines, and examine the little things others might miss.</p><button className="text-button" onClick={onCreate}>Start your investigation <span>→</span></button></div>
        </article>
        <article className="feature-card feature-text-card">
          <div className="feature-number pink">03</div>
          <div><span className="step-tag">MAKE YOUR CALL</span><h3>Trust your instincts.</h3><p>Choose a suspect, reveal the solution, and see how the clues fit together.</p><button className="text-button" disabled={busy} onClick={onDemo}>Try a ready-made case <span>→</span></button></div>
        </article>
      </section>
      <section className="home-bottom">
        <div><span className="step-tag">THE CASE IS WAITING</span><h2>Ready to follow a clue?</h2><p>Your first investigation is only one idea away.</p></div>
        <button className="primary-button" onClick={onCreate}>Create a mystery <span>→</span></button>
      </section>
    </>
  );
}
