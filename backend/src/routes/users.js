const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/permissions');
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deactivateUser,
} = require('../controllers/userController');

router.use(auth);
router.get('/', checkPermission('user.read'), getUsers);
router.get('/:id', checkPermission('user.read'), getUserById);
router.post('/', checkPermission('user.create'), createUser);
router.put('/:id', checkPermission('user.update'), updateUser);
router.patch('/:id/deactivate', checkPermission('user.deactivate'), deactivateUser);

module.exports = router;
