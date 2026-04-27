const Organization = require('../models/Organization');
const User = require('../models/User');
const Role = require('../models/Role');
const Site = require('../models/Site');
const Department = require('../models/Department');
const ActivityLog = require('../models/ActivityLog');

const getDashboard = async (organization) => {
  const [totalOrganizations, totalUsers, activeUsers, totalRoles, totalSites, totalDepartments, recentUsers] = await Promise.all([
    Organization.countDocuments(),
    User.countDocuments({ organization }),
    User.countDocuments({ organization, status: 'active' }),
    Role.countDocuments({ organization }),
    Site.countDocuments({ organization }),
    Department.countDocuments({ organization }),
    User.find({ organization }).sort({ createdAt: -1 }).limit(5).select('name email status'),
  ]);
  const recentActivities = await ActivityLog.find({ organization }).sort({ createdAt: -1 }).limit(8);
  return { totalOrganizations, totalUsers, activeUsers, totalRoles, totalSites, totalDepartments, recentUsers, recentActivities };
};

module.exports = { getDashboard };
