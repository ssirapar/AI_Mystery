export default function Brand({ onHome }) {
  return (
    <button className="brand" onClick={onHome} aria-label="Casefile home">
      <span className="brand-mark">C</span>
      <span>CASEFILE <small>AN AI MYSTERY ROOM</small></span>
    </button>
  );
}
