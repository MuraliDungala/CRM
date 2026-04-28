import express from 'express';
import multer from 'multer';
import { 
    getLeads, 
    getLeadById, 
    createLead, 
    updateLead, 
    deleteLead, 
    updateLeadStage, 
    getPipelineStats, 
    getLeadScore,
    convertLeadToClient
} from '../controllers/leadController.js';
import { importLeads } from '../controllers/leadImportController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.use(protect);
router.use(authorize('ADMIN', 'SALES_REP'));

router.get('/', getLeads);
router.get('/stats', getPipelineStats);
router.get('/:id', getLeadById);
router.get('/:id/score', getLeadScore);
router.post('/', createLead);
router.put('/:id', updateLead);
router.patch('/:id/stage', updateLeadStage);
router.post('/:id/convert', convertLeadToClient);
router.delete('/:id', deleteLead);

// CSV Import route
router.post('/import', upload.single('file'), importLeads);

export default router;
