## 2024-05-22 - Backend Admin Controller Optimizations
**Learning:** Fetching large collections into application memory for processing (e.g., manual reduction of populated documents) is a bottleneck; offloading these to MongoDB aggregation pipelines significantly improves efficiency.
**Action:** Use Mongoose .lean() for read-only API endpoints to bypass document hydration and MongoDB aggregation pipelines ($match, $lookup, $group) for server-side calculations like analytics.
