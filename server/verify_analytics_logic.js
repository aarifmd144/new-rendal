/**
 * This script verifies the logic of the MongoDB aggregation pipeline
 * intended to replace the in-memory reduce for calculating total earnings.
 */

const mockBookings = [
  { _id: 'b1', status: 'approved', room: 'r1' },
  { _id: 'b2', status: 'approved', room: 'r2' },
  { _id: 'b3', status: 'pending', room: 'r1' },
  { _id: 'b4', status: 'approved', room: 'r3' },
];

const mockRooms = [
  { _id: 'r1', price: 100 },
  { _id: 'r2', price: 200 },
  { _id: 'r3', price: 150 },
];

// Simulation of the aggregation pipeline logic
function simulateAggregation(bookings, rooms) {
  // 1. $match: { status: 'approved' }
  let matched = bookings.filter(b => b.status === 'approved');

  // 2. $lookup: { from: 'rooms', ... }
  let joined = matched.map(b => {
    const room = rooms.find(r => r._id === b.room);
    return { ...b, roomDetails: room ? [room] : [] };
  });

  // 3. $unwind: '$roomDetails'
  let unwound = [];
  joined.forEach(b => {
    b.roomDetails.forEach(rd => {
      unwound.push({ ...b, roomDetails: rd });
    });
  });

  // 4. $group: { _id: null, totalEarnings: { $sum: '$roomDetails.price' } }
  let totalEarnings = unwound.reduce((acc, b) => acc + (b.roomDetails.price || 0), 0);

  return totalEarnings;
}

const result = simulateAggregation(mockBookings, mockRooms);
const expected = 100 + 200 + 150;

console.log(`Expected Earnings: ${expected}`);
console.log(`Calculated Earnings: ${result}`);

if (result === expected) {
  console.log('✅ Aggregation logic verified successfully!');
} else {
  console.log('❌ Aggregation logic verification failed.');
  process.exit(1);
}
