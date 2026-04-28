import express from 'express';
import {
  getAnalytics,
  getTopPerformers,
  getPipelineAnalytics,
} from '../controllers/analyticsController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

/**
 * Analytics Routes
 * Base: /api/analytics
 */

// GET /api/analytics?range=week|month|quarter|year
// Main analytics endpoint with revenue, conversion rate, deals, leads
router.get('/', getAnalytics);

// GET /api/analytics/top-performers?range=week|month|quarter|year
// Get top performing salespeople
router.get('/top-performers', getTopPerformers);

// GET /api/analytics/pipeline?range=week|month|quarter|year
// Get sales pipeline breakdown by stage
router.get('/pipeline', getPipelineAnalytics);

export default router;
