import Notice from '../common/Notice.jsx';
import Spinner from '../common/Spinner.jsx';

export default function ConfirmModal({ suspect, busy, error, onCancel, onSubmit }) {
  if (!suspect) return null;
  return (
    <div className="modal-backdrop" role="presentation">
      <section className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <button className="modal-close" onClick={onCancel} aria-label="Close">×</button>
        <span className="step-tag">FINAL ACCUSATION</span>
        <h2 id="confirm-title">You’re accusing<br /><em>{suspect.name}</em></h2>
        <p>Once submitted, the solution and full explanation will be revealed.</p>
        <Notice>{error}</Notice>
        <div className="modal-actions">
          <button className="secondary-button" onClick={onCancel}>Think again</button>
          <button className="primary-button" disabled={busy} onClick={onSubmit}>
            {busy ? <Spinner label="Evaluating…" /> : 'Submit accusation'} <span>→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
