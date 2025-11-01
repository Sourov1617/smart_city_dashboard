import Sensor from '../models/Sensor.js';
import CityZone from '../models/CityZone.js';

// @desc    Get traffic data
// @route   GET /api/traffic
// @access  Private
export const getTrafficData = async (req, res) => {
  try {
    const { zone, startDate, endDate } = req.query;

    let query = { type: 'traffic' };
    
    if (zone) {
      query.zone = zone;
    }

    if (startDate && endDate) {
      query.timestamp = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const trafficData = await Sensor.find(query)
      .populate('zone', 'name code')
      .sort({ timestamp: -1 })
      .limit(100);

    // Calculate statistics
    const stats = await Sensor.aggregate([
      { $match: { type: 'traffic' } },
      {
        $group: {
          _id: '$zone',
          avgDensity: { $avg: '$value' },
          maxDensity: { $max: '$value' },
          minDensity: { $min: '$value' },
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: trafficData,
      stats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get traffic by zone
// @route   GET /api/traffic/zone/:zoneId
// @access  Private
export const getTrafficByZone = async (req, res) => {
  try {
    const { zoneId } = req.params;

    const trafficData = await Sensor.find({ 
      type: 'traffic', 
      zone: zoneId 
    })
      .populate('zone', 'name code')
      .sort({ timestamp: -1 })
      .limit(50);

    // Get historical trend (last 24 hours)
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const trend = await Sensor.find({
      type: 'traffic',
      zone: zoneId,
      timestamp: { $gte: oneDayAgo }
    }).sort({ timestamp: 1 });

    res.json({
      success: true,
      data: {
        current: trafficData,
        trend
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get real-time traffic summary
// @route   GET /api/traffic/summary
// @access  Private
export const getTrafficSummary = async (req, res) => {
  try {
    const zones = await CityZone.find({ isActive: true });
    
    const summaryData = await Promise.all(zones.map(async (zone) => {
      const latestSensor = await Sensor.findOne({ 
        type: 'traffic', 
        zone: zone._id 
      }).sort({ timestamp: -1 });

      return {
        zone: {
          _id: zone._id,
          name: zone.name,
          code: zone.code
        },
        currentDensity: latestSensor ? latestSensor.value : 0,
        status: latestSensor && latestSensor.value > 80 ? 'congested' : 
                latestSensor && latestSensor.value > 50 ? 'moderate' : 'clear',
        timestamp: latestSensor ? latestSensor.timestamp : null
      };
    }));

    res.json({
      success: true,
      data: summaryData
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update traffic sensor data (for simulation)
// @route   POST /api/traffic/update
// @access  Private (Admin/Officer)
export const updateTrafficData = async (req, res) => {
  try {
    const { sensorId, value } = req.body;

    const sensor = await Sensor.findOne({ sensorId, type: 'traffic' });

    if (!sensor) {
      return res.status(404).json({ message: 'Traffic sensor not found' });
    }

    sensor.value = value;
    sensor.timestamp = new Date();
    await sensor.save();

    res.json({
      success: true,
      data: sensor
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
