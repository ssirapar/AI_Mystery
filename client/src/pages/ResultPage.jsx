import CaseBreadcrumb from '../components/layout/CaseBreadcrumb.jsx';

export default function ResultPage({ caseFile, result, busy, onOpenEvidence, onReplay, onNewCase, onHome }) {
  const reveal = result.solutionReveal;
  const culprit = caseFile.suspects.find(suspect => suspect.id === reveal.culpritId);
  const suspectName = id => caseFile.suspects.find(suspect => suspect.id === id)?.name || id;
  const evidenceName = id => caseFile.evidence.find(item => item.id === id)?.title || id;

  return (
    <>
      <CaseBreadcrumb current="CASE REVEALED" caseFile={caseFile} onBack={onHome} />
      <section className="case-page result-page">
        <div className={`result-banner ${result.correct ? 'solved' : ''}`}>
          <span className="result-symbol">{result.correct ? '✳' : '↗'}</span>
          <div><span className="step-tag">INVESTIGATION COMPLETE</span><h1>{result.correct ? 'Case solved.' : 'Not quite.'}</h1><p>{result.correct ? 'Your read of the evidence was right.' : 'The evidence points somewhere else. Review the full case below.'}</p></div>
        </div>
        <section className="reveal-card">
          <span className="step-tag">THE SOLUTION</span><h2>{culprit?.name || 'Unknown suspect'}</h2>
          <div className="reveal-facts"><div><span>MOTIVE</span><p>{reveal.motive}</p></div><div><span>METHOD</span><p>{reveal.method}</p></div></div>
          <div className="reveal-explanation"><span>HOW THE CLUES FIT</span><p>{reveal.explanation}</p></div>
          <div className="reveal-explanation"><span>CASE TIMELINE</span>{reveal.timeline?.map((entry, index) => <p key={`${entry.time}-${index}`}><strong>{entry.time}</strong> — {entry.event}</p>)}</div>
          <div className="decisive-list"><span>DECISIVE EVIDENCE</span>{reveal.decisiveEvidenceIds.map(id => <button key={id} onClick={() => onOpenEvidence(caseFile.evidence.find(item => item.id === id))}>↗ {evidenceName(id)}</button>)}</div>
          {reveal.redHerringExplanations?.length > 0 && <div className="reveal-explanation"><span>RED HERRINGS</span>{reveal.redHerringExplanations.map((entry, index) => <p key={`${entry.suspectId}-${index}`}><strong>{suspectName(entry.suspectId)}:</strong> {entry.explanation}</p>)}</div>}
          <div className="fairness-note"><span>✳ FAIR PLAY CHECK</span><p>{reveal.fairnessCheck}</p></div>
        </section>
        <div className="case-cta"><button className="text-button" onClick={() => onOpenEvidence(null)}>Review evidence</button><div className="action-group"><button className="secondary-button" disabled={busy} onClick={onReplay}>Replay this case</button><button className="primary-button" onClick={onNewCase}>New mystery <span>↗</span></button></div></div>
      </section>
    </>
  );
}
