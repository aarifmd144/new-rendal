## 2025-05-15 - Optimizing Analytics with Aggregation
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents in getAnalytics) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use MongoDB aggregation pipelines for server-side calculations and .lean() for read-only queries to bypass Mongoose document hydration overhead.
