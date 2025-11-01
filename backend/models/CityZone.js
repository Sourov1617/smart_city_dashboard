import mongoose from 'mongoose';

const cityZoneSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['residential', 'commercial', 'industrial', 'mixed', 'public'],
    required: true
  },
  area: {
    type: Number, // in square kilometers
    required: true
  },
  population: {
    type: Number,
    default: 0
  },
  boundary: {
    type: {
      type: String,
      enum: ['Polygon'],
      default: 'Polygon'
    },
    coordinates: {
      type: [[[Number]]], // GeoJSON Polygon format
      required: true
    }
  },
  center: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  description: {
    type: String,
    trim: true
  },
  metrics: {
    trafficDensity: {
      type: Number,
      default: 0
    },
    airQualityIndex: {
      type: Number,
      default: 0
    },
    wasteCollectionRate: {
      type: Number,
      default: 0
    },
    energyConsumption: {
      type: Number,
      default: 0
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Geospatial indexes
cityZoneSchema.index({ boundary: '2dsphere' });
cityZoneSchema.index({ center: '2dsphere' });
// Note: code field already has unique index from schema definition

const CityZone = mongoose.model('CityZone', cityZoneSchema);

export default CityZone;
