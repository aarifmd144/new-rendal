## 2025-05-14 - Optimized Analytics with Aggregation Pipeline
**Learning:** The `getAnalytics` function was a major bottleneck because it fetched all approved bookings and then performed an in-memory join and reduction to calculate earnings. Using a MongoDB aggregation pipeline (`$lookup`, `$unwind`, `$group`) offloads this work to the database engine, significantly reducing network traffic and application memory usage.
**Action:** Always prefer MongoDB aggregation pipelines for server-side calculations involving multiple collections or large datasets instead of manual in-memory reduction of populated documents.

## 2025-05-14 - Mongoose .lean() for Read-Only APIs
**Learning:** Read-only endpoints were returning full Mongoose documents, which include heavy internal state and virtuals. Applying `.lean()` converts these to plain JavaScript objects, bypassing hydration and significantly speeding up response times for list and detail views.
**Action:** Use `.lean()` by default for any GET endpoint that does not require Mongoose document methods (like `.save()`).
