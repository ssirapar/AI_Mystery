const allowedTypes = new Set(['message','witness_statement','document','image','cctv','access_log']);

export function validateMystery(data, suspectCount = 4) {
  const issues = [];
  if (!data || typeof data !== 'object') return ['Response must be an object'];
  if (!data.title || !data.briefing) issues.push('Missing title or briefing');
  if (!Array.isArray(data.suspects) || data.suspects.length < 3 || data.suspects.length > 5 || data.suspects.length !== suspectCount) issues.push('Suspect count is invalid');
  if (!Array.isArray(data.evidence) || data.evidence.length < 5 || data.evidence.length > 10) issues.push('Evidence count is invalid');
  if (!Array.isArray(data.timeline)) issues.push('Timeline must be an array');
  const suspects = data.suspects || [];
  const evidence = data.evidence || [];
  const suspectIds = new Set(suspects.map(item => item.id));
  const evidenceIds = new Set(evidence.map(item => item.id));
  if (suspectIds.size !== suspects.length || suspects.some(s => !s.id || !s.name || !s.role || !s.publicDescription)) issues.push('Suspect IDs or fields are invalid');
  if (!suspectIds.has(data.solution?.culpritId)) issues.push('Culprit must be a valid suspect');
  if (!data.solution?.motive || !data.solution?.method || !data.solution?.explanation) issues.push('Solution fields are incomplete');
  if (evidenceIds.size !== evidence.length || evidence.some(e => !e.id || !e.title || !allowedTypes.has(e.type) || !e.content)) issues.push('Evidence IDs or fields are invalid');
  if (evidence.some(e => e.eventTime && Number.isNaN(Date.parse(e.eventTime)))) issues.push('Evidence timestamps must be valid dates');
  const decisiveIds = data.solution?.decisiveEvidenceIds || [];
  if (new Set(decisiveIds).size < 3 || decisiveIds.some(id => !evidenceIds.has(id))) issues.push('Need at least three distinct valid decisive evidence references');
  if (evidence.some(e => (e.relatedSuspectIds || []).some(id => !suspectIds.has(id)))) issues.push('Evidence references an unknown suspect');
  if (data.solution?.redHerringExplanations?.some(r => !suspectIds.has(r.suspectId))) issues.push('Red herring references an unknown suspect');
  return issues;
}

export function toPublicCase(record) {
  const value = typeof record.toObject === 'function' ? record.toObject() : record;
  return {
    id: String(value._id || value.id), title: value.title, scenario: value.scenario,
    genre: value.genre, difficulty: value.difficulty, tone: value.tone, briefing: value.briefing,
    suspects: (value.suspects || []).map(s => ({ id:s.id, name:s.name, role:s.role, publicDescription:s.publicDescription, ...(s.portraitUrl ? {portraitUrl:s.portraitUrl} : {}) })),
    evidence: (value.evidence || []).map(e => ({ id:e.id, title:e.title, type:e.type, summary:e.summary, content:e.content, eventTime:e.eventTime || null, sourceLabel:e.sourceLabel, assetStatus:e.assetStatus, ...(e.assetUrl ? {assetUrl:e.assetUrl} : {}) })),
    timeline: value.timeline || [], generationSource: value.generationSource, status: value.status
  };
}

export function toReveal(solution, timeline = []) {
  return { culpritId: solution.culpritId, motive: solution.motive, method: solution.method, explanation: solution.explanation,
    timeline: solution.timeline || timeline, decisiveEvidenceIds: solution.decisiveEvidenceIds, redHerringExplanations: solution.redHerringExplanations,
    fairnessCheck: solution.fairnessCheck };
}
