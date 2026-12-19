import express from 'express';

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

export default router;