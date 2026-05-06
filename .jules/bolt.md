## 2026-05-06 - [Optimizing Analytics and Read-heavy Endpoints]
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents in getAnalytics) is a major bottleneck as the dataset grows. Offloading these calculations to MongoDB aggregation pipelines (, , ) significantly improves efficiency by reducing network payload and memory overhead. Additionally, Mongoose .lean() is essential for read-only endpoints to bypass document hydration, though it removes virtuals like 'id' (replaced by '_id').

**Action:** Use Promise.all for concurrent database queries and lean() for all read-only API responses. Prefer MongoDB aggregation for server-side calculations like analytics.
