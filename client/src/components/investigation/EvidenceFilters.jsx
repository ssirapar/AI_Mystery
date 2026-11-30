const filters = [
  ['all', 'All evidence'], ['message', 'Messages'], ['document', 'Documents'],
  ['image', 'Images'], ['cctv', 'CCTV'], ['witness_statement', 'Witness statements'],
  ['access_log', 'Access logs']
];

export default function EvidenceFilters({ evidence, activeFilter, onChange }) {
  return (
    <aside className="filter-rail">
      <span className="field-label">SORT BY TYPE</span>
      {filters.map(([id, label]) => (
        <button
          type="button"
          className={`filter-button ${activeFilter === id ? 'active' : ''}`}
          key={id}
          aria-pressed={activeFilter === id}
          onClick={() => onChange(id)}
        >
          <span aria-hidden="true">{id === 'all' ? '•' : label.slice(0, 1)}</span>
          {label}
          <b>{id === 'all' ? evidence.length : evidence.filter(item => item.type === id).length}</b>
        </button>
      ))}
    </aside>
  );
}
