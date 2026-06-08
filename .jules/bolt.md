## 2025-05-15 - [Analytics & Query Optimization]
**Learning:** In-memory reduction of populated Mongoose documents for analytics is a significant bottleneck as the dataset grows. Offloading this to a MongoDB aggregation pipeline (using `$lookup`, `$unwind`, and `$group`) is much more efficient. Additionally, sequential `await` calls for independent document counts can be parallelized with `Promise.all` to reduce total response time.

**Action:** Always prefer MongoDB aggregation for server-side calculations and use `Promise.all` for multiple independent count or find queries. Apply `.lean()` to all read-only queries to skip document hydration.
