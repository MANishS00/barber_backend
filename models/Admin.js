// models/Admin.js
const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
  salonName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true }, // store hashed password
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admin', AdminSchema);
