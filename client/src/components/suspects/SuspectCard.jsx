export default function SuspectCard({ suspect, index }) {
  return (
    <article className="suspect-card">
      <div className="suspect-top">
        <span className="suspect-avatar">{String(index + 1).padStart(2, '0')}</span>
        <span className="suspect-mark">{suspect.name.split(' ').map(part => part[0]).join('')}</span>
      </div>
      <h3>{suspect.name}</h3>
      <span className="suspect-role">{suspect.role}</span>
      <p>{suspect.publicDescription}</p>
    </article>
  );
}
