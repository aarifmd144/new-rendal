## 2025-05-14 - Optimizing Analytics and Read Queries
**Learning:** Fetching all documents and using `populate()` followed by an in-memory `.reduce()` (as seen in the original `getAnalytics` controller) is a major performance bottleneck for growing datasets. Additionally, Mongoose document hydration adds unnecessary overhead for read-only API responses.
**Action:** Offload calculations to MongoDB using aggregation pipelines (`$match`, `$lookup`, `$group`) and use `.lean()` on all read-only queries to return plain JavaScript objects, reducing CPU and memory usage.
