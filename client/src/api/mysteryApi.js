import { requestJson } from './apiClient.js';

const apiBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const mysteriesUrl = `${apiBase}/api/mysteries`;

export function createMystery(options) {
  return requestJson(mysteriesUrl, {
    method: 'POST',
    body: JSON.stringify(options)
  });
}

export function createDemoMystery() {
  return requestJson(`${mysteriesUrl}/demo`, { method: 'POST', body: '{}' });
}

export function submitAccusation(caseId, suspectId) {
  return requestJson(`${mysteriesUrl}/${caseId}/guess`, {
    method: 'POST',
    body: JSON.stringify({ suspectId })
  });
}

export function replayMystery(caseId) {
  return requestJson(`${mysteriesUrl}/${caseId}/replay`, {
    method: 'POST',
    body: '{}'
  });
}
