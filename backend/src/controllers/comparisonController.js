import mongoose from 'mongoose';
import Report from '../models/Report.js';
import checkCompatibility from '../services/compatibilityService.js';

// Create a comparison report
export const createReport = async (req, res, next) => {
  try {
    const { title, baseline, candidate, requirements = [] } = req.body ?? {};

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        message: 'Report title is required',
      });
    }

    if (!Array.isArray(requirements)) {
      return res.status(400).json({
        message: 'Requirements must be an array',
      });
    }

    const validTypes = [
      'string', 'number', 'boolean', 'object', 'array', 'null',
    ];

    const registeredFields = new Set();

    for (const rule of requirements) {
      if (
        !rule ||
        typeof rule.component !== 'string' ||
        !rule.component.trim() ||
        typeof rule.path !== 'string' ||
        !/^[^.[\]\s]+(\.[^.[\]\s]+)*$/.test(rule.path) ||
        !validTypes.includes(rule.type) ||
        typeof rule.required !== 'boolean'
      ) {
        return res.status(400).json({
          message: 'Invalid component requirement',
        });
      }

      const key = JSON.stringify([rule.component.trim(), rule.path]);

      if (registeredFields.has(key)) {
        return res.status(400).json({
          message: 'Duplicate component requirement',
        });
      }

      registeredFields.add(key);
    }

    const normalizedRequirements = requirements.map(
      ({ component, path, type, required }) => ({
        component: component.trim(),
        path,
        type,
        required,
      })
    );

    let result;

    try {
      result = checkCompatibility(
        baseline,
        candidate,
        normalizedRequirements
      );
    } catch (error) {
      if (error instanceof TypeError || error instanceof RangeError) {
        return res.status(400).json({
          message: error.message,
        });
      }

      throw error;
    }

    const report = await Report.create({
      title,
      requirements: normalizedRequirements,
      ...result,
    });

    res.status(201).json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};

// Get all recent reports
export const getReports = async (req, res, next) => {
  try {
    const reports = await Report.find()
      .select('title status affectedComponents createdAt')
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      reports,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single report
export const getReportById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: 'Invalid report ID',
      });
    }

    const report = await Report.findById(id);

    if (!report) {
      return res.status(404).json({
        message: 'Report not found',
      });
    }

    res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    next(error);
  }
};