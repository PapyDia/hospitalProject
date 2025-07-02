import express from 'express';
import { getAllRendezVous, getOneRendezVous, addRendezVous, modifyRendezVous, deleteRendezVous } from '../controllers/rendez-vous-controllers.js';

const router = express.Router();

router.get('/api/rendez-vous/', getAllRendezVous);
router.get('/api/rendez-vous/:id', getOneRendezVous);
router.post('/api/rendez-vous/', addRendezVous);
router.put('/api/rendez-vous/:id', modifyRendezVous);
router.delete('/api/rendez-vous/:id', deleteRendezVous);

export default router;