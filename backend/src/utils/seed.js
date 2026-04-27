const Organization = require('../models/Organization');
const User = require('../models/User');
const Role = require('../models/Role');
const bcrypt = require('bcryptjs');

const seedInitialData = async () => {
  try {
    // Check if initial organization exists
    const existingOrg = await Organization.findOne({ name: 'Default Organization' });
    if (!existingOrg) {
      const org = await Organization.create({
        name: 'Default Organization',
        industry: 'Technology',
        email: 'admin@default.com',
        phone: '+1234567890',
        subscriptionPlan: 'pro',
        status: 'active',
        timezone: 'UTC',
      });

      // Create admin role
      const role = await Role.create({
        name: 'Administrator',
        description: 'Full system access',
        permissions: [
          'organization.read', 'organization.create', 'organization.update', 'organization.delete',
          'user.read', 'user.create', 'user.update', 'user.deactivate',
          'role.read', 'role.create', 'role.update', 'role.delete',
          'site.read', 'site.create', 'site.update', 'site.delete',
          'department.read', 'department.create', 'department.update', 'department.delete',
          'dashboard.read', 'activity.read',
        ],
        organization: org._id,
      });

      // Create admin user
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'System Admin',
        email: 'admin@default.com',
        password: hashedPassword,
        role: role._id,
        organization: org._id,
        status: 'active',
      });

      console.log('Initial data seeded successfully');
      console.log('Login credentials:');
      console.log('Email: admin@default.com');
      console.log('Password: admin123');
    }
  } catch (error) {
    console.error('Error seeding initial data:', error);
  }
};

module.exports = seedInitialData;