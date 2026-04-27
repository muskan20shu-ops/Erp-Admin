const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Role = require('../models/Role');

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).populate('role');
  if (!user) {
    throw { statusCode: 401, message: 'Invalid credentials' };
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw { statusCode: 401, message: 'Invalid credentials' };
  }
  if (user.status !== 'active') {
    throw { statusCode: 403, message: 'User is inactive' };
  }
  const payload = {
    id: user._id,
    organization: user.organization,
    role: user.role ? user.role.name : null,
  };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  return { token, user };
};

const createInitialAdmin = async () => {
  const existing = await Role.findOne({ name: 'Administrator' });
  if (existing) return;
  const role = await Role.create({
    name: 'Administrator',
    description: 'Full access role',
    permissions: [
      'organization.read','organization.create','organization.update','organization.delete',
      'user.read','user.create','user.update','user.deactivate',
      'role.read','role.create','role.update','role.delete',
      'site.read','site.create','site.update','site.delete',
      'department.read','department.create','department.update','department.delete',
      'dashboard.read','activity.read'
    ],
    organization: null,
  });
  return role;
};

module.exports = { login, createInitialAdmin };
