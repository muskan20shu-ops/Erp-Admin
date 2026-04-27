const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/permissions');
const {
  getRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole,
} = require('../controllers/roleController');

router.use(auth);
router.get('/', checkPermission('role.read'), getRoles);
router.get('/:id', checkPermission('role.read'), getRoleById);
router.post('/', checkPermission('role.create'), createRole);
router.put('/:id', checkPermission('role.update'), updateRole);
router.delete('/:id', checkPermission('role.delete'), deleteRole);

module.exports = router;
