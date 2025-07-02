import express from 'express';
import { getAllChambres, getOneChambre, addChambre, deleteChambre } from '../controllers/chambre-controllers.js';

const router = express.Router();

router.get('/api/chambres/', getAllChambres);
router.get('/api/chambres/:id', getOneChambre);
router.post('/api/chambres/', addChambre);
router.delete('/api/chambres/:id', deleteChambre);

export default router;