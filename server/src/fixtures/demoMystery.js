export const demoMystery = {
  title: 'The Vanishing First Edition',
  scenario: 'A rare first edition disappeared from a locked reading room during the museum’s evening reception.',
  genre: 'classic_detective', difficulty: 'medium', tone: 'noir',
  briefing: 'At 8:40 PM, the museum’s most valuable book was found missing from its display case. The room was locked during the reception, and four people had a reason to be near it. The case log shows no forced entry. Study the timeline and the evidence before making an accusation.',
  suspects: [
    { id: 'suspect_1', name: 'Mara Voss', role: 'Curator', publicDescription: 'Responsible for the exhibition and its access log. She says she left the gallery before the reception ended.' },
    { id: 'suspect_2', name: 'Elliot Crane', role: 'Security guard', publicDescription: 'Watched the east corridor. He reported a brief camera outage shortly before the book vanished.' },
    { id: 'suspect_3', name: 'Nina Park', role: 'Restoration specialist', publicDescription: 'Handled the book earlier that week and knows how its display case works.' },
    { id: 'suspect_4', name: 'Theo Bell', role: 'Event photographer', publicDescription: 'Moved between the gallery and the lobby taking portraits throughout the reception.' }
  ],
  timeline: [
    { time: '7:50 PM', event: 'The display case is checked and logged as sealed.' },
    { time: '8:12 PM', event: 'The east corridor camera briefly loses its feed.' },
    { time: '8:19 PM', event: 'A service door opens using Mara’s curator badge.' },
    { time: '8:40 PM', event: 'The missing book is noticed; the display case remains locked.' }
  ],
  evidence: [
    { id: 'evidence_1', title: 'Display case inspection', type: 'document', summary: 'The case was intact when the loss was reported.', content: { text: 'At 7:50 PM, the glass and lock were inspected. Both were intact. The seal number recorded was 4418.' }, eventTime: '2026-10-29T19:50:00Z', sourceLabel: 'Museum condition log', decisive: true, assetStatus: 'not_needed' },
    { id: 'evidence_2', title: 'East corridor camera note', type: 'cctv', summary: 'The feed pauses for seven minutes.', content: { camera: 'East corridor camera 2', description: 'Simulated record: the image freezes from 8:12 PM until 8:19 PM. No footage is available for that interval.' }, eventTime: '2026-10-29T20:12:00Z', sourceLabel: 'Simulated CCTV record', decisive: false, assetStatus: 'placeholder' },
    { id: 'evidence_3', title: 'Service door access log', type: 'access_log', summary: 'Mara’s badge opened the service door at 8:19 PM.', content: { text: '8:19 PM — Service door unlocked — Badge M.VOSS-01. The reader registered one successful entry.' }, eventTime: '2026-10-29T20:19:00Z', sourceLabel: 'Electronic access log', decisive: true, relatedSuspectIds: ['suspect_1'], assetStatus: 'not_needed' },
    { id: 'evidence_4', title: 'Photographer’s message', type: 'message', summary: 'Theo says he was in the lobby when the camera returned.', content: { messages: [{ sender: 'Theo', time: '8:20 PM', text: 'Back in the lobby now. The corridor feed just came back.' }, { sender: 'Mara', time: '8:21 PM', text: 'Thanks. Please send the group portraits before you leave.' }] }, eventTime: '2026-10-29T20:20:00Z', sourceLabel: 'Fictional staff chat', decisive: false, assetStatus: 'not_needed' },
    { id: 'evidence_5', title: 'Nina’s witness statement', type: 'witness_statement', summary: 'Nina saw Mara carrying a flat archival folder.', content: { text: '“Around 8:25, I saw Mara leaving by the west hall with a large flat folder under her arm. She told me it held exhibition labels.”' }, eventTime: '2026-10-29T20:25:00Z', sourceLabel: 'Interview with Nina Park', decisive: true, relatedSuspectIds: ['suspect_1'], assetStatus: 'not_needed' },
    { id: 'evidence_6', title: 'Restoration room checkout', type: 'document', summary: 'Nina signed out her tools before the reception.', content: { text: 'Nina Park returned the case tools at 6:05 PM. The checkout sheet has no later entries.' }, eventTime: '2026-10-29T18:05:00Z', sourceLabel: 'Restoration room ledger', decisive: false, relatedSuspectIds: ['suspect_3'], assetStatus: 'not_needed' }
  ],
  solution: {
    culpritId: 'suspect_1', motive: 'Mara had secretly promised the book to a private collector to cover a personal debt.',
    method: 'She used her curator badge to enter through the service door during the camera outage, then carried the book out concealed in a flat archival folder.',
    explanation: 'The case was still sealed at 7:50 PM, so the book was removed after the inspection. The access log places Mara’s badge at the service door just after the camera outage. Nina then saw Mara carrying a folder large enough to conceal the book. The case remained locked because the book was removed from the room, not by breaking the display case.',
    decisiveEvidenceIds: ['evidence_1','evidence_3','evidence_5'],
    redHerringExplanations: [{ suspectId: 'suspect_2', explanation: 'The camera outage looked suspicious, but the access log and witness statement identify a separate route and point to Mara.' }, { suspectId: 'suspect_3', explanation: 'Nina knew the case, but returned her tools before the reception and her later statement is corroborated by the timeline.' }],
    fairnessCheck: 'The sealed case inspection, badge access log, and witness statement establish both the opportunity and the method before the accusation.'
  }, generationSource: 'demo'
};
