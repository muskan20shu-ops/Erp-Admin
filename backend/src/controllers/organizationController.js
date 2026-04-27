const organizationService = require('../services/organizationService');
const activityLogService = require('../services/activityLogService');

const getOrganizations = async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '25', 10);
  const data = await organizationService.getOrganizations({ query: req.query.q, page, limit });
  res.json(data);
};

const getOrganizationById = async (req, res) => {
  const org = await organizationService.getOrganizationById(req.params.id);
  if (!org) return res.status(404).json({ message: 'Organization not found' });
  res.json(org);
};

const createOrganization = async (req, res) => {
  const organization = await organizationService.createOrganization(req.body);
  await activityLogService.captureActivity({ user: req.user._id, action: 'organization.created', entity: 'Organization', entityId: organization._id, details: organization, organization: organization._id });
  res.status(201).json(organization);
};

const updateOrganization = async (req, res) => {
  const organization = await organizationService.updateOrganization(req.params.id, req.body);
  if (!organization) return res.status(404).json({ message: 'Organization not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'organization.updated', entity: 'Organization', entityId: organization._id, details: req.body, organization: organization._id });
  res.json(organization);
};

const deleteOrganization = async (req, res) => {
  const organization = await organizationService.deleteOrganization(req.params.id);
  if (!organization) return res.status(404).json({ message: 'Organization not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'organization.deleted', entity: 'Organization', entityId: organization._id, details: organization, organization: organization._id });
  res.json({ message: 'Organization deleted' });
};

module.exports = { getOrganizations, getOrganizationById, createOrganization, updateOrganization, deleteOrganization };
