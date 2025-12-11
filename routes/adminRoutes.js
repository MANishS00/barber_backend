const express = require('express');
const router = express.Router();

const {
  signup,
  login,
  getAllSalons,
} = require('../controllers/adminController');

const simpleAuth = require('../middleware/simpleAuth');

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// Protected route
router.get('/all-salons', simpleAuth, getAllSalons);

module.exports = router;
