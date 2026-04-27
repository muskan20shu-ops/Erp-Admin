const roleService = require('../services/roleService');
const activityLogService = require('../services/activityLogService');

const getRoles = async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '25', 10);
  const data = await roleService.getRoles({
    organization: req.user.organization,
    query: req.query.q,
    page,
    limit,
  });
  res.json(data);
};

const getRoleById = async (req, res) => {
  const role = await roleService.getRoleById(req.params.id, req.user.organization);
  if (!role) return res.status(404).json({ message: 'Role not found' });
  res.json(role);
};

const createRole = async (req, res) => {
  const role = await roleService.createRole({ ...req.body, organization: req.user.organization });
  await activityLogService.captureActivity({ user: req.user._id, action: 'role.created', entity: 'Role', entityId: role._id, details: req.body, organization: req.user.organization });
  res.status(201).json(role);
};

const updateRole = async (req, res) => {
  const role = await roleService.updateRole(req.params.id, req.body, req.user.organization);
  if (!role) return res.status(404).json({ message: 'Role not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'role.updated', entity: 'Role', entityId: role._id, details: req.body, organization: req.user.organization });
  res.json(role);
};

const deleteRole = async (req, res) => {
  await roleService.deleteRole(req.params.id, req.user.organization);
  await activityLogService.captureActivity({ user: req.user._id, action: 'role.deleted', entity: 'Role', entityId: req.params.id, details: {}, organization: req.user.organization });
  res.json({ message: 'Role deleted' });
};

module.exports = { getRoles, getRoleById, createRole, updateRole, deleteRole };
