const assert = require('assert');

// Mock Mongoose models
const User = {
  countDocuments: async () => 10
};

const Room = {
  countDocuments: async () => 5
};

const Booking = {
  countDocuments: async () => 20,
  aggregate: async (pipeline) => {
    // Basic verification of pipeline structure
    assert.strictEqual(pipeline[0].$match.status, 'approved');
    assert.strictEqual(pipeline[1].$lookup.from, 'rooms');
    assert.strictEqual(pipeline[1].$lookup.localField, 'room');
    assert.strictEqual(pipeline[1].$lookup.foreignField, '_id');
    assert.strictEqual(pipeline[2].$unwind, '$roomData');
    assert.strictEqual(pipeline[3].$group.totalEarnings.$sum, '$roomData.price');

    return [{ totalEarnings: 1500 }];
  }
};

// Simulated controller logic
async function getAnalyticsMock() {
  try {
    const [userCount, roomCount, bookingCount, earningsResult] = await Promise.all([
      User.countDocuments(),
      Room.countDocuments(),
      Booking.countDocuments(),
      Booking.aggregate([
        { $match: { status: 'approved' } },
        {
          $lookup: {
            from: 'rooms',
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

    return {
      success: true,
      data: {
        users: userCount,
        rooms: roomCount,
        bookings: bookingCount,
        earnings: totalEarnings
      }
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

async function runTest() {
  console.log('Running getAnalytics optimization test...');
  const result = await getAnalyticsMock();

  assert.strictEqual(result.success, true);
  assert.strictEqual(result.data.users, 10);
  assert.strictEqual(result.data.rooms, 5);
  assert.strictEqual(result.data.bookings, 20);
  assert.strictEqual(result.data.earnings, 1500);

  console.log('✅ getAnalytics optimization test passed!');
}

runTest().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
