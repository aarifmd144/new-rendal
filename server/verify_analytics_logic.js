/**
 * Verification script for the optimized analytics aggregation logic.
 * This script mocks Mongoose models and validates that the aggregation pipeline
 * correctly calculates total earnings.
 */

const mockBookings = [
  { _id: 'b1', status: 'approved', room: 'r1' },
  { _id: 'b2', status: 'approved', room: 'r2' },
  { _id: 'b3', status: 'pending', room: 'r3' }, // Should be ignored
  { _id: 'b4', status: 'rejected', room: 'r1' }, // Should be ignored
];

const mockRooms = [
  { _id: 'r1', price: 1000 },
  { _id: 'r2', price: 1500 },
  { _id: 'r3', price: 2000 },
];

// Simplified aggregation runner to simulate MongoDB's behavior
function runAggregation(pipeline) {
  let result = [...mockBookings];

  for (const stage of pipeline) {
    if (stage.$match) {
      result = result.filter(item => {
        return Object.entries(stage.$match).every(([key, value]) => item[key] === value);
      });
    } else if (stage.$lookup) {
      const { from, localField, foreignField, as } = stage.$lookup;
      if (from !== 'rooms') throw new Error('Unsupported collection');
      result = result.map(item => ({
        ...item,
        [as]: mockRooms.filter(room => room[foreignField] === item[localField])
      }));
    } else if (stage.$unwind) {
      const field = stage.$unwind.replace('$', '');
      const newResult = [];
      for (const item of result) {
        if (Array.isArray(item[field])) {
          for (const subItem of item[field]) {
            newResult.push({ ...item, [field]: subItem });
          }
        }
      }
      result = newResult;
    } else if (stage.$group) {
      const { totalEarnings } = stage.$group;
      const sumField = totalEarnings.$sum.replace('$', '');
      const total = result.reduce((acc, item) => {
        // Handle nested fields like roomDetails.price
        const parts = sumField.split('.');
        let val = item;
        for (const part of parts) {
           val = val[part];
        }
        return acc + (val || 0);
      }, 0);
      result = [{ _id: null, totalEarnings: total }];
    }
  }
  return result;
}

const pipeline = [
  { $match: { status: 'approved' } },
  {
    $lookup: {
      from: 'rooms',
      localField: 'room',
      foreignField: '_id',
      as: 'roomDetails'
    }
  },
  { $unwind: '$roomDetails' },
  {
    $group: {
      _id: null,
      totalEarnings: { $sum: '$roomDetails.price' }
    }
  }
];

const earningsResult = runAggregation(pipeline);
const totalEarnings = earningsResult.length > 0 ? earningsResult[0].totalEarnings : 0;

console.log('--- Analytics Aggregation Verification ---');
console.log('Mock Data:');
console.log('  Approved Bookings:', mockBookings.filter(b => b.status === 'approved').length);
console.log('  Expected Total Earnings: 2500 (1000 + 1500)');
console.log('Result:');
console.log('  Calculated Total Earnings:', totalEarnings);

if (totalEarnings === 2500) {
  console.log('SUCCESS: Aggregation logic is correct.');
} else {
  console.error('FAILURE: Aggregation logic returned incorrect value.');
  process.exit(1);
}
