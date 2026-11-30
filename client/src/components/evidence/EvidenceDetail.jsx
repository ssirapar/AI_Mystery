export default function EvidenceDetail({ item }) {
  if (!item) {
    return (
      <article className="evidence-detail">
        <div className="detail-placeholder">
          <span>↖</span><strong>Select an item</strong>
          <p>Choose evidence from the list to examine it closely.</p>
        </div>
      </article>
    );
  }

  const messages = Array.isArray(item.content?.messages) ? item.content.messages : null;
  const contentText = item.content?.text || item.content?.description || JSON.stringify(item.content, null, 2);

  return (
    <article className="evidence-detail">
      <span className="step-tag">{item.type.replaceAll('_', ' ')} · {item.id.toUpperCase()}</span>
      <h2>{item.title}</h2>
      <p className="detail-source">
        {item.sourceLabel}{item.eventTime && ` · ${new Date(item.eventTime).toLocaleString()}`}
      </p>
      <div className="detail-paper">
        {item.type === 'cctv' && <img className="evidence-illustration" src="/media/cctv-simulation.svg" alt="Illustration of a simulated CCTV record" />}
        {item.type === 'image' && <img className="evidence-illustration" src={item.assetUrl || '/media/image-placeholder.svg'} alt={item.assetUrl ? 'Generated fictional image evidence' : 'Placeholder; no image was generated'} />}
        {messages
          ? messages.map((message, index) => (
              <div className="chat-line" key={`${message.sender}-${index}`}>
                <span>{message.sender}<small>{message.time}</small></span>
                <p>{message.text}</p>
              </div>
            ))
          : <p>{item.type === 'image' && !item.assetUrl ? 'Image unavailable — no image was generated.' : contentText}</p>}
        {item.type === 'cctv' && <span className="synthetic-label">SIMULATED CCTV RECORD · NO VIDEO FOOTAGE</span>}
      </div>
      <div className="detail-summary"><span>OBSERVATION</span><p>{item.summary}</p></div>
      <span className="fiction-label">FICTIONAL EVIDENCE · CREATED FOR THIS CASE</span>
    </article>
  );
}
