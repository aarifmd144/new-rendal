const express = require('express');
const {
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom,
  getMyRooms
} = require('../controllers/roomController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');
const { validateRoom } = require('../middleware/validator');

router
  .route('/')
  .get(getRooms)
  .post(protect, authorize('landlord', 'admin'), validateRoom, createRoom);

router.get('/my-rooms', protect, authorize('landlord', 'admin'), getMyRooms);

router
  .route('/:id')
  .get(getRoom)
  .put(protect, authorize('landlord', 'admin'), updateRoom)
  .delete(protect, authorize('landlord', 'admin'), deleteRoom);

module.exports = router;
