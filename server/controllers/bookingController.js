const Booking = require('../models/Booking');
const Room = require('../models/Room');

// @desc    Create booking request
// @route   POST /api/bookings
// @access  Private/Tenant
exports.createBooking = async (req, res) => {
  try {
    const { roomId, message } = req.body;

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    if (room.status !== 'available') {
        return res.status(400).json({ success: false, message: 'Room is already rented' });
    }

    const booking = await Booking.create({
      room: roomId,
      tenant: req.user.id,
      landlord: room.landlord,
      message,
    });

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get tenant's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private/Tenant
exports.getMyBookings = async (req, res) => {
  try {
    // Use .lean() to return plain JS objects, skipping document hydration for faster performance
    const bookings = await Booking.find({ tenant: req.user.id })
      .populate('room')
      .populate('landlord', 'name email')
      .lean();

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get landlord's booking requests
// @route   GET /api/bookings/requests
// @access  Private/Landlord
exports.getBookingRequests = async (req, res) => {
  try {
    // Use .lean() to return plain JS objects, skipping document hydration for faster performance
    const bookings = await Booking.find({ landlord: req.user.id })
      .populate('room')
      .populate('tenant', 'name email')
      .lean();

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update booking status (Approve/Reject)
// @route   PUT /api/bookings/:id
// @access  Private/Landlord
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Make sure user is the landlord for this booking
    if (booking.landlord.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this booking',
      });
    }

    booking.status = status;
    await booking.save();

    // If approved, mark room as rented (optional logic, depending on requirements)
    if (status === 'approved') {
        await Room.findByIdAndUpdate(booking.room, { status: 'rented' });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
