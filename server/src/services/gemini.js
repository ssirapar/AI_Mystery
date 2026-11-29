import { GoogleGenAI } from '@google/genai';
import { validateMystery } from './mysteryValidator.js';

const shape = {
  type: 'OBJECT', required: ['title','briefing','suspects','evidence','timeline','solution'],
  properties: {
    title:{type:'STRING'}, briefing:{type:'STRING'},
    suspects:{type:'ARRAY',items:{type:'OBJECT',required:['id','name','role','publicDescription'],properties:{id:{type:'STRING'},name:{type:'STRING'},role:{type:'STRING'},publicDescription:{type:'STRING'},portraitPrompt:{type:'STRING'}}}},
    evidence:{type:'ARRAY',items:{type:'OBJECT',required:['id','title','type','summary','content','sourceLabel'],properties:{id:{type:'STRING'},title:{type:'STRING'},type:{type:'STRING'},summary:{type:'STRING'},content:{type:'OBJECT',properties:{text:{type:'STRING'},description:{type:'STRING'},camera:{type:'STRING'},messages:{type:'ARRAY',items:{type:'OBJECT',required:['sender','time','text'],properties:{sender:{type:'STRING'},time:{type:'STRING'},text:{type:'STRING'}}}}}},eventTime:{type:'STRING',nullable:true},sourceLabel:{type:'STRING'},relatedSuspectIds:{type:'ARRAY',items:{type:'STRING'}}}}},
    timeline:{type:'ARRAY',items:{type:'OBJECT',required:['time','event'],properties:{time:{type:'STRING'},event:{type:'STRING'}}}},
    solution:{type:'OBJECT',required:['culpritId','motive','method','explanation','decisiveEvidenceIds','redHerringExplanations','fairnessCheck'],properties:{culpritId:{type:'STRING'},motive:{type:'STRING'},method:{type:'STRING'},explanation:{type:'STRING'},decisiveEvidenceIds:{type:'ARRAY',items:{type:'STRING'}},redHerringExplanations:{type:'ARRAY',items:{type:'OBJECT',required:['suspectId','explanation'],properties:{suspectId:{type:'STRING'},explanation:{type:'STRING'}}}},fairnessCheck:{type:'STRING'}}}
  }
};

export async function generateMystery(options) {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_NOT_CONFIGURED');
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const prompt = `Create a fair-play, wholly fictional mystery for a web investigation game. The user's premise is: ${options.scenario}\nGenre: ${options.genre}; difficulty: ${options.difficulty}; tone: ${options.tone}; exactly ${options.suspectCount} suspects. Return JSON matching the requested schema. Include 6-9 evidence items using these six types only: message, document, image, cctv, witness_statement, access_log. Give every item a stable evidence_N ID and suspect_N IDs. There is exactly one culprit. Make the mystery genuinely solvable before the reveal: give each suspect a plausible motive or suspicious circumstance, but ensure at least three specific, independent clues point to the culprit through motive, method, access, timing, or a contradiction. Put the key facts in the evidence itself; do not require outside knowledge, hidden assumptions, or inference from a single vague clue. Make the timeline coherent and ordered, and make clue times and statements agree. Red herrings should be plausible and explainable without undermining the solution. Keep the briefing spoiler-free. Each decisive clue and every factual claim in the solution explanation must be supported by cited existing evidence IDs; decisiveEvidenceIds must list at least three clues that together distinguish the culprit from every other suspect. The fairnessCheck should tell the player how those clues made the answer inferable. Evidence content must be synthetic, never imply real evidence or real people. Use content as a simple object such as {text:string}, {messages:[{sender,time,text}]}, or {camera,description}.`;
  let repairContext = '';
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const response = await ai.models.generateContent({ model: process.env.GEMINI_MODEL || 'gemini-3.8-flash', contents: prompt + repairContext, config: { responseMimeType: 'application/json', responseJsonSchema: shape } });
    try {
      const data = JSON.parse(response.text);
      data.scenario = options.scenario; data.genre = options.genre; data.difficulty = options.difficulty; data.tone = options.tone;
      data.evidence = data.evidence.map(e => ({ ...e, eventTime: e.eventTime || null, decisive: data.solution.decisiveEvidenceIds.includes(e.id), assetStatus: e.type === 'image' || e.type === 'cctv' ? 'placeholder' : 'not_needed' }));
      const issues = validateMystery(data, options.suspectCount);
      if (!issues.length) return data;
      repairContext = `\nThe previous JSON failed these checks: ${issues.join('; ')}. Previous JSON: ${JSON.stringify(data)}. Repair it; retain useful content and return only corrected JSON.`;
    } catch (error) {
      repairContext = `\nThe previous output was not valid JSON (${error.message}). Return a corrected JSON object matching the schema. Previous output: ${String(response.text).slice(0,12000)}`;
      if (attempt) throw error;
    }
  }
  throw new Error('GENERATION_INVALID');
}
