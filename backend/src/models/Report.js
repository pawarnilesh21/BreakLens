import mongoose from 'mongoose';

// Individual compatibility finding
const findingSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      required: true,
    },

    component: {
      type: String,
    },

    changeType: {
      type: String,
      enum: ['ADDED', 'REMOVED', 'TYPE_CHANGED'],
    },

    expectedType: {
      type: String,
    },

    oldType: {
      type: String,
      required: true,
    },

    newType: {
      type: String,
      required: true,
    },

    severity: {
      type: String,
      enum: ['BREAKING', 'WARNING', 'NON_BREAKING'],
      required: true,
    },
  },
  { _id: false }
);

// Component requirements
const requirementSchema = new mongoose.Schema(
  {
    component: {
      type: String,
      required: true,
      trim: true,
    },

    path: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ['string', 'number', 'boolean', 'object', 'array', 'null'],
      required: true,
    },

    required: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

// AI-generated insights
const aiInsightsSchema = new mongoose.Schema(
  {
    summary: {
      type: String,
      required: true,
      trim: true,
    },

    frontendImpact: [String],

    suggestedFixes: [String],

    deploymentRecommendation: {
      type: String,
      enum: ['PROCEED', 'REVIEW', 'BLOCK'],
      required: true,
    },

    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

// Main compatibility report
const reportSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    status: {
      type: String,
      enum: ['COMPATIBLE', 'INCOMPATIBLE', 'REVIEW_REQUIRED'],
      required: true,
    },

    findings: [findingSchema],

    affectedComponents: [String],

    requirements: [requirementSchema],

    aiInsights: {
      type: aiInsightsSchema,
      default: undefined,
    },
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model('Report', reportSchema);

export default Report;