import Sensor from '../models/Sensor.js';
import Alert from '../models/Alert.js';

// @desc    Get air quality data
// @route   GET /api/health
// @access  Private
export const getHealthData = async (req, res) => {
  try {
    const { zone, type } = req.query;

    let query = { 
      type: { $in: ['pollution', 'temperature', 'humidity'] }
    };
    
    if (zone) {
      query.zone = zone;
    }

    if (type) {
      query.type = type;
    }

    const healthData = await Sensor.find(query)
      .populate('zone', 'name code')
      .sort({ timestamp: -1 })
      .limit(100);

    // Group by type
    const groupedData = healthData.reduce((acc, sensor) => {
      if (!acc[sensor.type]) {
        acc[sensor.type] = [];
      }
      acc[sensor.type].push(sensor);
      return acc;
    }, {});

    res.json({
      success: true,
      data: groupedData
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get air quality index
// @route   GET /api/health/aqi
// @access  Private
export const getAirQualityIndex = async (req, res) => {
  try {
    const { zone } = req.query;

    let query = { type: 'pollution' };
    if (zone) {
      query.zone = zone;
    }

    const aqiData = await Sensor.find(query)
      .populate('zone', 'name code center')
      .sort({ timestamp: -1 });

    // Categorize AQI levels
    const categorized = aqiData.map(sensor => {
      let category = 'Good';
      let color = '#00e400';
      const aqi = sensor.value;

      if (aqi > 150) {
        category = 'Unhealthy';
        color = '#ff0000';
      } else if (aqi > 100) {
        category = 'Unhealthy for Sensitive Groups';
        color = '#ff7e00';
      } else if (aqi > 50) {
        category = 'Moderate';
        color = '#ffff00';
      }

      return {
        ...sensor.toObject(),
        category,
        color
      };
    });

    // Calculate city-wide average
    const avgAQI = aqiData.reduce((sum, sensor) => sum + sensor.value, 0) / aqiData.length;

    res.json({
      success: true,
      data: categorized,
      average: Math.round(avgAQI)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get health alerts
// @route   GET /api/health/alerts
// @access  Private
export const getHealthAlerts = async (req, res) => {
  try {
    const { status, severity } = req.query;

    let query = { 
      type: { $in: ['pollution', 'health'] }
    };

    if (status) {
      query.status = status;
    }

    if (severity) {
      query.severity = severity;
    }

    const alerts = await Alert.find(query)
      .populate('zone', 'name code')
      .populate('reportedBy', 'fullName email')
      .populate('assignedTo', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      data: alerts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get environmental trends
// @route   GET /api/health/trends
// @access  Private
export const getEnvironmentalTrends = async (req, res) => {
  try {
    const { zone, days = 7 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    let matchQuery = {
      type: { $in: ['pollution', 'temperature', 'humidity'] },
      timestamp: { $gte: startDate }
    };

    if (zone) {
      matchQuery.zone = mongoose.Types.ObjectId(zone);
    }

    const trends = await Sensor.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            type: '$type',
            date: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } }
          },
          avgValue: { $avg: '$value' },
          maxValue: { $max: '$value' },
          minValue: { $min: '$value' }
        }
      },
      { $sort: { '_id.date': 1 } }
    ]);

    // Organize by type
    const organizedTrends = {};
    trends.forEach(item => {
      if (!organizedTrends[item._id.type]) {
        organizedTrends[item._id.type] = [];
      }
      organizedTrends[item._id.type].push({
        date: item._id.date,
        avg: item.avgValue,
        max: item.maxValue,
        min: item.minValue
      });
    });

    res.json({
      success: true,
      data: organizedTrends
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Report health issue
// @route   POST /api/health/report
// @access  Private
export const reportHealthIssue = async (req, res) => {
  try {
    const { title, description, type, severity, zone, location } = req.body;

    const alert = await Alert.create({
      title,
      description,
      type: type || 'health',
      severity: severity || 'medium',
      status: 'active',
      zone,
      location: location ? {
        type: 'Point',
        coordinates: location
      } : undefined,
      reportedBy: req.user._id
    });

    const populatedAlert = await Alert.findById(alert._id)
      .populate('zone', 'name code')
      .populate('reportedBy', 'fullName email');

    res.status(201).json({
      success: true,
      data: populatedAlert
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
