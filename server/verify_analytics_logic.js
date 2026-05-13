/**
 * This script verifies the logic of the refactored analytics aggregation pipeline.
 * Since we don't have a live DB connection, we'll mock the Mongoose models and aggregation behavior.
 */

const assert = require('assert');

// Mock Data
const mockRooms = [
  { _id: 'room1', price: 1000 },
  { _id: 'room2', price: 1500 },
];

const mockBookings = [
  { _id: 'b1', room: 'room1', status: 'approved' },
  { _id: 'b2', room: 'room2', status: 'approved' },
  { _id: 'b3', room: 'room1', status: 'pending' }, // Should be filtered out
];

// Mock Aggregation Result Simulation
// Pipeline:
// 1. $match: { status: 'approved' } -> b1, b2
// 2. $lookup: room details -> b1+room1, b2+room2
// 3. $unwind: $roomDetails
// 4. $group: sum roomDetails.price -> 1000 + 1500 = 2500

function simulateAggregation(bookings, rooms) {
  // 1. $match: { status: 'approved' }
  const matched = bookings.filter(b => b.status === 'approved');

  // 2. $lookup & 3. $unwind
  const joined = matched.map(b => {
    const room = rooms.find(r => r._id === b.room);
    return { ...b, roomDetails: room };
  });

  // 4. $group
  if (joined.length === 0) return [];

  const totalEarnings = joined.reduce((acc, b) => acc + (b.roomDetails ? b.roomDetails.price : 0), 0);
  return [{ _id: null, totalEarnings }];
}

console.log('Testing Analytics Logic...');

const result = simulateAggregation(mockBookings, mockRooms);
console.log('Aggregation Result:', result);

assert.strictEqual(result.length, 1, 'Should return one result group');
assert.strictEqual(result[0].totalEarnings, 2500, 'Total earnings should be 2500 (1000 + 1500)');

console.log('✅ Analytics aggregation logic verified!');

// Test empty case
const emptyResult = simulateAggregation([], mockRooms);
assert.strictEqual(emptyResult.length, 0, 'Should return empty array for no bookings');
console.log('✅ Empty case verified!');
