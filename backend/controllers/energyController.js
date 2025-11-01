import Sensor from '../models/Sensor.js';
import CityZone from '../models/CityZone.js';

// @desc    Get energy consumption data
// @route   GET /api/energy
// @access  Private
export const getEnergyData = async (req, res) => {
  try {
    const { zone, startDate, endDate, period } = req.query;

    let query = { type: 'energy' };
    
    if (zone) {
      query.zone = zone;
    }

    if (startDate && endDate) {
      query.timestamp = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const energyData = await Sensor.find(query)
      .populate('zone', 'name code type')
      .sort({ timestamp: -1 })
      .limit(100);

    // Aggregate by time period
    let groupBy = '$timestamp';
    if (period === 'daily') {
      groupBy = { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } };
    } else if (period === 'monthly') {
      groupBy = { $dateToString: { format: '%Y-%m', date: '$timestamp' } };
    }

    const aggregated = await Sensor.aggregate([
      { $match: query },
      {
        $group: {
          _id: groupBy,
          totalConsumption: { $sum: '$value' },
          avgConsumption: { $avg: '$value' },
          peakConsumption: { $max: '$value' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: -1 } },
      { $limit: 30 }
    ]);

    res.json({
      success: true,
      data: energyData,
      aggregated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get energy consumption by zone
// @route   GET /api/energy/zone/:zoneId
// @access  Private
export const getEnergyByZone = async (req, res) => {
  try {
    const { zoneId } = req.params;
    const { days = 7 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const energyData = await Sensor.find({
      type: 'energy',
      zone: zoneId,
      timestamp: { $gte: startDate }
    })
      .populate('zone', 'name code')
      .sort({ timestamp: 1 });

    // Daily aggregation
    const dailyData = await Sensor.aggregate([
      {
        $match: {
          type: 'energy',
          zone: mongoose.Types.ObjectId(zoneId),
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          totalConsumption: { $sum: '$value' },
          avgConsumption: { $avg: '$value' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      data: {
        raw: energyData,
        daily: dailyData
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get energy consumption summary
// @route   GET /api/energy/summary
// @access  Private
export const getEnergySummary = async (req, res) => {
  try {
    const zones = await CityZone.find({ isActive: true });

    const summaryData = await Promise.all(zones.map(async (zone) => {
      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);

      const todayConsumption = await Sensor.aggregate([
        {
          $match: {
            type: 'energy',
            zone: zone._id,
            timestamp: { $gte: todayStart }
          }
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$value' },
            avg: { $avg: '$value' }
          }
        }
      ]);

      const yesterdayStart = new Date(todayStart);
      yesterdayStart.setDate(yesterdayStart.getDate() - 1);
      
      const yesterdayConsumption = await Sensor.aggregate([
        {
          $match: {
            type: 'energy',
            zone: zone._id,
            timestamp: { $gte: yesterdayStart, $lt: todayStart }
          }
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$value' }
          }
        }
      ]);

      const today = todayConsumption[0]?.total || 0;
      const yesterday = yesterdayConsumption[0]?.total || 1;
      const change = ((today - yesterday) / yesterday * 100).toFixed(2);

      return {
        zone: {
          _id: zone._id,
          name: zone.name,
          code: zone.code
        },
        todayConsumption: today,
        avgConsumption: todayConsumption[0]?.avg || 0,
        change: parseFloat(change)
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

// @desc    Get energy comparison
// @route   GET /api/energy/compare
// @access  Private
export const compareEnergy = async (req, res) => {
  try {
    const { zones, period = 'daily' } = req.query;
    const zoneIds = zones ? zones.split(',') : [];

    let groupFormat = '%Y-%m-%d';
    if (period === 'monthly') groupFormat = '%Y-%m';
    if (period === 'hourly') groupFormat = '%Y-%m-%d %H:00';

    const comparison = await Sensor.aggregate([
      {
        $match: {
          type: 'energy',
          ...(zoneIds.length > 0 && { zone: { $in: zoneIds.map(id => mongoose.Types.ObjectId(id)) } })
        }
      },
      {
        $group: {
          _id: {
            zone: '$zone',
            period: { $dateToString: { format: groupFormat, date: '$timestamp' } }
          },
          consumption: { $sum: '$value' }
        }
      },
      {
        $lookup: {
          from: 'cityzones',
          localField: '_id.zone',
          foreignField: '_id',
          as: 'zoneInfo'
        }
      },
      { $sort: { '_id.period': -1 } },
      { $limit: 100 }
    ]);

    res.json({
      success: true,
      data: comparison
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
