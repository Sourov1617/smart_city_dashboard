import Alert from '../models/Alert.js';

// @desc    Get all alerts
// @route   GET /api/alerts
// @access  Private
export const getAlerts = async (req, res) => {
  try {
    const { type, severity, status, zone, limit = 50 } = req.query;

    let query = {};

    if (type) query.type = type;
    if (severity) query.severity = severity;
    if (status) query.status = status;
    if (zone) query.zone = zone;

    const alerts = await Alert.find(query)
      .populate('zone', 'name code')
      .populate('sensor', 'name sensorId type')
      .populate('reportedBy', 'fullName email role')
      .populate('assignedTo', 'fullName email role')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    const count = await Alert.countDocuments(query);

    res.json({
      success: true,
      count,
      data: alerts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get alert by ID
// @route   GET /api/alerts/:id
// @access  Private
export const getAlertById = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id)
      .populate('zone', 'name code center')
      .populate('sensor', 'name sensorId type value unit')
      .populate('reportedBy', 'fullName email role')
      .populate('assignedTo', 'fullName email role')
      .populate('notes.user', 'fullName email');

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    res.json({
      success: true,
      data: alert
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new alert
// @route   POST /api/alerts
// @access  Private
export const createAlert = async (req, res) => {
  try {
    const alertData = {
      ...req.body,
      reportedBy: req.user._id
    };

    const alert = await Alert.create(alertData);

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

// @desc    Update alert
// @route   PUT /api/alerts/:id
// @access  Private (Officer/Admin)
export const updateAlert = async (req, res) => {
  try {
    const { status, assignedTo, severity } = req.body;

    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    if (status) {
      alert.status = status;
      if (status === 'acknowledged') {
        alert.acknowledgedAt = new Date();
      } else if (status === 'resolved') {
        alert.resolvedAt = new Date();
      }
    }

    if (assignedTo) alert.assignedTo = assignedTo;
    if (severity) alert.severity = severity;

    await alert.save();

    const updatedAlert = await Alert.findById(alert._id)
      .populate('zone', 'name code')
      .populate('assignedTo', 'fullName email');

    res.json({
      success: true,
      data: updatedAlert
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add note to alert
// @route   POST /api/alerts/:id/notes
// @access  Private
export const addAlertNote = async (req, res) => {
  try {
    const { message } = req.body;
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    alert.notes.push({
      user: req.user._id,
      message,
      timestamp: new Date()
    });

    await alert.save();

    const updatedAlert = await Alert.findById(alert._id)
      .populate('notes.user', 'fullName email');

    res.json({
      success: true,
      data: updatedAlert
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete alert
// @route   DELETE /api/alerts/:id
// @access  Private (Admin)
export const deleteAlert = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    await alert.deleteOne();

    res.json({
      success: true,
      message: 'Alert deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get alert statistics
// @route   GET /api/alerts/stats
// @access  Private
export const getAlertStats = async (req, res) => {
  try {
    const stats = await Alert.aggregate([
      {
        $group: {
          _id: {
            type: '$type',
            severity: '$severity',
            status: '$status'
          },
          count: { $sum: 1 }
        }
      }
    ]);

    const totalAlerts = await Alert.countDocuments();
    const activeAlerts = await Alert.countDocuments({ status: 'active' });
    const criticalAlerts = await Alert.countDocuments({ severity: 'critical', status: 'active' });

    res.json({
      success: true,
      data: {
        total: totalAlerts,
        active: activeAlerts,
        critical: criticalAlerts,
        breakdown: stats
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
