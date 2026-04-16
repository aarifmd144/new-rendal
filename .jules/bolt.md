## 2025-05-14 - [Aggregation vs In-memory Reduction]
**Learning:** Found a common anti-pattern where the admin analytics route was fetching all records and populating related documents just to perform a simple sum in application memory. This is O(n) in memory and network bandwidth. Replacing it with a MongoDB aggregation pipeline (`$match`, `$lookup`, `$unwind`, `$group`) moves the computation to the database, significantly reducing response time and server memory usage as the number of bookings grows.
**Action:** Always check analytics and reporting routes for "fetch-all" patterns and prefer database-level aggregations.

## 2025-05-14 - [Mongoose .lean() for Read-Only API]
**Learning:** Mongoose documents are heavy because they track change state and include internal logic. For read-only API endpoints, calling `.lean()` reduces the response time and memory footprint by returning plain JavaScript objects.
**Action:** Use `.lean()` by default for GET routes that don't require Mongoose document methods or virtuals.
