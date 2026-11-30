import { useEffect, useState } from 'react';

const STORAGE_KEY = 'mysteryCase';

function readSavedCase() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    sessionStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function useSessionCase() {
  const [caseFile, setCaseFile] = useState(readSavedCase);

  useEffect(() => {
    try {
      if (caseFile) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(caseFile));
      else sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // The case remains usable in memory if browser storage is unavailable.
    }
  }, [caseFile]);

  return [caseFile, setCaseFile];
}
