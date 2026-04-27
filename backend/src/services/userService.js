const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Role = require('../models/Role');
const Department = require('../models/Department');
const Site = require('../models/Site');

const getUsers = async ({ organization, query, status, role, page, limit }) => {
  const filter = { organization };
  if (query) {
    filter.$or = [
      { name: { $regex: query, $options: 'i' } },
      { email: { $regex: query, $options: 'i' } },
      { employeeCode: { $regex: query, $options: 'i' } },
    ];
  }
  if (status) filter.status = status;
  if (role) filter.role = role;
  const total = await User.countDocuments(filter);
  const users = await User.find(filter)
    .populate('role')
    .populate('department')
    .populate('site')
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });
  return { users, total };
};

const getUserById = async (id, organization) => User.findOne({ _id: id, organization }).populate('role department site');

const createUser = async ({ password, organization, ...payload }) => {
  const hashed = await bcrypt.hash(password || 'Welcome123!', 10);
  const data = { ...payload, password: hashed, organization };
  if (payload.role) {
    const role = await Role.findOne({ _id: payload.role, organization });
    if (!role) throw { statusCode: 400, message: 'Invalid role for organization' };
  }
  if (payload.department) {
    const department = await Department.findOne({ _id: payload.department, organization });
    if (!department) throw { statusCode: 400, message: 'Invalid department for organization' };
  }
  if (payload.site) {
    const site = await Site.findOne({ _id: payload.site, organization });
    if (!site) throw { statusCode: 400, message: 'Invalid site for organization' };
  }
  return User.create(data);
};

const updateUser = async (id, update, organization) => {
  if (update.role) {
    const role = await Role.findOne({ _id: update.role, organization });
    if (!role) throw { statusCode: 400, message: 'Invalid role for organization' };
  }
  return User.findOneAndUpdate({ _id: id, organization }, update, { new: true });
};

const deactivateUser = async (id, organization) => User.findOneAndUpdate({ _id: id, organization }, { status: 'inactive' }, { new: true });

module.exports = { getUsers, getUserById, createUser, updateUser, deactivateUser };
