import express from 'express';
import { suggestAIResponse, chatWithAI } from '../controllers/aiController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
// Support staff and sales reps can use AI suggestions
router.use(authorize('ADMIN', 'SUPPORT_STAFF', 'SALES_REP'));

router.post('/suggest-response', suggestAIResponse);
router.post('/chat', chatWithAI);

export default router;
