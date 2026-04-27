const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/permissions');
const {
  createOrganization,
  updateOrganization,
  deleteOrganization,
  getOrganizations,
  getOrganizationById,
} = require('../controllers/organizationController');

router.use(auth);
router.get('/', checkPermission('organization.read'), getOrganizations);
router.get('/:id', checkPermission('organization.read'), getOrganizationById);
router.post('/', checkPermission('organization.create'), createOrganization);
router.put('/:id', checkPermission('organization.update'), updateOrganization);
router.delete('/:id', checkPermission('organization.delete'), deleteOrganization);

module.exports = router;
