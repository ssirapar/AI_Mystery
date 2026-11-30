import CaseBreadcrumb from '../components/layout/CaseBreadcrumb.jsx';
import Notice from '../components/common/Notice.jsx';
import Spinner from '../components/common/Spinner.jsx';

const example = 'A celebrated chef’s handwritten recipe book disappears from a locked restaurant office during the final service of the season.';
const starters = [
  ['Missing object', 'A valuable object vanished from a locked place during a busy event. Three people had a reason to be nearby, and a small detail in the timeline does not add up.'],
  ['Workplace secret', 'A private message appeared on the office noticeboard before an important announcement. Several coworkers had access, but one person knows a detail they should not know.'],
  ['Locked-room mystery', 'A guest disappeared from a historic hotel during a storm. The doors were watched, the clocks disagree, and each witness remembers one part of the night differently.']
];

export default function CreateMysteryPage({ form, busy, error, onFormChange, onCreate, onDemo, onHome }) {
  const update = (key, value) => onFormChange(current => ({ ...current, [key]: value }));
  return (
    <>
      <CaseBreadcrumb current="CREATE A MYSTERY" backLabel="HOME" onBack={onHome} scene />
      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-rule" /> THE EVIDENCE IS ALL THERE</div>
        <h1>Every detail<br />has a <em>story.</em></h1>
        <p className="hero-copy">Step into a fictional investigation. Follow the evidence.<br className="desktop-only" /> Decide who’s responsible.</p>
      </section>
      <section className="create-layout">
        <div className="create-main panel">
          <div className="panel-heading"><div><span className="step-tag">01 / CASE SETUP</span><h2>Set the scene</h2></div><span className="panel-index">INVESTIGATION INTAKE</span></div>
          <label className="field-label" htmlFor="scenario">YOUR SCENE <span>REQUIRED · 30–1,000 CHARACTERS</span></label>
          <textarea className="scenario-input" id="scenario" value={form.scenario} onChange={event => update('scenario', event.target.value)} maxLength={1000} minLength={30} placeholder="What happened? Where did it happen? Who had a reason to be there? Add one unusual detail investigators can follow…" />
          <div className="textarea-foot"><span>Start with the event, place, and one suspicious detail.</span><span className={form.scenario.length < 30 ? 'counter' : ''}>{form.scenario.length} / 1,000</span></div>
          <div className="scene-prompts"><span>Need a starting point?</span>{starters.map(([label, text]) => <button type="button" key={label} onClick={() => update('scenario', text)}>{label}</button>)}</div>
          <div className="options-grid">
            <label><span className="field-label">GENRE</span><select value={form.genre} onChange={event => update('genre', event.target.value)}><option value="classic_detective">Classic detective</option><option value="heist">Heist</option><option value="missing_item">Missing item</option><option value="cyber_mystery">Cyber mystery</option><option value="workplace_mystery">Workplace mystery</option><option value="other">Other</option></select></label>
            <label><span className="field-label">DIFFICULTY</span><select value={form.difficulty} onChange={event => update('difficulty', event.target.value)}><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
            <label><span className="field-label">TONE</span><select value={form.tone} onChange={event => update('tone', event.target.value)}><option value="serious">Serious</option><option value="lighthearted">Lighthearted</option><option value="noir">Noir</option></select></label>
            <label><span className="field-label">SUSPECTS</span><select value={form.suspectCount} onChange={event => update('suspectCount', event.target.value)}><option value="3">3 suspects</option><option value="4">4 suspects</option><option value="5">5 suspects</option></select></label>
          </div>
          <Notice>{error}</Notice>
          <div className="form-actions">
            <button className="text-button" onClick={() => update('scenario', example)}>↗ <span>Use an example</span></button>
            <button className="primary-button" disabled={busy || form.scenario.trim().length < 30} onClick={onCreate}>
              {busy ? <Spinner label="Building your case…" /> : 'Create investigation'} <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="form-note"><span className="icon">✳</span> Cases are fictional and generated for play. No real people or private messages.</p>
        </div>
        <aside className="side-note">
          <div className="note-top"><span className="note-stamp">FIELD NOTE 001</span><span className="note-star">✳</span></div>
          <div className="note-rule" /><h3>A good mystery<br />plays fair.</h3>
          <p>Each suspect gets a believable reason to be involved. The culprit can be found by comparing at least three clear clues across the timeline.</p>
          <div className="note-categories"><span>YOUR SIX CLUE TYPES</span><div>Messages <i>·</i> Documents <i>·</i> Images <i>·</i> CCTV <i>·</i> Witnesses <i>·</i> Access logs</div></div>
          <div className="note-bottom"><span>THE INVESTIGATOR’S RULE</span><span>✦</span></div>
          <button className="demo-link" disabled={busy} onClick={onDemo}>Try the prebuilt demo <span>→</span></button>
        </aside>
      </section>
    </>
  );
}
