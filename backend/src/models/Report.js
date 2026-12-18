import mongoose from 'mongoose';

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
      enum: [
        'COMPATIBLE',
        'INCOMPATIBLE',
        'REVIEW_REQUIRED',
      ],
      required: true,
    },

    findings: [
      {
        _id: false,

        path: {
          type: String,
          required: true,
        },

        component: String,

        changeType: {
          type: String,
          enum: ['ADDED', 'REMOVED', 'TYPE_CHANGED'],
        },

        expectedType: String,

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
    ],

    affectedComponents: [String],

    requirements: [
      {
        _id: false,

        component: {
          type: String,
          required: true,
        },

        path: {
          type: String,
          required: true,
        },

        type: {
          type: String,
          enum: [
            'string',
            'number',
            'boolean',
            'object',
            'array',
            'null',
          ],
          required: true,
        },

        required: {
          type: Boolean,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model('Report', reportSchema);

export default Report;