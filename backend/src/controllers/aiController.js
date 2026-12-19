import mongoose from 'mongoose';
import Report from '../models/Report.js';
import { generateAIInsights } from '../services/aiService.js';

// Track reports currently being processed
const processingReports = new Set();

export const getAIInsights = async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid report ID.',
    });
  }

  const reportId = id.toLowerCase();

  if (processingReports.has(reportId)) {
    return res.status(409).json({
      success: false,
      message: 'AI insights are already being generated.',
    });
  }

  processingReports.add(reportId);

  try {
    // Find existing report
    const report = await Report.findById(reportId);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found.',
      });
    }

    // Return cached insights
    if (report.aiInsights) {
      return res.status(200).json({
        success: true,
        cached: true,
        saved: true,
        insights: report.aiInsights,
      });
    }

    // Generate new insights
    let insights;

    try {
      insights = await generateAIInsights(report);
    } catch {
        return res.status(502).json({
            success: false,
            message: 'Unable to generate AI insights. Please try again.',
        });
        }

    // Store insights in MongoDB
    try {
      report.aiInsights = insights;
      await report.save();
    } catch {
      return res.status(200).json({
        success: true,
        cached: false,
        saved: false,
        message: 'Insights generated but could not be saved.',
        insights,
      });
    }

    return res.status(200).json({
      success: true,
      cached: false,
      saved: true,
      insights,
    });

  } catch (error) {
    next(error);
  } finally {
    processingReports.delete(reportId);
  }
};