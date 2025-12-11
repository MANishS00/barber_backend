const bcrypt = require('bcrypt');
const Admin = require('../models/Admin');

// ------------------ Signup ------------------
exports.signup = async (req, res) => {
  try {
    const { salonName, email, password } = req.body;

    if (!salonName || !email || !password)
      return res.status(400).json({ success: false, message: 'Missing fields' });

    const existing = await Admin.findOne({ email });
    if (existing)
      return res.status(400).json({ success: false, message: 'Email already exists' });

    const passwordHash = await bcrypt.hash(password, 10);

    const admin = new Admin({ salonName, email, passwordHash });
    await admin.save();

    res.json({
      success: true,
      admin: { _id: admin._id, salonName, email },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// ------------------ Login ------------------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin)
      return res.status(400).json({ success: false, message: 'Invalid email or password' });

    const match = await bcrypt.compare(password, admin.passwordHash);
    if (!match)
      return res.status(400).json({ success: false, message: 'Invalid email or password' });

    res.json({
      success: true,
      admin: { _id: admin._id, salonName: admin.salonName, email: admin.email },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// ------------------ Get All Salons ------------------
exports.getAllSalons = async (req, res) => {
  try {
    const salons = await Admin.find({}, { passwordHash: 0 });
    res.json({ success: true, salons });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
