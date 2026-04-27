const checkPermission = (permission) => {
  return (req, res, next) => {
    if (req.permissions && req.permissions.includes(permission)) {
      return next();
    }
    return res.status(403).json({ message: 'Forbidden: insufficient permissions' });
  };
};

module.exports = { checkPermission };
