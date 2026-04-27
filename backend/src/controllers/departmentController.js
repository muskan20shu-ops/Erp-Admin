const departmentService = require('../services/departmentService');
const activityLogService = require('../services/activityLogService');

const getDepartments = async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '25', 10);
  const data = await departmentService.getDepartments({
    organization: req.user.organization,
    query: req.query.q,
    status: req.query.status,
    page,
    limit,
  });
  res.json(data);
};

const getDepartmentById = async (req, res) => {
  const department = await departmentService.getDepartmentById(req.params.id, req.user.organization);
  if (!department) return res.status(404).json({ message: 'Department not found' });
  res.json(department);
};

const createDepartment = async (req, res) => {
  const department = await departmentService.createDepartment({ ...req.body, organization: req.user.organization });
  await activityLogService.captureActivity({ user: req.user._id, action: 'department.created', entity: 'Department', entityId: department._id, details: req.body, organization: req.user.organization });
  res.status(201).json(department);
};

const updateDepartment = async (req, res) => {
  const department = await departmentService.updateDepartment(req.params.id, req.body, req.user.organization);
  if (!department) return res.status(404).json({ message: 'Department not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'department.updated', entity: 'Department', entityId: department._id, details: req.body, organization: req.user.organization });
  res.json(department);
};

const deleteDepartment = async (req, res) => {
  const department = await departmentService.deleteDepartment(req.params.id, req.user.organization);
  if (!department) return res.status(404).json({ message: 'Department not found' });
  await activityLogService.captureActivity({ user: req.user._id, action: 'department.deleted', entity: 'Department', entityId: department._id, details: department, organization: req.user.organization });
  res.json({ message: 'Department deleted' });
};

module.exports = { getDepartments, getDepartmentById, createDepartment, updateDepartment, deleteDepartment };
