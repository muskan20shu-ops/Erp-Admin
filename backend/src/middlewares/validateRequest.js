const validateRequest = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: 'Validation failed', details: error.details });
  }
  next();
};

module.exports = validateRequest;
