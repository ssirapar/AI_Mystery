import CaseBreadcrumb from '../components/layout/CaseBreadcrumb.jsx';
import EvidenceCard from '../components/evidence/EvidenceCard.jsx';
import EvidenceDetail from '../components/evidence/EvidenceDetail.jsx';
import EvidenceFilters from '../components/investigation/EvidenceFilters.jsx';

export default function EvidencePage({ caseFile, filter, activeEvidence, onFilter, onSelectEvidence, onChooseSuspect, onHome }) {
  const shownEvidence = caseFile.evidence.filter(item => filter === 'all' || item.type === filter);
  return (
    <>
      <CaseBreadcrumb current="EVIDENCE ROOM" caseFile={caseFile} onBack={onHome} />
      <section className="case-page evidence-page">
        <div className="section-heading evidence-heading"><div><span className="step-tag">CASE MATERIALS · SYNTHETIC</span><h1>Evidence room</h1></div><span className="muted-count">{caseFile.evidence.length} ITEMS</span></div>
        <div className="evidence-layout">
          <EvidenceFilters evidence={caseFile.evidence} activeFilter={filter} onChange={onFilter} />
          <div className="evidence-content">
            <div className="evidence-list">
              {shownEvidence.map(item => <EvidenceCard key={item.id} item={item} selected={activeEvidence?.id === item.id} onSelect={onSelectEvidence} />)}
              {!shownEvidence.length && <div className="empty-state">No evidence in this category.</div>}
            </div>
            <EvidenceDetail item={activeEvidence} />
          </div>
        </div>
        <div className="case-cta"><div><strong>Ready to make your case?</strong><span>Review every clue before choosing a suspect.</span></div><button className="primary-button" onClick={onChooseSuspect}>Choose a suspect <span>→</span></button></div>
      </section>
    </>
  );
}
