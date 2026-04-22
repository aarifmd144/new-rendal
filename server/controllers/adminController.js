const User = require('../models/User');
const Room = require('../models/Room');
const Booking = require('../models/Booking');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
  try {
    // ⚡ Bolt Optimization: Use .lean() for read-only query to improve performance
    // by bypassing Mongoose document hydration.
    const users = await User.find({ role: { $ne: 'admin' } }).lean();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Suspend/Unsuspend user
// @route   PUT /api/admin/users/:id/suspend
// @access  Private/Admin
exports.toggleUserSuspension = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.isSuspended = !user.isSuspended;
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all rooms (including unapproved)
// @route   GET /api/admin/rooms
// @access  Private/Admin
exports.getAllRooms = async (req, res) => {
    try {
      // ⚡ Bolt Optimization: Use .lean() for read-only query to improve performance
      // by bypassing Mongoose document hydration.
      const rooms = await Room.find().populate('landlord', 'name').lean();
      res.status(200).json({ success: true, data: rooms });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

// @desc    Approve/Reject room listing
// @route   PUT /api/admin/rooms/:id/approve
// @access  Private/Admin
exports.toggleRoomApproval = async (req, res) => {
  try {
    const { isApproved } = req.body;
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      { isApproved },
      { new: true }
    );

    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    res.status(200).json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get system analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
exports.getAnalytics = async (req, res) => {
  try {
    // ⚡ Bolt Optimization: Use Promise.all to run independent counts and earnings aggregation in parallel.
    // This avoids sequential awaits and reduces total API response time.
    const [userCount, roomCount, bookingCount, earningsResult] = await Promise.all([
      User.countDocuments(),
      Room.countDocuments(),
      Booking.countDocuments(),
      // ⚡ Bolt Optimization: Move calculation to database using aggregation pipeline.
      // This avoids fetching all bookings and rooms into server memory.
      Booking.aggregate([
        { $match: { status: 'approved' } },
        {
          $lookup: {
            from: 'rooms', // Mongoose standard pluralization for Room model
            localField: 'room',
            foreignField: '_id',
            as: 'roomData'
          }
        },
        { $unwind: '$roomData' },
        {
          $group: {
            _id: null,
            totalEarnings: { $sum: '$roomData.price' }
          }
        }
      ])
    ]);

    const totalEarnings = earningsResult.length > 0 ? earningsResult[0].totalEarnings : 0;

    res.status(200).json({
      success: true,
      data: {
        users: userCount,
        rooms: roomCount,
        bookings: bookingCount,
        earnings: totalEarnings
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
