const express = require('express');
require('express-async-errors');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('./routes/auth');
const orgRoutes = require('./routes/organizations');
const userRoutes = require('./routes/users');
const roleRoutes = require('./routes/roles');
const siteRoutes = require('./routes/sites');
const deptRoutes = require('./routes/departments');
const dashboardRoutes = require('./routes/dashboard');
const activityRoutes = require('./routes/activityLogs');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/organizations', orgRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/sites', siteRoutes);
app.use('/api/departments', deptRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/activity-logs', activityRoutes);

app.get('/api/timezones', (req, res) => {
  const { getTimezones } = require('./utils/timezones');
  res.json(getTimezones());
});

app.use(errorHandler);

module.exports = app;
