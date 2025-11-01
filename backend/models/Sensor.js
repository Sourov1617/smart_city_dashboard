import mongoose from 'mongoose';

const sensorSchema = new mongoose.Schema({
  sensorId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['traffic', 'pollution', 'waste', 'energy', 'water', 'temperature', 'humidity'],
    index: true
  },
  zone: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CityZone',
    required: true,
    index: true
  },
  location: {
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
  value: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance', 'error'],
    default: 'active'
  },
  lastMaintenance: {
    type: Date
  },
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
});

// Geospatial index for location-based queries
sensorSchema.index({ location: '2dsphere' });

// Compound index for efficient queries
sensorSchema.index({ type: 1, zone: 1, timestamp: -1 });

const Sensor = mongoose.model('Sensor', sensorSchema);

export default Sensor;
