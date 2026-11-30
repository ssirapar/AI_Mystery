export default function SuspectPicker({ suspects, selectedId, onSelect }) {
  return (
    <div className="accuse-grid">
      {suspects.map((suspect, index) => (
        <button
          key={suspect.id}
          className={`accuse-card ${selectedId === suspect.id ? 'chosen' : ''}`}
          aria-pressed={selectedId === suspect.id}
          onClick={() => onSelect(suspect.id)}
        >
          <span className="suspect-avatar">{String(index + 1).padStart(2, '0')}</span>
          <span><strong>{suspect.name}</strong><small>{suspect.role}</small></span>
          <span className="radio-dot" />
        </button>
      ))}
    </div>
  );
}
