## 2026-06-10 - Optimized Analytics and Read-Only Queries
**Learning:** Calculating analytics by fetching large sets of documents and performing in-memory reduction is a major scalability bottleneck. Offloading these calculations to MongoDB aggregation pipelines significantly improves performance and reduces network overhead. Additionally, Mongoose document hydration is an unnecessary cost for read-only API endpoints.
**Action:** Always prefer MongoDB aggregation for summation/averages and use `.lean()` for all read-only queries to improve response times and reduce memory usage.
