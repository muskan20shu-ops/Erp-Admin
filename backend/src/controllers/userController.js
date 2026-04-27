const userService = require('../services/userService');
const activityLogService = require('../services/activityLogService');

const getUsers = async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '25', 10);
  const data = await userService.getUsers({
    organization: req.user.organization,
    query: req.query.q,
    status: req.query.status,
    role: req.query.role,
    page,
    limit,
  });
  res.json(data);
};

const getUserById = async (req, res) => {
  const user = await userService.getUserById(req.params.id, req.user.organization);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

const createUser = async (req, res) => {
  const user = await userService.createUser({ ...req.body, organization: req.user.organization });
  await activityLogService.captureActivity({ user: req.user._id, action: 'user.created', entity: 'User', entityId: user._id, details: req.body, organization: req.user.organization });
  res.status(201).json(user);
};

const updateUser = async (req, res) => {
  if (req.params.id === req.user._id.toString() && req.body.status === 'inactive') {
    return res.status(400).json({ message: 'Cannot deactivate your own account' });
  }
  const user = await userService.updateUser(req.params.id, req.body, req.user.organization);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'user.updated', entity: 'User', entityId: user._id, details: req.body, organization: req.user.organization });
  res.json(user);
};

const deactivateUser = async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    return res.status(400).json({ message: 'Cannot deactivate yourself' });
  }
  const user = await userService.deactivateUser(req.params.id, req.user.organization);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'user.deactivated', entity: 'User', entityId: user._id, details: user, organization: req.user.organization });
  res.json(user);
};

module.exports = { getUsers, getUserById, createUser, updateUser, deactivateUser };
