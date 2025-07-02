import express from 'express';
import { getAllPlannings, getOnePlanning, addPlanning, modifyPlanning, deletePlanning } from '../controllers/planning-controllers.js';

const router = express.Router();

router.get('/api/plannings/', getAllPlannings);
router.get('/api/plannings/:id', getOnePlanning);
router.post('/api/plannings/', addPlanning);
router.put('/api/plannings/:id', modifyPlanning);
router.delete('/api/plannings/:id', deletePlanning);

export default router;