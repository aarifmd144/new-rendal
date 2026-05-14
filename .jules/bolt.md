## 2025-05-14 - Optimizing Administrative Analytics and Read-Only Queries
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency. Additionally, using `.lean()` for read-only API endpoints bypasses document hydration, reducing overhead.
**Action:** Use Mongoose `.lean()` for read-only API endpoints and MongoDB aggregation pipelines ($match, $lookup, $group) for server-side calculations like analytics.
