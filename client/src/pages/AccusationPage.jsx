import CaseBreadcrumb from '../components/layout/CaseBreadcrumb.jsx';
import Notice from '../components/common/Notice.jsx';
import SuspectPicker from '../components/suspects/SuspectPicker.jsx';

export default function AccusationPage({ caseFile, selectedId, error, onSelect, onReview, onBackToEvidence, onHome }) {
  return (
    <>
      <CaseBreadcrumb current="YOUR ACCUSATION" caseFile={caseFile} onBack={onHome} />
      <section className="case-page accuse-page">
        <div className="case-title-block"><span className="step-tag">FINAL DECISION</span><h1>Who’s responsible?</h1><p>Choose the person your evidence points to. You’ll confirm your accusation before the case is revealed.</p></div>
        <SuspectPicker suspects={caseFile.suspects} selectedId={selectedId} onSelect={onSelect} />
        <Notice>{error}</Notice>
        <div className="case-cta"><button className="text-button" onClick={onBackToEvidence}>← Back to evidence</button><button className="primary-button" disabled={!selectedId} onClick={onReview}>Review accusation <span>→</span></button></div>
      </section>
    </>
  );
}
