const mongoose = require('mongoose');

const OrganizationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  industry: { type: String, trim: true },
  email: { type: String, trim: true },
  phone: { type: String, trim: true },
  subscriptionPlan: { type: String, enum: ['free', 'lite', 'pro'], default: 'free' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  timezone: { type: String, default: 'UTC' },
}, { timestamps: true });

module.exports = mongoose.model('Organization', OrganizationSchema);
