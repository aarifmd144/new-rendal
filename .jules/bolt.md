## 2025-05-15 - [Database Aggregation vs Memory Processing]
**Learning:** Manual reduction of populated Mongoose documents in application memory (e.g., summing prices from a large Booking collection) is a performance bottleneck. Offloading these calculations to a MongoDB aggregation pipeline is significantly more efficient and scales better.
**Action:** Always prefer MongoDB aggregation pipelines for server-side calculations like analytics and reports instead of fetching large collections into memory.
