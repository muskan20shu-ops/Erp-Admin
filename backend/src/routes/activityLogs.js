const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/permissions');
const {
  getActivityLogs,
} = require('../controllers/activityLogController');

router.use(auth);
router.get('/', checkPermission('activity.read'), getActivityLogs);

module.exports = router;
