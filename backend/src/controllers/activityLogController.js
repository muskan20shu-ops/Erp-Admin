const activityLogService = require('../services/activityLogService');

const getActivityLogs = async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '25', 10);
  const data = await activityLogService.getActivityLogs({
    organization: req.user.organization,
    page,
    limit,
  });
  res.json(data);
};

module.exports = { getActivityLogs };
