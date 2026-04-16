const express = require('express');
const {
  createBooking,
  getMyBookings,
  getBookingRequests,
  updateBookingStatus
} = require('../controllers/bookingController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('tenant'), createBooking);
router.get('/my-bookings', protect, authorize('tenant'), getMyBookings);
router.get('/requests', protect, authorize('landlord', 'admin'), getBookingRequests);
router.put('/:id', protect, authorize('landlord', 'admin'), updateBookingStatus);

module.exports = router;
