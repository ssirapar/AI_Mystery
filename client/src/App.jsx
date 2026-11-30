import { useState } from 'react';
import { createDemoMystery, createMystery, replayMystery, submitAccusation } from './api/mysteryApi.js';
import AppLayout from './components/layout/AppLayout.jsx';
import ConfirmModal from './components/layout/ConfirmModal.jsx';
import { useSessionCase } from './hooks/useSessionCase.js';
import AccusationPage from './pages/AccusationPage.jsx';
import BriefingPage from './pages/BriefingPage.jsx';
import CreateMysteryPage from './pages/CreateMysteryPage.jsx';
import EvidencePage from './pages/EvidencePage.jsx';
import HomePage from './pages/HomePage.jsx';
import ResultPage from './pages/ResultPage.jsx';

const initialForm = { scenario: '', genre: 'classic_detective', difficulty: 'medium', tone: 'serious', suspectCount: '4' };

export default function App() {
  const [caseFile, setCaseFile] = useSessionCase();
  const [result, setResult] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [activeEvidence, setActiveEvidence] = useState(null);
  const [selectedSuspectId, setSelectedSuspectId] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [page, setPage] = useState(() => caseFile ? 'briefing' : 'home');

  async function createCase(demo = false) {
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const item = demo ? await createDemoMystery() : await createMystery({
        ...form,
        suspectCount: Number(form.suspectCount)
      });
      if (!item.id || !Array.isArray(item.suspects) || !Array.isArray(item.evidence)) {
        throw new Error('The server response did not include a complete case. Please try again.');
      }
      setCaseFile(item);
      setPage('briefing');
      setSelectedSuspectId('');
      setFilter('all');
      setActiveEvidence(null);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function accuse() {
    if (!caseFile || !selectedSuspectId) return;
    setBusy(true);
    setError('');
    try {
      const answer = await submitAccusation(caseFile.id, selectedSuspectId);
      setResult(answer);
      setPage('result');
      setConfirm(false);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function replay() {
    if (!caseFile) return;
    setBusy(true);
    setError('');
    try {
      const item = await replayMystery(caseFile.id);
      setCaseFile(item);
      setResult(null);
      setSelectedSuspectId('');
      setActiveEvidence(null);
      setPage('briefing');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  function newCase() {
    setCaseFile(null);
    setResult(null);
    setSelectedSuspectId('');
    setActiveEvidence(null);
    setError('');
    setPage('home');
  }

  const selectedSuspect = caseFile?.suspects.find(suspect => suspect.id === selectedSuspectId);

  return (
    <AppLayout caseFile={caseFile} page={page} onHome={newCase}>
      {page === 'home' && <HomePage error={error} busy={busy} onCreate={() => { setError(''); setPage('create'); }} onDemo={() => createCase(true)} />}
      {page === 'create' && <CreateMysteryPage form={form} busy={busy} error={error} onFormChange={setForm} onCreate={() => createCase(false)} onDemo={() => createCase(true)} onHome={() => setPage('home')} />}
      {caseFile && page === 'briefing' && <BriefingPage caseFile={caseFile} onHome={() => setPage('briefing')} onEnterEvidence={() => setPage('evidence')} />}
      {caseFile && page === 'evidence' && <EvidencePage caseFile={caseFile} filter={filter} activeEvidence={activeEvidence} onFilter={setFilter} onSelectEvidence={setActiveEvidence} onChooseSuspect={() => { setSelectedSuspectId(''); setPage('accuse'); }} onHome={() => setPage('briefing')} />}
      {caseFile && page === 'accuse' && <AccusationPage caseFile={caseFile} selectedId={selectedSuspectId} error={error} onSelect={setSelectedSuspectId} onReview={() => { setError(''); setConfirm(true); }} onBackToEvidence={() => setPage('evidence')} onHome={() => setPage('briefing')} />}
      {caseFile && result && page === 'result' && <ResultPage caseFile={caseFile} result={result} busy={busy} onOpenEvidence={item => { setActiveEvidence(item); setFilter('all'); setPage('evidence'); }} onReplay={replay} onNewCase={newCase} onHome={() => setPage('briefing')} />}
      {confirm && caseFile && <ConfirmModal suspect={selectedSuspect} busy={busy} error={error} onCancel={() => { setConfirm(false); setError(''); }} onSubmit={accuse} />}
    </AppLayout>
  );
}
