## 2026-06-06 - [Optimized Admin Analytics and Query Performance]
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency. Mongoose `.lean()` is essential for read-only endpoints to reduce memory overhead from document hydration.
**Action:** Use MongoDB aggregation for server-side calculations and apply `.lean()` to all read-only API queries by default.
