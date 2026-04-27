const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/permissions');
const {
  getDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} = require('../controllers/departmentController');

router.use(auth);
router.get('/', checkPermission('department.read'), getDepartments);
router.get('/:id', checkPermission('department.read'), getDepartmentById);
router.post('/', checkPermission('department.create'), createDepartment);
router.put('/:id', checkPermission('department.update'), updateDepartment);
router.delete('/:id', checkPermission('department.delete'), deleteDepartment);

module.exports = router;
