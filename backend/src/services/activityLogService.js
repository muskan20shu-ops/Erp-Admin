const ActivityLog = require('../models/ActivityLog');

const getActivityLogs = async ({ organization, page, limit }) => {
  const filter = { organization };
  const total = await ActivityLog.countDocuments(filter);
  const logs = await ActivityLog.find(filter)
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
  return { logs, total };
};

const captureActivity = async ({ user, action, entity, entityId, details, organization }) => {
  return ActivityLog.create({ user, action, entity, entityId, details, organization });
};

module.exports = { getActivityLogs, captureActivity };
