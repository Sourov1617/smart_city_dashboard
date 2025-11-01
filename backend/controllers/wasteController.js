import Sensor from '../models/Sensor.js';
import CityZone from '../models/CityZone.js';
import Alert from '../models/Alert.js';

// @desc    Get waste management data
// @route   GET /api/waste
// @access  Private
export const getWasteData = async (req, res) => {
  try {
    const { zone, status } = req.query;

    let query = { type: 'waste' };
    
    if (zone) {
      query.zone = zone;
    }

    if (status) {
      query.status = status;
    }

    const wasteData = await Sensor.find(query)
      .populate('zone', 'name code')
      .sort({ value: -1 });

    // Categorize bins by fullness
    const categorized = {
      critical: wasteData.filter(bin => bin.value >= 90),
      warning: wasteData.filter(bin => bin.value >= 70 && bin.value < 90),
      normal: wasteData.filter(bin => bin.value < 70)
    };

    res.json({
      success: true,
      data: wasteData,
      categorized: {
        critical: categorized.critical.length,
        warning: categorized.warning.length,
        normal: categorized.normal.length
      },
      bins: categorized
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get waste collection routes
// @route   GET /api/waste/routes
// @access  Private
export const getWasteRoutes = async (req, res) => {
  try {
    const { zoneId } = req.query;

    let query = { type: 'waste', value: { $gte: 70 } };
    if (zoneId) {
      query.zone = zoneId;
    }

    const fullBins = await Sensor.find(query)
      .populate('zone', 'name code center')
      .sort({ value: -1 });

    // Create optimized route (simple algorithm - can be enhanced)
    const routes = {};
    
    fullBins.forEach(bin => {
      const zoneName = bin.zone.name;
      if (!routes[zoneName]) {
        routes[zoneName] = {
          zone: bin.zone,
          bins: [],
          priority: 0
        };
      }
      routes[zoneName].bins.push({
        _id: bin._id,
        sensorId: bin.sensorId,
        name: bin.name,
        fullness: bin.value,
        location: bin.location
      });
      routes[zoneName].priority += bin.value >= 90 ? 10 : 5;
    });

    const sortedRoutes = Object.values(routes).sort((a, b) => b.priority - a.priority);

    res.json({
      success: true,
      data: sortedRoutes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get waste statistics
// @route   GET /api/waste/stats
// @access  Private
export const getWasteStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        timestamp: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        }
      };
    }

    const stats = await Sensor.aggregate([
      {
        $match: {
          type: 'waste',
          ...dateFilter
        }
      },
      {
        $group: {
          _id: '$zone',
          avgFullness: { $avg: '$value' },
          maxFullness: { $max: '$value' },
          totalBins: { $sum: 1 },
          criticalBins: {
            $sum: { $cond: [{ $gte: ['$value', 90] }, 1, 0] }
          }
        }
      },
      {
        $lookup: {
          from: 'cityzones',
          localField: '_id',
          foreignField: '_id',
          as: 'zone'
        }
      },
      { $unwind: '$zone' }
    ]);

    // Collection efficiency
    const totalBins = await Sensor.countDocuments({ type: 'waste' });
    const collectedBins = await Sensor.countDocuments({ 
      type: 'waste', 
      value: { $lt: 30 } 
    });
    const efficiency = (collectedBins / totalBins * 100).toFixed(2);

    res.json({
      success: true,
      data: stats,
      summary: {
        totalBins,
        collectedBins,
        efficiency: parseFloat(efficiency)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update waste bin status
// @route   PUT /api/waste/bin/:sensorId
// @access  Private (Officer/Admin)
export const updateWasteBin = async (req, res) => {
  try {
    const { sensorId } = req.params;
    const { value, status } = req.body;

    const sensor = await Sensor.findOne({ sensorId, type: 'waste' });

    if (!sensor) {
      return res.status(404).json({ message: 'Waste bin not found' });
    }

    if (value !== undefined) sensor.value = value;
    if (status) sensor.status = status;
    sensor.timestamp = new Date();

    await sensor.save();

    // Create alert if bin is full
    if (value >= 90) {
      await Alert.create({
        title: `Waste Bin Full - ${sensor.name}`,
        description: `Waste bin ${sensor.sensorId} is at ${value}% capacity and needs immediate collection`,
        type: 'waste',
        severity: value >= 95 ? 'critical' : 'high',
        status: 'active',
        zone: sensor.zone,
        sensor: sensor._id,
        location: sensor.location,
        threshold: {
          value: 90,
          exceeded: value,
          unit: '%'
        }
      });
    }

    res.json({
      success: true,
      data: sensor
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
