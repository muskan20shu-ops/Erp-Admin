const mongoose = require('mongoose');

const SiteSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  code: { type: String, required: true, trim: true },
  location: { type: String, trim: true },
  address: { type: String, trim: true },
  city: { type: String, trim: true },
  state: { type: String, trim: true },
  country: { type: String, trim: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  timezone: { type: String, default: 'UTC' },
  organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
}, { timestamps: true });

SiteSchema.index({ code: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model('Site', SiteSchema);
