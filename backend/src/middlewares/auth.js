const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Role = require('../models/Role');

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).populate('role');
    if (!user || user.status !== 'active') {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    req.user = user;
    req.permissions = (user.role && user.role.permissions) || [];
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = authMiddleware;
