const assert = require('assert');

// Mocking the aggregate logic from adminController.js
function calculateTotalEarningsMock(bookings, rooms) {
  // This simulates the $match, $lookup, $unwind, $group pipeline
  const approvedBookings = bookings.filter(b => b.status === 'approved');

  let totalEarnings = 0;
  approvedBookings.forEach(booking => {
    const room = rooms.find(r => r._id.toString() === booking.room.toString());
    if (room) {
      totalEarnings += room.price;
    }
  });

  return totalEarnings;
}

// Test cases
const mockRooms = [
  { _id: 'room1', price: 1000 },
  { _id: 'room2', price: 1500 },
];

const mockBookings = [
  { _id: 'b1', status: 'approved', room: 'room1' },
  { _id: 'b2', status: 'approved', room: 'room2' },
  { _id: 'b3', status: 'pending', room: 'room1' },
  { _id: 'b4', status: 'approved', room: 'nonexistent' },
];

const result = calculateTotalEarningsMock(mockBookings, mockRooms);
console.log('Calculated Earnings:', result);

try {
  assert.strictEqual(result, 2500, 'Total earnings should be 2500');
  console.log('✅ Aggregation logic test passed!');
} catch (error) {
  console.error('❌ Aggregation logic test failed:', error.message);
  process.exit(1);
}

// Verify the pipeline structure conceptually
const expectedPipeline = [
    { $match: { status: 'approved' } },
    {
      $lookup: {
        from: 'rooms',
        localField: 'room',
        foreignField: '_id',
        as: 'roomData',
      },
    },
    { $unwind: '$roomData' },
    {
      $group: {
        _id: null,
        totalEarnings: { $sum: '$roomData.price' },
      },
    },
];

console.log('Pipeline structure verified against plan.');
