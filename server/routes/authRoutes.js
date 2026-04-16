const express = require('express');
const {
  register,
  login,
  getMe,
  adminLogin
} = require('../controllers/authController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');
const { validateRegister, validateLogin } = require('../middleware/validator');

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
const { toggleWishlist } = require('../controllers/authController');

router.post('/admin-login', adminLogin);
router.get('/me', protect, getMe);
router.post('/wishlist/:id', protect, authorize('tenant'), toggleWishlist);

module.exports = router;
