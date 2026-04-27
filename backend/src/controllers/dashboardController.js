const dashboardService = require('../services/dashboardService');

const getDashboard = async (req, res) => {
  const data = await dashboardService.getDashboard(req.user.organization);
  res.json(data);
};

module.exports = { getDashboard };
