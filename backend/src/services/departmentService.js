const Department = require('../models/Department');
const User = require('../models/User');

const getDepartments = async ({ organization, query, status, page, limit }) => {
  const filter = { organization };
  if (query) filter.name = { $regex: query, $options: 'i' };
  if (status) filter.status = status;
  const total = await Department.countDocuments(filter);
  const departments = await Department.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });
  return { departments, total };
};

const getDepartmentById = async (id, organization) => Department.findOne({ _id: id, organization });
const createDepartment = async (payload) => Department.create(payload);
const updateDepartment = async (id, update, organization) => Department.findOneAndUpdate({ _id: id, organization }, update, { new: true });

const deleteDepartment = async (id, organization) => {
  const assigned = await User.countDocuments({ department: id, organization });
  if (assigned) throw { statusCode: 400, message: 'Department is assigned to users and cannot be deleted' };
  return Department.findOneAndDelete({ _id: id, organization });
};

module.exports = { getDepartments, getDepartmentById, createDepartment, updateDepartment, deleteDepartment };
