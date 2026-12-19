import express from 'express';
import { getAIInsights } from '../controllers/aiController.js';
import {
  createReport,
  getReports,
  getReportById,
} from '../controllers/comparisonController.js';

const router = express.Router();

// Create a comparison report
router.post('/', createReport);

// Get recent reports
router.get('/', getReports);

// Get a specific report
router.get('/:id', getReportById);

// Generate or retrieve AI insights
router.post('/:id/insights', getAIInsights);

export default router;