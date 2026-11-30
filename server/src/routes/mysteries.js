import { Router } from 'express';
import mongoose from 'mongoose';
import { MysteryCase } from '../models/MysteryCase.js';
import { demoMystery } from '../fixtures/demoMystery.js';
import { generateMystery } from '../services/gemini.js';
import { toPublicCase, toReveal } from '../services/mysteryValidator.js';

const router = Router();
const memoryCases = new Map();
const idOf = value => String(value._id || value.id);
const getCase = async id => {
  if (mongoose.connection.readyState === 1 && mongoose.isValidObjectId(id)) return MysteryCase.findById(id);
  return memoryCases.get(id) || null;
};
const saveCase = async data => {
  if (mongoose.connection.readyState === 1) return new MysteryCase(data).save();
  if (process.env.NODE_ENV === 'production') throw new Error('DATABASE_UNAVAILABLE');
  const record = { ...structuredClone(data), id: `demo-${Date.now()}-${Math.random().toString(16).slice(2)}`, status:'active' };
  memoryCases.set(record.id, record); return record;
};
const errors = (res, status, code, message) => res.status(status).json({ error:{code,message} });

router.post('/', async (req,res) => {
  const scenario = typeof req.body?.scenario === 'string' ? req.body.scenario.trim() : '';
  if (scenario.length < 30 || scenario.length > 1000) return errors(res,400,'VALIDATION_ERROR','Scenario must be between 30 and 1000 characters.');
  const genres = ['classic_detective','heist','missing_item','cyber_mystery','workplace_mystery','other'];
  const difficulties = ['easy','medium','hard']; const tones = ['serious','lighthearted','noir'];
  const options = { scenario, genre:genres.includes(req.body.genre) ? req.body.genre : 'classic_detective', difficulty:difficulties.includes(req.body.difficulty) ? req.body.difficulty : 'medium', tone:tones.includes(req.body.tone) ? req.body.tone : 'serious', suspectCount:[3,4,5].includes(Number(req.body.suspectCount)) ? Number(req.body.suspectCount) : 4 };
  try {
    let mystery;
    try { mystery = await generateMystery(options); }
    catch (error) {
      if (error.message === 'GENERATION_INVALID') return errors(res,502,'GENERATION_ERROR','The generated mystery did not pass validation. Please try again or use the demo mystery.');
      mystery = { ...structuredClone(demoMystery), scenario, genre:options.genre, difficulty:options.difficulty, tone:options.tone, generationSource:'demo' };
    }
    const saved = await saveCase(mystery);
    res.status(201).json(toPublicCase(saved));
  } catch (error) {
    if (error.message === 'DATABASE_UNAVAILABLE') return errors(res,503,'DATABASE_UNAVAILABLE','The database is not connected yet. Please try again shortly.');
    errors(res,500,'DATABASE_ERROR','The case could not be saved. Check the database connection and try again.');
  }
});

router.post('/demo', async (_req,res) => {
  try { const saved = await saveCase(structuredClone(demoMystery)); res.status(201).json(toPublicCase(saved)); }
  catch (error) {
    if (error.message === 'DATABASE_UNAVAILABLE') return errors(res,503,'DATABASE_UNAVAILABLE','The database is not connected yet. Please try again shortly.');
    errors(res,500,'DATABASE_ERROR','The demo case could not be saved. Please try again.');
  }
});

router.get('/:id', async (req,res) => {
  try { const item = await getCase(req.params.id); if (!item) return errors(res,404,'NOT_FOUND','Mystery not found.'); res.json(toPublicCase(item)); }
  catch { errors(res,404,'NOT_FOUND','Mystery not found.'); }
});

router.post('/:id/guess', async (req,res) => {
  try {
    const item = await getCase(req.params.id); if (!item) return errors(res,404,'NOT_FOUND','Mystery not found.');
    const selected = req.body?.suspectId;
    if (!item.suspects.some(s => s.id === selected)) return errors(res,400,'INVALID_SUSPECT','Choose a suspect from this case.');
    const solution = item.solution; const correct = selected === solution.culpritId;
    if (item.save) { item.status = 'solved'; await item.save(); } else item.status = 'solved';
    res.json({ correct, selectedSuspectId:selected, solutionReveal:toReveal(solution, item.timeline) });
  } catch { errors(res,500,'EVALUATION_ERROR','The accusation could not be evaluated. Please try again.'); }
});

router.post('/:id/replay', async (req,res) => {
  try { const item = await getCase(req.params.id); if (!item) return errors(res,404,'NOT_FOUND','Mystery not found.'); if (item.save) { item.status='active'; await item.save(); } else item.status='active'; res.json(toPublicCase(item)); }
  catch { errors(res,500,'REPLAY_ERROR','The case could not be reset. Please try again.'); }
});

export default router;
