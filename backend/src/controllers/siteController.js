const siteService = require('../services/siteService');
const activityLogService = require('../services/activityLogService');

const getSites = async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '25', 10);
  const data = await siteService.getSites({
    organization: req.user.organization,
    query: req.query.q,
    status: req.query.status,
    page,
    limit,
  });
  res.json(data);
};

const getSiteById = async (req, res) => {
  const site = await siteService.getSiteById(req.params.id, req.user.organization);
  if (!site) return res.status(404).json({ message: 'Site not found' });
  res.json(site);
};

const createSite = async (req, res) => {
  const site = await siteService.createSite({ ...req.body, organization: req.user.organization });
  await activityLogService.captureActivity({ user: req.user._id, action: 'site.created', entity: 'Site', entityId: site._id, details: req.body, organization: req.user.organization });
  res.status(201).json(site);
};

const updateSite = async (req, res) => {
  const site = await siteService.updateSite(req.params.id, req.body, req.user.organization);
  if (!site) return res.status(404).json({ message: 'Site not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'site.updated', entity: 'Site', entityId: site._id, details: req.body, organization: req.user.organization });
  res.json(site);
};

const deleteSite = async (req, res) => {
  const site = await siteService.deleteSite(req.params.id, req.user.organization);
  if (!site) return res.status(404).json({ message: 'Site not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'site.deleted', entity: 'Site', entityId: site._id, details: site, organization: req.user.organization });
  res.json({ message: 'Site deleted' });
};

module.exports = { getSites, getSiteById, createSite, updateSite, deleteSite };
