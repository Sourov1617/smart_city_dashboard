import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['traffic', 'energy', 'waste', 'health', 'pollution', 'comprehensive', 'custom'],
    index: true
  },
  period: {
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    }
  },
  zones: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CityZone'
  }],
  generatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['generating', 'completed', 'failed'],
    default: 'generating'
  },
  format: {
    type: String,
    enum: ['pdf', 'csv', 'json', 'excel'],
    default: 'pdf'
  },
  data: {
    summary: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    },
    metrics: [{
      name: String,
      value: mongoose.Schema.Types.Mixed,
      unit: String,
      change: Number // percentage change
    }],
    charts: [{
      type: String,
      title: String,
      data: mongoose.Schema.Types.Mixed
    }]
  },
  fileUrl: {
    type: String
  },
  fileSize: {
    type: Number // in bytes
  },
  insights: [{
    title: String,
    description: String,
    impact: {
      type: String,
      enum: ['positive', 'negative', 'neutral']
    }
  }],
  recommendations: [{
    title: String,
    description: String,
    priority: {
      type: String,
      enum: ['low', 'medium', 'high']
    }
  }],
  isPublic: {
    type: Boolean,
    default: false
  },
  expiresAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes
reportSchema.index({ type: 1, 'period.startDate': -1 });
reportSchema.index({ generatedBy: 1, createdAt: -1 });
reportSchema.index({ status: 1 });

const Report = mongoose.model('Report', reportSchema);

export default Report;
