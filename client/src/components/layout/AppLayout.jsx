import Brand from '../common/Brand.jsx';

export default function AppLayout({ children, caseFile, page, onHome }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Brand onHome={onHome} />
        <div className="top-meta">
          <span className="live-dot" /> FICTIONAL CASEWORK <span className="top-divider" />
          <span className="case-number">{caseFile ? `CASE ${caseFile.id.slice(-6).toUpperCase()}` : 'A MYSTERY, YOURS TO SOLVE'}</span>
        </div>
        {page !== 'home' && <button className="top-action" onClick={onHome}>+ <span>New mystery</span></button>}
      </header>
      <main>{children}</main>
      <footer>
        <span>CASEFILE <small>AN AI MYSTERY ROOM</small></span>
        <span>ALL CASES AND EVIDENCE ARE FICTIONAL</span>
        <span>BUILT FOR CURIOUS MINDS <b>✦</b></span>
      </footer>
    </div>
  );
}
