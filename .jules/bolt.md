## 2024-04-27 - Optimizing Analytics with Aggregation Pipelines
**Learning:** In-memory calculations (e.g., using `.reduce()` on populated documents) create significant performance bottlenecks as the dataset grows. Fetching all bookings just to sum the price of their associated rooms is an O(N) operation in terms of both data transfer and memory.
**Action:** Use MongoDB aggregation pipelines ($match, $lookup, $group) to offload calculations to the database server. This reduces data transfer to O(1) and leverages database optimizations.

## 2024-04-27 - Performance gains with .lean()
**Learning:** Mongoose document hydration is expensive for read-only API endpoints.
**Action:** Always append `.lean()` to Mongoose queries when the resulting document does not require Mongoose-specific functionality (like `.save()`), reducing CPU and memory overhead.
