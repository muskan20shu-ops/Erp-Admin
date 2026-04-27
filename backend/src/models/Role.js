const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  permissions: [{ type: String, trim: true }],
  organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
}, { timestamps: true });

RoleSchema.index({ name: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model('Role', RoleSchema);
