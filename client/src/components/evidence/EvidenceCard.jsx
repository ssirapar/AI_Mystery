const typeMarks = {
  message: 'MSG', document: 'DOC', image: 'IMG', cctv: 'CAM',
  witness_statement: 'WIT', access_log: 'LOG'
};

export default function EvidenceCard({ item, selected = false, onSelect }) {
  return (
    <button
      type="button"
      className={`evidence-card ${selected ? 'selected' : ''}`}
      aria-pressed={selected}
      onClick={() => onSelect(item)}
    >
      <span className="evidence-icon" aria-hidden="true">{typeMarks[item.type] || 'CLUE'}</span>
      <span className="evidence-info">
        <strong>{item.title}</strong>
        <small>{item.sourceLabel} · {item.type.replaceAll('_', ' ')}</small>
        <span>{item.summary}</span>
      </span>
      <span className="evidence-arrow" aria-hidden="true">↗</span>
    </button>
  );
}
