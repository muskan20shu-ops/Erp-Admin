const { login } = require('../services/authService');

const loginHandler = async (req, res) => {
  const { email, password } = req.body;
  const data = await login({ email, password });
  res.json(data);
};

module.exports = { login: loginHandler };
