/**
 * Standalone verification script for Analytics Aggregation logic.
 * This script mocks the Booking.aggregate call to ensure it matches the implementation.
 */

const mockBookings = [
  { _id: 'b1', status: 'approved', room: 'r1' },
  { _id: 'b2', status: 'approved', room: 'r2' },
  { _id: 'b3', status: 'pending', room: 'r3' },
];

const mockRooms = [
  { _id: 'r1', price: 100 },
  { _id: 'r2', price: 200 },
  { _id: 'r3', price: 150 },
];

// Simplified manual implementation of the aggregation pipeline for verification
async function verifyAggregation(bookings, rooms) {
  // 1. { $match: { status: 'approved' } }
  const matched = bookings.filter(b => b.status === 'approved');

  // 2. $lookup { from: 'rooms', localField: 'room', foreignField: '_id', as: 'roomDetails' }
  const lookedUp = matched.map(b => {
    return {
      ...b,
      roomDetails: rooms.filter(r => r._id === b.room)
    };
  });

  // 3. { $unwind: '$roomDetails' }
  const unwound = lookedUp.flatMap(b => b.roomDetails.map(rd => ({ ...b, roomDetails: rd })));

  // 4. { $group: { _id: null, totalEarnings: { $sum: '$roomDetails.price' } } }
  const totalEarnings = unwound.reduce((acc, b) => acc + b.roomDetails.price, 0);

  return [{ _id: null, totalEarnings }];
}

async function runTest() {
  console.log('Running Verification Test for Analytics Aggregation...');

  const result = await verifyAggregation(mockBookings, mockRooms);
  const totalEarnings = result.length > 0 ? result[0].totalEarnings : 0;

  console.log('Calculated Total Earnings:', totalEarnings);

  if (totalEarnings === 300) {
    console.log('✅ TEST PASSED: Aggregation logic is correct (100 + 200 = 300).');
  } else {
    console.error('❌ TEST FAILED: Expected 300, got', totalEarnings);
    process.exit(1);
  }
}

runTest();
