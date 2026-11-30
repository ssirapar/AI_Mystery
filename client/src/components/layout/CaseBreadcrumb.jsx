export default function CaseBreadcrumb({ current, caseFile, onBack, backLabel = 'CASE FILE', scene = false }) {
  return (
    <div className="case-crumb">
      <button onClick={onBack}>{backLabel}</button><span>/</span><span>{current}</span>
      <span className="crumb-spacer" />
      {scene
        ? <span className="source-chip">YOUR SCENE</span>
        : <span className={`source-chip ${caseFile?.generationSource === 'demo' ? 'demo' : ''}`}>
            {caseFile?.generationSource === 'demo' ? 'PREBUILT DEMO' : 'FICTIONAL CASE'}
          </span>}
    </div>
  );
}
