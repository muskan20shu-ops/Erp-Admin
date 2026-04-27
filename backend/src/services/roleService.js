const Role = require('../models/Role');
const User = require('../models/User');

const getRoles = async ({ organization, query, page, limit }) => {
  const filter = { organization };
  if (query) {
    filter.name = { $regex: query, $options: 'i' };
  }
  const total = await Role.countDocuments(filter);
  const roles = await Role.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });
  return { roles, total };
};

const getRoleById = async (id, organization) => Role.findOne({ _id: id, organization });

const createRole = async (payload) => Role.create(payload);

const updateRole = async (id, update, organization) => Role.findOneAndUpdate({ _id: id, organization }, update, { new: true });

const deleteRole = async (id, organization) => {
  const assigned = await User.countDocuments({ role: id, organization });
  if (assigned) throw { statusCode: 400, message: 'Role is assigned to users and cannot be deleted' };
  return Role.findOneAndDelete({ _id: id, organization });
};

module.exports = { getRoles, getRoleById, createRole, updateRole, deleteRole };
