const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/permissions');
const { getDashboard } = require('../controllers/dashboardController');

router.use(auth);
router.get('/', checkPermission('dashboard.read'), getDashboard);

module.exports = router;
