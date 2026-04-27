const Organization = require('../models/Organization');

const getOrganizations = async ({ query, page, limit }) => {
  const filter = {};
  if (query) {
    filter.$or = [
      { name: { $regex: query, $options: 'i' } },
      { industry: { $regex: query, $options: 'i' } },
      { email: { $regex: query, $options: 'i' } },
    ];
  }
  const total = await Organization.countDocuments(filter);
  const organizations = await Organization.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });
  return { organizations, total };
};

const getOrganizationById = async (id) => Organization.findById(id);
const createOrganization = async (payload) => Organization.create(payload);
const updateOrganization = async (id, payload) => Organization.findByIdAndUpdate(id, payload, { new: true });
const deleteOrganization = async (id) => Organization.findByIdAndDelete(id);

module.exports = { getOrganizations, getOrganizationById, createOrganization, updateOrganization, deleteOrganization };
