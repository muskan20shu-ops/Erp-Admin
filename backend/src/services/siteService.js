const Site = require('../models/Site');
const User = require('../models/User');

const getSites = async ({ organization, query, status, page, limit }) => {
  const filter = { organization };
  if (query) {
    filter.$or = [
      { name: { $regex: query, $options: 'i' } },
      { code: { $regex: query, $options: 'i' } },
      { city: { $regex: query, $options: 'i' } },
    ];
  }
  if (status) filter.status = status;
  const total = await Site.countDocuments(filter);
  const sites = await Site.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });
  return { sites, total };
};

const getSiteById = async (id, organization) => Site.findOne({ _id: id, organization });

const createSite = async (payload) => Site.create(payload);

const updateSite = async (id, update, organization) => Site.findOneAndUpdate({ _id: id, organization }, update, { new: true });

const deleteSite = async (id, organization) => {
  const assigned = await User.countDocuments({ site: id, organization });
  if (assigned) throw { statusCode: 400, message: 'Site is assigned to users and cannot be deleted' };
  return Site.findOneAndDelete({ _id: id, organization });
};

module.exports = { getSites, getSiteById, createSite, updateSite, deleteSite };
