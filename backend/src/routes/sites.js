const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/permissions');
const {
  getSites,
  getSiteById,
  createSite,
  updateSite,
  deleteSite,
} = require('../controllers/siteController');

router.use(auth);
router.get('/', checkPermission('site.read'), getSites);
router.get('/:id', checkPermission('site.read'), getSiteById);
router.post('/', checkPermission('site.create'), createSite);
router.put('/:id', checkPermission('site.update'), updateSite);
router.delete('/:id', checkPermission('site.delete'), deleteSite);

module.exports = router;
