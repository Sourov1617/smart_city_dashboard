import CityZone from '../models/CityZone.js';
import Sensor from '../models/Sensor.js';

// @desc    Get all zones
// @route   GET /api/zones
// @access  Private
export const getZones = async (req, res) => {
  try {
    const { type, isActive } = req.query;

    let query = {};
    if (type) query.type = type;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const zones = await CityZone.find(query).sort({ name: 1 });

    res.json({
      success: true,
      count: zones.length,
      data: zones
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get zone by ID
// @route   GET /api/zones/:id
// @access  Private
export const getZoneById = async (req, res) => {
  try {
    const zone = await CityZone.findById(req.params.id);

    if (!zone) {
      return res.status(404).json({ message: 'Zone not found' });
    }

    // Get sensors in this zone
    const sensors = await Sensor.find({ zone: zone._id });

    res.json({
      success: true,
      data: {
        zone,
        sensors: {
          total: sensors.length,
          byType: sensors.reduce((acc, sensor) => {
            acc[sensor.type] = (acc[sensor.type] || 0) + 1;
            return acc;
          }, {})
        }
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new zone
// @route   POST /api/zones
// @access  Private (Admin)
export const createZone = async (req, res) => {
  try {
    const zone = await CityZone.create(req.body);

    res.status(201).json({
      success: true,
      data: zone
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update zone
// @route   PUT /api/zones/:id
// @access  Private (Admin)
export const updateZone = async (req, res) => {
  try {
    const zone = await CityZone.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!zone) {
      return res.status(404).json({ message: 'Zone not found' });
    }

    res.json({
      success: true,
      data: zone
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete zone
// @route   DELETE /api/zones/:id
// @access  Private (Admin)
export const deleteZone = async (req, res) => {
  try {
    const zone = await CityZone.findById(req.params.id);

    if (!zone) {
      return res.status(404).json({ message: 'Zone not found' });
    }

    await zone.deleteOne();

    res.json({
      success: true,
      message: 'Zone deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get zone statistics
// @route   GET /api/zones/:id/stats
// @access  Private
export const getZoneStats = async (req, res) => {
  try {
    const zone = await CityZone.findById(req.params.id);

    if (!zone) {
      return res.status(404).json({ message: 'Zone not found' });
    }

    // Get latest sensor data for each type
    const sensorTypes = ['traffic', 'pollution', 'waste', 'energy', 'water', 'temperature'];
    
    const stats = await Promise.all(
      sensorTypes.map(async (type) => {
        const latestSensor = await Sensor.findOne({
          zone: zone._id,
          type
        }).sort({ timestamp: -1 });

        return {
          type,
          value: latestSensor ? latestSensor.value : 0,
          unit: latestSensor ? latestSensor.unit : '',
          timestamp: latestSensor ? latestSensor.timestamp : null
        };
      })
    );

    res.json({
      success: true,
      data: {
        zone: {
          _id: zone._id,
          name: zone.name,
          code: zone.code
        },
        stats
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
