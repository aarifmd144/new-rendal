const User = require('../models/User');
const jwt = require('jsonwebtoken');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check for user
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Role restriction: cannot register as admin directly
    if (role === 'admin') {
        return res.status(400).json({ success: false, message: 'Cannot register as admin' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'tenant',
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate email & password
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide an email and password' });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    if (user.isSuspended) {
        return res.status(403).json({ success: false, message: 'Account is suspended' });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin Login
// @route   POST /api/auth/admin-login
// @access  Public (Hidden)
exports.adminLogin = async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email, role: 'admin' }).select('+password');

      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
      }

      const isMatch = await user.matchPassword(password);

      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
      }

      sendTokenResponse(user, 200, res);
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id).populate('wishlist');
  res.status(200).json({
    success: true,
    data: user,
  });
};

// @desc    Toggle wishlist item
// @route   POST /api/auth/wishlist/:id
// @access  Private/Tenant
exports.toggleWishlist = async (req, res) => {
    try {
      const user = await User.findById(req.user.id);
      const index = user.wishlist.indexOf(req.params.id);

      if (index === -1) {
        user.wishlist.push(req.params.id);
      } else {
        user.wishlist.splice(index, 1);
      }

      await user.save();
      res.status(200).json({ success: true, data: user.wishlist });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  res.status(statusCode).json({
    success: true,
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        wishlist: user.wishlist // Include wishlist to avoid redundant /auth/me call on frontend
    }
  });
};
