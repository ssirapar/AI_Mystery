import mongoose from 'mongoose';

const suspectSchema = new mongoose.Schema({
  id: { type: String, required: true }, name: String, role: String,
  publicDescription: String, portraitPrompt: String, portraitUrl: String
}, { _id: false });
const evidenceSchema = new mongoose.Schema({
  id: { type: String, required: true }, title: String,
  type: { type: String, enum: ['message','witness_statement','document','image','cctv','access_log','other'] },
  summary: String, content: mongoose.Schema.Types.Mixed, eventTime: Date,
  sourceLabel: String, decisive: { type: Boolean, default: false },
  relatedSuspectIds: [String], assetStatus: String, assetUrl: String
}, { _id: false });
const solutionSchema = new mongoose.Schema({
  culpritId: String, motive: String, method: String, explanation: String,
  timeline: [mongoose.Schema.Types.Mixed], decisiveEvidenceIds: [String],
  redHerringExplanations: [mongoose.Schema.Types.Mixed], fairnessCheck: String
}, { _id: false });
const mysteryCaseSchema = new mongoose.Schema({
  title: { type: String, required: true }, scenario: String, genre: String,
  difficulty: String, tone: String, briefing: String, suspects: [suspectSchema],
  evidence: [evidenceSchema], timeline: [mongoose.Schema.Types.Mixed],
  solution: { type: solutionSchema, required: true },
  generationSource: { type: String, enum: ['gemini','demo'], default: 'gemini' },
  status: { type: String, enum: ['active','solved'], default: 'active' }
}, { timestamps: true });

export const MysteryCase = mongoose.models.MysteryCase || mongoose.model('MysteryCase', mysteryCaseSchema);
