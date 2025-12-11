const bcrypt = require('bcrypt');
const Admin = require('../models/Admin');

// Simple auth using x-email and x-password
module.exports = async (req, res, next) => {
  const email = req.headers['x-email'];
  const password = req.headers['x-password'];

  if (!email || !password)
    return res.status(401).json({ success: false, message: 'Missing credentials' });

  const admin = await Admin.findOne({ email });
  if (!admin)
    return res.status(401).json({ success: false, message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, admin.passwordHash);
  if (!match)
    return res.status(401).json({ success: false, message: 'Invalid credentials' });

  req.admin = admin; // attach admin data
  next();
};
