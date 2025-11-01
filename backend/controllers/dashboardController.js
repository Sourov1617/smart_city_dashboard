import User from '../models/User.js';
import Sensor from '../models/Sensor.js';
import Alert from '../models/Alert.js';
import CityZone from '../models/CityZone.js';

// @desc    Get dashboard overview
// @route   GET /api/dashboard/overview
// @access  Private
export const getDashboardOverview = async (req, res) => {
  try {
    // Total counts
    const totalZones = await CityZone.countDocuments({ isActive: true });
    const totalSensors = await Sensor.countDocuments({ status: 'active' });
    const totalAlerts = await Alert.countDocuments({ status: 'active' });
    const criticalAlerts = await Alert.countDocuments({ 
      status: 'active', 
      severity: 'critical' 
    });

    // Recent alerts
    const recentAlerts = await Alert.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('zone', 'name code')
      .select('title type severity status createdAt');

    // City-wide metrics
    const cityMetrics = await CityZone.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: null,
          avgTraffic: { $avg: '$metrics.trafficDensity' },
          avgAQI: { $avg: '$metrics.airQualityIndex' },
          avgWaste: { $avg: '$metrics.wasteCollectionRate' },
          totalEnergy: { $sum: '$metrics.energyConsumption' },
          totalPopulation: { $sum: '$population' }
        }
      }
    ]);

    // Sensor status distribution
    const sensorStatus = await Sensor.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Alert type distribution
    const alertTypes = await Alert.aggregate([
      { $match: { status: 'active' } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        summary: {
          totalZones,
          totalSensors,
          totalAlerts,
          criticalAlerts
        },
        cityMetrics: cityMetrics[0] || {},
        recentAlerts,
        sensorStatus,
        alertTypes
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get real-time metrics
// @route   GET /api/dashboard/realtime
// @access  Private
export const getRealtimeMetrics = async (req, res) => {
  try {
    const zones = await CityZone.find({ isActive: true }).select('_id name code');

    const metrics = await Promise.all(
      zones.map(async (zone) => {
        const sensors = await Sensor.find({ zone: zone._id, status: 'active' })
          .sort({ timestamp: -1 })
          .limit(6);

        const sensorData = {};
        sensors.forEach(sensor => {
          if (!sensorData[sensor.type]) {
            sensorData[sensor.type] = {
              value: sensor.value,
              unit: sensor.unit,
              timestamp: sensor.timestamp
            };
          }
        });

        return {
          zone: {
            _id: zone._id,
            name: zone.name,
            code: zone.code
          },
          sensors: sensorData
        };
      })
    );

    res.json({
      success: true,
      data: metrics,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get analytics data
// @route   GET /api/dashboard/analytics
// @access  Private
export const getAnalytics = async (req, res) => {
  try {
    const { period = 'week' } = req.query;

    let daysBack = 7;
    if (period === 'month') daysBack = 30;
    if (period === 'day') daysBack = 1;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysBack);

    // Traffic trends
    const trafficTrend = await Sensor.aggregate([
      {
        $match: {
          type: 'traffic',
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          avgValue: { $avg: '$value' },
          maxValue: { $max: '$value' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Energy consumption trend
    const energyTrend = await Sensor.aggregate([
      {
        $match: {
          type: 'energy',
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          totalConsumption: { $sum: '$value' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Alert trends
    const alertTrend = await Alert.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            severity: '$severity'
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.date': 1 } }
    ]);

    res.json({
      success: true,
      data: {
        period,
        traffic: trafficTrend,
        energy: energyTrend,
        alerts: alertTrend
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get zone comparison
// @route   GET /api/dashboard/compare-zones
// @access  Private
export const compareZones = async (req, res) => {
  try {
    const { metric = 'traffic' } = req.query;

    const zones = await CityZone.find({ isActive: true });

    const comparison = await Promise.all(
      zones.map(async (zone) => {
        const latestSensor = await Sensor.findOne({
          type: metric,
          zone: zone._id
        }).sort({ timestamp: -1 });

        return {
          zone: {
            _id: zone._id,
            name: zone.name,
            code: zone.code
          },
          value: latestSensor ? latestSensor.value : 0,
          unit: latestSensor ? latestSensor.unit : '',
          timestamp: latestSensor ? latestSensor.timestamp : null
        };
      })
    );

    // Sort by value
    comparison.sort((a, b) => b.value - a.value);

    res.json({
      success: true,
      data: comparison
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
