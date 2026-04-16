const express = require('express');
const {
  getAllUsers,
  toggleUserSuspension,
  toggleRoomApproval,
  getAnalytics
} = require('../controllers/adminController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/users', getAllUsers);
router.put('/users/:id/suspend', toggleUserSuspension);
router.get('/rooms', require('../controllers/adminController').getAllRooms);
router.put('/rooms/:id/approve', toggleRoomApproval);
router.get('/analytics', getAnalytics);

module.exports = router;
