import CaseBreadcrumb from '../components/layout/CaseBreadcrumb.jsx';
import SuspectCard from '../components/suspects/SuspectCard.jsx';

export default function BriefingPage({ caseFile, onHome, onEnterEvidence }) {
  return (
    <>
      <CaseBreadcrumb current="BRIEFING" caseFile={caseFile} onBack={onHome} />
      <section className="case-page">
        <div className="case-title-block"><span className="step-tag">CASE BRIEFING · {caseFile.difficulty?.toUpperCase()}</span><h1>{caseFile.title}</h1><p>{caseFile.briefing}</p></div>
        <div className="suspect-section">
          <div className="section-heading"><div><span className="step-tag">PERSONS OF INTEREST</span><h2>Who was there?</h2></div><span className="muted-count">{caseFile.suspects.length} PROFILES</span></div>
          <div className="suspect-grid">{caseFile.suspects.map((suspect, index) => <SuspectCard key={suspect.id} suspect={suspect} index={index} />)}</div>
        </div>
        <div className="case-cta"><div><strong>Keep an open mind.</strong><span>The evidence room holds the full picture.</span></div><button className="primary-button" onClick={onEnterEvidence}>Enter evidence room <span>→</span></button></div>
      </section>
    </>
  );
}
